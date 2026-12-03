(function(){
/* ===== Sport et contexte de séance : course tapis / extérieur, natation (bassin), etc. ===== */
const LS='um-sx', LSC='um-sx-cfg';
const SPORTS=[['course','Course'],['force','Force'],['nat','Natation'],['velo','Vélo'],['ergo','Ergos'],['hyrox','Hyrox'],['mob','Mobilité'],['autre','Autre']];
const OPT={
  course:{lieu:['Tapis','Extérieur']},
  tapis:{incl:['0 %','0,5 %','1 %','1,5 %','2 %','3 %+']},
  ext:{surf:['Route','Piste','Trail','Mixte'],deniv:['Plat','Vallonné','Côtes'],vent:['Calme','Modéré','Fort']},
  nat:{bassin:['25 m','50 m','25 yd','Eau libre'],nage:['Crawl','Brasse','Dos','Papillon','4 nages'],mat:['Pull-buoy','Plaquettes','Palmes','Tuba']},
  velo:{lieu:['Home trainer','Route','VTT']},
  ergo:{mach:['Rameur','SkiErg','BikeErg','Sled']},
  force:{lieu:['Salle','Maison','Extérieur']},
  hyrox:{lieu:['Salle','Box Hyrox']}
};
const LAB={lieu:'Où',incl:'Inclinaison',surf:'Surface',deniv:'Dénivelé',vent:'Vent',bassin:'Bassin',nage:'Nage',mat:'Matériel',mach:'Machines'};
const MULTI={nage:1,mat:1,mach:1};
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rd=k=>{ try{ return JSON.parse(localStorage.getItem(k)||'{}'); }catch(e){ return {}; } };
const wr=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };

/* ---- Jour affiché dans le Plan ---- */
function cur(){ try{ const w=PL.w, d=PL.d; if(w==null||d==null) return null; const dt=rpDate(w,d); const x=(RETRO.weeks[w]||{}).d?RETRO.weeks[w].d[d]:null; return {key:iso(dt),y:x&&x.y||'',t:x&&x.t||''}; }catch(e){ return null; } }
function guess(y,t){ const s=String(t||'').toLowerCase();
  if(/nata|piscine|nage/.test(s)) return {sports:['nat'],nat:{}};
  if(/v[ée]lo|home ?trainer/.test(s)) return {sports:['velo'],velo:{}};
  if(y==='off'||!y) return null;
  if(y==='force'||y==='puis') return {sports:['force'],force:{}};
  if(y==='hyb') return {sports:['hyrox'],hyrox:{}};
  if(y==='mob') return {sports:['mob']};
  if(y==='ef') return {sports:['course'],course:{lieu:'Extérieur'}};
  if(/vma|seuil|allure|course/.test(y)) return {sports:['course'],course:{lieu:/dehors|ext[ée]rieur|piste/.test(s)?'Extérieur':'Tapis'}};
  return null; }
function get(key){ return rd(LS)[key]||null; }
function put(key,v){ const all=rd(LS); if(v&&v.sports&&v.sports.length) all[key]=v; else delete all[key]; wr(LS,all);
  try{ if(typeof state!=='undefined'&&state){ state.suivi=state.suivi||{}; const s=state.suivi[key]=state.suivi[key]||{}; if(all[key]){ s.ctx=all[key]; s.contexte=txt(all[key]); } else { delete s.ctx; delete s.contexte; } } }catch(e){} }

/* ---- Texte lisible (aussi lu par le chat) ---- */
function txt(v){ if(!v||!v.sports) return ''; return v.sports.map(sp=>{ const n=(SPORTS.find(x=>x[0]===sp)||[,sp])[1], o=v[sp]||{}, p=[];
  if(sp==='course'){ if(o.lieu==='Tapis'){ p.push('tapis'); if(o.incl) p.push('incl. '+o.incl); const c=cfg().corr; if(c) p.push('tapis '+(c>0?'+':'')+String(c).replace('.',',')+' %'); }
    else if(o.lieu==='Extérieur'){ p.push('extérieur'); ['surf','deniv','vent'].forEach(k=>o[k]&&p.push(o[k].toLowerCase()+(k==='vent'?' (vent)':''))); if(o.temp!=null&&o.temp!=='') p.push(o.temp+' °C'); } }
  else if(sp==='nat'){ if(o.bassin) p.push(o.bassin==='Eau libre'?'eau libre':'bassin '+o.bassin); if(o.nage&&o.nage.length) p.push(o.nage.join(', ').toLowerCase()); if(o.mat&&o.mat.length) p.push(o.mat.join(', ').toLowerCase()); }
  else { Object.keys(o).forEach(k=>{ const x=o[k]; if(Array.isArray(x)&&x.length) p.push(x.join(', ').toLowerCase()); else if(x&&!Array.isArray(x)) p.push(String(x).toLowerCase()); }); }
  return n+(p.length?' · '+p.join(' · '):''); }).join(' + '); }
function cfg(){ const c=rd(LSC); return {corr:c.corr==null?0:+c.corr}; }

/* ---- Bandeau compact dans le Plan ---- */
function bar(){ const pg=document.getElementById('pg3'); if(!pg) return; const c=cur(); if(!c) return;
  let b=document.querySelector('.sx-bar'); if(b&&b.dataset.k===c.key&&b.nextElementSibling===pg) return; if(b) b.remove();
  const v=get(c.key), g=v?null:guess(c.y,c.t); if(!v&&!g) return;
  b=document.createElement('button'); b.type='button'; b.className='sx-bar'+(v?'':' sug'); b.dataset.k=c.key; b.dataset.sxopen='1';
  b.innerHTML=`<span class="sx-ic">${ico(v?v.sports[0]:g.sports[0])}</span><span class="sx-tx"><small>${v?'Contexte':'Contexte suggéré, touche pour confirmer'}</small>${E(txt(v||g))}</span><em>›</em>`;
  pg.parentNode.insertBefore(b,pg); }
function ico(sp){ const P={course:'<path d="M13 4a2 2 0 1 0 0 .1M9 20l2-6 3 2v5M7 12l3-4 4 1 2 3 3 1"/>',nat:'<path d="M3 17c2 0 2-1.5 4.5-1.5S10 17 12 17s2-1.5 4.5-1.5S19 17 21 17M3 21c2 0 2-1.5 4.5-1.5S10 21 12 21s2-1.5 4.5-1.5S19 21 21 21M15 6a2 2 0 1 0 0 .1M6 13l5-5 3 3"/>',velo:'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9l2 7"/>',force:'<path d="M3 12h18M6 8v8M18 8v8M3 10v4M21 10v4"/>'};
  return `<svg viewBox="0 0 24 24">${P[sp]||'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'}</svg>`; }

/* ---- Feuille de réglage ---- */
let SH=null;
function open(){ const c=cur(); if(!c) return; const v=get(c.key)||guess(c.y,c.t)||{sports:[]}; SH={key:c.key,v:JSON.parse(JSON.stringify(v))}; draw(); }
function close(){ SH=null; const o=document.getElementById('sxOv'); if(o) o.remove(); document.body.classList.remove('sx-lock'); }
function chips(sp,k,list,val){ const m=MULTI[k]; return `<div class="sx-f"><span>${LAB[k]}</span><div class="sx-ch">${list.map(x=>{ const on=m?(val||[]).includes(x):val===x; return `<button type="button" class="${on?'on':''}" data-sxo="${sp}|${k}|${E(x)}">${E(x)}</button>`; }).join('')}</div></div>`; }
function block(sp){ const o=SH.v[sp]=SH.v[sp]||{}; let h='';
  if(sp==='course'){ h+=chips(sp,'lieu',OPT.course.lieu,o.lieu);
    if(o.lieu==='Tapis'){ h+=chips(sp,'incl',OPT.tapis.incl,o.incl); const cr=cfg().corr;
      h+=`<div class="sx-f"><span>Étalonnage du tapis</span><div class="sx-cal"><input type="number" inputmode="decimal" step="0.5" id="sxCorr" value="${cr||''}" placeholder="0"><i>% d'écart affiché</i></div><small class="sx-h">Positif si le tapis affiche plus vite que la réalité. Gardé pour toutes les séances.</small></div>
      <div class="sx-f"><span>Vitesse affichée → réelle</span><div class="sx-cal"><input type="number" inputmode="decimal" step="0.1" id="sxVit" placeholder="15"><i>km/h</i><b id="sxReal">${cr?'':'renseigne l’étalonnage'}</b></div></div>`; }
    if(o.lieu==='Extérieur'){ ['surf','deniv','vent'].forEach(k=>h+=chips(sp,k,OPT.ext[k],o[k]));
      h+=`<div class="sx-f"><span>Température</span><div class="sx-cal"><input type="number" inputmode="decimal" id="sxTemp" value="${o.temp!=null?E(o.temp):''}" placeholder="12"><i>°C</i></div></div>`; } }
  else if(OPT[sp]) Object.keys(OPT[sp]).forEach(k=>h+=chips(sp,k,OPT[sp][k],o[k]));
  return h; }
function draw(){ if(!SH) return; let o=document.getElementById('sxOv');
  if(!o){ o=document.createElement('div'); o.id='sxOv'; o.setAttribute('role','dialog'); o.setAttribute('aria-label','Sport et contexte'); document.body.appendChild(o); document.body.classList.add('sx-lock'); }
  const v=SH.v, d=new Date(SH.key+'T00:00:00');
  o.innerHTML=`<div class="sx-dim" data-sxx="1"></div><div class="sx-sh"><div class="sx-gr"></div>
   <div class="sx-hd"><span>${d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}</span><h4>Sport et contexte</h4></div>
   <div class="sx-f"><span>Sport${v.sports.length>1?'s':''}</span><div class="sx-ch">${SPORTS.map(([k,l])=>`<button type="button" class="${v.sports.includes(k)?'on':''}" data-sxs="${k}">${l}</button>`).join('')}</div><small class="sx-h">Plusieurs possibles, par exemple course puis force.</small></div>
   ${v.sports.map(sp=>{ const b=block(sp); return b?`<div class="sx-blk"><div class="sx-bt">${(SPORTS.find(x=>x[0]===sp)||[,sp])[1]}</div>${b}</div>`:''; }).join('')}
   <div class="sx-sum">${E(txt(v))||'Choisis au moins un sport'}</div>
   <button type="button" class="sx-ok" data-sxok="1" ${v.sports.length?'':'disabled'}>Enregistrer</button>
   ${get(SH.key)?'<button type="button" class="sx-del" data-sxdel="1">Effacer le contexte</button>':''}</div>`;
  calc(); }
function calc(){ const i=document.getElementById('sxVit'), r=document.getElementById('sxReal'); if(!i||!r) return; const c=cfg().corr, x=parseFloat(String(i.value).replace(',','.'));
  if(!c){ r.textContent='renseigne l’étalonnage'; return; } if(!x){ r.textContent=''; return; }
  const real=x/(1+c/100), pace=60/real; r.textContent='≈ '+real.toFixed(1).replace('.',',')+' km/h · '+Math.floor(pace)+':'+String(Math.round(pace%1*60)).padStart(2,'0')+'/km'; }

document.addEventListener('click',e=>{ const t=e.target.closest&&e.target.closest('[data-sxopen],[data-sxx],[data-sxs],[data-sxo],[data-sxok],[data-sxdel]'); if(!t) return;
  e.preventDefault(); e.stopPropagation();
  if(t.dataset.sxopen){ open(); return; }
  if(!SH) return;
  if(t.dataset.sxx){ close(); return; }
  if(t.dataset.sxs){ const k=t.dataset.sxs, s=SH.v.sports, i=s.indexOf(k); if(i<0) s.push(k); else s.splice(i,1); draw(); return; }
  if(t.dataset.sxo){ const [sp,k,val]=t.dataset.sxo.split('|'), o=SH.v[sp]=SH.v[sp]||{};
    if(MULTI[k]){ const a=o[k]=o[k]||[], i=a.indexOf(val); if(i<0) a.push(val); else a.splice(i,1); } else o[k]=o[k]===val?undefined:val;
    if(sp==='course'&&k==='lieu'){ ['incl','surf','deniv','vent','temp'].forEach(x=>delete o[x]); }
    draw(); return; }
  if(t.dataset.sxok){ const v=SH.v; Object.keys(v).forEach(k=>{ if(k!=='sports'&&!v.sports.includes(k)) delete v[k]; }); put(SH.key,v); close(); const b=document.querySelector('.sx-bar'); if(b) b.remove(); bar(); return; }
  if(t.dataset.sxdel){ put(SH.key,null); close(); const b=document.querySelector('.sx-bar'); if(b) b.remove(); bar(); } },true);
document.addEventListener('input',e=>{ if(!SH) return; const id=e.target&&e.target.id;
  if(id==='sxCorr'){ const c=rd(LSC); c.corr=parseFloat(String(e.target.value).replace(',','.'))||0; wr(LSC,c); calc(); const s=document.querySelector('#sxOv .sx-sum'); if(s) s.textContent=txt(SH.v); }
  else if(id==='sxVit') calc();
  else if(id==='sxTemp'){ const o=SH.v.course=SH.v.course||{}; o.temp=e.target.value===''?null:e.target.value; const s=document.querySelector('#sxOv .sx-sum'); if(s) s.textContent=txt(SH.v); } });

const css=document.createElement('style'); css.id='sx-css'; css.textContent=`
.sx-bar{width:100%;display:flex;align-items:center;gap:12px;background:var(--surface,#141416);border:1px solid var(--line,#26272c);border-radius:16px;padding:9px 12px;margin:0 0 8px;color:var(--fg,#f2f2f4);text-align:left;cursor:pointer;font:inherit}
.sx-bar.sug{border-style:dashed}
.sx-ic{width:32px;height:32px;border-radius:50%;flex:none;display:grid;place-items:center;background:var(--accent-soft,rgba(54,226,138,.12));color:var(--accent,#36e28a)}
.sx-ic svg,.sx-bar svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.sx-tx{flex:1;min-width:0;font:500 .86rem Inter,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sx-tx small{display:block;font:500 .62rem Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted,#7c7d84);margin-bottom:1px}
.sx-bar.sug small{color:var(--accent,#36e28a)}
.sx-bar em{font-style:normal;color:var(--muted,#55565c)}
#sxOv{position:fixed;inset:0;z-index:9996}
.sx-dim{position:absolute;inset:0;background:rgba(0,0,0,.55)}
.sx-sh{position:absolute;left:0;right:0;bottom:0;max-height:88vh;overflow-y:auto;-webkit-overflow-scrolling:touch;background:var(--surface,#141416);color:var(--fg,#f2f2f4);border-radius:26px 26px 0 0;padding:10px 16px calc(22px + env(safe-area-inset-bottom));animation:sxUp .25s ease}
@keyframes sxUp{from{transform:translateY(100%)}to{transform:none}}
.sx-gr{width:40px;height:4px;border-radius:4px;background:var(--line,#2c2d33);margin:0 auto 12px}
.sx-hd{text-align:center;margin-bottom:6px}.sx-hd span{font:500 .72rem Inter,sans-serif;color:var(--muted,#7c7d84)}.sx-hd h4{margin:2px 0 0;font:600 1.3rem "Inter Tight",Inter,sans-serif;letter-spacing:-.02em}
.sx-f{margin:12px 0 0}.sx-f>span{display:block;font:500 .62rem Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--muted,#7c7d84);margin-bottom:7px}
.sx-ch{display:flex;flex-wrap:wrap;gap:6px}
.sx-ch button{border:1px solid var(--line,#2c2d33);background:none;color:var(--fg,#d7d8dc);border-radius:99px;padding:8px 13px;font:500 .82rem Inter,sans-serif;cursor:pointer}
.sx-ch button.on{border-color:var(--accent,#36e28a);background:var(--accent-soft,rgba(54,226,138,.12));color:var(--accent,#36e28a)}
.sx-h{display:block;font-size:.7rem;color:var(--muted,#7c7d84);margin-top:6px;line-height:1.35}
.sx-blk{margin-top:16px;padding-top:4px;border-top:1px solid var(--line,#26272c)}
.sx-bt{font:600 1rem "Inter Tight",Inter,sans-serif;margin-top:10px}
.sx-cal{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.sx-cal input{width:90px!important;padding:9px 10px;border:1px solid var(--line,#26272c);border-radius:12px;background:var(--bg,#08080a);color:var(--fg,#f2f2f4);font:16px Inter,sans-serif}
.sx-cal i{font-style:normal;font-size:.76rem;color:var(--muted,#7c7d84)}.sx-cal b{font:500 .9rem Inter,sans-serif;color:var(--accent,#36e28a)}
.sx-sum{margin:18px 0 10px;padding:10px 12px;border-radius:14px;background:var(--bg,#0d0d10);font:500 .84rem Inter,sans-serif;color:var(--fg,#d7d8dc);line-height:1.4}
.sx-ok{width:100%;border:0;border-radius:99px;padding:14px;background:var(--accent,#36e28a);color:#06130c;font:600 .95rem Inter,sans-serif;cursor:pointer}.sx-ok[disabled]{opacity:.4}
.sx-del{width:100%;border:0;background:none;color:var(--bad,#ff5a5f);font:500 .82rem Inter,sans-serif;padding:12px;cursor:pointer}
body.sx-lock{overflow:hidden}`;
document.head.appendChild(css);

let tm=0; new MutationObserver(()=>{ clearTimeout(tm); tm=setTimeout(bar,60); }).observe(document.documentElement,{childList:true,subtree:true});
window.umSport={get,txt,open};
})();
