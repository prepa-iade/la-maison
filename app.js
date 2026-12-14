// La maison : interface, chargée par le script Google.
document.body.innerHTML="<header class=\"wrap\">\n  <div class=\"top\"><span class=\"brand\"><svg class=\"logo\" width=\"40\" height=\"40\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"14\" fill=\"#7b6cf6\"/><path d=\"M12 23.5L24 13l12 10.5V35a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2z\" fill=\"#fff\"/><rect x=\"20.5\" y=\"27\" width=\"7\" height=\"10\" rx=\"1.5\" fill=\"#7b6cf6\"/><path d=\"M35.5 7l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z\" fill=\"#ffcf5c\"/></svg><span><b>La maison</b><span class=\"hello\" id=\"hello\"></span></span></span>\n    <span style=\"display:flex;gap:8px\"><button class=\"gear\" data-manage aria-label=\"Toutes les tâches\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path d=\"M9 6h11M9 12h11M9 18h11\"/><circle cx=\"4.5\" cy=\"6\" r=\"1.2\"/><circle cx=\"4.5\" cy=\"12\" r=\"1.2\"/><circle cx=\"4.5\" cy=\"18\" r=\"1.2\"/></svg></button><button class=\"gear\" data-set aria-label=\"Réglages\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg></button></span></div>\n  <div class=\"hero\"><div class=\"ring\" id=\"ring\"></div><div><h1 id=\"title\">La maison</h1><div class=\"sub\" id=\"sub\"></div></div></div>\n  <div class=\"meteo\" id=\"meteo\"></div>\n  <p class=\"rh\"><b>Par catégorie</b><span>touche pour filtrer</span></p>\n  <div class=\"rooms\" id=\"rooms\"></div>\n</header>\n<div class=\"wrap\"><div class=\"tabs\" id=\"tabs\" role=\"tablist\"></div></div>\n<main class=\"wrap\" id=\"main\"><div class=\"status\">Chargement…</div></main>\n<button class=\"fab\" data-new aria-label=\"Ajouter une tâche\"><svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg></button>\n<div id=\"layer\"></div>\n";
{
/* ---------- tâches de départ (aucune attribution) ---------- */
const SEED=[
['machine','Tourner une machine','Linge',{kind:'every',every:2,label:'3 fois par semaine'},0],
['etendre','Étendre le linge','Linge',{kind:'every',every:2,label:'3 fois par semaine'},0],
['plier','Plier et ranger le linge','Linge',{kind:'every',every:2,label:'3 fois par semaine'},1],
['draps','Changer les draps','Linge',{kind:'every',every:14,label:'toutes les 2 semaines',vars:['chambre enfant','chambre parents']},6],
['serviettes','Changer serviettes, torchons et chiffons','Linge',{kind:'every',every:30,label:'1 fois par mois'},13],
['repassage','Repassage','Linge',{kind:'need',label:'quand il faut'}],
['menus','Faire les menus','Repas',{kind:'week',days:[0,3],label:'2 fois par semaine'}],
['liste','Faire la liste de courses','Repas',{kind:'week',days:[0,3],label:'2 fois par semaine'}],
['courses','Faire les courses','Repas',{kind:'week',days:[1,4],label:'2 fois par semaine'}],
['repas','Préparer le repas','Repas',{kind:'every',every:1,label:'tous les jours'},0],
['lv','Vider le lave-vaisselle','Repas',{kind:'every',every:1,label:'tous les jours'},0],
['robot','Lancer l\'aspirateur robot','Ménage',{kind:'week',days:[2,5],label:'2 fois par semaine'}],
['aspi','Aspirateur à l\'étage','Ménage',{kind:'every',every:14,label:'tous les 15 jours'},3],
['serpi','Serpillère en bas','Ménage',{kind:'every',every:30,label:'1 fois par mois'},7],
['vitres','Laver les vitres','Ménage',{kind:'season',windows:[['03-15','05-31'],['09-15','11-15']],label:'printemps et automne'}],
['frigo','Dégivrer et nettoyer le frigo','Ménage',{kind:'season',windows:[['03-15','05-31'],['09-15','11-15']],label:'printemps et automne'}],
['poele','Laver le poêle','Ménage',{kind:'every',every:2,label:'tous les 2 jours'},0],
['douche','Douche et baignoire (nettoyage, détartrage)','Ménage',{kind:'every',every:30,label:'1 fois par mois'},5],
['robinets','Robinets cuisine, salle de bain et WC','Ménage',{kind:'every',every:7,label:'1 fois par semaine'},2],
['wc','WC (nettoyage, détartrage)','Ménage',{kind:'every',every:7,label:'1 fois par semaine'},1],
['voiture','Nettoyer la voiture','Ménage',{kind:'every',every:30,label:'1 fois par mois'},20],
['cargo','Nettoyer le vélo cargo','Ménage',{kind:'every',every:30,label:'1 fois par mois'},14],
['velogris','Nettoyer le vélo gris','Ménage',{kind:'every',every:30,label:'1 fois par mois'},22],
['terrasse','Nettoyer la terrasse','Ménage',{kind:'season',windows:[['04-01','05-31'],['07-01','08-31']],label:'2 fois au printemps et en été'}],
['etageres','Dépoussiérer les étagères','Ménage',{kind:'every',every:14,label:'tous les 15 jours'},4],
['tiroirs','Laver les tiroirs de la cuisine','Ménage',{kind:'every',every:365,label:'1 fois par an'},120],
['poubelles','Poubelles à sortir ?','Ménage',{kind:'every',every:1,check:true,label:'à vérifier chaque jour'},0],
['conteneur','Sortir ou rentrer le conteneur','Ménage',{kind:'week',days:[1,4],label:'2 fois par semaine'}],
['verre','Aller au verre','Ménage',{kind:'every',every:60,label:'tous les 2 mois'},16]];

const CATS=['Linge','Repas','Ménage'];
const WD=['dim','lun','mar','mer','jeu','ven','sam'];
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today=()=>ymd(new Date());
const add=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return ymd(d)};
const diff=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const fmt=s=>parse(s).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'});
const local={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function setTheme(t){if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;
  try{const bg=getComputedStyle(document.body).backgroundColor;window.top.postMessage({maison:'fond',bg},'*')}catch(e){}}
setTheme(local.get('theme')||'');
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(!local.get('theme'))setTheme('')})}catch(e){}

