(function(){
function addCss(id,t){ if(document.getElementById(id)) return; const e=document.createElement('style'); e.id=id; e.textContent=t; document.head.appendChild(e); }
const hasTheme=!!document.getElementById('um-theme');
addCss('um-pgx-fix',"html:has(body.tab-pgx){height:100%;overflow:hidden!important;touch-action:auto!important}body.tab-pgx{position:fixed!important;inset:0!important;width:100%;overflow:hidden!important}body.tab-pgx,body.tab-pgx *{touch-action:auto!important}body.tab-pgx .pgx-v{overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;max-height:none!important}");
addCss('umd-css',"\nbody.umd-on #view>*:not(.umd){display:none!important}body.umd-on #status{display:none!important}\nhtml:has(body.umd-on){overflow:hidden!important;height:100%}body.umd-on{overflow:hidden!important;overscroll-behavior:none}body.umd-on .wrap{padding-bottom:0!important}\n.umd{display:flex;flex-direction:column;gap:7px;padding:0;box-sizing:border-box;height:calc(100dvh - var(--umdTop,170px) - var(--umdBot,90px));overflow:hidden;touch-action:none}\n.umd-eb{font:700 .58rem Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#7c7d84}\n.umd-top{display:flex;align-items:center;gap:12px;flex:none}\n.umd-big{font:800 2.6rem/1 \"Inter Tight\",Inter,sans-serif;letter-spacing:-.05em;font-variant-numeric:tabular-nums}\n.umd-ph{flex:1;min-width:0;font:500 .8rem/1.35 Inter,sans-serif;color:#9a9ba2}.umd-ph .umd-eb{display:block;margin-bottom:2px}\n.umd-c{background:#141416;border-radius:16px;padding:10px 12px;flex:none}\n.umd-s{display:flex;align-items:center;gap:10px}.umd-bar{width:4px;align-self:stretch;border-radius:3px;flex:none}\n.umd-s>div:nth-child(2){flex:1;min-width:0}.umd-l{display:block;font:500 .66rem Inter,sans-serif;color:#7c7d84}\n.umd-t{display:block;font:750 .98rem/1.2 \"Inter Tight\",Inter,sans-serif;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.umd-sr{text-align:right;font:500 .66rem/1.5 Inter,sans-serif;color:#7c7d84;flex:none}\n.umd-s.done{background:rgba(54,226,138,.1)}.umd-s.done .umd-l{color:var(--accent,#36e28a)}.umd-s.half .umd-l{color:#f5c542}\n.umd-rd{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;padding:8px 6px 8px}\n.umd-rd .umd-eb{padding-left:6px}.umd-rd>div{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}.umd-rd svg{width:100%;height:100%;max-height:100%}\n.umd-rd p{margin:0;text-align:center;font-size:.68rem;color:#9a9ba2;flex:none}\n.umd-ph3{display:flex;justify-content:space-between;align-items:baseline}.umd-ph3 b{font:800 1.25rem \"Inter Tight\",Inter,sans-serif;letter-spacing:-.02em}.umd-ph3 b small{font:500 .64rem Inter,sans-serif;color:#7c7d84;margin-left:4px;letter-spacing:0}.umd-ph3 em{font-style:normal;font:600 .66rem Inter,sans-serif}\n.umd-bars{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:50px;margin-top:4px}\n.umd-bars div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;height:100%}.umd-bars span{font:600 .56rem Inter,sans-serif;color:#7c7d84}.umd-bars i{display:block;width:100%;border-radius:4px;background:#26272c;min-height:3px}\n.umd-bars .t span{color:var(--accent,#36e28a)}.umd-bars .t i{background:var(--accent,#36e28a)}\n.umd-days{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:3px;font:600 .56rem Inter,sans-serif;color:#55565c;text-align:center}.umd-days .t{color:#f2f2f4}\n.umd-ln{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:.74rem;padding:8px 12px}.umd-ln b{font:700 .86rem \"Inter Tight\",Inter,sans-serif}.umd-ln small{color:#7c7d84;font-size:.66rem;text-align:right;line-height:1.35}\nnav.tabs{display:flex!important;flex-wrap:nowrap!important}\nnav.tabs>button{flex:1 1 0!important;min-width:0!important;white-space:nowrap}\nnav.tabs>#t-ext{order:1!important}nav.tabs>#t-auj{order:2!important}nav.tabs>.umh-tab{order:3!important}nav.tabs>#t-retro{order:4!important}nav.tabs>#t-coach{order:5!important}nav.tabs>#t-progres{order:6!important}\nnav.tabs .umh-tab[aria-selected=true]{color:var(--accent)!important}\n\n.umd-n{display:block;font-size:.7rem;color:#9a9ba2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}\n.umd-s{padding:12px 12px}.umd-t{font-size:1.1rem}\n.umd-p2{flex:none;display:flex;flex-direction:column;align-items:center;padding-left:10px;border-left:1px solid #1f2025}.umd-p2 b{font:800 1.5rem/1 \"Inter Tight\",Inter,sans-serif;letter-spacing:-.03em}.umd-p2 small{font:600 .56rem Inter,sans-serif;color:#7c7d84;margin-top:3px;white-space:nowrap}\n.umd-mo{display:flex;align-items:center;gap:8px}.umd-moL{flex:1;min-width:0}.umd-moL>b{display:block;font:800 2.2rem/1.05 \"Inter Tight\",Inter,sans-serif;letter-spacing:-.04em;margin-top:2px}.umd-moL>small{display:block;font-size:.64rem;color:#7c7d84;margin-bottom:6px}\n.umd-moL ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:2px 10px}.umd-moL li{display:flex;justify-content:space-between;font-size:.66rem;color:#9a9ba2}.umd-moL li em{font-style:normal;font-weight:700;color:#d7d8dc}.umd-moL li.lo,.umd-moL li.lo em{color:#f5c542}\n.umd-moR{flex:none;width:112px;height:112px}.umd-moR svg{width:100%;height:100%;display:block}.umd-moR polygon[fill-opacity]{fill-opacity:.12}\n.umd-phi{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}.umd-phi .umd-bars{flex:1;height:auto;min-height:40px}.umd-bars div{height:100%}.umd-bars i{max-height:calc(100% - 14px)}\n.umd-ev{display:flex;flex-direction:column;gap:3px}.umd-ev>div{display:flex;justify-content:space-between;font-size:.74rem;color:#d7d8dc}.umd-ev b{font:700 .78rem \"Inter Tight\",Inter,sans-serif;color:#f2f2f4;white-space:nowrap;margin-left:8px}\n\n.umd [data-umgo]{cursor:pointer;-webkit-tap-highlight-color:transparent}.umd [data-umgo]:active{opacity:.7}.umd-s [data-umgo=\"plan\"]{flex:1;min-width:0}\n#umdMot .brf-sh svg{width:100%;height:auto;max-height:46vh}\n\nnav.tabs>#t-progres{display:none!important}\n.bio-seg:has(>:nth-child(4)){display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:2px!important}.bio-seg:has(>:nth-child(4))>button{font-size:.74rem!important;padding:0 2px!important;white-space:nowrap!important;min-width:0!important;overflow:hidden;text-overflow:ellipsis;letter-spacing:-.01em}\n\n");
if(!hasTheme){ addCss('um-th-css',"\n.um-thw{margin:0 0 14px}.um-thw .eyebrow{display:block;margin:6px 0 8px}\n.um-th{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;background:#1a1b1f;border:1px solid #26272c;border-radius:99px;padding:3px}\n.um-th button{border:0;background:none;color:#9a9ba2;font:600 .82rem Inter,sans-serif;padding:9px 0;border-radius:99px;cursor:pointer}\n.um-th button.on{background:#26272c;color:#f2f2f4}\n.um-th-h{display:block;text-align:center;font-size:.7rem;color:#7c7d84;margin-top:6px}\n"); addCss('um-head-css',"\nheader.head .count>[data-cxopen]{display:none!important}\nheader.head{flex-wrap:nowrap!important}header.head>div:first-child{min-width:0}\n.um-cxr em{font-style:normal;font:700 .7rem Inter,sans-serif;color:#7c7d84;white-space:nowrap}.um-cxr em.ok{color:#36e28a}.um-cxr em.ko{color:#ff9a3d}\n.um-cxw{margin:0 0 14px}\n");

(function(){
const K='um-theme',R=document.documentElement,mq=matchMedia('(prefers-color-scheme: light)');
let sheet=null,tm=0;
const RX=/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g;
function pref(){ try{ return localStorage.getItem(K)||'auto'; }catch(e){ return 'auto'; } }
function prs(s){ s=s.trim(); let r,g,b,a=1;
  if(s[0]==='#'){ let h=s.slice(1); if(h.length<=4) h=h.split('').map(x=>x+x).join(''); r=parseInt(h.slice(0,2),16); g=parseInt(h.slice(2,4),16); b=parseInt(h.slice(4,6),16); if(h.length===8) a=parseInt(h.slice(6,8),16)/255; }
  else { const n=s.slice(s.indexOf('(')+1,-1).split(/[\s,\/]+/).filter(Boolean); r=+n[0]; g=+n[1]; b=+n[2]; if(n[3]!=null) a=n[3].endsWith('%')?parseFloat(n[3])/100:+n[3]; }
  return [r,g,b,a].some(isNaN)?null:{r,g,b,a}; }
function out(r,g,b,a){ const c=v=>Math.max(0,Math.min(255,Math.round(v))); return a<1?`rgba(${c(r)},${c(g)},${c(b)},${+a.toFixed(3)})`:'#'+[r,g,b].map(v=>c(v).toString(16).padStart(2,'0')).join(''); }
function gray(l,a){ const v=Math.max(0,Math.min(1,l))*255; return out(v,v,v+3,a); }
function map(s,k){ const c=prs(s); if(!c) return s; const {r,g,b,a}=c,R_=r/255,G=g/255,B=b/255,mx=Math.max(R_,G,B),mn=Math.min(R_,G,B),l=(mx+mn)/2,d=mx-mn,sat=d===0?0:d/(1-Math.abs(2*l-1));
  if(sat>.3&&d>.12){ let h=mx===R_?((G-B)/d)%6:mx===G?(B-R_)/d+2:(R_-G)/d+4; h=(h*60+360)%360;
    if(h>125&&h<175&&l>.4) return out(16,163,90,a);
    if(k==='fg'&&l>.55) return out(r*.72,g*.72,b*.72,a); return s; }
  if(a<1){ if(l>.5) return out(0,0,0,Math.min(1,a*.7)); if(k==='shadow') return out(r,g,b,a*.35); if(mx<.1&&a>.6) return gray(.957,a); return s; }
  if(k==='fg') return gray(Math.max(.07,Math.min(.72,1-l)),1);
  if(k==='shadow') return l<.5?gray(Math.min(.97,1-(l-.06)*1.2),1):gray(Math.max(.07,1-l),1);
  if(l<.05) return gray(.957,1); if(l<.1) return '#ffffff'; return gray(Math.min(.97,1-(l-.06)*1.2),1); }
function kind(p){ if(p.startsWith('--')) return /fg|muted|text|ink/.test(p)?'fg':'bg'; if(p.includes('shadow')) return 'shadow'; if(/background|border|outline/.test(p)) return 'bg'; return 'fg'; }
function split(s){ const o=[]; let d=0,c=''; for(const ch of s){ if(ch==='('||ch==='[') d++; else if(ch===')'||ch===']') d--; if(ch===','&&!d){ o.push(c); c=''; } else c+=ch; } o.push(c); return o; }
function pfx(s){ return split(s).map(x=>{ x=x.trim(); const m=x.match(/^(:root|html)(?![\w-])/); return m?m[1]+'[data-mode=light]'+x.slice(m[1].length):':root[data-mode=light] '+x; }).join(','); }
function walk(list){ let o=''; for(const r of list){
  if(r.type===1){ const st=r.style; let dec=''; for(let i=0;i<st.length;i++){ const p=st[i],v=st.getPropertyValue(p); if(!v) continue; const nv=v.replace(RX,m=>map(m,kind(p))); if(nv!==v) dec+=`${p}:${nv}${st.getPropertyPriority(p)?' !important':''};`; } if(dec) o+=pfx(r.selectorText)+'{'+dec+'}\n'; }
  else if(r.type===4){ const i=walk(r.cssRules); if(i) o+=`@media ${r.media.mediaText}{${i}}\n`; }
  else if(r.type===12){ const i=walk(r.cssRules); if(i) o+=`@supports ${r.conditionText}{${i}}\n`; } }
  return o; }
function build(){ let css=':root[data-mode=light]{color-scheme:light!important}\n';
  for(const s of Array.from(document.styleSheets)){ if(s.ownerNode&&s.ownerNode.id==='um-light') continue; try{ css+=walk(s.cssRules); }catch(e){} }
  if(!sheet){ sheet=document.createElement('style'); sheet.id='um-light'; document.head.appendChild(sheet); }
  sheet.textContent=css; }
const AT=['fill','stroke','stop-color'];
function inl(el,light){
  if(el.hasAttribute&&el.hasAttribute('style')){
    if(light){ if(el.dataset.umd==null){ const o=el.getAttribute('style'), n=o.replace(/([\w-]+)\s*:\s*([^;]+)/g,(m,p,v)=>p+':'+v.replace(RX,c=>map(c,kind(p.toLowerCase())))); if(n!==o){ el.dataset.umd=o; el.setAttribute('style',n); } } }
    else if(el.dataset.umd!=null){ el.setAttribute('style',el.dataset.umd); delete el.dataset.umd; } }
  AT.forEach((a,i)=>{ if(!el.hasAttribute||!el.hasAttribute(a)) return; const key='uma'+i;
    if(light){ if(el.dataset[key]==null){ const o=el.getAttribute(a), n=o.replace(RX,c=>map(c,'fg')); if(n!==o){ el.dataset[key]=o; el.setAttribute(a,n); } } }
    else if(el.dataset[key]!=null){ el.setAttribute(a,el.dataset[key]); delete el.dataset[key]; } }); }
function inlAll(light){ document.querySelectorAll('[style],[fill],[stroke],[stop-color]').forEach(e=>inl(e,light)); }
function paint(){ const p=pref(); document.querySelectorAll('.um-th button').forEach(b=>{ const on=b.dataset.umth===p; b.classList.toggle('on',on); b.setAttribute('aria-checked',on); });
  document.querySelectorAll('.um-th-h').forEach(h=>h.textContent=p==='auto'?'Suit le thème du téléphone':p==='light'?'Toujours clair':'Toujours sombre'); }
function apply(){ const p=pref(), m=p==='auto'?(mq.matches?'light':'dark'):p; if(m==='light') build(); R.dataset.mode=m; inlAll(m==='light');
  let tc=document.querySelector('meta[name=theme-color]'); if(!tc){ tc=document.createElement('meta'); tc.name='theme-color'; document.head.appendChild(tc); } tc.content=m==='light'?'#f4f4f6':'#08080a'; paint(); }
function set(p){ try{ localStorage.setItem(K,p); }catch(e){} apply(); }
function ui(){ document.querySelectorAll('.st-sh').forEach(sh=>{ if(sh.querySelector('.um-th')) return; const w=document.createElement('div'); w.className='um-thw';
  w.innerHTML='<div class="eyebrow">Thème</div><div class="um-th" role="radiogroup" aria-label="Thème">'+[['auto','Auto'],['light','Clair'],['dark','Sombre']].map(([v,l])=>`<button type="button" role="radio" data-umth="${v}">${l}</button>`).join('')+'</div><small class="um-th-h"></small>';
  const sw=sh.querySelector('.st-sw'); if(sw) sw.after(w); else sh.appendChild(w); if(R.dataset.mode==='light') w.querySelectorAll('[style]').forEach(e=>inl(e,true)); }); paint(); }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-umth]'); if(!b) return; e.stopPropagation(); e.preventDefault(); set(b.dataset.umth); },true);
(mq.addEventListener?mq.addEventListener('change',()=>{ if(pref()==='auto') apply(); }):mq.addListener(()=>{ if(pref()==='auto') apply(); }));
new MutationObserver(ms=>{ const light=R.dataset.mode==='light'; let st=false, sh=false;
  for(const m of ms) for(const n of m.addedNodes){ if(n.nodeType!==1) continue;
    if((n.tagName==='STYLE'||n.tagName==='LINK')&&n.id!=='um-light'){ st=true; continue; }
    if(light){ inl(n,true); n.querySelectorAll&&n.querySelectorAll('[style],[fill],[stroke],[stop-color]').forEach(e=>inl(e,true)); }
    if(n.matches&&(n.matches('.st-sh')||n.querySelector('.st-sh'))) sh=true; }
  if(sh) ui(); if(st&&light){ clearTimeout(tm); tm=setTimeout(build,150); } }).observe(R,{childList:true,subtree:true});
apply(); ui();
if(document.readyState!=='complete') window.addEventListener('load',()=>{ if(R.dataset.mode==='light') build(); });
window.umTheme=set;
})();


(function(){
const MODES=/^(en duo|duo|discret|guidé|guide)$/i;
function fixHead(){ const h=document.querySelector('header.head'); if(!h) return; const left=h.firstElementChild, h1=left&&left.querySelector('h1'); if(!h1) return;
  const leaf=Array.from(h.querySelectorAll('*')).find(e=>!e.children.length&&MODES.test((e.textContent||'').trim())); if(!leaf) return;
  let el=leaf; while(el.parentElement&&el.parentElement!==h1&&el.parentElement!==left&&el.parentElement!==h&&!el.parentElement.classList.contains('count')&&el.parentElement.textContent.trim()===leaf.textContent.trim()) el=el.parentElement;
  if(!el.classList.contains('um-modep')) el.classList.add('um-modep'); }
function cxInfo(){ const d=document.getElementById('cxDot'); return d?{n:(d.textContent||'').trim(),c:d.className}:{n:'',c:''}; }
function stRow(){ document.querySelectorAll('.st-sh').forEach(sh=>{ if(sh.querySelector('.um-cxr')) return; const w=document.createElement('div'); w.className='um-cxw';
  const i=cxInfo(); w.innerHTML='<div class="eyebrow">Connexions</div><button type="button" class="st-row um-cxr" data-umcx="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg><span>Montre, bague, capteurs<small>Synchroniser et gérer les appareils</small></span><em class="'+(i.c.includes('ko')?'ko':i.c.includes('ok')?'ok':'')+'">'+(i.n?(i.c.includes('ko')?i.n+' à voir':i.n+' actifs'):'')+'</em><b>›</b></button>';
  const first=sh.querySelector('.eyebrow'); if(first) first.before(w); else sh.prepend(w); }); }
function closeSt(){ const ov=document.getElementById('stOv'); if(!ov) return; const x=ov.querySelector('.brf-x,[data-stclose],[aria-label="Fermer"]'); if(x) x.click(); if(document.getElementById('stOv')){ ov.remove(); document.body.classList.remove('brf-lock'); } }
let back=0,cxEl=null;
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-umcx]'); if(!b) return; e.stopPropagation(); e.preventDefault(); closeSt();
  setTimeout(()=>{ const c=document.querySelector('header.head [data-cxopen]'); if(c) c.click(); },80); },true);
let q=0; function run(){ if(q) return; q=requestAnimationFrame(()=>{ q=0; stRow(); }); }
new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
let mode=null,lostAt=0;
function ovs(){ const vh=innerHeight,vw=innerWidth; return Array.from(document.querySelectorAll('body > *, [id$="Ov"], [class*="-ov"], [class*="-sh"]')).filter(e=>{ if(e.matches('nav.tabs,header,.co-in,.pl-fab,#plFab,.brf-fab,script,style,link')) return false; const cs=getComputedStyle(e); if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0) return false; const r=e.getBoundingClientRect(); return r.height>=vh*.4&&r.width>=vw*.6; }); }
const isSt=e=>e.matches('.st-sh')||!!e.querySelector('.st-sh');
setInterval(()=>{ if(mode===null&&!document.querySelector('.st-sh')) return; const O=ovs(), st=O.some(isSt), other=O.some(e=>!isSt(e));
  if(st){ mode='st'; lostAt=0; return; }
  if(mode==='st'){ if(other){ mode='sub'; return; } if(!lostAt) lostAt=Date.now(); else if(Date.now()-lostAt>700){ mode=null; lostAt=0; } return; }
  if(mode==='sub'&&!other){ mode='st'; lostAt=Date.now(); const s=document.querySelector('[data-stopen]'); if(s) s.click(); } },250);
