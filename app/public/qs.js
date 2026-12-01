
(function(){
/* ===== Recherche rapide : une donnée tout de suite + où la trouver dans l'app ===== */
const QS={open:false,q:''};
const N=s=>String(s==null?'':s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’']/g,' ').replace(/[^a-z0-9³²¹φ/.,+% -]/g,' ').replace(/\s+/g,' ').trim();
const E=s=>(typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));
const fr=(v,d=1)=>v==null||v===''||isNaN(+v)?null:String(Math.round(+v*Math.pow(10,d))/Math.pow(10,d)).replace('.',',');
const T=()=>typeof today!=='undefined'?today:new Date();
const dm=d=>typeof rpDM==='function'?rpDM(d):d.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'});
const JL=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
const TY_COL={vma:'#ff5a5f',seuil:'#ff9f43',allure:'#f5c542',force:'#a78bfa',puis:'#a78bfa',hyb:'#5aa9f0',ef:'#36e28a',mob:'#2dd4bf',course:'#f5c542',off:'#3a3b41'};

/* ---------- Navigation ---------- */
function close(){ QS.open=false; const o=document.getElementById('qsOv'); if(o) o.remove(); document.body.classList.remove('qs-lock'); }
function clickLabel(sel,lab){ const b=[...document.querySelectorAll(sel)].find(x=>N(x.textContent)===N(lab)); if(b) b.click(); }
function go(t){ if(!t) return; close();
  try{ if(typeof rpOpen!=='undefined') rpOpen=null; }catch(e){}
  if(t.plan){ const [w,d]=t.plan; state.tab='retro'; PL.global=false; PL.syn=false; PL.w=w; PL.d=d; try{ BP.key=null; }catch(e){} render(); setTimeout(()=>{ try{ planH(); planTop(); }catch(e){} },0); return; }
  if(t.sheet){ if(t.tab){ state.tab=t.tab; render(); } setTimeout(()=>{ const b=document.querySelector(t.sheet); if(b) b.click(); },60); return; }
  state.tab=t.tab||'auj';
  const ix=(arr,l)=>{ try{ const i=arr.indexOf(l); return i<0?null:i; }catch(e){ return null; } };
  if(t.phx!=null&&typeof PHX!=='undefined'){ const i=ix(PHX_T,t.phx); if(i!=null){ PHX.i=i; PHX.dir=''; } }
  if(t.fdx!=null&&typeof FDX!=='undefined'){ const i=ix(FDX_T,t.fdx); if(i!=null){ FDX.i=i; FDX.dir=''; } }
  if(t.pgx!=null&&typeof PGX!=='undefined'){ const i=ix(PGX_T,t.pgx); if(i!=null){ PGX.i=i; PGX.dir=''; PGX.sub=PGX.sub||{}; PGX.sub[i]=0; } }
  if(t.bz&&typeof BZ!=='undefined') BZ.m=t.bz;
  render(); window.scrollTo(0,0);
  if(t.sub) setTimeout(()=>clickLabel('.pgx-sub3 button',t.sub),40); }
const GO={}; let GN=0; const reg=t=>{ const id='g'+(++GN); GO[id]=t; return id; };

/* Chemin affiché : construit à partir des vrais noms d'onglets de cette version */
function tabLab(tab){ const b=document.querySelector('nav.tabs [data-tab="'+tab+'"]'); const vis=b&&!b.hidden&&b.style.display!=='none';
  if(vis&&!(b.dataset&&b.dataset.bio)) return b.textContent.trim();
  try{ if(BIO_T.includes(tab)){ const p=document.querySelector('nav.tabs [data-bio]'); return (p?p.textContent.trim():'Corps')+' › '+BIO_L[tab]; } }catch(e){}
  try{ return NAV_L[tab]||tab; }catch(e){ return tab; } }
function okT(t){ if(!t) return true; const has=(n,a)=>{ try{ return a.includes(n); }catch(e){ return false; } };
  if(t.phx!=null&&!(typeof PHX_T!=='undefined'&&has(t.phx,PHX_T))) return false; if(t.fdx!=null&&!(typeof FDX_T!=='undefined'&&has(t.fdx,FDX_T))) return false; if(t.pgx!=null&&!(typeof PGX_T!=='undefined'&&has(t.pgx,PGX_T))) return false; return true; }
function pathOf(t,fb){ if(!t||t.plan||(!t.tab)) return fb; let p=tabLab(t.tab); [t.phx,t.fdx,t.pgx,t.sub].forEach(x=>{ if(x!=null) p+=' › '+x; }); const m=String(fb||'').match(/(,.*|›\s*anneau.*|›\s*Perception|›\s*Routines du jour)$/); if(m&&t.tab==='auj') p+=' '+m[1].trim(); else if(m&&/^,/.test(m[1])) p+=m[1]; return p; }
/* ---------- Où trouver : la carte de l'app ---------- */
const MAP=[
 ["Forme du jour (P³)","Aujourd'hui","p3 p cube forme score jour readiness recuperation etat du jour",{tab:'auj'}],
 ["Détail physiologie du matin","Aujourd'hui › anneau Physiologie","physiologie p2 detail source bague montre matin vfc fc repos sommeil",{tab:'auj',sheet:'[data-phyopen]'}],
 ["Noter mon ressenti","Aujourd'hui › Perception","perception ressenti p1 noter sensation fatigue motivation stress douleur",{tab:'auj'}],
 ["Routines du jour","Aujourd'hui › Routines du jour","routine routines mobilite matin etirements gainage cocher",{tab:'auj'}],
 ["Le mot d'urmate.","Aujourd'hui","mot conseil message du jour",{tab:'auj'}],
 ["Séance du jour, étapes à cocher","Plan › jour","seance aujourd hui entrainement etapes cocher pre seance post seance brief",{plan:'today'}],
 ["Toutes les semaines, phases","Plan","plan semaine semaines phase bloc cycle calendrier programme",{tab:'retro'}],
 ["Composition corporelle","Corps › Physio › Corps","poids muscle masse grasse gras graisse eau visceral boditrax composition scan",{tab:'ext',phx:'Corps'}],
 ["Ajouter un bilan (Boditrax, balance, prise de sang)","Corps › Physio › Corps, en bas","ajouter bilan scan photo boditrax balance prise de sang analyse importer",{tab:'ext',phx:'Corps'}],
 ["Par zone (bras, jambes, tronc)","Corps › Physio › Zones","zone segmentaire bras jambe tronc gauche droite asymetrie integrite",{tab:'ext',phx:'Zones'}],
 ["Métabolisme et dépense","Corps › Physio › Énergie","energie metabolisme base bmr depense kcal calories age metabolique score boditrax integrite cellulaire eau intra extra",{tab:'ext',phx:'Énergie'}],
 ["Tension","Corps › Physio › Tension","tension arterielle pression systolique diastolique",{tab:'ext',phx:'Tension'}],
 ["Évolution de tes scans","Corps › Physio › Suivi","suivi evolution courbe progression scans ecart",{tab:'ext',phx:'Suivi'}],
 ["Historique des bilans","Corps › Physio › Historique","historique bilans supprimer liste scans",{tab:'ext',phx:'Historique'}],
 ["Soins (chiro, ostéo, kiné, massage)","Corps › Physio › Soins","soins chiro osteo kine kinesitherapeute massage blessure seance de soin",{tab:'ext',phx:'Soins'}],
 ["Objectif poids, calories, trajectoire","Corps › Nutrition › Stratégie","nutrition strategie objectif poids calories kcal proteines trajectoire perte de poids pesee",{tab:'food',fdx:'Stratégie'}],
 ["Routine alimentaire","Corps › Nutrition › Routine","routine alimentaire jeune 16/8 fenetre repas horaires",{tab:'food',fdx:'Routine'}],
 ["Journal des repas","Corps › Nutrition › Journal","journal repas manger mange ajouter repas photo assiette food",{tab:'food',fdx:'Journal'}],
 ["Bilan nutrition","Corps › Nutrition › Bilan","bilan nutrition mange depense balance calorique",{tab:'food',fdx:'Bilan'}],
 ["Analyse nutrition","Corps › Nutrition › Analyse","analyse nutrition macros glucides lipides proteines",{tab:'food',fdx:'Analyse'}],
 ["État mental","Corps › Mental","mental stress humeur emotion motivation tete esprit check mental",{tab:'mental'}],
 ["Zones travaillées, renforcées, étirées","Corps › Progrès › Ton corps","ton corps zones travaille renforce etire muscles cuisses mollets tronc dos",{tab:'progres',pgx:'Ton corps'}],
 ["Physiologie sur 14 jours","Corps › Progrès › Φ³ › Physiologie","phi3 φ³ physiologie 14 jours sommeil vfc hrv fc repos score physiologique tendance",{tab:'progres',pgx:'Φ³',sub:'Physiologie'}],
 ["Ressenti sur 14 jours","Corps › Progrès › Φ³ › Perception","phi3 φ³ perception ressenti 14 jours notes sensations",{tab:'progres',pgx:'Φ³',sub:'Perception'}],
 ["Séances réalisées par semaine","Corps › Progrès › Φ³ › Performance","phi3 φ³ performance seances realise semaine grille accompli",{tab:'progres',pgx:'Φ³',sub:'Performance'}],
 ["Pronostic et objectifs de course","Corps › Progrès › Pronostic › Objectifs","pronostic objectifs hyrox chrono temps vise prediction grand palais 10 km",{tab:'progres',pgx:'Pronostic',sub:'Objectifs'}],
 ["Repères de performance","Corps › Progrès › Pronostic › Repères","reperes records references performance",{tab:'progres',pgx:'Pronostic',sub:'Repères'}],
 ["Courbe de poids","Corps › Progrès › Pronostic › Poids","poids courbe pesees evolution kg",{tab:'progres',pgx:'Pronostic',sub:'Poids'}],
 ["Parler à urmate., modifier le plan","urmate.","urmate coach ia discuter question modifier plan alleger seance changer conseil chat",{tab:'coach'}],
 ["Niveau d'assistance (duo, discret, guidé)","Réglages","assistance niveau duo discret guide ia",{sheet:'[data-stopen]'}],
 ["Couleur de l'app","Réglages","couleur theme accent apparence",{sheet:'[data-stopen]'}],
 ["Mes données : sauvegarde, export","Réglages › Mes données","donnees sauvegarde export exporter restaurer backup journal",{sheet:'[data-stopen]'}],
 ["Montre, bague, Strava, capteurs","Connexions","connexion connexions coros ultrahuman bague montre strava stryd whoop sync synchroniser capteur",{sheet:'[data-cxopen]'}]
];

/* ---------- Données ---------- */
function lastDay(fn){ const J=state.jours||{}; const K=Object.keys(J).filter(k=>k<=iso(T())).sort().reverse(); for(const k of K){ let v=null; try{ v=fn(J[k]||{}); }catch(e){} if(v!=null&&v!=='') return [k,v]; } return null; }
function ago(k){ const n=Math.round((new Date(iso(T())+'T00:00:00')-new Date(k+'T00:00:00'))/86400000); return n<=0?"aujourd'hui":n===1?'hier':'il y a '+n+' j'; }
function bodi(){ try{ return (typeof fdxBodi==='function'?fdxBodi():[])[0]||null; }catch(e){ return null; } }
function sessIdx(date){ try{ return coIdx(iso(date)); }catch(e){ return null; } }
function sess(w,d){ const x=RETRO.weeks[w]&&RETRO.weeks[w].d[d]; if(!x) return null; let t=''; try{ t=rpTitre(rpExpand(rpArrow(rpSteps(x.t))),x.y,x.t); }catch(e){} if(!t) t=String(x.t||'').split(' · ')[0];
  let st=''; try{ st=(rpStatus(w,d)||{}).s||''; }catch(e){} return {w,d,x,t,st,date:rpDate(w,d)}; }
const stL=s=>s==='✓'?'faite':s==='◐'?'en partie':s==='✗'?'pas faite':'';
function events(){ const out=[]; (RETRO.weeks||[]).forEach((W,w)=>{ if(!W.ev) return; const m=W.ev.match(/(\d{2})(?:-\d{2})?\/(\d{2})/); let d=0; if(m) for(let i=0;i<7;i++) if(dm(rpDate(w,i))===m[1]+'/'+m[2]){ d=i; break; } out.push({w,d,date:rpDate(w,d),t:W.ev.split(' · ')[0],full:W.ev}); }); return out; }

function answers(q){ const A=[], has=re=>re.test(q);
  const card=(l,v,u,s,p,t,wide)=>{ if(t&&!okT(t)) t={tab:t.tab}; A.push({l,v,u,s,p:t&&t.tab?pathOf(t,p):p,t,wide}); };
  // Poids et composition
  const B=bodi(), M=B&&B.mesures||{}, bsrc=B?('Boditrax · '+dm(new Date(B.date+'T00:00:00'))):'';
  if(has(/\bpoids|\bkg\b|pese|pesee|maigrir/)){ let p=null; try{ p=fdPoidsNow(); }catch(e){} const v=p||M.poids; let goal=''; try{ const c=fdCfg(); if(c&&c.poids) goal=' · objectif '+fr(c.poids)+' kg'; }catch(e){}
    card('Poids',fr(v),'kg',(p?'dernière pesée':bsrc)+goal,'Corps › Nutrition › Stratégie',{tab:'food',fdx:'Stratégie'}); }
  if(has(/muscle|musculaire/)) card('Masse musculaire',fr(M.masse_musculaire_kg),'kg',bsrc,'Corps › Physio › Corps',{tab:'ext',phx:'Corps'});
  if(has(/gras|graisse|\bmg\b|fat/)) card('Masse grasse',fr(M.masse_grasse_pct),'%',bsrc,'Corps › Physio › Corps',{tab:'ext',phx:'Corps'});
  if(has(/visceral/)) card('Graisse viscérale',M.graisse_viscerale??null,'',bsrc,'Corps › Physio › Corps',{tab:'ext',phx:'Corps'});
  if(has(/\beau\b|hydrat/)) card('Eau corporelle',fr(M.eau_pct),'%',bsrc,'Corps › Physio › Énergie',{tab:'ext',phx:'Énergie'});
  if(has(/metabo|bmr|depense|kcal|calor/)){ card('Métabolisme de base',M.metabolisme_kcal?Math.round(M.metabolisme_kcal):null,'kcal',bsrc,'Corps › Physio › Énergie',{tab:'ext',phx:'Énergie'}); if(M.depense_kcal) card('Dépense estimée',Math.round(M.depense_kcal),'kcal',bsrc,'Corps › Physio › Énergie',{tab:'ext',phx:'Énergie'}); }
  if(has(/age metab/)) card('Âge métabolique',M.age_metabolique||null,'ans',bsrc,'Corps › Physio › Énergie',{tab:'ext',phx:'Énergie'});
  // Physiologie du matin
  const phy={tab:'progres',pgx:'Φ³',sub:'Physiologie'};
  if(has(/fc repos|frequence cardiaque de repos|\brepos\b|\brhr\b|pouls/)){ const r=lastDay(j=>gRingRhr(j)??gWatchRhr(j)); card('FC de repos',r?r[1]:null,'bpm',r?ago(r[0])+' · repère 48':'repère 48','Corps › Progrès › Φ³ › Physiologie',phy); }
  if(has(/\bvfc\b|\bhrv\b|variabilite/)){ const r=lastDay(j=>gRingHrv(j)??gWatchHrv(j)); card('VFC',r?Math.round(r[1]):null,'ms',r?ago(r[0]):'','Corps › Progrès › Φ³ › Physiologie',phy); }
  if(has(/sommeil|dormi|dodo|\bnuit\b|sleep/)){ const r=lastDay(j=>{ const u=j.ultra||{}, c=j.coros||{}; if(u.sleepMin) return u.sleepMin; const m=String(c.sommeil||'').match(/(\d+)\s*h\s*(\d+)?/); return m?+m[1]*60+ +(m[2]||0):null; });
    card('Sommeil',r?Math.floor(r[1]/60)+'h'+String(Math.round(r[1]%60)).padStart(2,'0'):null,'',r?ago(r[0]):'','Corps › Progrès › Φ³ › Physiologie',phy); }
  if(has(/\bp3\b|p³|p cube|\bforme\b|readiness|\brecup/)){ let P={}; try{ P=p3Day(iso(T()))||{}; }catch(e){} card('P³ du jour',P.score??null,'/100',P.score==null?'pas encore calculé ce matin':(P.why&&P.why[0]?P.why[0]:'forme du jour'),"Aujourd'hui",{tab:'auj'}); }
  // Repères fixes du profil
  if(has(/fc ?max|fcmax|frequence max/)) card('FC max',193,'bpm','mesurée, référence actuelle','Repère du profil',null);
  if(has(/\bseuil\b/)&&!has(/seance/)) card('FC de seuil',173,'bpm','provisoire, à confirmer en séance','Repère du profil',null);
  if(has(/\bcp\b|puissance critique|stryd|watt|\bw\b/)) card('CP Stryd',300,'W','puissance critique','Repère du profil',null);
  if(has(/\bzones?\b/)) card('Zones FC (réserve)','<134 · 134-155 · 156-170 · 171-176 · 177-186 · >186','','récup · endurance · puissance aérobie · seuil · anaérobie','Repère du profil',null,true);
  // Séances
  const now=T(), dayRe=JL.findIndex(j=>q.includes(j));
  const pick=[]; if(has(/aujourd|\bauj\b|du jour|ce soir|ce matin/)) pick.push([now,"Aujourd'hui"]);
  if(has(/demain/)) pick.push([addDays(now,1),'Demain']); if(has(/\bhier\b/)) pick.push([addDays(now,-1),'Hier']);
  if(dayRe>=0){ const cur=(now.getDay()+6)%7; let off=dayRe-cur; if(has(/dernier|passe|precedent/)&&off>=0) off-=7; else if(off<0&&!has(/dernier|passe|precedent/)) off+=7; pick.push([addDays(now,off),JL[dayRe][0].toUpperCase()+JL[dayRe].slice(1)]); }
  const dd=q.match(/\b(\d{1,2})[\/.](\d{1,2})\b/); if(dd){ const y=now.getFullYear(); let dt=new Date(y,+dd[2]-1,+dd[1]); if(dt-now<-200*864e5) dt=new Date(y+1,+dd[2]-1,+dd[1]); pick.push([dt,(l=>l[0].toUpperCase()+l.slice(1))(JL[(dt.getDay()+6)%7])]); }
  if(!pick.length&&has(/\bseance|entrainement|programme|\btraining\b|je fais quoi|au menu/)) pick.push([now,"Aujourd'hui"]);
  pick.forEach(([dt,lab])=>{ const ix=sessIdx(dt), s=ix&&sess(ix[0],ix[1]); if(!s) return; card(lab+' · '+dm(dt),s.x.y==='off'?'Repos':s.t,'',[(typeof FD_TY!=='undefined'&&FD_TY[s.x.y])||'',stL(s.st)].filter(Boolean).join(' · '),'Plan › '+JL[ix[1]]+' '+dm(dt),{plan:ix},true); });
  if(has(/semaine|\bphase\b|\bbloc\b|cycle/)){ try{ const w=rpCur(), W=RETRO.weeks[w]; card('Semaine '+(w+1)+' · '+(W.ph||''),W.fo||'','',W.ke||'','Plan',{tab:'retro'},true); }catch(e){} }
  if(has(/\bvma\b/)){ const ix=sessIdx(now); if(ix){ for(let k=ix[0]*7+ix[1];k<RETRO.weeks.length*7;k++){ const w=Math.floor(k/7),d=k%7, x=RETRO.weeks[w].d[d]; if(x&&x.y==='vma'&&rpDate(w,d)>=new Date(iso(now)+'T00:00:00')){ const s=sess(w,d); card('Prochaine VMA · '+JL[d]+' '+dm(s.date),s.t,'','','Plan › '+JL[d]+' '+dm(s.date),{plan:[w,d]},true); break; } } } }
  // Échéances
  if(has(/hyrox|grand palais|10 ?km|course|\brace\b|compet|echeance|j ?-|combien de (jours|semaines)|avant|objectif/)){ const t0=new Date(iso(now)+'T00:00:00');
    events().filter(e=>e.date>=t0).filter(e=>{ const n=N(e.full); return has(/hyrox|grand palais/)?/hyrox/.test(n)&&(has(/grand palais/)?/grand palais/.test(n):true):has(/10 ?km/)?/10 km/.test(n):true; }).slice(0,3).forEach(e=>{ const n=Math.round((e.date-t0)/864e5); card(e.t,n===0?"C'est aujourd'hui":'J-'+n,'',(n>=14?Math.floor(n/7)+' sem. '+(n%7?n%7+' j':'')+' · ':'')+e.full.split(' · ').slice(1).join(' · '),'Plan › '+JL[e.d]+' '+dm(e.date),{plan:[e.w,e.d]}); }); }
  A.forEach(a=>{ if(a.v==null||a.v===''){ a.v='–'; a.u=''; a.s=a.s||'pas de mesure récente'; } }); return A; }

function planHits(q){ if(q.length<3) return []; const toks=q.split(' ').filter(t=>t.length>1), out=[];
  (RETRO.weeks||[]).forEach((W,w)=>W.d.forEach((x,d)=>{ if(!x) return; const hay=N(x.t+' '+((typeof FD_TY!=='undefined'&&FD_TY[x.y])||x.y)+' '+JL[d]+' '+dm(rpDate(w,d))+' semaine '+(w+1)+' s'+(w+1));
    if(toks.every(t=>hay.includes(t))) out.push(sess(w,d)); }));
  const t0=new Date(iso(T())+'T00:00:00'); out.sort((a,b)=>Math.abs(a.date-t0)-Math.abs(b.date-t0)); return out.slice(0,8).sort((a,b)=>a.date-b.date); }

function noteHits(q){ if(q.length<3) return []; const toks=q.split(' ').filter(t=>t.length>2), S=state.suivi||{}, out=[];
  Object.keys(S).sort().reverse().forEach(k=>{ const sd=S[k]||{}; Object.keys(sd).forEach(f=>{ if(!/^(notes|ressenti)$|_note$/.test(f)) return; const v=String(sd[f]||''); if(v&&toks.every(t=>N(v).includes(t))) out.push({k,f,v}); }); });
  return out.slice(0,6); }

function mapHits(q){ if(!q) return []; const toks=q.split(' ').filter(Boolean);
  return MAP.filter(m=>okT(m[3])).map(m=>{ const hay=N(m[0]+' '+m[1]+' '+m[2]), words=hay.split(' '); let sc=0; for(const t of toks){ if(words.includes(t)) sc+=3; else if(words.some(w=>w.startsWith(t))) sc+=2; else if(t.length>3&&hay.includes(t)) sc+=1; else return null; } return {m,sc}; })
   .filter(Boolean).sort((a,b)=>b.sc-a.sc).slice(0,8).map(x=>x.m); }

/* ---------- Rendu ---------- */
const SUG=['Poids','FC repos','VFC','Sommeil','Séance de demain','Prochaine VMA','Hyrox J-','Zones','Masse grasse','Semaine'];
function recent(){ try{ return JSON.parse(localStorage.getItem('qs-recent')||'[]'); }catch(e){ return []; } }
function remember(q){ if(!q||q.length<2) return; try{ const r=[q,...recent().filter(x=>N(x)!==N(q))].slice(0,6); localStorage.setItem('qs-recent',JSON.stringify(r)); }catch(e){} }
function hl(txt,q){ let s=E(txt); q.split(' ').filter(t=>t.length>2).forEach(t=>{ const n=N(txt); let i=n.indexOf(t); if(i<0) return; const raw=String(txt).slice(i,i+t.length); s=s.replace(E(raw),'<mark>'+E(raw)+'</mark>'); }); return s; }

function draw(){ const b=document.getElementById('qsB'); if(!b) return; for(const k in GO) delete GO[k];
  const raw=QS.q, q=N(raw);
  if(!q){ const r=recent(); b.innerHTML=`${r.length?`<div class="qs-h">Récentes</div><div class="qs-chips">${r.map(x=>`<button type="button" data-qsq="${E(x)}">${E(x)}</button>`).join('')}</div>`:''}
    <div class="qs-h">Essaie</div><div class="qs-chips">${SUG.map(x=>`<button type="button" data-qsq="${E(x)}">${E(x)}</button>`).join('')}</div>
    <p class="qs-e" style="padding-top:22px">Tape une donnée (poids, VFC, séance de jeudi, 15/12…) ou une fonction (ajouter un bilan, export…). urmate. te donne la valeur et t'emmène au bon endroit.</p>`; return; }
  let A=[],P=[],Nt=[],M=[]; try{ A=answers(q); }catch(e){} try{ P=planHits(q); }catch(e){} try{ Nt=noteHits(q); }catch(e){} try{ M=mapHits(q); }catch(e){}
  let h='';
  if(A.length) h+=`<div class="qs-h">Réponse</div><div class="qs-ans">${A.map(a=>{ const id=a.t?reg(a.t):''; return `<button type="button" class="qs-a${a.wide?' w':''}${id?'':' na'}" ${id?`data-qsgo="${id}"`:''}><span class="l">${E(a.l)}</span><span class="v">${E(a.v)}${a.u?`<small>${E(a.u)}</small>`:''}</span>${a.s?`<span class="s">${E(a.s)}</span>`:''}<span class="p">${E(a.p)}${id?' ›':''}</span></button>`; }).join('')}</div>`;
  if(M.length) h+=`<div class="qs-h">Où trouver</div><div class="qs-l">${M.map(m=>{ let t=m[3]; if(t.plan==='today'){ const ix=sessIdx(T()); t=ix?{plan:ix}:{tab:'retro'}; } return `<button type="button" class="qs-r" data-qsgo="${reg(t)}"><i style="--c:var(--accent,#36e28a)"></i><span><b>${hl(m[0],q)}</b><span class="d">${E(pathOf(m[3],m[1]))}</span></span><em>›</em></button>`; }).join('')}</div>`;
  if(P.length) h+=`<div class="qs-h">Dans ton plan</div><div class="qs-l">${P.map(s=>`<button type="button" class="qs-r" data-qsgo="${reg({plan:[s.w,s.d]})}"><i style="--c:${TY_COL[s.x.y]||'#3a3b41'}"></i><span><b>${hl(s.x.y==='off'?'Repos':s.t,q)}</b><span class="d">${JL[s.d][0].toUpperCase()+JL[s.d].slice(1)} ${dm(s.date)} · S${s.w+1}${stL(s.st)?' · '+stL(s.st):''}</span></span><em>›</em></button>`).join('')}</div>`;
  if(Nt.length) h+=`<div class="qs-h">Dans tes notes</div><div class="qs-l">${Nt.map(n=>{ const ix=sessIdx(new Date(n.k+'T00:00:00')); return `<button type="button" class="qs-r" data-qsgo="${reg(ix?{plan:ix}:{tab:'retro'})}"><i></i><span><b>${hl(n.v.length>110?n.v.slice(0,110)+'…':n.v,q)}</b><span class="d">${dm(new Date(n.k+'T00:00:00'))} · ${n.f==='ressenti'?'ressenti':'note'}</span></span><em>›</em></button>`; }).join('')}</div>`;
  if(!h) h=`<div class="qs-e">Rien trouvé pour « ${E(raw)} ».<br>Pose la question à urmate. directement.<br><button type="button" data-qsask="1">Demander à urmate.</button></div>`;
  b.innerHTML=h; }

function open(pre){ if(QS.open) return; QS.open=true; QS.q=pre||''; const o=document.createElement('div'); o.id='qsOv'; o.setAttribute('role','dialog'); o.setAttribute('aria-label','Recherche rapide');
  o.innerHTML=`<div class="qs-top"><label class="qs-f"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="qsIn" type="text" enterkeyhint="search" autocomplete="off" placeholder="Poids, VFC, séance de jeudi…" value="${E(QS.q)}"><button type="button" class="qs-clr" data-qsclr="1" aria-label="Effacer" ${QS.q?'':'hidden'}>×</button></label><button type="button" class="qs-x" data-qsx="1">Fermer</button></div><div class="qs-b" id="qsB"></div>`;
  document.body.appendChild(o); document.body.classList.add('qs-lock'); draw(); const i=document.getElementById('qsIn'); setTimeout(()=>i&&i.focus(),30);
  i.addEventListener('input',()=>{ QS.q=i.value; o.querySelector('[data-qsclr]').hidden=!i.value; draw(); });
  i.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); const f=o.querySelector('[data-qsgo]'); if(f) f.click(); } }); }