/* ---------- stockage : Google Apps Script, ou aperçu local ---------- */
const GAS=typeof google!=='undefined'&&google.script&&google.script.run;
const call=(fn,...a)=>new Promise((ok,ko)=>{
  if(GAS){google.script.run.withSuccessHandler(ok).withFailureHandler(ko)[fn](...a);return}
  const st=JSON.parse(local.get('demo')||'{"tasks":[],"names":{"a":"","b":""},"seeded":false}');
  if(fn==='seed'&&!st.seeded){st.tasks=a[0];st.seeded=true}
  if(fn==='saveTask'){const i=st.tasks.findIndex(t=>t.id===a[0].id);i<0?st.tasks.push(a[0]):st.tasks[i]=a[0]}
  if(fn==='deleteTask')st.tasks=st.tasks.filter(t=>t.id!==a[0]);
  if(fn==='saveNames')st.names=a[0];
  local.set('demo',JSON.stringify(st));setTimeout(()=>ok(st),150);
});

let meteo={},tasks=[],names={a:'',b:''},loaded=false,showAll=false,me=local.get('me')||'';
const nm=p=>p==='ab'?nm('a')+' et '+nm('b'):names[p]||(p==='a'?'Personne 1':'Personne 2');

function nextAfter(t,from){
  if(t.kind==='every')return add(from,Math.max(1,+t.every||1));
  if(t.kind==='week'){const ds=t.days||[];if(!ds.length)return add(from,7);for(let i=1;i<=7;i++){const s=add(from,i);if(ds.includes(parse(s).getDay()))return s}}
  if(t.kind==='season'){const y=+from.slice(0,4);let best=null;
    for(const yy of [y,y+1])for(const w of (t.windows||[])){const s=yy+'-'+w[0];if(s>from&&(!best||s<best))best=s}
    return best}
  return null;
}
function buildSeed(){
  const td=today();
  return SEED.map(([id,name,cat,o,off])=>{const t={id,name,cat,who:'',vars:[],vi:0,check:false,...o};
    if(t.kind==='need')t.next=null;
    else if(t.kind==='every')t.next=add(td,off||0);
    else if(t.kind==='week')t.next=t.days.includes(parse(td).getDay())?td:nextAfter(t,td);
    else t.next=nextAfter(t,add(td,-1));
    return t});
}
const POIDS={machine:1,etendre:1,plier:2,draps:2,serviettes:1,repassage:3,menus:2,liste:2,courses:3,repas:3,lv:1,
  serpi:2,vitres:3,frigo:3,poele:2,douche:3,robinets:1,wc:2,voiture:3,cargo:2,velogris:1,terrasse:3,etageres:2,tiroirs:2,
  poubelles:1,conteneur:1,verre:1,microondes:1,four:1,detartrage:1,grillepain:1};
const poids=t=>+t.poids||POIDS[t.id]||2;
const PN={1:'léger',2:'moyen',3:'lourd'};
function freq(t){
  if(t.label)return t.label;
  if(t.kind==='every')return t.every==1?'tous les jours':`tous les ${t.every} jours`;
  if(t.kind==='week')return (t.days||[]).map(d=>WD[d]).join(', ');
  if(t.kind==='season')return 'saisonnière';
  return 'quand il faut';
}

/* ---------- affichage ---------- */
const CHECK='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const IC={
 Linge:'<path d="M8 4l-4.5 3 2 4L8 10v10h8V10l2.5 1 2-4L16 4c-.8 1.6-2.2 2.4-4 2.4S8.8 5.6 8 4z"/>',
 Repas:'<path d="M4 10h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6zM2.5 10h19M9 6.5c0-1 1-1.5 1-2.5M13 6.5c0-1 1-1.5 1-2.5"/>',
 Ménage:'<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6zM18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8zM6 15.5l.6 1.4 1.4.6-1.4.6L6 19.5l-.6-1.4-1.4-.6 1.4-.6z"/>'};