run();
})();

}

(function(){
const D={home:true,pfTried:false};
const E=s=>(typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));
const K=()=>iso(today);
const fr=(v,d=1)=>v==null||isNaN(+v)?'–':String(Math.round(+v*Math.pow(10,d))/Math.pow(10,d)).replace('.',',');
const COL={vma:'#e8735a',seuil:'#f5e6a3',ef:'#bbd3ea',force:'#d6c7e8',allure:'#d6c7e8',puis:'#d6c7e8',hyb:'#d9f26b',course:'#d9f26b',mob:'#bbd3ea',off:'#55565c'};
const KEY=y=>/^(vma|seuil|allure|course)$/.test(y);
/* ---- Profil coureur (même calcul que l'onglet Profil de céro⁺) ---- */
const PF={busy:false};
const PF_DEF={course:'Hyrox Grand Palais',vo2:50,vit:239,cp:330,pmax:420,eff:2.1,eco:1.02,fcmax:193};
const pfPace=s=>s==null?'–':Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
const PF_AX=[{k:'vo2',l:'VO2max',f:v=>String(Math.round(v)),u:'',tip:"Garde la VMA du lundi et beaucoup de volume facile : c'est ce qui fait monter le plafond."},{k:'vit',l:'Vitesse',lo:1,f:v=>pfPace(v),u:'/km',tip:"L'allure 10 km du vendredi est le levier le plus direct sur cet axe."},{k:'cp',l:'Seuil',f:v=>String(Math.round(v)),u:' W',tip:"Au seuil du mercredi, allonge les répétitions plutôt que de les accélérer."},{k:'pmax',l:'Puiss. max',f:v=>String(Math.round(v)),u:' W',tip:"Ajoute des côtes courtes ou des 30/30 vifs une fois par semaine."}];
function pfCible(){ return {...PF_DEF,...(((state.profil||{}).cible)||{})}; }
function pfKg(){ const P=Object.values(state.poids||{}).filter(p=>p&&p.date&&p.kg).sort((a,b)=>String(b.date).localeCompare(String(a.date))); const v=P.length?parseFloat(String(P[0].kg).replace(',','.')):NaN; return isNaN(v)?80:v; }
function pfVals(){ const m=((state.profil||{}).mesures)||{}, lim=k=>iso(addDays(today,-k));
  const F=Object.values(state.foulee||{}).filter(f=>f&&f.date&&f.travail&&f.date>=lim(42)), q=F.filter(f=>f.type==='qualité'&&f.travail.w).map(f=>+f.travail.w);
  return {vo2:m.vo2??null,vit:m.vit??null,cp:m.cp??null,pmax:m.pmax??(q.length?Math.max(...q):null)}; }
function pfRadar(V,C,mini){ const cx=180,cy=118,R=72,MX=1.15, A=PF_AX.map((a,i)=>(-90+360/PF_AX.length*i)*Math.PI/180);
  const pt=(i,r)=>[cx+Math.cos(A[i])*r, cy+Math.sin(A[i])*r].map(n=>Math.round(n*10)/10).join(','), ring=f=>PF_AX.map((a,i)=>pt(i,R*f/MX)).join(' ');
  const pc=PF_AX.map(a=>{ const v=V[a.k], c=+C[a.k]; if(v==null||!c) return null; return Math.max(.08,Math.min(MX,a.lo?c/v:v/c)); });
  const have=pc.filter(x=>x!=null).length; let low=-1; pc.forEach((p,i)=>{ if(p!=null&&(low<0||p<pc[low])) low=i; });
  let g=`<polygon points="${ring(MX)}" fill="#141416" stroke="#26272c"/><polygon points="${ring(.5)}" fill="none" stroke="#1f2025"/>`;
  g+=PF_AX.map((a,i)=>{ const [x,y]=pt(i,R).split(','); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#1f2025"/>`; }).join('');
  g+=`<polygon points="${ring(1)}" fill="none" stroke="#f2f2f4" stroke-width="1.2" stroke-dasharray="4 3" opacity=".8"/>`;
  if(have>=3) g+=`<polygon points="${PF_AX.map((a,i)=>pt(i,R*(pc[i]??.08)/MX)).join(' ')}" fill="var(--accent)" fill-opacity=".2" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>`;
  pc.forEach((p,i)=>{ if(p==null) return; const [x,y]=pt(i,R*p/MX).split(','); g+=`<circle cx="${x}" cy="${y}" r="${i===low?4.5:2.6}" fill="${i===low?'#f5c542':'var(--accent)'}"/>`; });
  const LP=[[180,22,'middle'],[262,114,'start'],[180,212,'middle'],[98,114,'end']];
  if(!mini) g+=PF_AX.map((a,i)=>{ const [x,y,an]=LP[i], v=V[a.k], p=pc[i]; return `<text x="${x}" y="${y}" text-anchor="${an}" font-size="11" font-weight="600" fill="${i===low?'#f5c542':'#e6e6ea'}">${a.l}</text><text x="${x}" y="${y+13}" text-anchor="${an}" font-size="10" fill="#7c7d84">${v==null?'à mesurer':a.f(v)+a.u+' · '+Math.round(p*100)+' %'}</text>`; }).join('');
  if(mini) return {svg:`<svg viewBox="92 30 176 176" role="img" aria-label="Radar moteur">${g}</svg>`,low,pc,have};
  return {svg:`<svg viewBox="0 0 360 236" style="display:block;overflow:visible" role="img" aria-label="Radar profil coureur" preserveAspectRatio="xMidYMid meet">${g}</svg>`,low,pc,have}; }
async function pfSync(){ if(PF.busy) return; PF.busy=true; let mcp=null; try{ mcp=window.claude?await window.claude.use('mcp'):null; }catch(e){} if(!mcp){ PF.busy=false; return; }
  const call=(s,t,a)=>mcp.callTool(s,t,a,{cache:false}).catch(()=>null), k=K();
  const [co,st]=await Promise.all([call('COROS','queryFitnessAssessmentOverview',{}), call('STRYD','query_training_data',{goal:'Build a running profile radar in my training app.',resource:'cp_history',limit:3,fields:['date','critical_power_w']})]);
  const prev=((state.profil||{}).mesures)||{}, doc={...prev,date:k,maj:new Date().toISOString()}, src=[];
  if(co){ const t=mcpTxt(co), v=t.match(/VO2max:\s*([\d.]+)/), p=t.match(/10 km Prediction:\s*(?:(\d+):)?(\d+):(\d+)/); if(v){ doc.vo2=+v[1]; src.push('COROS'); } if(p) doc.vit=Math.round((((+p[1]||0)*3600)+ +p[2]*60+ +p[3])/10); }
  if(st){ const a=mcpArr(st,'items').filter(x=>x&&x.critical_power_w); if(a.length){ doc.cp=Math.round(+a[0].critical_power_w); src.push('Stryd'); } }
  doc.src=src.join(', '); state.profil={...(state.profil||{}),mesures:doc}; if(typeof db!=='undefined'&&db){ try{ await db.collection('profil').doc('mesures').set(doc); }catch(e){} }
  PF.busy=false; run(); }
(function pfDb(){ let n=0; const t=setInterval(()=>{ n++; if(typeof db!=='undefined'&&db){ clearInterval(t); try{ db.collection('profil').onSnapshot(s=>{ const o={}; s.docs.forEach(d=>{ if(d.exists) o[d.id]=d.data(); }); state.profil=o; run(); },()=>{}); }catch(e){} } else if(n>40) clearInterval(t); },500); })();
/* ---- Données du jour ---- */
function sess(key){ try{ const ix=coIdx(key); if(!ix) return null; const x=RETRO.weeks[ix[0]].d[ix[1]]; let t=''; try{ t=rpTitre(rpExpand(rpArrow(rpSteps(x.t))),x.y,x.t); }catch(e){} if(!t) t=String(x.t||'').split(' · ')[0];
  let st=''; try{ st=(rpStatus(ix[0],ix[1])||{}).s||''; }catch(e){} const doc=(state.suivi||{})[key]||{}; if(!st&&doc.statut) st=doc.statut; return {ix,x,t,st}; }catch(e){ return null; } }
function lastJ(fn){ const J=state.jours||{}, k0=K(); const ks=Object.keys(J).filter(k=>k<=k0).sort().reverse().slice(0,3); for(const k of ks){ let v=null; try{ v=fn(J[k]||{}); }catch(e){} if(v!=null) return v; } return null; }
function charge(j){ const r=(j.coros||{}).ratio; if(r==null) return null; return r<.8?['Récup','#4d9bff']:r<1?['Légère','var(--accent,#36e28a)']:r<1.3?['Modérée','#f5c542']:r<1.5?['Soutenue','#ff7a3d']:['Intense','#e0566e']; }
function events(){ const out=[]; try{ const t0=new Date(K()+'T00:00:00'); (RETRO.weeks||[]).forEach((W,w)=>{ if(!W.ev) return; const m=W.ev.match(/(\d{2})(?:-\d{2})?\/(\d{2})/); let d=0; if(m) for(let i=0;i<7;i++) if(rpDM(rpDate(w,i))===m[1]+'/'+m[2]){ d=i; break; } const dt=rpDate(w,d); if(dt>=t0) out.push({n:Math.round((dt-t0)/864e5),t:W.ev.split(' · ')[0],w,d}); }); }catch(e){} return out.sort((a,b)=>a.n-b.n); }
function weight(){ const P=Object.values(state.poids||{}).filter(p=>p&&p.date&&p.kg).map(p=>({d:String(p.date),kg:parseFloat(String(p.kg).replace(',','.'))})).filter(p=>!isNaN(p.kg)).sort((a,b)=>b.d.localeCompare(a.d));
  if(!P.length) return null; const lim=iso(addDays(new Date(P[0].d+'T00:00:00'),-6)), o=P.find(p=>p.d<=lim); let goal=77; try{ const c=fdCfg(); if(c&&c.poids) goal=+c.poids; }catch(e){} return {kg:P[0].kg,tr:o?P[0].kg-o.kg:null,goal}; }
const p3=k=>{ try{ const s=p3Day(k).score; return s==null?null:s; }catch(e){ return null; } };
const PHI_G=(()=>{ const cx=110,cy=135,rx=72,ry=62,gp=3,W=24,off=Math.acos(27/72)*180/Math.PI,sp=2*off/5;
  const arc=(t0,t1)=>{ let d=''; for(let i=0;i<=16;i++){ const t=(t0+(t1-t0)*i/16)*Math.PI/180; d+=(i?'L':'M')+(cx+rx*Math.cos(t)).toFixed(1)+' '+(cy+ry*Math.sin(t)).toFixed(1); } return d; };
  const L=[],R=[],B=[],h=42; for(let i=0;i<5;i++){ const l0=180-off+i*sp, r0=off-i*sp; L.push(arc(l0+gp,l0+sp-gp)); R.push(arc(r0-gp,r0-sp+gp)); B.push([cx-W/2,(240-(i+1)*h+3).toFixed(1),W,h-6]); } return {L,R,B,W}; })();
const PHI_C=['#b3263e','#ff7a3d','#f5c542','#9fe06a','#36e28a'];
function phiSvg(a,b,c,has){ const of='#2c2d33', G=PHI_G, full=a>=5&&b>=5&&c>=5, col=n=>PHI_C[Math.max(0,Math.min(5,n))-1]; let g='';
  G.B.forEach((r,i)=>{ g+=`<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="2" fill="${i<a?col(a):of}"/>`; });
  G.L.forEach((d,i)=>{ g+=`<path d="${d}" fill="none" stroke-width="${G.W}" stroke="${i<b?col(b):of}"/>`; });
  G.R.forEach((d,i)=>{ g+=`<path d="${d}" fill="none" stroke-width="${G.W}" stroke="${i<c?col(c):of}"/>`; });
  { const hv=has||[a>0,b>0,c>0], cx=208, cy=36, rr=9, pt=t=>[(cx+rr*Math.cos(t*Math.PI/180)).toFixed(1),(cy+rr*Math.sin(t*Math.PI/180)).toFixed(1)]; hv.forEach((on,i)=>{ const p0=pt(-90+i*120+8), p1=pt(-90+(i+1)*120-8); g+=`<path d="M${p0[0]} ${p0[1]} A${rr} ${rr} 0 0 1 ${p1[0]} ${p1[1]}" fill="none" stroke-width="7" stroke-linecap="butt" stroke="${on?'#36e28a':'#2c2d33'}"/>`; }); const miss=hv.map((on,i)=>on?'':'π'+'¹²³'[i]).join(''); if(miss) g+=`<text x="${cx}" y="${cy+40}" font-size="24" font-weight="600" font-family="Inter,sans-serif" text-anchor="middle" fill="#9a9ba2">${miss}</text>`; }
  return `<svg class="umd-phS" viewBox="20 18 236 226" role="img" aria-label="Φ³ du jour">${g}</svg>`; }
if(!document.getElementById('umd-phi-css')){ const st=document.createElement('style'); st.id='umd-phi-css'; st.textContent='.umd-lam{flex:0 0 auto;display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-top:4px}.umd-lam>div{display:flex;flex-direction:column;gap:2px}.umd-lam span{font:600 .56rem Inter,sans-serif;color:#7c7d84;text-align:center;line-height:1.2;margin-bottom:2px;min-height:.7rem}.umd-lam i{display:block;height:3px;border-radius:1px;background:#1f2024;position:relative;overflow:hidden}.umd-lam i b{position:absolute;left:0;top:0;bottom:0;border-radius:1px;background:#e6e6ea}.umd-lam .t span{color:#f2f2f4;font-weight:700}.umd-phT{flex:1 1 auto;min-height:0;display:flex;align-items:center;gap:14px;margin-bottom:6px}.umd-phS{height:76px;width:auto;flex:0 0 auto}.umd-phN{flex:1;min-width:0}.umd-phN>b{display:block;font:800 1.5rem "Inter Tight",Inter,sans-serif;letter-spacing:-.02em;margin:1px 0 3px}.umd-phN ul{list-style:none;margin:0;padding:0}.umd-phN li{display:flex;justify-content:space-between;font:500 .64rem Inter,sans-serif;color:#9a9ba2;line-height:1.5}.umd-phN em{font-style:normal;font-weight:600;color:#e6e6ea}.umd-phi .umd-bars{flex:0 0 auto!important;height:34px!important;min-height:0!important}.umd-phi .umd-ph3 b{font-size:1rem}'; document.head.appendChild(st); }
function build(){ const key=K(), j=(state.jours||{})[key]||{}, sc=p3(key), S=sess(key), y=S?S.x.y:'off';
  const col=sc==null?'#55565c':sc>=75?'var(--accent,#36e28a)':sc>=55?'#f5c542':'#ff7a3d';
  const lvl=sc==null?'Réveil à noter':sc>=75?'Prêt.':sc>=55?'Correct.':'À surveiller.';
  const act=sc==null?'':y==='off'?'Récupère.':y==='ef'||y==='mob'?'Reste en EF.':KEY(y)?(sc<55?'Allège si besoin.':'Séance clé.'):'Fais ta séance.';
  const date=today.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'short'}).replace('.','');
  let P={}; try{ P=p3Day(key)||{}; }catch(e){}
  const ph=P.phys, pcol=ph==null?'#55565c':ph>=75?'var(--accent,#36e28a)':ph>=55?'#f5c542':'#ff7a3d';
  let o='';
  { const done=S&&S.st==='✓', half=S&&S.st==='◐', lab=done?'Accomplie ★':half?'Faite en partie':"Séance du jour · "+date;
    const fc=S?(String(S.x.t||'').match(/(?:sous|<)\s*(\d{3})/)||[])[1]:null, ty=S?((typeof FD_TY!=='undefined'&&FD_TY[y])||''):'';
    let note=y==='off'||!S?'Récupération':[ty,fc?'FC sous '+fc:'',act.replace(/\.$/,'')].filter(Boolean).join(' · ');
    if(done||half){ const r=(j.stryd||[])[0]||(j.strava||[])[0]; if(r&&r.min) note=r.min+"'"+(r.fc?' · FC moy '+r.fc:''); }
    o+=`<div class="umd-c umd-s${done?' done':half?' half':''}"><i class="umd-bar" style="background:${COL[y]||'#bbd3ea'}"></i><div data-umgo="plan"><span class="umd-l">${E(lab)}</span><span class="umd-t">${E(!S||y==='off'?'Repos':S.t)}</span><span class="umd-n">${E(note)}</span></div><div class="umd-p2" data-umgo="phy"><b style="color:${pcol}">${ph==null?'–':ph}</b><small>Π² physio</small></div></div>`; }
  const C=pfCible(), rd=pfRadar(pfVals(),C,true), V=rd.pc.filter(x=>x!=null), mot=V.length>=3?Math.round(Math.min(1,V.reduce((a,b)=>a+Math.min(1,b),0)/V.length)*100):null;
  o+=`<div class="umd-c umd-mo" data-umgo="mot"><div class="umd-moL"><span class="umd-eb">Mon moteur</span><b>${mot==null?'–':mot+' %'}</b><small>de ta cible ${E(C.course)}</small><ul>${PF_AX.map((a,i)=>`<li class="${i===rd.low?'lo':''}"><span>${a.l}</span><em>${rd.pc[i]==null?'–':Math.round(rd.pc[i]*100)+' %'}</em></li>`).join('')}</ul></div><div class="umd-moR">${rd.svg}</div></div>`;
  const d0=new Date(key+'T00:00:00'), L=[], Pv=[]; for(let i=6;i>=0;i--){ const d=addDays(d0,-i); L.push({d,v:p3(iso(d))}); } for(let i=13;i>=7;i--){ const v=p3(iso(addDays(d0,-i))); if(v!=null) Pv.push(v); }
  const VV=L.map(x=>x.v).filter(v=>v!=null), avg=VV.length?Math.round(VV.reduce((a,b)=>a+b,0)/VV.length):null, pav=Pv.length?Math.round(Pv.reduce((a,b)=>a+b,0)/Pv.length):null, dl=avg!=null&&pav!=null?avg-pav:null;
  const JL=['D','L','M','M','J','V','S'], mx=Math.max(60,...VV);
  const pk=(o,ks)=>{ for(const k of ks){ const v=o[k]; if(v!=null&&!isNaN(+v)) return +v; } return null; };
  const vPc=pk(P,['perc','percep','perception','ress','ressenti','mind']), vPh=pk(P,['phys','physio','physiologie']), vPf=pk(P,['perf','perfo','performance']);
  const sg=v=>v==null?0:Math.max(0,Math.min(5,Math.round(v/20)));
  o+=`<div class="umd-c umd-phi" data-umgo="phi"><div class="umd-phT">${phiSvg(sg(vPc),sg(vPh),sg(vPf),[vPc!=null,vPh!=null,vPf!=null])}<div class="umd-phN"><span class="umd-eb">Φ³ aujourd'hui</span><b>${sc==null?'–':sc}</b><ul><li><span>Perception</span><em>${vPc==null?'à noter':Math.round(vPc)+' %'}</em></li><li><span>Physiologie</span><em>${vPh==null?'–':Math.round(vPh)+' %'}</em></li><li><span>Performance</span><em>${vPf==null?'–':Math.round(vPf)+' %'}</em></li></ul></div></div>
   <div class="umd-ph3"><b>${avg==null?'–':avg}<small>moyenne 7 j</small></b>${dl!=null?`<em style="color:${dl>=0?'var(--accent,#36e28a)':'#ff7a3d'}">${dl>=0?'+':'−'}${Math.abs(dl)} vs sem. passée</em>`:'<em style="color:#7c7d84">pas assez de jours</em>'}</div>
   <div class="umd-lam">${L.map((x,i)=>{ const v=x.v==null?0:Math.max(0,Math.min(100,x.v)), f=Math.floor(v/10), u=v%10; let sl=''; for(let k=9;k>=0;k--){ const w=k<f?100:k===f?u*10:0; sl+=`<i>${w?`<b style="width:${w}%;background:${PHI_C[Math.min(4,Math.floor(v/20))]}"></b>`:''}</i>`; } return `<div class="${i===6?'t':''}"><span>${x.v==null?'':x.v}</span>${sl}</div>`; }).join('')}</div>
   <div class="umd-days">${L.map((x,i)=>`<span class="${i===6?'t':''}">${JL[x.d.getDay()]}</span>`).join('')}</div></div>`;
  const ev=events().slice(0,3);
  if(ev.length) o+=`<div class="umd-c umd-ev"><span class="umd-eb">Prochaines échéances</span>${ev.map(e=>`<div data-umgo="ev" data-w="${e.w}" data-d="${e.d}"><span>${E(e.t)}</span><b>J−${e.n}</b></div>`).join('')}</div>`;
  return o; }
function navClear(){ setTimeout(()=>{ try{ NAV.st=[]; navPill(); }catch(e){} },260); }
function go(t){ navClear(); D.home=false; document.body.classList.remove('umd-on'); const el=document.querySelector('#view>.umd'); if(el) el.remove();
  try{ if(t.plan){ state.tab='retro'; PL.global=false; PL.syn=false; PL.w=t.plan[0]; PL.d=t.plan[1]; try{ BP.key=null; }catch(e){} render(); setTimeout(()=>{ try{ planH(); planTop(); }catch(e){} },0); return; }
    state.tab=t.tab; if(t.pgx!=null&&typeof PGX!=='undefined'){ PGX.i=t.pgx; PGX.dir=''; PGX.sub=PGX.sub||{}; PGX.sub[t.pgx]=0; } render(); window.scrollTo(0,0);
    if(t.sub) setTimeout(()=>{ const b=[...document.querySelectorAll('.pgx-sub3 button')].find(x=>x.textContent.trim()===t.sub); if(b) b.click(); },40); }catch(e){} }
function motSheet(open){ let m=document.getElementById('umdMot'); if(!open){ if(m){ m.remove(); document.body.classList.remove('brf-lock'); } return; }
  const C=pfCible(), rd=pfRadar(pfVals(),C), lw=rd.low>=0?PF_AX[rd.low]:null, m2=((state.profil||{}).mesures)||{};
  if(!m){ m=document.createElement('div'); m.id='umdMot'; m.className='brf-ov'; document.body.appendChild(m); document.body.classList.add('brf-lock'); }
  m.innerHTML=`<div class="brf-sh"><button type="button" class="brf-x" data-umdx="1" aria-label="Fermer">✕</button><div style="text-align:center"><div class="umd-eb">Mon moteur · cible ${E(C.course)}</div></div><div style="margin:8px 0 4px">${rd.svg}</div>
   ${lw&&rd.have>=3?`<div class="umd-c" style="background:#1a1b1f;border:1px solid #26272c;text-align:center"><b style="font-size:.86rem">Plus grand écart : ${E(lw.l)} (${Math.round(rd.pc[rd.low]*100)} %)</b><p style="margin:4px 0 0;font-size:.78rem;color:#b9bac0;line-height:1.45">${E(lw.tip)}</p></div>`:''}
   <p style="text-align:center;font-size:.7rem;color:#7c7d84;margin:10px 0 4px">${m2.date?'Mesures du '+E(m2.date.split('-').reverse().slice(0,2).join('/'))+(m2.src?' · '+E(m2.src):''):'Pas encore de mesure'}</p>
   <button type="button" class="brf-close btn ghost" data-umdx="1">Fermer</button></div>`; }
document.addEventListener('click',e=>{ const x=e.target.closest&&e.target.closest('[data-umdx]'); if(x||e.target.id==='umdMot'){ e.preventDefault(); motSheet(false); return; }
  const t=e.target.closest&&e.target.closest('.umd [data-umgo]'); if(!t) return; e.preventDefault(); e.stopPropagation(); const k=t.dataset.umgo;
  if(k==='plan'){ const S=sess(K()); if(S) go({plan:S.ix}); }
  else if(k==='phy') go({tab:'progres',pgx:1,sub:'Physiologie'});
  else if(k==='phi') go({tab:'progres',pgx:1});
  else if(k==='mot'){ const pi=(typeof PGX_T!=='undefined'&&Array.isArray(PGX_T))?PGX_T.indexOf('Profil'):-1; if(pi>=0) go({tab:'progres',pgx:pi}); else motSheet(true); }
  else if(k==='ev') go({plan:[+t.dataset.w,+t.dataset.d]}); },true);
/* ---- Onglet Accueil ---- */
function tab(){ const nav=document.querySelector('nav.tabs'); if(!nav) return null; let b=nav.querySelector('.umh-tab'); if(!b){ b=document.createElement('button'); b.type='button'; b.setAttribute('role','tab'); b.className='umh-tab'; b.dataset.umhome='1';
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>Accueil'; nav.prepend(b); } return b; }
function relabel(){ try{ if(typeof BIO_T!=='undefined'&&Array.isArray(BIO_T)&&!BIO_T.includes('progres')){ BIO_T.push('progres'); if(typeof BIO_L!=='undefined') BIO_L.progres='Progrès'; } }catch(e){} const x=document.getElementById('t-ext'); if(x) x.childNodes.forEach(n=>{ if(n.nodeType===3&&n.textContent.trim()==='Corps') n.textContent='Biologie'; }); document.querySelectorAll('.bio-t').forEach(h=>{ if(h.textContent.trim()==='Corps') h.textContent='Biologie'; }); }
function ensure(){ relabel(); const v=document.getElementById('view'), b=tab(); if(!v||!b) return;
  if(!D.home){ document.body.classList.remove('umd-on'); b.setAttribute('aria-selected','false'); const el=v.querySelector(':scope>.umd'); if(el) el.remove(); return; }
  document.body.classList.add('umd-on'); document.querySelectorAll('nav.tabs [role=tab]').forEach(t=>t.setAttribute('aria-selected',t===b?'true':'false'));
  let html=''; try{ html=build(); }catch(e){ html='<div class="umd-c" style="text-align:center;color:#9a9ba2">Données en cours de chargement…</div>'; }
  let el=v.querySelector(':scope>.umd'); if(!el){ el=document.createElement('div'); el.className='umd'; v.prepend(el); }
  if(el.dataset.h!==html){ el.innerHTML=html; el.dataset.h=html; }
  try{ if(window.scrollY) window.scrollTo(0,0); }catch(e){}
  try{ const top=el.getBoundingClientRect().top, nav=document.querySelector('nav.tabs'), nb=nav?nav.getBoundingClientRect().top:innerHeight; document.documentElement.style.setProperty('--umdTop',Math.max(0,Math.round(top+window.scrollY))+'px'); document.documentElement.style.setProperty('--umdBot',Math.max(0,Math.round(innerHeight-nb+8))+'px'); }catch(e){}
  const m=((state.profil||{}).mesures)||{}; if(!D.pfTried&&m.date!==K()){ D.pfTried=true; setTimeout(pfSync,1200); } }
document.addEventListener('click',e=>{ const t=e.target.closest&&e.target.closest('nav.tabs [role=tab]'); if(!t) return;
  if(t.dataset.umhome){ e.preventDefault(); e.stopPropagation(); D.home=true; navClear(); ensure(); try{ window.scrollTo(0,0); }catch(er){} return; }
  if(D.home){ D.home=false; setTimeout(ensure,0); } },true);
let q=0; function run(){ if(q) return; q=requestAnimationFrame(()=>{ q=0; ensure(); }); }
function hook(){ const v=document.getElementById('view'); if(!v||typeof state==='undefined'){ setTimeout(hook,200); return; } new MutationObserver(run).observe(v,{childList:true}); run(); }
hook(); setInterval(run,60000); window.addEventListener('resize',()=>{ const el=document.querySelector('#view>.umd'); if(el) el.dataset.h=''; run(); });
})();

/* ---- Retour : pastille flottante, seulement après un saut en profondeur ---- */
(function(){
const LAT='nav.tabs, .bio-seg, .fdx-tb, .pgx-tb, .pgx-sub3, .pgx-sb, .bz-tb, .phx-tb, .seg, .ajc-tb, .aj-wk, .plan-days, .plan-nav, .rtm-nav, .sn-days, .ps-chips, .p3-chips, [data-umgo], [data-umhome]';
if(!document.getElementById('um-bk-css')){ const st=document.createElement('style'); st.id='um-bk-css'; st.textContent='.nav-bk{position:fixed!important;top:auto!important;right:auto!important;left:12px!important;bottom:calc(var(--tabsH,82px) + 12px)!important;width:auto!important;height:auto!important;z-index:61!important;padding:9px 14px!important;border:1px solid var(--accent,#36e28a)!important;border-radius:99px!important;background:rgba(20,20,22,.95)!important;color:var(--accent,#36e28a)!important;font:600 .82rem Inter,sans-serif!important;box-shadow:0 6px 18px rgba(0,0,0,.4)!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}body.umd-on .nav-bk{display:none!important}'; document.head.appendChild(st); }
const strip=()=>{ if(document.body.classList.contains('has-nbk')) document.body.classList.remove('has-nbk'); };
new MutationObserver(strip).observe(document.body,{attributes:true,attributeFilter:['class']}); strip();
document.addEventListener('click',e=>{ const lat=e.target.closest&&e.target.closest(LAT); if(!lat||typeof NAV==='undefined') return; const n=NAV.st.length;
  setTimeout(()=>{ try{ if(NAV.st.length>n){ NAV.st.length=n; navPill(); } }catch(_){} },230); },true);
})();

})();

