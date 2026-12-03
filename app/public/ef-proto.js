(function(){
/* Validé le 03/12/2026.
   EF mardi/jeudi (tapis) : 15' fixes à 6,5, montée +0,1 km/h/min (FC max 150), descente -0,2 km/h/min jusqu'à 6,5. Vitesse fixe, pas de progression hebdo.
   Échauffement des séances clés lun/mer/ven : départ +0,2 km/h chaque semaine (7,2 la semaine du 7/12), 10' sous 135 puis +0,1 km/h/min sans dépasser 150. */
const FROM='2026-12-07', TO='2027-01-24', EF=6.5, WU0=7.2, WUSTEP=0.2;
const f=v=>v.toFixed(1).replace('.',',');
const efTxt=()=>`EF aller-retour sur tapis · 15' fixes à ${f(EF)} km/h affichés (FC 130-135) · Gammes · 30' de montée : +0,1 km/h par minute, FC 150 maximum (si tu touches 150, tu gardes la vitesse) · 15' de descente : -0,2 km/h par minute jusqu'à ${f(EF)} · Étirements · Repère : FC à 8 km/h en montée et en descente`;
const wuTxt=v=>`Échauffement : départ ${f(v)} km/h affichés, 10' sous 135, puis +0,1 km/h par minute sans dépasser 150`;
const KEY=/vma|seuil|allure|hyb|course/;
function patch(){ try{
  if(typeof RETRO==='undefined'||!RETRO.weeks) return false; let n=0;
  RETRO.weeks.forEach((W,w)=>(W.d||[]).forEach((x,d)=>{ if(!x) return; const k=iso(rpDate(w,d)); if(k<FROM||k>TO) return;
    const wk=Math.floor((new Date(k+'T00:00:00')-new Date(FROM+'T00:00:00'))/(7*864e5));
    if(x.t0==null) x.t0=x.t; let t=x.t0;
    if((d===1||d===3)&&x.y==='ef') t=efTxt();
    else if((d===0||d===2||d===4)&&KEY.test(x.y||'')){ const wu=wuTxt(WU0+WUSTEP*wk), p=String(x.t0).split(' · ');
      const i=p.findIndex(s=>/[ée]chauff|sous 135/i.test(s)); if(i>=0) p[i]=wu; else p.splice(1,0,wu); t=p.join(' · '); }
    if(x.t!==t){ x.t=t; n++; } }));
  if(n&&typeof render==='function') render(); return true; }catch(e){ return false; } }
function go(){ if(!patch()){ let i=0; const id=setInterval(()=>{ if(patch()||++i>40) clearInterval(id); },250); } }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>setTimeout(go,0)); else setTimeout(go,0);
})();