const icon=(c,n=24)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${IC[c]||IC['Ménage']}</svg>`;
const cv=c=>CATS.includes(c)?`--c:var(--${c});--bg-c:var(--${c}-bg)`:'--c:var(--brand);--bg-c:var(--track)';
const span=t=>t.kind==='every'?Math.max(1,+t.every||1):t.kind==='week'?Math.max(1,Math.round(7/Math.max(1,(t.days||[]).length))):t.kind==='season'?120:0;
function fresh(t,td){ // 1 = tout propre, 0 = à faire
  if(!t.next)return null;
  const left=diff(td,t.next);if(left<=0)return 0;
  let tot=span(t);if(t.lastAt){const d=diff(ymd(new Date(t.lastAt)),t.next);if(d>0)tot=d}
  return Math.max(0,Math.min(1,left/Math.max(tot,left)));
}
const fcol=f=>f>.5?'var(--ok)':f>.2?'var(--sun)':'var(--late)';
function item(t,td){
  const f=fresh(t,td);const bits=[];
  if(t.next&&t.next<td){const d=diff(t.next,td);bits.push(`<span class="l">${d===1?'en retard depuis hier':'en retard de '+d+' jours'}</span>`)}
  else if(t.next===td)bits.push('<span>aujourd\'hui</span>');
  else if(t.next)bits.push(`<span>${diff(td,t.next)===1?'demain':'dans '+diff(td,t.next)+' jours'}</span>`);
  else bits.push(`<span>${esc(freq(t))}</span>`);
  if(t.vars&&t.vars.length)bits.push(`<span>${esc(t.vars[(t.vi||0)%t.vars.length])}</span>`);
  if(t.who)bits.push(`<span>${esc(nm(t.who))}</span>`);
  const bar='';const _b=f===null?'':`<span class="bar"><span style="width:${Math.max(f*100,4)}%;background:${t.next<td?'var(--late)':fcol(f)}"></span></span>`;
  return `<div class="task" data-id="${esc(t.id)}" style="${cv(t.cat)}"><span class="chip">${icon(t.cat)}</span>
  <button class="body" data-open="${esc(t.id)}"><span class="name">${esc(t.name)}</span>${bar}<span class="meta">${bits.join('')}</span></button>
  <button class="chk" data-done="${esc(t.id)}" aria-label="${t.check?'Vérifié':'Fait'} : ${esc(t.name)}">${CHECK}</button></div>`;
}
let room='';let tab='jour';
const TIC=(()=>{const sv=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;return{
 jour:sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
 sem:sv('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M7 14h10"/>'),
 mois:sv('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.5h.01M12 17.5h.01"/>'),
 an:sv('<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4"/><path d="M12 8v4l2.5 2"/>'),
 bilan:sv('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>')}})();
const TABS=[['jour','Aujourd\'hui'],['sem','Semaine'],['mois','Mois'],['an','Année'],['bilan','Bilan']];
function period(t){
  if(t.kind==='need')return 'sem';
  if(t.kind==='season')return 'an';
  if(/semaine/.test(t.label||''))return 'sem';
  const n=span(t);return n<=2?'sem':n<=14?'sem':n<=60?'mois':'an';
}
function bilan(all){
  const ev=[];for(const t of all){if(room&&t.cat!==room)continue;for(const [ts,by] of (t.log||(t.lastAt?[[t.lastAt,t.lastBy]]:[])))ev.push({ts,by,t})}
  ev.sort((a,b)=>b.ts-a.ts);
  const td=today(),mo=Date.now()-30*864e5;
  const pt={a:0,b:0};for(const e of ev){if(e.ts<mo)continue;const w=poids(e.t);if(e.by==='a'||e.by==='b')pt[e.by]+=w;else if(e.by==='ab'){pt.a+=w/2;pt.b+=w/2}}
  const tot=pt.a+pt.b,pa=tot?Math.round(pt.a/tot*100):50;
  let h=room?`<p class="note" style="margin:6px 4px 0">Seulement : ${esc(room)} · <button class="more" style="display:inline;width:auto;min-height:0;margin:0;border:0;padding:0;text-decoration:underline" data-room="${room}">tout afficher</button></p>`:'';
  const msg=!tot?'Pas encore assez de tâches cochées avec un prénom.':pa>=40&&pa<=60?'C\'est plutôt équilibré.':`Ce mois-ci, un peu plus porté par ${esc(nm(pa>60?'a':'b'))}.`;
  h+=`<div class="hero" style="grid-template-columns:1fr;margin-top:10px"><div><h1 style="margin:0;font-size:20px">Répartition de l'effort</h1><div class="sub">30 derniers jours · ${msg}</div></div>
   ${tot?`<div class="split"><span style="width:${pa}%;background:var(--brand)"></span><span style="width:${100-pa}%;background:var(--Repas)"></span></div><div class="splitn"><span><i style="background:var(--brand)"></i>${esc(nm('a'))}</span><span>${esc(nm('b'))}<i style="background:var(--Repas)"></i></span></div>`:''}
   <div class="note" style="font-size:13px">Chaque tâche compte selon son effort : légère, moyenne ou lourde (modifiable dans la tâche). « Tous les deux » compte pour moitié chacun.</div></div>`;
  if(!ev.length)return h+'<div class="calm" style="margin-top:14px">Rien n\'a encore été coché. Chaque tâche faite apparaîtra ici.</div>';
  const days={};for(const e of ev.slice(0,300)){const d=ymd(new Date(e.ts));(days[d]??=[]).push(e)}
  for(const [d,arr] of Object.entries(days)){
    const lab=d===td?'Aujourd\'hui':d===add(td,-1)?'Hier':parse(d).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
    h+=`<h2 style="text-transform:capitalize">${esc(lab)} <small>${arr.length}</small></h2><div class="list">`+arr.map(e=>`<div class="task" style="${cv(e.t.cat)}"><span class="chip">${icon(e.t.cat)}</span><span><span class="name">${esc(e.t.name)}</span><span class="meta" style="margin-top:4px"><span>${new Date(e.ts).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}</span>${e.by?`<span>${esc(nm(e.by))}</span>`:''}</span></span><button class="undo" data-undo="${esc(e.t.id)}" data-ts="${e.ts}">Annuler</button></div>`).join('')+'</div>';
  }
  return h;
}
const MT={aide:['Besoin d\'aide','var(--late)','Besoin d\'un coup de main'],ok:['Ça va','var(--sun)','Ça va'],dispo:['Dispo','var(--ok)','Dispo pour en faire plus']};
const ago=ts=>{const m=Math.round((Date.now()-ts)/6e4);return m<60?'à l\'instant':m<1440?'il y a '+Math.round(m/60)+' h':'il y a '+Math.round(m/1440)+' j'};
const vivant=x=>x&&x.etat&&Date.now()-x.at<3*864e5;
function meteoHtml(){
  const row=(p,mine)=>{const x=meteo[p];const v=vivant(x);const lab=v?MT[x.etat][0]:(mine?'Comment tu te sens ?':'Pas de météo');
    return `<button class="mt" ${mine?'data-meteo':''} ${mine?'':'tabindex="-1"'}><span class="dot" style="background:${v?MT[x.etat][1]:'var(--track)'}"></span><span><b>${esc(nm(p))}</b><small style="color:var(--ink)">${esc(lab)}</small>${v?`<small>${x.mot?'« '+esc(x.mot)+' » · ':''}${ago(x.at)}</small>`:''}</span></button>`};
  if(!me)return `<button class="mt" data-set><span class="dot" style="background:var(--track)"></span><span><b>Météo du foyer</b><small>Indique à qui est ce téléphone dans les réglages pour partager ta météo.</small></span><em>régler</em></button>`;
  return row(me,true)+row(me==='a'?'b':'a',false);
}
function meteoSheet(){
  const x=meteo[me]||{};let et=vivant(x)?x.etat:'';
  const o=sheet(`<h3>Ta météo</h3><div class="note">${esc(nm(me==='a'?'b':'a'))} la verra en haut de son écran. Elle s'efface au bout de 3 jours.</div>
  <div class="seg" id="mSeg" style="flex-direction:column;margin-top:14px">${Object.entries(MT).map(([k,[,,l]])=>`<button type="button" data-m="${k}" aria-pressed="${et===k}">${l}</button>`).join('')}</div>
  <label for="mMot">Un mot (facultatif)</label><input id="mMot" maxlength="80" value="${esc(vivant(x)?x.mot||'':'')}" placeholder="ex. grosse semaine au boulot">
  <div class="foot"><button class="btn main" data-msave>Partager</button>${vivant(x)?'<button class="btn" data-mclear>Effacer ma météo</button>':''}</div>`);
  o.querySelector('#mSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;et=b.dataset.m;for(const y of o.querySelectorAll('#mSeg button'))y.setAttribute('aria-pressed',y.dataset.m===et)};
  const put=async v=>{close();const prev=meteo[me];meteo[me]=v;render();try{apply(await call('saveTask',v))}catch(e){meteo[me]=prev;render();toast('Pas de connexion, réessayez.')}};
  o.querySelector('[data-msave]').onclick=()=>{if(!et){toast('Choisis comment tu te sens.');return}put({id:'_meteo_'+me,name:'Météo '+nm(me),cat:'_',kind:'need',who:me,etat:et,mot:o.querySelector('#mMot').value.trim(),at:Date.now()})};
  const c=o.querySelector('[data-mclear]');if(c)c.onclick=()=>put({id:'_meteo_'+me,name:'Météo '+nm(me),cat:'_',kind:'need',who:me,etat:'',mot:'',at:Date.now()});
}
function todayView(all,td){
  const vis=all.filter(t=>!room||t.cat===room);
  const sec=(h,arr)=>arr.length?`<h2>${h} <small>${arr.length}</small></h2><div class="list">${arr.map(x=>item(x,td)).join('')}</div>`:'';
  const late=vis.filter(t=>t.next&&t.next<td).sort((a,b)=>a.next<b.next?-1:1);
  const now=vis.filter(t=>t.next===td);
  const tom=vis.filter(t=>t.next===add(td,1));
  const doneToday=[];for(const t of vis)for(const [ts,by] of (t.log||(t.lastAt?[[t.lastAt,t.lastBy]]:[])))if(ymd(new Date(ts))===td)doneToday.push({ts,by,t});
  doneToday.sort((a,b)=>b.ts-a.ts);
  let h=room?`<p class="note" style="margin:6px 4px 0">Seulement : ${esc(room)} · <button class="more" style="display:inline;width:auto;min-height:0;margin:0;border:0;padding:0;text-decoration:underline" data-room="${room}">tout afficher</button></p>`:'';
  h+=sec('En retard',late);
  h+=now.length?sec('Aujourd\'hui',now):(late.length?'':'<h2>Aujourd\'hui</h2><div class="calm">Tout est fait pour aujourd\'hui. Bravo !</div>');
  if(doneToday.length)h+=`<h2>Déjà fait <small>${doneToday.length}</small></h2><div class="list">`+doneToday.map(e=>`<div class="task fait" style="${cv(e.t.cat)}"><span class="chip">${icon(e.t.cat)}</span><span><span class="name">${esc(e.t.name)}</span><span class="meta" style="margin-top:4px"><span>${new Date(e.ts).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}</span>${e.by?`<span>${esc(nm(e.by))}</span>`:''}</span></span><button class="undo" data-undo="${esc(e.t.id)}" data-ts="${e.ts}">Annuler</button></div>`).join('')+'</div>';
  h+=sec('Demain',tom);
  return h;
}
const avg=arr=>{const v=arr.map(t=>fresh(t,today())).filter(x=>x!==null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length*100):100};
function render(){
  const td=today();
  $('#hello').textContent=(me?'Bonjour '+nm(me)+' · ':'')+new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  if(!loaded)return;
  const all=tasks;
  const doneT=new Set();for(const t of all)for(const [ts] of (t.log||(t.lastAt?[[t.lastAt]]:[])))if(ymd(new Date(ts))===td)doneT.add(t.id);
  const due=all.filter(t=>t.next&&t.next<=td);const late=due.filter(t=>t.next<td).length;
  const nd=doneT.size,tot=nd+due.length,p=tot?nd/tot:1;const C=2*Math.PI*44;
  $('#ring').innerHTML=`<svg viewBox="0 0 104 104" width="100%" height="100%"><circle cx="52" cy="52" r="44" fill="none" stroke="var(--track)" stroke-width="12"/><circle cx="52" cy="52" r="44" fill="none" stroke="var(--ok)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C*p} ${C}"/></svg><b>${tot?nd+'/'+tot:'0'}</b>`;
  $('#title').textContent=!due.length?'Tout est fait pour aujourd\'hui':due.length===1?'Encore 1 tâche':'Encore '+due.length+' tâches';
  $('#sub').textContent=(nd?nd+(nd>1?' faites':' faite')+' aujourd\'hui':'Rien de coché aujourd\'hui')+(late?' · '+late+' en retard':'');
  $('#rooms').innerHTML=CATS.map(c=>{const n=due.filter(t=>t.cat===c).length;const d=all.filter(t=>t.cat===c&&doneT.has(t.id)).length;const q=n+d?d/(n+d):1;return `<button class="room" data-room="${c}" aria-pressed="${room===c}" style="${cv(c)}"><span class="ic">${icon(c,18)}</span><b>${c}<small>${n?n+' à faire':'fait'}</small></b><span class="mini"><span style="width:${q*100}%;background:var(--c)"></span></span></button>`}).join('');
  $('#meteo').innerHTML=meteoHtml();
  $('#tabs').innerHTML=TABS.map(([k,l])=>{const n=k==='jour'?all.filter(t=>t.next&&t.next<=td&&(!room||t.cat===room)).length:0;return `<button role="tab" data-tab="${k}" aria-selected="${tab===k}">${TIC[k]}${l}${n?`<i>${n}</i>`:''}</button>`}).join('');
  $('.fab').hidden=tab==='bilan';
  if(tab==='bilan'){$('#main').innerHTML=bilan(all);return}
  if(tab==='jour'){$('#main').innerHTML=todayView(all,td);return}
  const vis=all.filter(t=>period(t)===tab&&(!room||t.cat===room));
  const now=vis.filter(t=>t.next&&t.next<=td).sort((a,b)=>a.next<b.next?-1:1);
  const next=vis.filter(t=>t.next&&t.next>td).sort((a,b)=>a.next<b.next?-1:1);
  const need=vis.filter(t=>t.kind==='need');
  const sec=(h,arr)=>arr.length?`<h2>${h} <small>${arr.length}</small></h2><div class="list">${arr.map(x=>item(x,td)).join('')}</div>`:'';
  let html=room?`<p class="note" style="margin:6px 4px 0">Seulement : ${esc(room)} · <button class="more" style="display:inline;width:auto;min-height:0;margin:0;border:0;padding:0;text-decoration:underline" data-room="${room}">tout afficher</button></p>`:'';
  html+=now.length?sec('À faire',now):(vis.length?'<h2>À faire</h2><div class="calm">Rien à faire ici pour l\'instant. Bravo !</div>':'<div class="calm" style="margin-top:14px">Aucune tâche dans cet onglet.</div>');
  html+=sec('À venir',next)+sec('Quand il faut',need);
  $('#main').innerHTML=html;
}

/* ---------- actions ---------- */
let toastT;
function toast(msg,undo){
  clearTimeout(toastT);$('#layer .toast')?.remove();
  const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');
  d.innerHTML='<span></span>'+(undo?'<button>Annuler</button>':'');d.firstChild.textContent=msg;
  if(undo)d.querySelector('button').onclick=()=>{d.remove();undo()};
  $('#layer').append(d);toastT=setTimeout(()=>d.remove(),5000);
}
async function save(t,prev){
  const i=tasks.findIndex(x=>x.id===t.id);i<0?tasks.push(t):tasks[i]=t;render();
  try{const st=await call('saveTask',t);apply(st)}
  catch(e){if(prev){tasks[i]=prev}toast('Pas de connexion, réessayez.');render()}
}
function done(id,by){
  const t=tasks.find(x=>x.id===id);if(!t)return;const prev={...t};const td=today();
  const now=Date.now();const n={...t,lastAt:now,lastBy:by||me||'',log:(t.log||(t.lastAt?[[t.lastAt,t.lastBy||'']]:[])).filter(l=>l[0]>now-90*864e5).concat([[now,by||me||'',t.next??null,t.vi||0]]).slice(-90)};
  if(t.kind!=='need')n.next=nextAfter(t,td);
  if(t.vars&&t.vars.length)n.vi=((t.vi||0)+1)%t.vars.length;
  const row=document.querySelector(`.task[data-id="${CSS.escape(id)}"]`);
  if(row){row.querySelector('.chk').classList.add('on');row.classList.add('gone')}
  setTimeout(()=>{save(n,prev);toast(n.next?`Bravo. Prochaine fois : ${fmt(n.next)}`:'Bravo.',()=>save(prev))},row?380:0);
}
function undoLog(id,ts){
  const t=tasks.find(x=>x.id===id);if(!t)return;const prev={...t};
  const log=(t.log||(t.lastAt?[[t.lastAt,t.lastBy||'']]:[]));const e=log.find(l=>l[0]===ts);if(!e)return;
  const rest=log.filter(l=>l!==e);const n={...t,log:rest};
  if(ts===t.lastAt){const p=rest[rest.length-1];n.lastAt=p?p[0]:null;n.lastBy=p?p[1]:'';
    if(e.length>2)n.next=e[2];if(e.length>3)n.vi=e[3];}
  save(n,prev);toast(`« ${t.name} » décoché`+(n.next&&ts===t.lastAt?` : prévu ${fmt(n.next)}`:''),()=>save(prev));
}
function snooze(id,d){const t=tasks.find(x=>x.id===id);if(!t)return;const prev={...t};save({...t,next:add(today(),d)},prev);toast('Reporté au '+fmt(add(today(),d)),()=>save(prev))}
/* ---------- bouton retour du téléphone ---------- */
// Chaque entrée d'historique porte un niveau : 0 = Aujourd'hui, 1 = autre onglet, 2 = fiche ouverte.
// Au retour, on remet l'écran au niveau indiqué : rien ne peut se décaler.
const H=GAS&&google.script.history?{push:l=>google.script.history.push({lv:l}),on:f=>google.script.history.setChangeHandler(e=>f(e&&e.state))}
  :{push:l=>history.pushState({lv:l},''),on:f=>addEventListener('popstate',e=>f(e.state))};
let lv=0,hasTab=false;
const push=l=>{try{H.push(l);lv=l}catch(e){}};
const back=()=>{try{history.back()}catch(e){}};
H.on(st=>{
  const L=+(st&&st.lv)||0;lv=L;hasTab=L>=1;
  const ov=$('#layer .ov');
  if(L<2&&ov){ov.remove();if(backToManage){backToManage=false;manage();return}}
  if(L<1&&tab!=='jour'){tab='jour';render()}
});
function close(){const ov=$('#layer .ov');if(!ov)return;ov.remove();if(lv===2){lv=hasTab?1:0;back()}}
function sheet(html){const had=$('#layer .ov');if(had)had.remove();else if(lv<2)push(2);const o=document.createElement('div');o.className='ov';o.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;o.onclick=e=>{if(e.target===o)close()};$('#layer').prepend(o);return o}
function open(id){
  backToManage=false;
  const t=tasks.find(x=>x.id===id);if(!t)return;
  const last=t.lastAt?`Dernière fois : ${fmt(ymd(new Date(t.lastAt)))}${t.lastBy?' par '+nm(t.lastBy):''}`:'Pas encore faite ici';
  const o=sheet(`<h3>${esc(t.name)}</h3><div class="note">${esc(freq(t))} · ${esc(last)}</div>
  <div class="menu">${names.a||names.b?`<div class="two"><button class="go" data-x="a">Fait par ${esc(nm('a'))}</button><button class="go" data-x="b">Fait par ${esc(nm('b'))}</button></div><button class="go" data-x="ab">Fait tous les deux</button>`:'<button class="go" data-x="done">C\'est fait</button>'}
  ${t.kind!=='need'?'<div class="two"><button data-x="s1">Plutôt demain</button><button data-x="s3">Dans 3 jours</button></div>':''}
  <button data-x="edit">Modifier</button></div>`);
  o.querySelector('.menu').onclick=e=>{const x=e.target.closest('button')?.dataset.x;if(!x)return;if(x!=='edit')close();
    if(x==='a'||x==='b'||x==='ab')done(id,x);if(x==='done')done(id);if(x==='s1')snooze(id,1);if(x==='s3')snooze(id,3);if(x==='edit')editor(id)};
}
function editor(id,cat0){
  const t=id?tasks.find(x=>x.id===id):{name:'',cat:cat0||'Ménage',kind:'every',every:7,who:'',next:today(),vars:[]};if(!t)return;
  const cats=[...new Set(CATS.concat(tasks.map(x=>x.cat)))];
  const o=sheet(`<h3>${id?'Modifier':'Nouvelle tâche'}</h3><form id="ed">
  <label for="e1">Tâche</label><input id="e1" required value="${esc(t.name)}">
  <label for="e2">Pièce ou catégorie</label><select id="e2">${cats.map(c=>`<option ${c===t.cat?'selected':''}>${esc(c)}</option>`).join('')}</select>
  <label for="e3">Fréquence</label><select id="e3">${[['every','Tous les … jours'],['week','Certains jours de la semaine'],['season','À certaines saisons'],['need','Quand il faut']].map(([k,l])=>`<option value="${k}" ${k===t.kind?'selected':''}>${l}</option>`).join('')}</select>
  <div data-k="every"><label for="e4">Tous les combien de jours ?</label><input id="e4" type="number" min="1" inputmode="numeric" value="${esc(t.every||7)}"></div>
  <div data-k="week"><label>Quels jours ?</label><div class="days">${[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" value="${d}" ${(t.days||[]).includes(d)?'checked':''}>${WD[d]}</label>`).join('')}</div></div>
  <div data-k="season"><label for="e5">Périodes, une par ligne (ex. 15/03 au 31/05)</label><textarea id="e5" rows="3">${esc((t.windows||[]).map(w=>w.map(s=>s.slice(3)+'/'+s.slice(0,2)).join(' au ')).join('\n'))}</textarea></div>
  <div data-k="every week season"><label for="e8">Prochaine fois</label><input id="e8" type="date" value="${esc(t.next||'')}"></div>
  <label for="e7">Qui s'en occupe ?</label><select id="e7"><option value="">Celui ou celle qui peut</option>${['a','b'].map(p=>`<option value="${p}" ${t.who===p?'selected':''}>${esc(nm(p))}</option>`).join('')}</select>
  <label for="e10">Effort</label><select id="e10">${[1,2,3].map(v=>`<option value="${v}" ${poids(t)===v?'selected':''}>${PN[v][0].toUpperCase()+PN[v].slice(1)}</option>`).join('')}</select>
  <label for="e9">À tour de rôle (facultatif, séparés par des virgules)</label><input id="e9" value="${esc((t.vars||[]).join(', '))}" placeholder="ex. chambre enfant, chambre parents">
  <div class="foot"><button class="btn main">Enregistrer</button>${id?'<button type="button" class="btn red" data-del>Supprimer la tâche</button>':''}</div></form>`);
  const k=o.querySelector('#e3');const showK=()=>{for(const d of o.querySelectorAll('[data-k]'))d.hidden=!d.dataset.k.split(' ').includes(k.value)};k.onchange=showK;showK();
  const del=o.querySelector('[data-del]');
  if(del)del.onclick=async()=>{if(!del.dataset.sure){del.dataset.sure=1;del.textContent='Sûr ? Toucher encore pour supprimer';return}
    const bm=backToManage;if(!bm)close();tasks=tasks.filter(x=>x.id!==id);render();if(bm)manage();try{apply(await call('deleteTask',id));toast('Tâche supprimée')}catch(e){toast('Pas de connexion, réessayez.');refresh()}};
  o.querySelector('#ed').onsubmit=e=>{e.preventDefault();
    const g=s=>o.querySelector(s).value.trim();const kind=k.value;
    const n={...t,id:id||'t'+Date.now().toString(36),name:g('#e1'),cat:g('#e2'),kind,who:g('#e7'),poids:+g('#e10')||2,
      vars:g('#e9')?g('#e9').split(',').map(s=>s.trim()).filter(Boolean):[],next:kind==='need'?null:(g('#e8')||today())};
    if(n.kind!==t.kind||(kind==='every'&&+g('#e4')!==+t.every)||(kind==='week'))n.label='';
    if(kind==='every')n.every=Math.max(1,parseInt(g('#e4'))||1);
    if(kind==='week')n.days=[...o.querySelectorAll('.days input:checked')].map(i=>+i.value);
    if(kind==='season'){n.windows=g('#e5').split('\n').map(l=>l.match(/(\d{1,2})\/(\d{1,2})\D+(\d{1,2})\/(\d{1,2})/)).filter(Boolean).map(m=>[pad(m[2])+'-'+pad(m[1]),pad(m[4])+'-'+pad(m[3])]);if(g('#e5')!==(t.windows||[]).map(w=>w.map(s=>s.slice(3)+'/'+s.slice(0,2)).join(' au ')).join('\n'))n.label=''}
    if(!n.name)return;const bm=backToManage;if(!bm)close();save(n,id?{...t}:null);if(bm)manage();
  };
}
let backToManage=false;
function manage(){
  backToManage=false;const td=today();
  const cats=[...new Set(CATS.concat(tasks.map(x=>x.cat)))];
  const when=t=>t.kind==='need'?'':!t.next?'':t.next<td?' · en retard':t.next===td?' · aujourd\'hui':' · '+fmt(t.next);
  const o=sheet(`<h3>Toutes les tâches</h3><div class="note">${tasks.length} tâches. Touche une tâche pour la modifier ou la supprimer.</div><div class="mg">`+
    cats.map(c=>{const arr=tasks.filter(t=>t.cat===c).sort((a,b)=>a.name.localeCompare(b.name,'fr'));
      return `<h4 style="${cv(c)}"><span class="chip">${icon(c,18)}</span>${esc(c)} <small>${arr.length}</small></h4>`+
      arr.map(t=>`<button class="mrow" data-medit="${esc(t.id)}"><b>${esc(t.name)}</b><span>${esc(freq(t))}${esc(when(t))} · ${PN[poids(t)]}</span></button>`).join('')+
      `<button class="madd" data-madd="${esc(c)}">+ Ajouter dans ${esc(c)}</button>`}).join('')+
    `</div><div class="foot"><button class="btn" data-mclose>Fermer</button></div>`);
  o.onclick=e=>{if(e.target===o){close();return}const b=e.target.closest('button');if(!b)return;
    if('mclose' in b.dataset)close();
    else if(b.dataset.medit){editor(b.dataset.medit);backToManage=true}
    else if(b.dataset.madd){editor(null,b.dataset.madd);backToManage=true}};
}
function settings(){
  const o=sheet(`<h3>Réglages</h3><form id="st">
  <label for="na">Prénom 1</label><input id="na" value="${esc(names.a)}" placeholder="Prénom" autocomplete="off">
  <label for="nb">Prénom 2</label><input id="nb" value="${esc(names.b)}" placeholder="Prénom" autocomplete="off">
  <label>Ce téléphone est celui de</label><div class="seg" id="meSeg">${['a','b'].map(p=>`<button type="button" data-p="${p}" aria-pressed="${me===p}">${esc(nm(p))}</button>`).join('')}</div>
  <p class="note">Sert à noter qui a fait quoi quand on coche. Pour mettre l'appli sur l'écran d'accueil : sur iPhone, Partager puis « Sur l'écran d'accueil » ; sur Android, menu ⋮ puis « Ajouter à l'écran d'accueil ».</p>
  <label>Thème</label><div class="seg" id="thSeg">${[['','Auto'],['jour','Jour'],['nuit','Nuit']].map(([k,l])=>`<button type="button" data-t="${k}" aria-pressed="${(local.get('theme')||'')===k}">${l}</button>`).join('')}</div>
  <p class="note">Auto suit le réglage du téléphone.</p>
  <div class="foot"><button class="btn main">Enregistrer</button></div></form>`);
  o.querySelector('#meSeg').onclick=e=>{const p=e.target.closest('button')?.dataset.p;if(!p)return;me=me===p?'':p;for(const b of o.querySelectorAll('#meSeg button'))b.setAttribute('aria-pressed',b.dataset.p===me)};
  o.querySelector('#thSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;local.set('theme',t);setTheme(t);for(const x of o.querySelectorAll('#thSeg button'))x.setAttribute('aria-pressed',x.dataset.t===t)};
  o.querySelector('#st').onsubmit=async e=>{e.preventDefault();local.set('me',me);
    const n={a:o.querySelector('#na').value.trim(),b:o.querySelector('#nb').value.trim()};close();
    if(n.a!==names.a||n.b!==names.b){names=n;render();try{apply(await call('saveNames',n))}catch(err){toast('Pas de connexion, réessayez.')}}else render()};
}

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.done){b.disabled=true;done(d.done)}
  else if(d.open)open(d.open);
  else if('new' in d){backToManage=false;editor(null)}
  else if('set' in d)settings();
  else if('manage' in d)manage();
  else if('meteo' in d)meteoSheet();
  else if('all' in d){showAll=!showAll;render()}
  else if(d.room){room=room===d.room?'':d.room;render()}
  else if(d.tab){const t=d.tab;if(t===tab)return;
    if(t!=='jour'&&!hasTab){push(1);hasTab=true}
    else if(t==='jour'&&hasTab){hasTab=false;lv=0;back()}
    tab=t;render()}
  else if(d.undo){if(!d.sure){d.sure=1;b.textContent='Sûr ?';b.classList.add('sure');return}b.disabled=true;undoLog(d.undo,+d.ts)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});

function apply(st){if(!st)return;const all=st.tasks||[];meteo={};for(const x of all)if(String(x.id).startsWith('_meteo_'))meteo[x.who]=x;tasks=all.filter(x=>!String(x.id).startsWith('_'));names=st.names||names;loaded=true;if(!$('#layer .ov'))render();ajouts()}
// Tâches ajoutées après coup : ajoutées une seule fois, si aucune n'existe encore.
const AJOUTS=[['ajouts-cuisine-1',[
  ['microondes','Nettoyer le micro-ondes','Ménage',{kind:'every',every:30,label:'une fois par mois'},3],
  ['four','Pyrolyse du four','Ménage',{kind:'every',every:182,label:'deux fois par an'},20],
  ['detartrage','Détartrer la machine à café et la bouilloire','Ménage',{kind:'every',every:30,label:'une fois par mois'},7],
  ['grillepain','Vider et nettoyer le grille-pain','Ménage',{kind:'every',every:15,label:'tous les 15 jours'},5]]]];
let ajoutEnCours=false;
async function ajouts(){
  if(ajoutEnCours)return;
  for(const [k,list] of AJOUTS){
    if(local.get(k))continue;
    if(list.some(([id])=>tasks.some(t=>t.id===id))){local.set(k,'1');continue}
    ajoutEnCours=true;const td=today();
    try{let st;for(const [id,name,cat,o,off] of list){const t={id,name,cat,who:'',vars:[],vi:0,check:false,...o,next:add(td,off)};tasks.push(t);st=await call('saveTask',t)}
      local.set(k,'1');ajoutEnCours=false;apply(st)}
    catch(e){ajoutEnCours=false}
    return;
  }
}
let busy=false;
async function refresh(){
  if(busy)return;busy=true;
  try{let st=await call('getAll');if(!st.seeded)st=await call('seed',buildSeed());apply(st)}
  catch(e){if(!loaded)$('#main').innerHTML='<div class="status">Impossible de charger les tâches. Vérifiez la connexion puis rouvrez l\'appli.</div>'}
  busy=false;
}
render();refresh();
setInterval(()=>{if(document.visibilityState==='visible')refresh()},30000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh()});
}