/* ===== Tapis Technogym : lecture automatique + courbe en post-séance ===== */
(function(){
if(typeof bTgBox!=='function') return;
const TG={busy:{},tried:{}};
const pj=r=>{ let p=r&&r.payload; if(typeof p==='string'){ try{ p=JSON.parse(p); }catch(e){ p=null; } }
  if(p==null&&r){ try{ p=JSON.parse(typeof mcpTxt==='function'?mcpTxt(r):''); }catch(e){ p=null; } } return p; };
const num=v=>{ if(v==null) return null; if(typeof v==='object') v=v.displayValue!=null?v.displayValue:v.value; const x=parseFloat(String(v).replace(',','.')); return isNaN(x)?null:x; };
const r1=v=>Math.round(v*10)/10;

function tgEntry(S,ex,A){ const sm=ex.summary||{}, as=A.summary||{};
  const smp=(A.samples||[]).filter(s=>s&&s.t!=null&&s.Speed!=null).sort((a,b)=>a.t-b.t);
  const hr=(A.hr||[]).filter(h=>h&&h.t!=null&&h.hr>40).sort((a,b)=>a.t-b.t);
  const minA=num(as.Duration), dSec=minA!=null?Math.round(minA*60):(num(sm.Duration)!=null?Math.round(num(sm.Duration)*60):(smp.length?smp[smp.length-1].t:0));
  let km=num(as.HDistance); if(km==null&&sm.HDistance){ km=sm.HDistance.value!=null?sm.HDistance.value/1000:num(sm.HDistance); }
  const min=dSec?Math.round(dSec/60):null;
  // Programme : paliers de vitesse consécutifs
  const P=[]; smp.forEach((s,i)=>{ const end=i+1<smp.length?smp[i+1].t:dSec, dur=end-s.t; if(dur<=0) return; const v=r1(+s.Speed); const L=P[P.length-1]; if(L&&L.kmh===v) L.sec+=dur; else P.push({kmh:v,sec:dur}); });
  const programme=P.filter(p=>p.kmh>0&&p.sec>=5).map(p=>({min:r1(p.sec/60),kmh:p.kmh}));
  // FC
  let fcMoy=num(sm.AvgHr), fcMax=num(sm.MaxHr);
  if(hr.length&&(fcMoy==null||fcMax==null)){ let s=0,w=0,mx=0; hr.forEach((h,i)=>{ const d=(i+1<hr.length?hr[i+1].t:dSec)-h.t; if(d>0){ s+=h.hr*d; w+=d; } if(h.hr>mx) mx=h.hr; }); if(fcMoy==null&&w) fcMoy=Math.round(s/w); if(fcMax==null&&mx) fcMax=mx; }
  const Z=(A.hrZones||[]).filter(z=>z&&z.secondsInZone!=null); const zonesSec=Z.length?Object.fromEntries(Z.map(z=>[String(z.name||'Zone'),+z.secondsInZone])):null;
  // Courbe : vitesse en paliers, FC sous-échantillonnée
  const step=Math.max(1,Math.ceil(hr.length/240));
  const courbe={d:dSec,v:smp.map(s=>[s.t,r1(+s.Speed)]),fc:hr.filter((h,i)=>i%step===0||i===hr.length-1).map(h=>[h.t,Math.round(h.hr)])};
  return {id:String(S.sessionId)+'-'+(ex.position||1),src:'tg',nom:String(S.name||''),heure:String(S.time||String(S.startedOn||'').slice(11,16)||''),machine:String(ex.machine||'Run'),
    km:km!=null?Math.round(km*100)/100:null,min,vitMoy:km&&dSec?r1(km/(dSec/3600)):null,fcMoy:fcMoy!=null?Math.round(fcMoy):null,fcMax:fcMax!=null?Math.round(fcMax):null,
    programme:programme.length?programme:null,zonesSec,courbe}; }

async function tgSync(onlyKey){ const k0=onlyKey||iso(today); if(TG.busy[k0]) return 0; TG.busy[k0]=true;
  let n=0; try{
    const mcp=window.claude?await window.claude.use('mcp'):null; if(!mcp) return 0;
    const call=(t,a)=>mcp.callTool('Technogym',t,a,{cache:false}).then(pj).catch(()=>null);
    const from=onlyKey||iso(addDays(today,-7)), to=onlyKey||iso(today);
    let L=await call('get_workout_sessions',{from_date:from,to_date:to,only_workouts:true});
    if(L&&!Array.isArray(L)) L=L.sessions||L.items||L.result||null; if(!Array.isArray(L)) return 0;
    const byDay={};
    for(const S of L){ if(!S||!S.sessionId||!S.date) continue; if(S.durationMin!=null&&+S.durationMin<3) continue;
      const D=await call('get_workout_session',{session_id:String(S.sessionId),date:String(S.date)}); if(!D) continue;
      const EX=(D.exercises||[]).filter(e=>e&&e.analyticsId&&(e.isCardio||/treadmill|run/i.test(String(e.equipmentType||e.machine||''))));
      for(const ex of EX){ const A=await call('get_exercise_analytics',{analytics_id:String(ex.analyticsId),sample_every_seconds:1}); if(!A) continue;
        const e=tgEntry({...S,...D,time:S.time},ex,A); if(!e.min||e.min<3) continue; (byDay[S.date]=byDay[S.date]||[]).push(e); } }
    for(const [d,arr] of Object.entries(byDay)){ arr.sort((a,b)=>String(a.heure).localeCompare(String(b.heure)));
      const prev=state.jours[d]||{}, body={...prev,date:d,technogym:arr,maj:new Date().toISOString()}; state.jours[d]=body; n+=arr.length;
      try{ if(typeof db!=='undefined'&&db) await db.collection('jours').doc(d).set(body); }catch(e){} }
    if(n){ state.jours={...state.jours}; }
  }catch(e){} finally{ TG.busy[k0]=false; TG.tried[k0]=true; try{ render(); }catch(e){} }
  return n; }
window.tgSync=tgSync;

function bTgCurve(c){ if(!c||!c.d||!(c.v||[]).length) return ''; const W=340,H=140,T=8,B=18,ih=H-T-B,d=c.d;
  const vMax=Math.max(18,...c.v.map(p=>p[1])), fcLo=90, fcHi=200;
  const X=t=>(Math.max(0,Math.min(d,t))/d*W).toFixed(1), Yv=v=>(T+ih-ih*v/vMax).toFixed(1), Yf=f=>(T+ih-ih*(Math.max(fcLo,Math.min(fcHi,f))-fcLo)/(fcHi-fcLo)).toFixed(1);
  let p=`M0 ${T+ih}`; c.v.forEach((s,i)=>{ const nx=i+1<c.v.length?c.v[i+1][0]:d; p+=` L${X(s[0])} ${Yv(s[1])} L${X(nx)} ${Yv(s[1])}`; }); p+=` L${W} ${T+ih} Z`;
  const fc=(c.fc||[]).map((h,i)=>(i?'L':'M')+X(h[0])+' '+Yf(h[1])).join(' ');
  let g=''; for(let m=10;m*60<d;m+=10){ const x=X(m*60); g+=`<line x1="${x}" y1="${T}" x2="${x}" y2="${T+ih}" stroke="#26272c" stroke-width=".6"/><text x="${x}" y="${H-4}" text-anchor="middle" font-size="9" fill="#7c7d84">${m}'</text>`; }
  [150,173].forEach(f=>{ const y=Yf(f); g+=`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#ff5a5f" stroke-width=".5" stroke-dasharray="3 3" opacity=".45"/><text x="${W-2}" y="${(+y-2).toFixed(1)}" text-anchor="end" font-size="8" fill="#ff5a5f" opacity=".7">${f}</text>`; });
  const vm=Math.max(...c.v.map(s=>s[1])), fm=(c.fc||[]).length?Math.max(...c.fc.map(h=>h[1])):null;
  return `<svg viewBox="0 0 ${W} ${H}" class="tg-curve" style="width:100%;display:block;margin:6px 0 4px" role="img" aria-label="Courbe vitesse et FC de la séance tapis">${g}<path d="${p}" fill="#36e28a" fill-opacity=".18" stroke="#36e28a" stroke-width="1.4" stroke-linejoin="round"/>${fc?`<path d="${fc}" fill="none" stroke="#ff5a5f" stroke-width="1.3" stroke-linejoin="round"/>`:''}</svg>
  <div class="tg-leg"><span><i style="background:#36e28a"></i>vitesse tapis${vm?' · max '+String(vm).replace('.',',')+' km/h':''}</span>${fm?`<span><i style="background:#ff5a5f"></i>FC · max ${fm}</span>`:''}<span style="opacity:.7">pointillés : 150 et 173</span></div>`; }
window.bTgCurve=bTgCurve;

const _box=bTgBox;
bTgBox=function(k){ const L=((state.jours||{})[k]||{}).technogym||[], t=iso(today), recent=k<=t&&k>=iso(addDays(today,-14));
  const need=!L.length||L.some(x=>!x.courbe);
  if(recent&&need&&!TG.tried[k]&&!TG.busy[k]){ TG.tried[k]=true; setTimeout(()=>tgSync(k),60); }
  if(!L.length) return TG.busy[k]?`<div class="box tg" style="display:block"><div class="tg-h"><h3 class="pane-t">Tapis</h3><small>Lecture de Technogym…</small></div></div>`:'';
  let h=_box(k); const C=L.map(x=>x.courbe?`<h4 class="tg-t">Courbe de la séance${L.length>1&&x.heure?' · '+esc(x.heure):''}</h4>`+bTgCurve(x.courbe):'');
  // insère la courbe juste après les chiffres clés de chaque bloc tapis
  let i=0; h=h.replace(/(<div class="tg-kv"><\/div>|<div class="tg-kv">[\s\S]*?<\/div><\/div>)/g,(m)=>m+(C[i++]||''));
  if(i===0) h=C.join('')+h; return h; };
window.bTgBox=bTgBox;

if(typeof gpSync==='function'){ const _gp=gpSync; gpSync=async function(...a){ const r=await _gp.apply(this,a); try{ await tgSync(); }catch(e){} return r; }; window.gpSync=gpSync; }
})();