document.addEventListener('click',e=>{ const t=e.target.closest&&e.target.closest('[data-qsopen],[data-qsx],[data-qsclr],[data-qsq],[data-qsgo],[data-qsask]'); if(!t) return;
  e.preventDefault(); e.stopPropagation();
  if(t.dataset.qsopen){ open(); return; }
  if(t.dataset.qsx){ close(); return; }
  if(t.dataset.qsclr){ const i=document.getElementById('qsIn'); QS.q=''; i.value=''; t.hidden=true; draw(); i.focus(); return; }
  if(t.dataset.qsq!=null){ const i=document.getElementById('qsIn'); QS.q=t.dataset.qsq; i.value=QS.q; document.querySelector('[data-qsclr]').hidden=false; draw(); return; }
  if(t.dataset.qsgo){ remember(QS.q.trim()); go(GO[t.dataset.qsgo]); return; }
  if(t.dataset.qsask){ const q=QS.q; remember(q.trim()); close(); state.tab='coach'; render(); setTimeout(()=>{ const i=document.getElementById('coIn'); if(i){ i.value=q; i.focus(); } },80); } },true);
document.addEventListener('keydown',e=>{ if(QS.open&&e.key==='Escape'){ close(); return; }
  const tg=e.target, typing=tg&&(/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||tg.isContentEditable);
  if(!QS.open&&((e.key==='k'&&(e.metaKey||e.ctrlKey))||(e.key==='/'&&!typing))){ e.preventDefault(); open(); } });

function mount(){ if(document.querySelector('[data-qsopen]')) return; const cx=document.querySelector('header.head [data-cxopen]'); if(!cx) return;
  const b=document.createElement('button'); b.type='button'; b.className='qs-btn'; b.dataset.qsopen='1'; b.setAttribute('aria-label','Recherche rapide');
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'; cx.parentNode.insertBefore(b,cx); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount); else mount();
window.qsOpen=open;
})();
