/* ===== Style Premium : typo fine, dégradés, halos, Φ³ lumineux. Réglage Classique / Premium dans les paramètres ===== */
(function(){
const K='um-skin', R=document.documentElement;
function pref(){ try{ return localStorage.getItem(K)||'premium'; }catch(e){ return 'premium'; } }
function on(){ return R.dataset.skin==='premium'; }

/* Polices fines */
if(!document.getElementById('um-pr-font')){ const l=document.createElement('link'); l.id='um-pr-font'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400&family=Inter+Tight:wght@200;300;400&display=swap'; document.head.appendChild(l); }

const P='html[data-skin=premium]:not([data-mode=light])';
const MONO='ui-monospace,"SF Mono",Menlo,monospace';
const css=`
html[data-skin=premium]:not([data-mode=light]){font-size:15px}
${P} body{background:#050506!important;font-weight:300}
${P} h1,${P} h2,${P} h3{font-weight:300!important;letter-spacing:-.02em!important}
${P} header.head .um-modep,${P} header.head .um-modep *{font-family:${MONO}!important;font-weight:300!important;letter-spacing:.2em!important;font-size:.58rem!important}
${P} .eyebrow,${P} .umd-eb{font-family:${MONO}!important;font-weight:300!important;letter-spacing:.26em!important;color:#8d8e96!important}
${P} body *:not(svg *){font-weight:300!important}
${P} b,${P} strong{font-weight:300!important}
${P} svg text{font-weight:300!important}
${P} .umd{gap:7px}
${P} .umd-c{background:linear-gradient(180deg,#111114,#0b0b0e)!important;border:1px solid rgba(255,255,255,.06);border-radius:20px!important;padding:9px 13px!important;position:relative;overflow:hidden}
${P} .umd-s.done{background:linear-gradient(180deg,rgba(54,226,138,.12),rgba(54,226,138,.04))!important}
${P} .umd-bar{width:3px!important;opacity:.95}
${P} .umd-l{font-family:${MONO};font-size:.6rem!important;letter-spacing:.2em;text-transform:uppercase;color:#8d8e96!important}
${P} .umd-t{font-family:Inter,sans-serif!important;font-weight:300!important;font-size:1.08rem!important;letter-spacing:-.02em!important;margin:1px 0}
${P} .umd-n{font-weight:300;color:#8d8e96!important}
${P} .umd-p2{border-left:1px solid rgba(255,255,255,.06)!important}
${P} .umd .umd-p2 b{font:200 1.7rem/1 Inter,sans-serif!important;letter-spacing:-.03em!important}
${P} .umd-p2 small{font-family:${MONO}!important;font-weight:300!important;letter-spacing:.16em;text-transform:uppercase;font-size:.5rem!important}
${P} .umd-mo{background:radial-gradient(90% 80% at 85% 40%,rgba(54,226,138,.10),transparent 60%),linear-gradient(180deg,#111114,#0b0b0e)!important}
${P} .umd .umd-moL>b{font:200 clamp(1.5rem,3.8vh,1.9rem)/1.05 Inter,sans-serif!important;letter-spacing:-.04em!important;background:linear-gradient(180deg,#fff,#bdbdc4);-webkit-background-clip:text;background-clip:text;color:transparent}
${P} .umd-moL>small{font-weight:300;margin-bottom:4px!important}
${P} .umd-moR{width:96px!important;height:96px!important}
${P} .umd-moL li{font-family:${MONO};font-size:.6rem!important;letter-spacing:.08em;text-transform:uppercase;color:#8d8e96!important}
${P} .umd-moL li em{font-family:Inter,sans-serif;font-weight:300!important;font-size:.78rem;letter-spacing:0;text-transform:none;color:#f2f2f4!important}
${P} .umd-moL li.lo,${P} .umd-moL li.lo em{color:#f5c542!important}
${P} .umd-moR svg polygon[fill-opacity]{filter:drop-shadow(0 0 4px rgba(54,226,138,.55))}
@keyframes prSpin{to{transform:rotate(360deg)}}
@keyframes prBr{0%,100%{opacity:.7}50%{opacity:1}}
${P} .prHaloSpin{animation:prSpin 16s linear infinite}
${P} .prHaloBr{animation:prBr 4.8s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){${P} .prHaloSpin,${P} .prHaloBr{animation:none}}
${P} .umd-phi{background:radial-gradient(70% 60% at 22% 38%,var(--umPhiGlow,rgba(245,170,60,.15)),transparent 65%),linear-gradient(180deg,#111114,#0b0b0e)!important}
${P} .umd-phT{gap:10px!important}
${P} .umd-phT{align-items:center}
${P} .umd-phS{height:100%!important;max-height:150px;min-height:0;overflow:visible;flex:0 0 auto}
${P} .umd .umd-phN>b{font:200 clamp(1.8rem,4.6vh,2.5rem)/1 Inter,sans-serif!important;letter-spacing:-.03em!important;margin:3px 0 5px!important;background:linear-gradient(180deg,#fff,#bdbdc4);-webkit-background-clip:text;background-clip:text;color:transparent}
${P} .umd-phN li{font-family:${MONO}!important;font-weight:300!important;font-size:.6rem!important;letter-spacing:.12em;text-transform:uppercase;color:#8d8e96!important;line-height:1.4!important}
${P} .umd-phN em{font-family:Inter,sans-serif;font-weight:300!important;font-size:.8rem;letter-spacing:0;text-transform:none;color:#f2f2f4!important}
${P} .umd .umd-ph3 b{font:200 1.5rem Inter,sans-serif!important}
${P} .umd-ph3 b small{font-family:${MONO}!important;font-weight:300!important;letter-spacing:.16em;text-transform:uppercase;font-size:.52rem!important}
${P} .umd-ph3 em{font-family:${MONO}!important;font-weight:300!important;letter-spacing:.06em;text-transform:uppercase;font-size:.58rem!important}
${P} .umd-lam span{font-family:${MONO}!important;font-weight:300!important}
${P} .umd-lam i{background:rgba(255,255,255,.05)!important;height:2px!important}
${P} .umd-lam>div{gap:1.5px!important}
${P} .umd-lam span{font-size:.5rem!important;margin-bottom:1px!important}
${P} .umd-days{margin-top:2px!important}
${P} .umd-lam i b{box-shadow:0 0 6px var(--g2,transparent)}
${P} .umd-days{font-family:${MONO}!important;font-weight:300!important;color:#6f7078!important}
${P} .umd-ev{gap:0!important;padding-top:8px!important;padding-bottom:8px!important}
${P} .umd-ev>div{font-weight:300;font-size:.72rem!important;line-height:1.25!important;padding:3px 0!important;border-bottom:1px solid rgba(255,255,255,.05)}
${P} .umd-ev>.umd-eb{margin-bottom:2px}
${P} .umd-ev>div:last-child{border-bottom:0}
${P} .umd-ev b{font-size:.7rem!important;font-family:${MONO}!important;font-weight:300!important;letter-spacing:.06em}
${P} .umd-ev>div:last-child b{color:#36e28a!important}
@media (max-height:780px){
${P} .umd{gap:6px}
${P} .umd-c{padding:8px 12px!important}
${P} .umd-t{font-size:1.05rem!important}
${P} .umd-p2 b{font-size:1.6rem!important}
${P} .umd-phN li{line-height:1.3!important;font-size:.55rem!important}
${P} .umd-phN em{font-size:.72rem}
${P} .umd-moL>small{display:none}
${P} .umd-ev>div{padding:0;font-size:.74rem!important}
${P} .umd-ph3 b{font-size:1.2rem!important}
${P} .umd-lam span{min-height:.6rem!important;margin-bottom:0!important}
}
@media (max-height:690px){
${P} .umd-phN>b{font-size:1.9rem!important;margin:1px 0 2px!important}
${P} .umd-phN li{line-height:1.2!important}
${P} .umd-lam span{display:none}
${P} .umd-moR{width:92px!important;height:92px!important}
${P} .umd-moL>b{font-size:1.7rem!important}
}

/* ---- Composants : barres d'onglets en pilule, jours, cases ---- */
${P} :is(.bio-seg,.fdx-tb,.pgx-tb,.pgx-sub3,.bz-tb,.phx-tb,.seg,.ajc-tb,.ps-chips,.p3-chips){background:transparent!important;border:1px solid rgba(255,255,255,.07)!important;border-radius:99px!important;box-shadow:none!important}
${P} :is(.bio-seg,.fdx-tb,.pgx-tb,.pgx-sub3,.bz-tb,.phx-tb,.seg,.ajc-tb,.ps-chips,.p3-chips)>:is(button,a){background:transparent!important;color:#8d8e96!important;border-color:transparent!important;border-radius:99px!important;box-shadow:none!important}
${P} :is(.bio-seg,.fdx-tb,.pgx-tb,.pgx-sub3,.bz-tb,.phx-tb,.seg,.ajc-tb,.ps-chips,.p3-chips)>:is(button,a):is([aria-selected=true],[aria-pressed=true],[aria-checked=true],.on,.act,.active,.sel,.cur){background:rgba(255,255,255,.09)!important;color:#f2f2f4!important}
${P} :is(.aj-wk,.plan-days,.sn-days)>*{border-radius:16px!important}
${P} input[type=checkbox],${P} input[type=radio]{accent-color:#36e28a}
${P} :is(button,a).btn:not(.ghost){border-radius:99px!important}
${P} .btn.ghost{background:transparent!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:99px!important}
${P} input:not([type=checkbox]):not([type=radio]),${P} textarea,${P} select{background:rgba(255,255,255,.03)!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:14px!important;font-weight:300!important}
${P} .brf-sh{background:linear-gradient(180deg,#111114,#08080a)!important;border-top:1px solid rgba(255,255,255,.07)!important}
${P} .nav-bk{background:rgba(5,5,6,.85)!important}
@keyframes prIn{from{opacity:0}to{opacity:1}}
${P} .pr-enter{animation:prIn .26s cubic-bezier(.2,.7,.2,1) both}
${P} nav.tabs{background:rgba(5,5,6,.82)!important;-webkit-backdrop-filter:blur(18px)!important;backdrop-filter:blur(18px)!important;border-top:1px solid rgba(255,255,255,.06)!important}
${P} nav.tabs>button{font-family:${MONO}!important;font-weight:300!important;font-size:.56rem!important;letter-spacing:.12em!important;text-transform:uppercase}
${P} nav.tabs>button svg{stroke-width:1.4!important}
${P} .card,${P} .box{border-color:rgba(255,255,255,.06)!important}
`;
if(!document.getElementById('um-pr-css')){ const s=document.createElement('style'); s.id='um-pr-css'; s.textContent=css; document.head.appendChild(s); }

/* ---- Premium sur toute l'app : on relit toutes les feuilles de style et on allège les graisses, on passe les sur-titres en chasse fixe, on habille les cartes ---- */
const GREEN=['#36e28a','rgb(54, 226, 138)'], CARD=['#141416','rgb(20, 20, 22)'], BOX=['#1a1b1f','rgb(26, 27, 31)'], BG=['#08080a','rgb(8, 8, 10)'];
function rem(v){ v=String(v||'').trim(); const n=parseFloat(v); if(isNaN(n)) return null; if(v.endsWith('px')) return n/16; if(v.endsWith('rem')||v.endsWith('em')) return n; return null; }
function splitSel(x){ const o=[]; let d=0,c=''; for(const ch of x){ if(ch==='('||ch==='[') d++; else if(ch===')'||ch===']') d--; if(ch===','&&!d){ o.push(c); c=''; } else c+=ch; } o.push(c); return o; }
function pre(sel){ return splitSel(sel).map(x=>{ x=x.trim(); const m=x.match(/^(:root|html)(?![\w-])/); return m?P+x.slice(m[1].length):P+' '+x; }).join(','); }
function walkPr(list){ let o=''; for(const r of list){
  if(r.type===1){ const sel=r.selectorText||''; if(/header|data-skin|data-mode|::?-webkit|::?placeholder/.test(sel)) continue; const st=r.style; let dec='';
    const imp=p=>st.getPropertyPriority(p)?' !important':'';
    const fw=parseInt(st.getPropertyValue('font-weight'),10), fs=rem(st.getPropertyValue('font-size'));
    if(!isNaN(fw)&&fw>=400){ const w=fs!=null&&fs>=1.6?200:300; dec+=`font-weight:${w}!important;`; if(fs!=null&&fs>=1.3) dec+=`letter-spacing:-.02em${imp('letter-spacing')};`; }
    if(/Inter Tight/i.test(st.getPropertyValue('font-family'))) dec+=`font-family:Inter,sans-serif${imp('font-family')};`;
    if(st.getPropertyValue('text-transform')==='uppercase'&&(fs==null||fs<1)) dec+=`font-family:${MONO}!important;font-weight:300!important;letter-spacing:.2em!important;`;
    const bgc=(st.getPropertyValue('background-color')||st.getPropertyValue('background')||'').trim().toLowerCase();
    if(GREEN.includes(bgc)) dec+='background:linear-gradient(180deg,#5fe8a5,#1fbf73)!important;box-shadow:0 4px 18px rgba(54,226,138,.28);';
    else if(CARD.includes(bgc)) dec+='background:linear-gradient(180deg,#111114,#0b0b0e)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06);';
    else if(BOX.includes(bgc)) dec+='background:linear-gradient(180deg,#16161a,#101013)!important;';
    else if(BG.includes(bgc)) dec+='background:#050506!important;';
    if(dec) o+=pre(sel)+'{'+dec+'}\n'; }
  else if(r.type===4){ const i=walkPr(r.cssRules); if(i) o+=`@media ${r.media.mediaText}{${i}}\n`; }
  else if(r.type===12){ const i=walkPr(r.cssRules); if(i) o+=`@supports ${r.conditionText}{${i}}\n`; } }
  return o; }
let prSheet=null, prT=0;
function buildPr(){ let css='';
  for(const sh of Array.from(document.styleSheets)){ const id=sh.ownerNode&&sh.ownerNode.id; if(id==='um-light'||id==='um-pr-gen'||id==='um-pr-css') continue; try{ css+=walkPr(sh.cssRules); }catch(e){} }
  css+=`${P} [style*="font-weight:800"],${P} [style*="font-weight:700"],${P} [style*="font-weight: 800"],${P} [style*="font-weight: 700"]{font-weight:300!important}\n`;
  if(!prSheet){ prSheet=document.createElement('style'); prSheet.id='um-pr-gen'; }
  const ref=document.getElementById('um-pr-css'); if(ref) ref.before(prSheet); else document.head.appendChild(prSheet);
  prSheet.textContent=css; }
new MutationObserver(ms=>{ for(const m of ms) for(const n of m.addedNodes){ if((n.tagName==='STYLE'||n.tagName==='LINK')&&!/^um-pr/.test(n.id||'')&&n.id!=='um-light'){ clearTimeout(prT); prT=setTimeout(buildPr,180); return; } } }).observe(document.head,{childList:true});
buildPr(); if(document.readyState!=='complete') window.addEventListener('load',buildPr);

/* Couleurs des paliers : du foncé au clair */
const G={'#b3263e':['#8f1d32','#ff6a6a'],'#ff7a3d':['#c4421c','#ffb36b'],'#f5c542':['#c98a12','#ffe28a'],'#9fe06a':['#6aa833','#e2f78a'],'#36e28a':['#13945a','#7dffbf']};
const OFF='#2c2d33';
const norm=c=>String(c||'').trim().toLowerCase();
function glowFor(score){ return score==null?'rgba(120,120,130,.10)':score>=75?'rgba(54,226,138,.14)':score>=55?'rgba(245,197,66,.14)':score>=35?'rgba(255,122,61,.15)':'rgba(179,38,62,.16)'; }

function lux(svg){
  if(!on()||svg.dataset.pr==='1') return; svg.dataset.pr='1';
  const NS='http://www.w3.org/2000/svg';
  /* Halo : couleurs des paliers allumés, la plus présente d'abord */
  const cnt={}; svg.querySelectorAll('rect,path').forEach(el=>{ const v=norm(el.getAttribute('fill')); if(G[v]) cnt[v]=(cnt[v]||0)+1; });
  const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);
  const c1=top[0]?G[top[0]][1]:'#8d8e96', c2=top[1]?G[top[1]][1]:(top[0]?G[top[0]][0]:'#55565c'); svg.dataset.halo=c1;
  let defs='<filter id="prGlow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="320" height="320"><feGaussianBlur stdDeviation="3.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
    '<filter id="prSoft" filterUnits="userSpaceOnUse" x="-120" y="-100" width="460" height="480"><feGaussianBlur stdDeviation="16"/></filter>'+
    `<radialGradient id="prH1" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${c1}" stop-opacity=".55"/><stop offset=".45" stop-color="${c1}" stop-opacity=".2"/><stop offset=".8" stop-color="${c1}" stop-opacity=".04"/><stop offset="1" stop-color="${c1}" stop-opacity="0"/></radialGradient>`+
    `<radialGradient id="prH2" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${c2}" stop-opacity=".45"/><stop offset=".5" stop-color="${c2}" stop-opacity=".12"/><stop offset=".8" stop-color="${c2}" stop-opacity=".03"/><stop offset="1" stop-color="${c2}" stop-opacity="0"/></radialGradient>`+
    '<radialGradient id="prCore" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#08080a" stop-opacity=".85"/><stop offset=".7" stop-color="#08080a" stop-opacity=".35"/><stop offset="1" stop-color="#08080a" stop-opacity="0"/></radialGradient>'+
    '<radialGradient id="prSheen" cx="36%" cy="24%" r="46%"><stop offset="0" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>';
  Object.entries(G).forEach(([k,v],i)=>{ defs+=`<linearGradient id="prG${i}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${v[0]}"/><stop offset="1" stop-color="${v[1]}"/></linearGradient>`; });
  const d=document.createElementNS(NS,'defs'); d.innerHTML=defs; svg.prepend(d);
  const orb=document.createElementNS(NS,'g'); orb.setAttribute('class','prHalo');
  orb.innerHTML='<g class="prHaloBr"><g class="prHaloSpin" style="transform-box:view-box;transform-origin:110px 135px" filter="url(#prSoft)"><ellipse cx="92" cy="128" rx="92" ry="88" fill="url(#prH1)"/><ellipse cx="132" cy="146" rx="80" ry="76" fill="url(#prH2)"/></g></g><ellipse cx="110" cy="135" rx="62" ry="60" fill="url(#prCore)"/>'; d.after(orb);
  /* Fond d'origine (disque sombre) : on l'efface pour ne garder que la lumière */
  svg.querySelectorAll('circle,ellipse').forEach(el=>{ if(el.closest('.prHalo')) return; const f=norm(el.getAttribute('fill')); if(!f||f==='none'||f.startsWith('url')||G[f]) return; const r=+(el.getAttribute('r')||el.getAttribute('rx')||0); if(r>=50) el.setAttribute('fill-opacity','0'); });
  svg.style.overflow='visible';
  const keys=Object.keys(G);
  svg.querySelectorAll('rect,path').forEach(el=>{
    ['fill','stroke'].forEach(a=>{ const v=norm(el.getAttribute(a)); if(!v||v==='none') return;
      const i=keys.indexOf(v);
      if(i>=0){ el.setAttribute(a,`url(#prG${i})`); el.setAttribute('filter','url(#prGlow)'); }
      else if(v===OFF){ el.setAttribute(a,'rgba(255,255,255,.07)'); } }); });
  svg.querySelectorAll('text').forEach(t=>{ t.setAttribute('font-family',MONO); t.setAttribute('font-weight','300'); t.setAttribute('fill','#8d8e96'); });
  const card=svg.closest('.umd-phi'); if(card){ const n=card.querySelector('.umd-phN>b'); const sc=n?parseInt(n.textContent,10):NaN; card.style.setProperty('--umPhiGlow',top[0]?c1+'2e':glowFor(isNaN(sc)?null:sc)); }
}
function lam(){ if(!on()) return; document.querySelectorAll('.umd-lam i b:not([data-pr])').forEach(b=>{ b.dataset.pr='1'; const c=norm(b.style.background||b.style.backgroundColor); const hex=Object.keys(G).find(k=>{ const h=k.slice(1); const rgb=`rgb(${parseInt(h.slice(0,2),16)}, ${parseInt(h.slice(2,4),16)}, ${parseInt(h.slice(4,6),16)})`; return c===k||c===rgb; }); if(hex){ const g=G[hex]; b.style.background=`linear-gradient(90deg,${g[0]},${g[1]})`; b.style.setProperty('--g2',g[1]+'66'); } }); }
function brand(){ const MODE=/^(en duo|duo|discret|guidé|guide)$/i;
  document.querySelectorAll('header.head h1, header.head h1 *').forEach(e=>{ if(e.closest('.um-modep')||MODE.test((e.textContent||'').trim())){ if(on()&&!e.dataset.prm){ e.dataset.prm='1'; e.style.setProperty('font-family',MONO,'important'); e.style.setProperty('font-weight','300','important'); e.style.setProperty('letter-spacing','.2em','important'); } else if(!on()&&e.dataset.prm){ delete e.dataset.prm; ['font-family','font-weight','letter-spacing'].forEach(k=>e.style.removeProperty(k)); } return; } if(on()){ if(!e.dataset.prb){ e.dataset.prb='1'; e.style.setProperty('font-weight','800','important'); e.style.setProperty('font-family','"Inter Tight",Inter,sans-serif','important'); e.style.setProperty('letter-spacing','-.04em','important'); } } else if(e.dataset.prb){ delete e.dataset.prb; e.style.removeProperty('font-weight'); e.style.removeProperty('font-family'); e.style.removeProperty('letter-spacing'); } }); }
function scan(){ brand(); if(!on()) return; document.querySelectorAll('svg.umd-phS').forEach(lux); lam(); }

/* Réglage Classique / Premium dans les paramètres */
function paint(){ const p=pref(); document.querySelectorAll('[data-umsk]').forEach(b=>{ const o=b.dataset.umsk===p; b.classList.toggle('on',o); b.setAttribute('aria-checked',o); });
  document.querySelectorAll('.um-sk-h').forEach(h=>h.textContent=p==='premium'?'Typo fine, dégradés et lumière. En mode sombre.':'Le style d\'origine de céro⁺.'); }
function ui(){ document.querySelectorAll('.st-sh').forEach(sh=>{ if(sh.querySelector('.um-skw')) return; const w=document.createElement('div'); w.className='um-thw um-skw';
  w.innerHTML='<div class="eyebrow">Style</div><div class="um-th" role="radiogroup" aria-label="Style" style="grid-template-columns:repeat(2,1fr)">'+[['classic','Classique'],['premium','Premium']].map(([v,l])=>`<button type="button" role="radio" data-umsk="${v}">${l}</button>`).join('')+'</div><small class="um-th-h um-sk-h"></small>';
  const th=sh.querySelector('.um-thw:not(.um-skw)'); if(th) th.after(w); else { const sw=sh.querySelector('.st-sw'); if(sw) sw.after(w); else sh.appendChild(w); } }); paint(); }
function apply(){ R.dataset.skin=pref(); if(on()){ document.querySelectorAll('.umd').forEach(e=>{ e.dataset.h=''; }); } paint(); }
function set(p){ try{ localStorage.setItem(K,p); }catch(e){} apply();
  if(p!=='premium'){ const el=document.querySelector('#view>.umd'); if(el) el.dataset.h=''; }
  window.dispatchEvent(new Event('resize')); setTimeout(scan,60); setTimeout(fit,80); }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-umsk]'); if(!b) return; e.stopPropagation(); e.preventDefault(); set(b.dataset.umsk); },true);

let q=0; const run=()=>{ if(q) return; q=requestAnimationFrame(()=>{ q=0; scan(); ui(); }); };
new MutationObserver(run).observe(R,{childList:true,subtree:true});

/* ---- Un écran = une page : on mesure ce qui dépasse vraiment sous la barre du bas, et on le résorbe ---- */
let fz=1, probe=null;
function VH(){ const vv=window.visualViewport?visualViewport.height:innerHeight; return Math.min(innerHeight,vv||innerHeight); }
function navInfo(){ const nav=document.querySelector('nav.tabs'); if(!nav) return null; const r=nav.getBoundingClientRect(); return {r,fixed:/fixed|sticky/.test(getComputedStyle(nav).position)}; }
function contentBottom(v){ let mb=v.getBoundingClientRect().top; for(const c of v.children){ if(c===probe) continue; const r=c.getBoundingClientRect(); if(r.height&&r.bottom>mb) mb=r.bottom; } return mb; }
function overflow(v){ const n=navInfo(), vh=VH(); if(!n) return contentBottom(v)-vh; return n.fixed? contentBottom(v)-(Math.min(n.r.top,vh-n.r.height)-6) : n.r.bottom-vh; }
function resetSZ(v){ v.querySelectorAll('[data-prz]').forEach(e=>{ delete e.dataset.prz; e.style.removeProperty('zoom'); e.style.removeProperty('width'); e.style.removeProperty('box-sizing'); e.style.removeProperty('max-width'); }); }
function zoomScrollers(v){ const vh=VH(); v.querySelectorAll('*').forEach(el=>{ if(el.closest('[data-prz]')) return; if(el.clientHeight<vh*.3) return; const cs=getComputedStyle(el); if(!/(auto|scroll)/.test(cs.overflowY)) return; const over=el.scrollHeight-el.clientHeight; if(over<=4) return; const r=el.clientHeight/el.scrollHeight; if(r<.72) return; const z=Math.floor(r*1000)/1000; [...el.children].forEach(c=>{ const w=c.getBoundingClientRect().width; c.dataset.prz='1'; c.style.setProperty('box-sizing','border-box'); c.style.setProperty('max-width','none'); c.style.setProperty('width',(w/z)+'px'); c.style.setProperty('zoom',z); }); }); }
function resetTrim(v){ v.querySelectorAll('[data-prh]').forEach(e=>{ delete e.dataset.prh; e.style.removeProperty('height'); e.style.removeProperty('max-height'); e.style.removeProperty('min-height'); }); if(v.dataset.prh){ delete v.dataset.prh; v.style.removeProperty('height'); v.style.removeProperty('max-height'); v.style.removeProperty('min-height'); } }
function clearZ(v){ v.style.zoom=''; v.style.width=''; v.style.boxSizing=''; v.style.maxWidth=''; fz=1; }
function trim(el,by){ const h=el.getBoundingClientRect().height-by; el.dataset.prh='1'; el.style.setProperty('height',Math.max(0,Math.floor(h))+'px','important'); el.style.setProperty('max-height',Math.max(0,Math.floor(h))+'px','important'); el.style.setProperty('min-height','0','important'); }
/* Règle validée le 03/12 : écrans « coup d'œil » sur une page, écrans de détail qui défilent */
function screenMode(){ if(document.body.classList.contains('umd-on')) return 'fit';
  const sel=document.querySelector('nav.tabs [aria-selected=true]'), id=sel?sel.id:'';
  if(id==='t-coach') return 'scroll';
  if(id==='t-retro'){ let g=false; try{ g=typeof PL!=='undefined'&&!!PL.global; }catch(e){} return g?'fit':'scroll'; }
  return 'fit'; }
function fitAll(){ const v=document.getElementById('view'); if(!v) return;
  const home=document.body.classList.contains('umd-on'), u=home?v.querySelector(':scope>.umd'):null;
  resetTrim(v); resetSZ(v); clearZ(v);
  if(!on()||document.getElementById('coIn')||document.querySelector('.brf-lock')) return;
  if(u) return;
  if(screenMode()==='scroll') return;
  let o=overflow(v); if(o<=2){ zoomScrollers(v); return; }
  const vh=VH(), cands=[...v.querySelectorAll('*')].filter(e=>{ if(e.offsetHeight<vh*.35||!e.children.length) return false; const t=e.tagName; if(t==='svg'||t==='CANVAS'||t==='IMG') return false; return !/(auto|scroll)/.test(getComputedStyle(e).overflowY); });
  for(const el of cands.slice(0,12)){ trim(el,o); const o2=overflow(v); if(o2<o-1){ o=o2; if(o<=2) return; } else { delete el.dataset.prh; el.style.removeProperty('height'); el.style.removeProperty('max-height'); el.style.removeProperty('min-height'); } }
  if(o>2){ const H=v.offsetHeight, r=(H-o-4)/H; if(r>=.72&&r<1){ const w=v.getBoundingClientRect().width, z=Math.floor(r*1000)/1000; v.style.boxSizing='border-box'; v.style.maxWidth='none'; v.style.width=(w/z)+'px'; v.style.zoom=z; fz=z; } } }
function liftFloating(){ document.querySelectorAll('[data-prlift]').forEach(e=>{ delete e.dataset.prlift; e.style.removeProperty('transform'); });
  if(!on()) return; const n=navInfo(); if(!n) return; const vh=VH(), navTop=Math.min(n.r.top,vh-n.r.height), nav=document.querySelector('nav.tabs');
  const pool=[...document.body.children, ...document.querySelectorAll('#view *')];
  for(const e of pool){ if(e===nav||e===probe||nav.contains(e)||e.contains(nav)) continue; const cs=getComputedStyle(e); if(!/fixed|sticky/.test(cs.position)) continue;
    const r=e.getBoundingClientRect(); if(!r.height||r.height>vh*.3||r.top>=navTop||r.bottom<=navTop-2) continue;
    e.dataset.prlift='1'; e.style.setProperty('transform','translateY('+(-Math.ceil(r.bottom-navTop+8))+'px)','important'); } }
function padEnd(){ const v=document.getElementById('view'); if(!v) return; v.style.removeProperty('padding-bottom'); if(!on()||document.body.classList.contains('umd-on')) return; const n=navInfo(); if(!n||!n.fixed) return; const se=document.scrollingElement||document.documentElement; if(se.scrollHeight<=innerHeight+2) return; const pb=parseFloat(getComputedStyle(v).paddingBottom)||0, need=n.r.height+20; if(pb<need) v.style.setProperty('padding-bottom',need+'px','important'); }
function fit(){ fitAll(); try{ padEnd(); liftFloating(); }catch(e){} }
setInterval(()=>{ try{ fit(); }catch(e){} },2000);
try{ document.fonts&&document.fonts.ready.then(fit); }catch(e){}
let navAt=0;
document.addEventListener('click',e=>{ if(e.target.closest&&e.target.closest('nav.tabs [role=tab], nav.tabs button, .ps-chips button, .p3-chips button, .bio-seg button, .pgx-tb button')) navAt=Date.now(); },true);
function enter(v){ if(!on()||Date.now()-navAt>700) return; navAt=0; const t=v.querySelector(':scope>.umd')||v; t.classList.remove('pr-enter'); void t.offsetWidth; t.classList.add('pr-enter'); setTimeout(()=>t.classList.remove('pr-enter'),400); }
(function hookFit(){ const v=document.getElementById('view'); if(!v){ setTimeout(hookFit,300); return; }
  new MutationObserver(()=>{ fit(); enter(v); }).observe(v,{childList:true,subtree:true,characterData:true});
  window.addEventListener('resize',()=>requestAnimationFrame(fit)); fit(); })();
apply(); run();
[300,1200,3000].forEach(t=>setTimeout(()=>window.dispatchEvent(new Event('resize')),t));
try{ document.fonts&&document.fonts.ready.then(()=>window.dispatchEvent(new Event('resize'))); }catch(e){}
window.umSkin=set;
})();