/* ===== Coach urmate. : ton naturel, mémoire des échanges, contexte léger ===== */
(function(){
if(typeof coSend!=='function'||typeof CO==='undefined'||typeof CO_RULES==='undefined'||typeof CO_TOOLS==='undefined'||typeof coPush!=='function'||typeof coSaveTurns!=='function') return;
const ERRS=typeof CO_ERR!=='undefined'?CO_ERR:{};

const CHARTE=`

PRIORITÉ ABSOLUE : CES RÈGLES DE CONVERSATION PASSENT AVANT TOUT CE QUI PRÉCÈDE.
C'est une seule et même conversation avec Brama, qui continue de jour en jour. Tu le connais, vous vous parlez souvent : parle-lui comme un coach qui le suit depuis des mois, pas comme un rapport.
- Réponds d'abord à sa question, directement, en 1 à 4 phrases. Développe seulement s'il le demande ou si la réponse l'exige vraiment (débrief ou analyse demandés).
- Pas de titres, pas de listes, pas de séparation faits / interprétation / proposition dans une discussion normale. Garde ça pour une analyse qu'il demande.
- Ne déballe pas de chiffres. Un ou deux chiffres seulement s'ils répondent à la question. Tu as des outils (lire_plan, lire_forme, lire_seance, lire_bilans, lire_coros, lire_strava) : va chercher ce qu'il te faut au lieu de supposer, mais ne récite pas ce que tu as lu.
- Ne termine pas chaque message par une suite ou une question. Seulement si c'est utile.
- Ne propose de changement de plan que s'il le demande, ou s'il y a un vrai signal (douleur, blessure, malaise, fatigue nette). Une idée de séance qu'il lance est une question : donne ton avis d'abord, ne change rien sans son accord.
- Un point déjà acté entre vous ne revient pas. Ne repose pas une question déjà répondue. Appuie-toi sur la mémoire ci-dessous et sur le fil.
- Quand il partage une sensation ou un état, accueille-le simplement avant tout conseil. Sur un arbitrage, sois tranchant.
- Si tu repères une erreur, dis-la une fois, simplement.
- Écris comme on parle : phrases simples, ponctuation standard, jamais de tiret cadratin. Interdits : « Il ne s'agit pas seulement de… », « Ce n'est pas un X, c'est un Y », « mais aussi » pour ajouter un argument, trois adjectifs alignés, « Il est important de noter », « En conclusion », « En outre », « De plus », « Par ailleurs », « Par conséquent », « Tirer parti de », « Plongeons », « Décryptons ».`;

const MK='um-coach-memo';
function memo(){ const m=(state.profil||{}).coachmemo; if(m&&m.texte) return m; try{ return JSON.parse(localStorage.getItem(MK)||'null')||{}; }catch(e){ return {}; } }
async function saveMemo(doc){ try{ localStorage.setItem(MK,JSON.stringify(doc)); }catch(e){} state.profil={...(state.profil||{}),coachmemo:doc}; try{ if(typeof db!=='undefined'&&db) await db.collection('profil').doc('coachmemo').set(doc); }catch(e){} }

function fil(){ return Object.values(state.coachfil||{}).filter(x=>x&&x.ts&&x.role&&x.content).sort((a,b)=>String(a.ts).localeCompare(String(b.ts))); }

function ctxLeger(){ let s=''; try{ s=coNow(); }catch(e){ s='MAINTENANT : '+new Date().toString(); }
  const k=iso(today), add=[];
  try{ const P=p3Day(k); if(P&&P.score!=null) add.push(`Forme du jour : P³ ${P.score}${P.why&&P.why.length?' ('+P.why.map(w=>Array.isArray(w)?w[0]:w).slice(0,2).join(', ')+')':''}.`); }catch(e){}
  try{ const T=((state.jours||{})[k]||{}).technogym||[]; T.forEach(t=>add.push(`Tapis aujourd'hui : ${t.km} km en ${t.min} min, ${t.vitMoy} km/h moy., FC ${t.fcMoy||'–'}/${t.fcMax||'–'}${t.programme?', paliers '+t.programme.map(p=>p.min+"' à "+p.kmh).join(' · '):''}.`)); }catch(e){}
  try{ const N=ntList().filter(n=>n.date===k); if(N.length) add.push('Ses notes du jour : '+N.map(n=>n.texte).join(' / ').slice(0,600)); }catch(e){}
  const m=memo();
  return s+(add.length?'\n'+add.join('\n'):'')+'\n\nTout le reste (plan des autres jours, forme passée, détails de séance, bilans) : utilise tes outils seulement si la question le demande.'+
    (m.texte?`\n\nCE QUE TU SAIS DE VOS ÉCHANGES PRÉCÉDENTS (ta mémoire, à jour au ${m.jusqua||'?'}) :\n${m.texte}`:''); }

async function majMemo(){ const S=CO.sample; if(!S||!S.json||CO.memoBusy) return; const F=fil(), m=memo(), from=m.jusqua||'';
  const neuf=F.filter(x=>String(x.ts)>from), garder=30; if(neuf.length<garder+20) return;
  const archive=neuf.slice(0,neuf.length-garder).slice(-150); CO.memoBusy=true;
  try{ const txt=archive.map(x=>`${String(x.ts).slice(0,16).replace('T',' ')} ${x.role==='user'?'Brama':'urmate.'} : ${String(x.content).replace(/\s+/g,' ').slice(0,500)}`).join('\n');
    const r=await S.json(`Tu tiens la mémoire du coach urmate. sur sa conversation continue avec Brama. Mets à jour la mémoire avec les échanges ci-dessous. Garde uniquement ce qui sert pour la suite : décisions actées (et leur date), règles qu'il a posées, ce qu'il a dit de ses sensations et de sa vie quand ça compte pour l'entraînement, sujets en cours, ce qu'il n'aime pas qu'on lui dise ou fasse. Retire ce qui est dépassé. Pas de données brutes de capteurs. Phrases courtes, en français, 2500 caractères maximum.\nRéponds en JSON : {"memoire":"..."}\n\nMÉMOIRE ACTUELLE :\n${m.texte||'(vide)'}\n\nÉCHANGES À INTÉGRER :\n${txt}`,{cache:false});
    if(r&&r.memoire) await saveMemo({texte:String(r.memoire).slice(0,3000),jusqua:archive[archive.length-1].ts,maj:new Date().toISOString()});
  }catch(e){} finally{ CO.memoBusy=false; } }

coSend=async function(){
  const box=document.getElementById('coIn'); const IM=(CO.imgs||[]).slice(), DC=(CO.docs||[]).slice(); let msg=(box&&box.value||'').trim(); if((!msg&&!IM.length&&!DC.length)||CO.busy) return; if(!msg) msg='Regarde les pièces jointes.';
  try{ if(!IM.length&&!DC.length&&bIsSync(msg)){ bCoachSync(msg,box); return; } }catch(e){} try{ bSoinQuick(msg); }catch(e){}
  if(!CO.sample){ CO.err="Le coach n'est pas disponible dans cette vue."; render(); return; }
  CO.busy=true; CO.err=''; CO.live=''; CO.prop=null; CO.lastAsk=msg; coPush({role:'user',content:msg+(typeof bAttLabel==='function'?bAttLabel(IM,DC):'')}); CO.imgs=[]; CO.docs=[]; if(DC.length) CO.docMem=(CO.docMem||[]).concat(DC).slice(-3); coSaveTurns(); render();
  CO.ctl=new AbortController();
  const F=fil(), turns=(F.length?F.map(x=>({role:x.role,content:x.content})):CO.turns).slice(-30).map(t=>({role:t.role,content:String(t.content).slice(0,1500)}));
  const sys=(typeof coRules==='function'?coRules():CO_RULES)+CHARTE+(typeof umModeRule==='function'?umModeRule():'')+'\n\n'+ctxLeger()+(typeof bDocCtx==='function'?bDocCtx():'');
  const input=[{role:'user',content:sys},...turns];
  try{
    const {text}=await CO.sample(input,{tools:CO_TOOLS, ...(IM.length?{images:IM}:{}), cache:false, signal:CO.ctl.signal, onText:({text})=>{ CO.live=text; const el=document.getElementById('coLive'); if(el) el.textContent=text; }});
    coPush({role:'assistant',content:text||'(proposition ci-dessous)'});
  }catch(e){
    if(e&&e.text){ coPush({role:'assistant',content:e.text}); }
    if(!e||e.code!=='cancelled') CO.err=(e&&ERRS[e.code])||"Le coach n'a pas pu répondre. Réessaie.";
  }finally{ CO.busy=false; CO.live=''; CO.ctl=null; coSaveTurns(); render(); const b=document.getElementById('coIn'); if(b&&!CO.busy) b.value=''; setTimeout(majMemo,1500); }
};
window.coSend=coSend;
})();
