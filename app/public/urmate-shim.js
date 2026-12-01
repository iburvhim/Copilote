/*
 * urmate. : pont entre la bêta céro⁺ et le serveur urmate. sur Vercel.
 *
 * La bêta a été écrite pour tourner dans Claude, qui lui fournit window.claude.use(nom) :
 * db (stockage), sample (IA), mcp (connecteurs), assets (fichiers), downloads, dictation, user.
 * Ce fichier fournit exactement les mêmes fonctions, branchées sur nos propres routes /api/*.
 * La page céro⁺ n'est pas modifiée : elle ne voit aucune différence.
 */
(function () {
  "use strict";
  if (window.claude && window.claude.__urmate) return;

  var BOOT = window.__URMATE__ || {};
  var ME = BOOT.user || null;

  function err(code, message, extra) {
    var e = new Error(message || code);
    e.code = code;
    if (extra) for (var k in extra) e[k] = extra[k];
    return e;
  }
  function goLogin() {
    location.href = "/connexion?suite=" + encodeURIComponent(location.pathname);
  }
  async function api(path, init) {
    var r;
    try {
      r = await fetch(path, Object.assign({ credentials: "same-origin" }, init || {}));
    } catch (e) {
      throw err("unavailable", "Pas de réseau.", { retryable: true });
    }
    if (r.status === 401) {
      goLogin();
      throw err("session_expired", "Session expirée.");
    }
    return r;
  }
  async function apiJson(path, body, method) {
    var r = await api(path, {
      method: method || "POST",
      headers: { "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    var j = null;
    try {
      j = await r.json();
    } catch (e) {}
    if (!r.ok) throw err((j && j.code) || "unavailable", (j && j.message) || "Erreur serveur.", j || {});
    return j;
  }
  function clone(v) {
    try {
      return structuredClone(v);
    } catch (e) {
      return JSON.parse(JSON.stringify(v));
    }
  }
  function rid() {
    var a = new Uint8Array(12);
    crypto.getRandomValues(a);
    return Array.from(a, function (b) {
      return ("0" + b.toString(36)).slice(-2);
    }).join("").slice(0, 20);
  }
  function later(fn) {
    setTimeout(fn, 0);
  }

  /* ======================= db ======================= */
  var DB = (function () {
    var cache = {}; // coll -> { id -> data }
    var loaded = null; // Promise
    var lastLoad = 0;
    var subs = []; // { coll, id?, query?, next, prev }
    var queues = {}; // "coll/id" -> Promise (une écriture à la fois par document)

    function load() {
      loaded = apiJson("/api/db", undefined, "GET").then(function (j) {
        var prev = cache;
        cache = j.collections || {};
        lastLoad = Date.now();
        return prev;
      });
      return loaded;
    }
    function ready() {
      return loaded || load();
    }
    function collName(path) {
      return String(path).replace(/^\/+|\/+$/g, "").split("/").join("__");
    }
    function snapDoc(coll, id) {
      var c = cache[coll] || {};
      var has = Object.prototype.hasOwnProperty.call(c, id);
      var d = has ? c[id] : undefined;
      return {
        id: id,
        exists: has,
        data: function () {
          return has ? clone(d) : undefined;
        },
        metadata: { fromCache: false, hasPendingWrites: false },
      };
    }
    function runQuery(coll, q) {
      var c = cache[coll] || {};
      var ids = Object.keys(c).sort();
      var docs = ids.map(function (id) {
        return snapDoc(coll, id);
      });
      (q.where || []).forEach(function (w) {
        docs = docs.filter(function (s) {
          var v = getField(s.data(), w[0]);
          return compare(v, w[1], w[2]);
        });
      });
      (q.orderBy || []).slice().reverse().forEach(function (o) {
        docs.sort(function (a, b) {
          var x = getField(a.data(), o[0]),
            y = getField(b.data(), o[0]);
          var r = x === y ? 0 : x === undefined ? -1 : y === undefined ? 1 : x < y ? -1 : 1;
          return o[1] === "desc" ? -r : r;
        });
      });
      if (q.limit) docs = docs.slice(0, q.limit);
      return docs;
    }
    function getField(o, f) {
      if (f === "__name__" || f === "id") return o && o.id;
      return String(f)
        .split(".")
        .reduce(function (a, k) {
          return a == null ? undefined : a[k];
        }, o);
    }
    function compare(v, op, x) {
      switch (op) {
        case "==":
          return v === x;
        case "!=":
          return v !== x;
        case "<":
          return v < x;
        case "<=":
          return v <= x;
        case ">":
          return v > x;
        case ">=":
          return v >= x;
        case "in":
          return Array.isArray(x) && x.indexOf(v) >= 0;
        case "not-in":
          return Array.isArray(x) && x.indexOf(v) < 0;
        case "array-contains":
          return Array.isArray(v) && v.indexOf(x) >= 0;
        case "array-contains-any":
          return (
            Array.isArray(v) &&
            Array.isArray(x) &&
            x.some(function (y) {
              return v.indexOf(y) >= 0;
            })
          );
        default:
          return false;
      }
    }
    function querySnap(sub) {
      var docs = runQuery(sub.coll, sub.query);
      var prev = sub.prev || [];
      var prevIdx = {};
      prev.forEach(function (d, i) {
        prevIdx[d.id] = { i: i, json: d.json };
      });
      var nowJson = docs.map(function (d) {
        return { id: d.id, json: JSON.stringify((cache[sub.coll] || {})[d.id]) };
      });
      var changes = [];
      nowJson.forEach(function (d, i) {
        var p = prevIdx[d.id];
        if (!p) changes.push({ type: "added", doc: docs[i], oldIndex: -1, newIndex: i });
        else if (p.json !== d.json) changes.push({ type: "modified", doc: docs[i], oldIndex: p.i, newIndex: i });
      });
      var nowIds = {};
      nowJson.forEach(function (d) {
        nowIds[d.id] = 1;
      });
      prev.forEach(function (d, i) {
        if (!nowIds[d.id]) changes.push({ type: "removed", doc: snapDoc(sub.coll, d.id), oldIndex: i, newIndex: -1 });
      });
      sub.prev = nowJson;
      return {
        changed: changes.length > 0 || !sub.fired,
        snap: {
          docs: docs,
          size: docs.length,
          empty: docs.length === 0,
          docChanges: function () {
            return changes;
          },
          forEach: function (fn) {
            docs.forEach(fn);
          },
          metadata: { fromCache: false, hasPendingWrites: false },
        },
      };
    }
    function fire(sub) {
      try {
        if (sub.id !== undefined) {
          var json = JSON.stringify((cache[sub.coll] || {})[sub.id]);
          if (sub.fired && json === sub.last) return;
          sub.last = json;
          sub.fired = true;
          sub.next(snapDoc(sub.coll, sub.id));
        } else {
          var r = querySnap(sub);
          if (!r.changed) return;
          sub.fired = true;
          sub.next(r.snap);
        }
      } catch (e) {
        console.error("urmate. onSnapshot", e);
      }
    }
    function emit(coll) {
      subs.forEach(function (s) {
        if (s.coll === coll) fire(s);
      });
    }
    function subscribe(sub, error) {
      subs.push(sub);
      ready().then(
        function () {
          later(function () {
            if (subs.indexOf(sub) >= 0) fire(sub);
          });
        },
        function (e) {
          if (error) error({ code: e.code || "unavailable", message: e.message });
        },
      );
      return function () {
        var i = subs.indexOf(sub);
        if (i >= 0) subs.splice(i, 1);
      };
    }
    function write(coll, id, op, data) {
      var key = coll + "/" + id;
      var p = (queues[key] || Promise.resolve())
        .catch(function () {})
        .then(function () {
          return apiJson("/api/db", { op: op, coll: coll, id: id, data: data });
        });
      queues[key] = p;
      return p.then(
        function () {},
        function (e) {
          console.error("urmate. écriture", coll, id, e);
          throw { code: e.code || "unavailable", message: e.message };
        },
      );
    }

    // Les autres appareils : on recharge au retour sur l'app.
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState !== "visible" || !loaded || Date.now() - lastLoad < 20000) return;
      load().then(function () {
        var seen = {};
        subs.forEach(function (s) {
          if (!seen[s.coll]) {
            seen[s.coll] = 1;
            emit(s.coll);
          }
        });
      }, function () {});
    });

    function docRef(coll, id) {
      return {
        id: id,
        path: coll + "/" + id,
        get: function () {
          return ready().then(function () {
            return snapDoc(coll, id);
          });
        },
        set: function (data) {
          return ready().then(function () {
            (cache[coll] = cache[coll] || {})[id] = clone(data);
            emit(coll);
            return write(coll, id, "set", data);
          });
        },
        update: function (data) {
          return ready().then(function () {
            var c = (cache[coll] = cache[coll] || {});
            c[id] = Object.assign({}, c[id] || {}, clone(data));
            emit(coll);
            return write(coll, id, "update", data);
          });
        },
        delete: function () {
          return ready().then(function () {
            if (cache[coll]) delete cache[coll][id];
            emit(coll);
            return write(coll, id, "delete");
          });
        },
        acquire: function () {
          return Promise.resolve({ acquired: true, version: 1 });
        },
        onSnapshot: function (next, error) {
          return subscribe({ coll: coll, id: id, next: next }, error);
        },
        collection: function (sub) {
          return collRef(coll + "__" + id + "__" + collName(sub));
        },
      };
    }
    function queryRef(coll, q) {
      return {
        where: function (f, op, v) {
          return queryRef(coll, Object.assign({}, q, { where: (q.where || []).concat([[f, op, v]]) }));
        },
        orderBy: function (f, dir) {
          return queryRef(coll, Object.assign({}, q, { orderBy: (q.orderBy || []).concat([[f, dir || "asc"]]) }));
        },
        limit: function (n) {
          return queryRef(coll, Object.assign({}, q, { limit: n }));
        },
        get: function () {
          return ready().then(function () {
            var docs = runQuery(coll, q);
            return {
              docs: docs,
              size: docs.length,
              empty: !docs.length,
              forEach: function (fn) {
                docs.forEach(fn);
              },
              docChanges: function () {
                return docs.map(function (d, i) {
                  return { type: "added", doc: d, oldIndex: -1, newIndex: i };
                });
              },
              metadata: { fromCache: false, hasPendingWrites: false },
            };
          });
        },
        onSnapshot: function (next, error) {
          return subscribe({ coll: coll, query: q, next: next }, error);
        },
      };
    }
    function collRef(coll) {
      var r = queryRef(coll, {});
      r.path = coll;
      r.doc = function (id) {
        return docRef(coll, id == null ? rid() : String(id));
      };
      r.add = function (data) {
        var d = docRef(coll, rid());
        return d.set(data).then(function () {
          return d;
        });
      };
      return r;
    }
    return {
      collection: function (path) {
        return collRef(collName(path));
      },
      doc: function (path) {
        var parts = String(path).replace(/^\/+|\/+$/g, "").split("/");
        var id = parts.pop();
        return docRef(parts.join("__"), id);
      },
    };
  })();

  /* ======================= sample (IA) ======================= */
  var IMG_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"];
  async function toImage(blob) {
    // Réduit les photos (iPhone) pour tenir dans une requête : 1600 px, JPEG.
    var small = blob.size <= 1200000 && IMG_TYPES.indexOf(blob.type) >= 0;
    if (!small) {
      try {
        var bmp = await createImageBitmap(blob);
        var s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
        var c = document.createElement("canvas");
        c.width = Math.round(bmp.width * s);
        c.height = Math.round(bmp.height * s);
        c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
        blob = await new Promise(function (res) {
          c.toBlob(res, "image/jpeg", 0.85);
        });
      } catch (e) {
        throw err("image_rejected", "Image illisible.");
      }
    }
    var buf = new Uint8Array(await blob.arrayBuffer());
    var bin = "";
    for (var i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
    return { media_type: blob.type || "image/jpeg", data: btoa(bin) };
  }
  var memo = new Map();
  async function sampleCall(input, opts, asJson) {
    opts = opts || {};
    if (opts.tools && opts.tools.length) throw err("tools_unavailable", "Outils non disponibles ici.");
    var imgs = opts.images ? (opts.images instanceof Blob ? [opts.images] : Array.from(opts.images)) : [];
    var useCache = opts.cache !== false && !imgs.length && !opts.signal;
    var key = useCache ? JSON.stringify([input, opts.modelTier, opts.model, opts.effort, !!asJson]) : null;
    if (key && !(opts.cache && opts.cache.refresh)) {
      var hit = memo.get(key);
      if (hit && Date.now() - hit.t < 300000) {
        if (opts.onText) opts.onText({ text: hit.r.text, delta: hit.r.text });
        return hit.r;
      }
    }
    var images = [];
    for (var i = 0; i < imgs.length; i++) images.push(await toImage(imgs[i]));
    var r = await api("/api/sample", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ input: input, images: images, modelTier: opts.modelTier, model: opts.model, effort: opts.effort, json: !!asJson }),
      signal: opts.signal,
    }).catch(function (e) {
      if (opts.signal && opts.signal.aborted) throw err("cancelled", "Annulé.");
      throw e;
    });
    if (!r.ok || !r.body) {
      var j = null;
      try {
        j = await r.json();
      } catch (e) {}
      throw err((j && j.code) || "upstream_error", (j && j.message) || "urmate. ne répond pas.");
    }
    var reader = r.body.getReader();
    var dec = new TextDecoder();
    var buf = "",
      text = "",
      end = null;
    try {
      for (;;) {
        var chunk = await reader.read();
        if (chunk.done) break;
        buf += dec.decode(chunk.value, { stream: true });
        var lines = buf.split("\n");
        buf = lines.pop();
        for (var k = 0; k < lines.length; k++) {
          if (!lines[k]) continue;
          var m = JSON.parse(lines[k]);
          if (m.d) {
            text += m.d;
            if (opts.onText) {
              try {
                opts.onText({ text: text, delta: m.d });
              } catch (e) {}
            }
          } else if (m.error) {
            throw err(m.error.code, m.error.message, { text: text });
          } else if (m.done) end = m;
        }
      }
    } catch (e) {
      if (opts.signal && opts.signal.aborted) throw err("cancelled", "Annulé.", { text: text });
      throw e.code ? e : err("upstream_error", "Réponse interrompue.", { text: text });
    }
    if (!text.trim()) throw err("empty_completion", "Réponse vide.");
    var res = { text: text, truncated: !!(end && end.truncated), modelTierApplied: (end && end.tier) || "default", modelApplied: end && end.model };
    if (key) memo.set(key, { t: Date.now(), r: res });
    return res;
  }
  function parseJson(t) {
    var s = String(t).trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
    try {
      return JSON.parse(s);
    } catch (e) {}
    var a = s.search(/[\[{]/);
    var b = Math.max(s.lastIndexOf("}"), s.lastIndexOf("]"));
    if (a >= 0 && b > a) {
      try {
        return JSON.parse(s.slice(a, b + 1));
      } catch (e) {}
    }
    throw err("invalid_json", "Réponse illisible.", { text: t });
  }
  var sample = function (input, opts) {
    return sampleCall(input, opts, false);
  };
  sample.json = function (input, opts) {
    return sampleCall(input, opts, true).then(function (r) {
      return parseJson(r.text);
    });
  };
  sample.limits = function () {
    return Promise.resolve({
      maxPromptBytes: 3000000,
      images: { maxCount: 20, maxInputBytes: 20000000, mediaTypes: IMG_TYPES.concat(["image/heic", "image/heif"]) },
      modelTiers: ["quick", "default", "complex", "inherit"],
    });
  };

  /* ======================= mcp (connecteurs) ======================= */
  var CX_STATUS = null;
  function cxStatus(force) {
    if (!CX_STATUS || force) {
      CX_STATUS = apiJson("/api/connectors", undefined, "GET").catch(function () {
        return { connectors: [] };
      });
    }
    return CX_STATUS;
  }
  var toolCache = new Map();
  async function callTool(server, tool, input, opts) {
    opts = opts || {};
    if (/claude code remote/i.test(server)) {
      throw err("server_not_connected", "Cette fonction n'existe que dans l'app Claude.", { server: server });
    }
    var key = JSON.stringify([String(server).toUpperCase(), tool, input || {}]);
    var stale = (opts.cache && opts.cache.staleTime) || 60000;
    if (opts.cache !== false && !(opts.cache && opts.cache.refresh)) {
      var hit = toolCache.get(key);
      if (hit && Date.now() - hit.t < stale) return Object.assign({}, hit.r, { cache: { storedAt: hit.t, revalidating: false } });
    }
    var r = await apiJson("/api/connectors/call", { server: server, tool: tool, input: input || {} });
    toolCache.set(key, { t: Date.now(), r: r });
    return r;
  }
  var mcp = Object.freeze({
    callTool: callTool,
    watchTool: function (server, tool, input, handler, o) {
      var stop = false,
        timer = null;
      function run(refresh) {
        callTool(server, tool, input, refresh ? { cache: false } : { cache: o && o.cache }).then(
          function (r) {
            if (!stop) handler({ type: "data", result: r });
          },
          function (e) {
            if (!stop) handler({ type: "error", error: { code: e.code || "upstream_error", message: e.message, server: server, retryable: !!e.retryable } });
          },
        );
      }
      run(false);
      if (o && o.refetchInterval) timer = setInterval(function () {
        run(true);
      }, Math.max(15000, o.refetchInterval));
      return function () {
        stop = true;
        if (timer) clearInterval(timer);
      };
    },
    invalidate: function () {
      toolCache.clear();
      return Promise.resolve();
    },
    listTools: async function (server) {
      var s = await cxStatus(true);
      var list = (s.connectors || [])
        .filter(function (c) {
          return !server || c.key.toUpperCase() === String(server).toUpperCase();
        })
        .map(function (c) {
          return { server: c.key, kind: "connector", authStatus: c.connected ? "connected" : "needs_reauth", tools: [] };
        });
      return { servers: list };
    },
    server: async function (name) {
      return new Proxy(
        {},
        {
          get: function (_t, tool) {
            return function (input, o) {
              return callTool(name, String(tool), input, o).then(function (r) {
                return r.payload;
              });
            };
          },
        },
      );
    },
    describeTool: async function (server, tool) {
      var j = await apiJson("/api/connectors/call", { server: server, list: true });
      var t = (j.tools || []).find(function (x) {
        return x.name === tool;
      });
      if (!t) throw err("bad_request", "Outil inconnu.");
      return t;
    },
  });

  // « À connecter » dans la feuille Connexions de céro⁺ : si la source n'est pas encore
  // reliée au compte, on part sur la page d'autorisation de la marque.
  document.addEventListener(
    "click",
    function (ev) {
      var b = ev.target && ev.target.closest && ev.target.closest("[data-cxp]");
      if (!b || !/connecter/i.test(b.textContent || "")) return;
      var k = b.getAttribute("data-cxp");
      if (["COROS", "ULTRAHUMAN", "STRAVA", "STRYD", "TECHNOGYM"].indexOf(k) < 0) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      cxStatus(true).then(function (s) {
        var c = (s.connectors || []).find(function (x) {
          return x.key.toUpperCase() === k;
        });
        if (c && c.connected) {
          // déjà relié : on relance la vérification de la bêta
          b.removeAttribute("data-cxp");
          b.setAttribute("data-cxp", k);
          var chk = document.querySelector("[data-cxchk]");
          if (chk) chk.click();
        } else if (c && c.url) {
          location.href = "/api/connectors/connect?server=" + encodeURIComponent(c.key) + "&back=/";
        } else {
          location.href = "/connexions?adresse=" + encodeURIComponent(c ? c.key : k);
        }
      });
    },
    true,
  );
  // Retour d'une autorisation : on nettoie l'adresse.
  if (/[?&]connecte=/.test(location.search)) {
    history.replaceState(null, "", location.pathname);
  }

  /* ======================= assets (fichiers) ======================= */
  var assets = Object.freeze({
    upload: async function (blob) {
      var type = blob.type || "application/octet-stream";
      var t = await apiJson("/api/assets", { contentType: type, size: blob.size });
      var r = await fetch(t.signedUrl, { method: "PUT", headers: { "content-type": t.contentType, "x-upsert": "false" }, body: blob });
      if (!r.ok) throw err("upload_failed", "Envoi du fichier impossible.");
      return { id: t.id, url: t.url, sizeBytes: blob.size, contentType: t.contentType };
    },
    list: function () {
      return apiJson("/api/assets", undefined, "GET");
    },
    delete: function (id) {
      return apiJson("/api/assets?id=" + encodeURIComponent(id), undefined, "DELETE").then(function () {});
    },
  });

  /* ======================= downloads ======================= */
  var downloads = Object.freeze({
    save: async function (o) {
      var data = o.data;
      var blob = data instanceof Blob ? data : new Blob([data], { type: o.type || o.mimeType || "application/octet-stream" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = o.filename || "urmate";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 30000);
      return { saved: true };
    },
  });

  /* ======================= dictation ======================= */
  function makeDictation() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    var rec = null,
      state = "idle",
      L = { partial: [], final: [], state: [] },
      stopWait = null;
    function emit(k, v) {
      L[k].forEach(function (f) {
        try {
          f(v);
        } catch (e) {}
      });
    }
    function setState(s, reason) {
      state = s;
      emit("state", { state: s, reason: reason });
    }
    function on(k) {
      return function (f) {
        L[k].push(f);
        return function () {
          L[k] = L[k].filter(function (x) {
            return x !== f;
          });
        };
      };
    }
    return Object.freeze({
      start: function () {
        if (state === "listening") return Promise.resolve();
        rec = new SR();
        rec.lang = "fr-FR";
        rec.continuous = true;
        rec.interimResults = true;
        rec.onresult = function (e) {
          for (var i = e.resultIndex; i < e.results.length; i++) {
            var t = e.results[i][0].transcript;
            if (e.results[i].isFinal) emit("final", { text: t });
            else emit("partial", { text: t });
          }
        };
        var stopReason = "stopped";
        rec.onerror = function (e) {
          stopReason = e.error === "not-allowed" ? "not_granted" : e.error || "error";
        };
        rec.onend = function () {
          setState("idle", stopReason);
          if (stopWait) {
            stopWait();
            stopWait = null;
          }
        };
        try {
          rec.start();
        } catch (e) {
          return Promise.reject(err("unavailable", "Micro indisponible."));
        }
        setState("listening");
        return Promise.resolve();
      },
      stop: function () {
        if (!rec || state !== "listening") return Promise.resolve();
        return new Promise(function (res) {
          stopWait = res;
          rec.stop();
        });
      },
      onPartial: on("partial"),
      onFinal: on("final"),
      onState: on("state"),
    });
  }

  /* ======================= user, permissions ======================= */
  var user = Object.freeze({
    id: function () {
      return Promise.resolve(ME && ME.id);
    },
    me: function () {
      return Promise.resolve({ id: ME && ME.id, name: "", guest: false });
    },
    isOwner: function () {
      return Promise.resolve(true);
    },
    canEdit: function () {
      return Promise.resolve(true);
    },
    can: function () {
      return Promise.resolve(true);
    },
    profiles: function (ids) {
      var o = {};
      (ids || []).forEach(function (i) {
        o[i] = { id: i, name: "" };
      });
      return Promise.resolve(o);
    },
    search: function () {
      return Promise.resolve([]);
    },
  });
  var NAMES = ["db", "sample", "mcp", "assets", "downloads", "dictation", "user"];
  var permissions = Object.freeze({
    state: function (n) {
      if (n) return Promise.resolve("granted");
      var o = {};
      NAMES.forEach(function (k) {
        o[k] = "granted";
      });
      return Promise.resolve(o);
    },
    request: function () {
      return permissions.state();
    },
    manage: function () {
      return Promise.reject(err("unavailable", "Gère tes accès dans Mes accès."));
    },
  });

  var dict;
  var CAPS = {
    db: function () {
      return DB;
    },
    sample: function () {
      return sample;
    },
    mcp: function () {
      return mcp;
    },
    assets: function () {
      return assets;
    },
    downloads: function () {
      return downloads;
    },
    dictation: function () {
      return dict === undefined ? (dict = makeDictation()) : dict;
    },
    user: function () {
      return user;
    },
    permissions: function () {
      return permissions;
    },
  };

  window.claude = Object.freeze({
    __urmate: true,
    use: function (name) {
      return new Promise(function (res) {
        later(function () {
          var f = CAPS[name];
          res(f ? f() : null);
        });
      });
    },
  });
})();
