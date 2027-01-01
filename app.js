// La maison : interface, chargée par le script Google.
document.body.innerHTML="<div id=\"scroll\">\n  <header id=\"head\"><div class=\"in\">\n    <div class=\"top\"><div><p id=\"date\"></p><h1 id=\"title\">La maison</h1><p class=\"sub\" id=\"sub\"></p></div><div class=\"who\" id=\"who\"></div></div>\n  </div><div id=\"house\"></div></header>\n  <main class=\"in\" id=\"main\"><p class=\"empty\">Chargement…</p></main>\n</div>\n<nav aria-label=\"Navigation\"><div id=\"nav\"></div></nav>\n<div id=\"layer\"></div>";
{const l=document.createElement('link');l.rel='stylesheet';l.href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Gabarito:wght@600;700&display=swap";document.head.append(l)}
{
/* ---------- outils ---------- */
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today=()=>ymd(new Date());
const add=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return ymd(d)};
const fr=(d,o)=>d.toLocaleDateString('fr-FR',o);
const fmt=s=>fr(parse(s),{weekday:'short',day:'numeric',month:'short'});
const cap=s=>s[0].toUpperCase()+s.slice(1);
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const local={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const GAS=typeof google!=='undefined'&&google.script&&google.script.run;

/* ---------- tâches de départ ---------- */
const E=(every,label,off,x)=>({kind:'every',every,label,off,...x}),W=(...days)=>({kind:'week',days,label:'2 fois par semaine'});
const PA=[['03-15','05-31'],['09-15','11-15']];
const SEED=[
['machine','Tourner une machine','Linge',E(2,'3 fois par semaine',0)],
['etendre','Étendre le linge','Linge',E(2,'3 fois par semaine',0)],
['plier','Plier et ranger le linge','Linge',E(2,'3 fois par semaine',1)],
['draps','Changer les draps','Linge',E(14,'toutes les 2 semaines',6,{vars:['chambre enfant','chambre parents']})],
['serviettes','Changer serviettes, torchons et chiffons','Linge',E(30,'1 fois par mois',13)],
['repassage','Repassage','Linge',{kind:'need',label:'quand il faut'}],
['menus','Faire les menus','Repas',W(0,3)],['liste','Faire la liste de courses','Repas',W(0,3)],['courses','Faire les courses','Repas',W(1,4)],
['repas','Préparer le repas','Repas',E(1,'tous les jours',0)],['lv','Vider le lave-vaisselle','Repas',E(1,'tous les jours',0)],
['robot','Lancer l\'aspirateur robot','Ménage',W(2,5)],
['aspi','Aspirateur à l\'étage','Ménage',E(14,'tous les 15 jours',3)],
['serpi','Serpillère en bas','Ménage',E(30,'1 fois par mois',7)],
['vitres','Laver les vitres','Ménage',{kind:'season',windows:PA,label:'printemps et automne'}],
['frigo','Dégivrer et nettoyer le frigo','Ménage',{kind:'season',windows:PA,label:'printemps et automne'}],
['poele','Laver le poêle','Ménage',E(2,'tous les 2 jours',0)],
['douche','Douche et baignoire (nettoyage, détartrage)','Ménage',E(30,'1 fois par mois',5)],
['robinets','Robinets cuisine, salle de bain et WC','Ménage',E(7,'1 fois par semaine',2)],
['wc','WC (nettoyage, détartrage)','Ménage',E(7,'1 fois par semaine',1)],
['voiture','Nettoyer la voiture','Ménage',E(30,'1 fois par mois',20)],
['cargo','Nettoyer le vélo cargo','Ménage',E(30,'1 fois par mois',14)],
['velogris','Nettoyer le vélo gris','Ménage',E(30,'1 fois par mois',22)],
['terrasse','Nettoyer la terrasse','Ménage',{kind:'season',windows:[['04-01','05-31'],['07-01','08-31']],label:'2 fois au printemps et en été'}],
['etageres','Dépoussiérer les étagères','Ménage',E(14,'tous les 15 jours',4)],
['tiroirs','Laver les tiroirs de la cuisine','Ménage',E(365,'1 fois par an',120)],
['poubelles','Poubelles à sortir ?','Ménage',E(1,'à vérifier chaque jour',0,{check:true})],
['conteneur','Sortir ou rentrer le conteneur','Ménage',W(1,4)],
['verre','Aller au verre','Ménage',E(60,'tous les 2 mois',16)],
['microondes','Nettoyer le micro-ondes','Ménage',E(30,'1 fois par mois',3)],
['four','Pyrolyse du four','Ménage',E(182,'2 fois par an',20)],
['detartrage','Détartrer la machine à café et la bouilloire','Ménage',E(30,'1 fois par mois',7)],
['grillepain','Vider et nettoyer le grille-pain','Ménage',E(15,'tous les 15 jours',5)]];
const POIDS={machine:1,etendre:1,plier:2,draps:2,serviettes:1,repassage:3,menus:2,liste:2,courses:3,repas:3,lv:1,serpi:2,vitres:3,frigo:3,poele:2,douche:3,robinets:1,wc:2,voiture:3,cargo:2,velogris:1,terrasse:3,etageres:2,tiroirs:2,poubelles:1,conteneur:1,verre:1,microondes:1,four:1,detartrage:1,grillepain:1};
const poids=t=>+t.poids||POIDS[t.id]||2,PN={1:'léger',2:'moyen',3:'lourd'};
const CATS=['Linge','Repas','Ménage'],WD=['dim','lun','mar','mer','jeu','ven','sam'];

/* ---------- dates et fréquences ---------- */
// Une tâche décalée (ou faite) la veille d'un de ses jours fixes remplace ce jour-là : pas deux jours de suite,
// sauf si la tâche a elle-même des jours qui se suivent (le conteneur par exemple). strict : le premier jour fixe, sans cette règle.
const suivis=ds=>ds.some(d=>ds.includes((d+1)%7));
function nextAfter(t,from,strict){
  if(t.kind==='every')return add(from,Math.max(1,+t.every||1));
  if(t.kind==='week'){const ds=t.days||[];if(!ds.length)return add(from,7);for(let i=1;i<=7;i++){const s=add(from,i);if(ds.includes(parse(s).getDay())&&(strict||i>1||suivis(ds)))return s}}
  if(t.kind==='season'){const y=+from.slice(0,4);let best=null;
    for(const yy of [y,y+1])for(const w of t.windows||[]){const s=yy+'-'+w[0];if(s>from&&(!best||s<best))best=s}
    return best}
  return null;
}
const UN=[[365,'an','ans'],[30,'mois','mois'],[7,'semaine','semaines'],[1,'jour','jours']];
const unit=n=>UN.find(u=>n%u[0]===0);
function freq(t){
  if(t.label)return t.label;
  if(t.kind==='every'){const e=Math.max(1,+t.every||1),u=unit(e),k=e/u[0];return e===1?'tous les jours':k===1?'1 fois par '+u[1]:(u[0]===7?'toutes les ':'tous les ')+k+' '+u[2]}
  if(t.kind==='week')return (t.days||[]).slice().sort((a,b)=>(a||7)-(b||7)).map(d=>WD[d]).join(', ');
  if(t.kind==='season')return (t.windows||[]).map(w=>SA[season(w)][0].toLowerCase()).join(' et ');
  return 'quand il faut';
}
const SA=[['Printemps',['03-15','05-31']],['Été',['06-15','08-31']],['Automne',['09-15','11-15']],['Hiver',['12-15','02-28']]];
const season=w=>Math.floor(((+w[0].slice(0,2)+9)%12)/3);
const span=t=>t.kind==='every'?Math.max(1,+t.every||1):t.kind==='week'?Math.max(1,Math.round(7/Math.max(1,(t.days||[]).length))):120;
const period=t=>t.kind==='need'?3:t.kind==='season'?2:/semaine/.test(t.label||'')||span(t)<=14?0:span(t)<=60?1:2;
const logOf=t=>t.log||(t.lastAt?[[t.lastAt,t.lastBy||'']]:[]);
/* ---------- vacances ----------
   Une seule fiche « _vacances » : list = [[premier jour d'absence, jour du retour]], modes = {tâche: 'saute'|'retour'}.
   Les dates des tâches ne sont jamais modifiées : N(t) calcule la date à afficher, donc tout se corrige ou s'annule. */
let vac={list:[],modes:{}};
const MODE0={machine:'saute',etendre:'saute',plier:'saute',voiture:'retour'};
const mode=(t,m=vac.modes)=>m[t.id]||MODE0[t.id]||(t.kind==='week'||t.kind==='every'&&span(t)<=7?'saute':'retour');
function shift(t,n,v=vac){
  const td=today();
  for(const [f,to] of v.list)if(n&&n<to&&(n>=f||td>=f)){if(mode(t,v.modes)==='retour')n=to;else while(n&&n<to)n=nextAfter(t,n)}
  return n;
}
// Une tâche pas faite le jour prévu passe simplement à aujourd'hui, sans notion de retard.
const N=t=>{const n=t.next&&shift(t,t.next),td=today();return n?n<td?td:n:null};
const trip=()=>vac.list.find(x=>x[1]>today());
const away=d=>vac.list.some(([f,to])=>d>=f&&d<to);
function buildSeed(){
  const td=today();
  return SEED.map(([id,name,cat,o])=>{const {off,...r}=o;const t={id,name,cat,who:'',vars:[],vi:0,check:false,...r};
    t.next=t.kind==='need'?null:t.kind==='every'?add(td,off):nextAfter(t,add(td,-1),true);return t});
}

/* ---------- stockage : Google Apps Script, ou exemple local ---------- */
function demo(){
  const td=today(),now=Date.now(),at=(d,h,m)=>Math.min(parse(add(td,-d)).getTime()+h*36e5+m*6e4,now-6e4*(m+1));
  const tasks=buildSeed(),by=id=>tasks.find(t=>t.id===id);
  const past=[['repas',1,1,'ababbaa'],['lv',1,1,'baabab'],['poubelles',1,1,'ab'],['machine',2,2,'ab'],['etendre',2,2,'ba'],['plier',1,2,'ba'],['poele',2,2,'ab'],['wc',6,7,'ab'],['robinets',5,7,'ba'],['aspi',11,14,'ab'],['etageres',10,14,'b'],['draps',8,14,'a'],['serpi',23,30,'b'],['douche',25,30,'a'],['courses',3,4,['ab','b','a']]];
  for(const [id,first,step,w] of past){const t=by(id);t.log=[];let k=0;for(let d=first;d<30;d+=step,k++)t.log.unshift([at(d,8+(k*5+d)%12,(d*17)%60),w[k%w.length],add(td,-d),0]);const l=t.log.at(-1);t.lastAt=l[0];t.lastBy=l[1]}
  const did=(id,h,m,w)=>{const t=by(id),ts=at(0,h,m);t.log=(t.log||[]).concat([[ts,w,td,0]]);t.lastAt=ts;t.lastBy=w;t.next=nextAfter(t,td)};
  did('lv',7,20,'b');did('machine',7,45,'a');did('poubelles',8,5,'a');by('wc').next=add(td,-1);
  return {day:td,seeded:true,names:{a:'Thomas',b:'Anna'},tasks:tasks.concat([
    {id:'_meteo_a',cat:'_',kind:'need',who:'a',etat:'dispo',mot:'',at:now-9e5},{id:'_meteo_b',cat:'_',kind:'need',who:'b',etat:'aide',mot:'grosse semaine au boulot',at:now-72e5}])};
}
let mem=null;
const call=(fn,a)=>new Promise((ok,ko)=>{
  if(GAS){setTimeout(()=>ko(new Error('délai dépassé')),40000);const r=google.script.run.withSuccessHandler(ok).withFailureHandler(ko);a===undefined?r[fn]():r[fn](a);return}
  let st=mem;if(!st)try{st=JSON.parse(local.get('maison56'))}catch(e){}
  if(!st||st.day!==today()||fn==='reset')st=demo();
  if(fn==='saveTask'){const i=st.tasks.findIndex(t=>t.id===a.id);i<0?st.tasks.push(a):st.tasks[i]=a}
  if(fn==='deleteTask')st.tasks=st.tasks.filter(t=>t.id!==a);
  if(fn==='saveNames')st.names=a;
  mem=st;const s=JSON.stringify(st);local.set('maison56',s);setTimeout(()=>ok(JSON.parse(s)),120);
});
const MEK=GAS?'me':'maison56-me',THK=GAS?'theme':'maison56-theme';
let tasks=[],names={a:'',b:''},meteo={},loaded=false,tab='jour',cat='',by='cat',q='',lit=-1;
let me=local.get(MEK)??(GAS?'':'a');
// « x » : fait par quelqu'un d'autre. La tâche avance normalement, mais le bilan ne compte que a, b et ab.
const nm=p=>p==='x'?'quelqu\'un d\'autre':p==='ab'?nm('a')+' et '+nm('b'):names[p]||(p==='a'?'Personne 1':'Personne 2');
function apply(st){if(!st)return;const all=st.tasks||[];meteo={};for(const x of all)if(String(x.id).startsWith('_meteo_'))meteo[x.who]=x;
  const v=all.find(x=>x.id==='_vacances');vac={list:v&&v.list||[],modes:v&&v.modes||{}};
  tasks=all.filter(x=>!String(x.id).startsWith('_'));names=st.names||names;loaded=true;render();fond()}
// Les écritures partent l'une après l'autre ; une lecture commencée avant une écriture est ignorée.
let ver=0,pending=0,chain=Promise.resolve();
function write(fn,arg,rollback){ver++;pending++;
  chain=chain.then(()=>call(fn,arg)).then(st=>{if(!--pending)apply(st)},()=>{pending--;rollback();render();toast('Pas de connexion : rien n\'a été enregistré.')})}
let busy=false;
async function refresh(){
  if(busy||pending)return;busy=true;const v=ver;
  try{let st=await call('getAll');if(!st.seeded)st=await call('seed',buildSeed());if(v===ver)apply(st)}
  catch(e){if(!loaded)$('#main').innerHTML='<p class="empty">Impossible de charger les tâches. Vérifiez la connexion puis rouvrez l\'appli.</p>'}
  busy=false;
}
const put=t=>{const i=tasks.findIndex(x=>x.id===t.id);i<0?tasks.push(t):tasks[i]=t};
const drop=id=>{tasks=tasks.filter(x=>x.id!==id)};
const get=id=>tasks.find(x=>x.id===id);
function save(t,prev){put(t);render();write('saveTask',t,()=>prev?put(prev):drop(t.id))}

function saveVac(list,modes){const prev=vac,old=add(today(),-400);
  vac={list:list.filter(x=>x[1]>old).sort((a,b)=>a[0]<b[0]?-1:1),modes};render();
  write('saveTask',{id:'_vacances',name:'Vacances',cat:'_',kind:'need',...vac},()=>{vac=prev})}

/* ---------- dessins ---------- */
const sv=(p,n=24)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const drip='<path d="M4 10h9a4 4 0 0 1 4 4v1M8 10V6M5 6h6M17 18.5v1.5"/>',bike='<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h5l3 8M10 8l3 8H6M15 8l1-3h2M8.500 6h3"/>';
const IC={
Linge:'<path d="M8 4L3.500 7l2 4L8 10v10h8V10l2.500 1 2-4L16 4c-.8 1.600-2.200 2.400-4 2.400S8.800 5.600 8 4z"/>',
Repas:'<path d="M4 10h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 12h2M20 12h2M9 6.500c0-1 1-1.500 1-2.500M13.500 6.500c0-1 1-1.500 1-2.500"/>',
'Ménage':'<path d="M14 3l-3 9M7 12h9l2 8H5zM9 20l.5-4M13 20v-4"/>',
machine:'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13.500" r="4.500"/><path d="M7 6h3M16.500 6h.01M8.500 14c1.500-1.500 2.500 1 4 0s2-.8 3-.2"/>',
etendre:'<path d="M2 6c6 2 14 2 20 0M6 7v9h5V7.500M14 7.500V13h5V7M7.500 5.500v3M15.500 5.500v3"/>',
plier:'<path d="M4 15h16v5H4zM5.500 10h13v5h-13zM7 5h10v5H7zM15 17.500h2"/>',
draps:'<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3H3M6 10V8.500h5V10"/>',
serviettes:'<path d="M3 5h18M6 5v14h9V5M6 15h9M18 5v9h-3"/>',
repassage:'<path d="M3 18h18c0-5-3-8-8-8H8M3 18c0-3 2-5 5-5h8M8 10c0-3 1-4 4-4h5"/>',
menus:'<path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h3"/>',liste:'<path d="M10 6h10M10 12h10M10 18h10M4 6l1 1 2-2.500M4 12l1 1 2-2.500M4 18l1 1 2-2.500"/>',
courses:'<path d="M4 9h16l-1.500 11h-13zM8 9l3-6M16 9l-3-6M9.500 13v3M14.500 13v3"/>',
lv:'<circle cx="13" cy="12" r="7"/><circle cx="13" cy="12" r="3"/><path d="M3 4v5M3 9v11"/>',
robot:'<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="9" r="2"/><path d="M5 16.500h14"/>',
aspi:'<path d="M4 20h7l-1-3H5zM7.500 17L10 6a3 3 0 0 1 6 0v4"/><circle cx="17" cy="16" r="4"/>',
serpi:'<path d="M5 10h14l-1.500 10h-11zM5 10a7 7 0 0 1 14 0M9 14v2"/>',
vitres:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16M7 8l2-2M15 17l2-2"/>',
frigo:'<rect x="6" y="2.500" width="12" height="19" rx="2"/><path d="M6 9h12M9 5.500v1M9 12v3"/>',
poele:'<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1 1 1.500 1.500 1.500C11.500 9 10.500 6 12 3zM5 21h14"/>',
douche:'<path d="M5 21V6a3 3 0 0 1 6 0v1M7 10a4 4 0 0 1 8 0zM8 13.500v1M11 13.500v1M14 13.500v1M8 17.500v1M11 17.500v1M14 17.500v1"/>',
robinets:drip,wc:'<path d="M6 3h5v8H6zM5 11h14c0 4-2.500 6-5 6.500V21H8v-4.500C6 15.500 5 14 5 11z"/>',
voiture:'<path d="M3 17v-4l2.500-1L8 7h8l2.500 5 2.500 1v4zM6 12h12"/><circle cx="7.500" cy="17" r="2"/><circle cx="16.500" cy="17" r="2"/>',
cargo:bike,velogris:bike,terrasse:'<path d="M12 4v16M8 20h8M3 11c1-5 5-7 9-7s8 2 9 7z"/>',
etageres:'<path d="M3 10h18M3 20h18M6 10V4h3v6M12 10V5M15 10l2-5M7 20v-5h5v5M17 20v-4"/>',
tiroirs:'<path d="M4 4h16v16H4zM4 9.500h16M4 15h16M10.500 6.800h3M10.500 12.200h3M10.500 17.500h3"/>',
poubelles:'<path d="M4 6h16M9 6V4h6v2M6 6l1 15h10l1-15M10 10v7M14 10v7"/>',conteneur:'<path d="M4 6h15v3H4zM5.500 9l1 10h10l1-10M19 7.500h2"/><circle cx="16" cy="20" r="1.500"/>',
verre:'<path d="M10 2.500h4v5c0 1.500 2 2.500 2 5V21H8v-8.500c0-2.500 2-3.500 2-5zM8 14h8"/>',
microondes:'<rect x="2.500" y="5" width="19" height="14" rx="2"/><path d="M5.500 8.500h9v7h-9zM18 9h.01M18 12h.01M18 15h.01"/>',
four:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16M7.500 11.500h9v6h-9zM8 5.500h.01M12 5.500h.01M16 5.500h.01"/>',
detartrage:'<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10.500h2a2 2 0 0 1 0 4.500h-2M8.500 6V4M12.500 6V4"/>',
grillepain:'<path d="M3 19v-7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v7zM7 9V5h10v4M18 13v2"/>'};
const icon=t=>sv(IC[t.id]||IC[t.cat]||IC['Ménage'],30);
const cv=c=>`--c:var(--${CATS.includes(c)?c:'act'})`;
const CHECK=sv('<path d="M5 12.500l4.500 4.500L19 7.500" stroke-width="3"/>',24);

// La maison du jour : une fenêtre par tâche, allumée quand elle est faite.
function house(done,total,fresh){
  const rows=total>11?3:2,cols=Math.max(3,Math.ceil((total+1)/rows)),cw=Math.min(44,310/cols),rh=33,w=cols*cw+14,h=rows*rh+8,H=h+46,x=(360-w)/2,y=40,k=Math.min(1,cw/40),door=(rows-1)*cols+Math.floor(cols/2);
  let g='',n=0;
  for(let i=0;i<rows*cols;i++){const cx=x+7+cw*(i%cols+.5),cy=y+8+rh*Math.floor(i/cols);
    if(i===door){g+=`<path d="M${cx-9*k} ${y+h}v-24a${9*k} ${9*k} 0 0 1 ${18*k} 0v24z" fill="var(--volet)"/><circle cx="${cx+5*k}" cy="${y+h-13}" r="1.500" fill="var(--lit)"/>`;continue}
    if(n>=total)continue;const on=n<done,ww=15*k;
    g+=`<rect x="${cx-ww/2-6.5*k}" y="${cy}" width="${ww+13*k}" height="21" rx="1" fill="var(--volet)"/><rect ${on&&fresh&&n===done-1?'class="pop"':''} x="${cx-ww/2}" y="${cy}" width="${ww}" height="21" fill="var(--${on?'lit':'glass'})"/><path d="M${cx} ${cy}v21M${cx-ww/2} ${cy+9}h${ww}" stroke="var(--wall)" stroke-width="1.500"/><path d="M${cx-ww/2-7*k} ${cy+22}h${ww+14*k}" stroke="var(--wall2)" stroke-width="2"/>`;n++}
  const r=x+w,tree=(a,s)=>`<path d="M${a} ${H}v-${26*s}" stroke="#6b4a35" stroke-width="${5*s}"/><circle cx="${a}" cy="${H-42*s}" r="${21*s}" fill="var(--grass2)"/><path d="M${a-21*s} ${H-42*s}a${21*s} ${21*s} 0 0 1 ${21*s}-${21*s} ${24*s} ${24*s} 0 0 0-${21*s} ${21*s}" fill="var(--grass)"/>`;
  const smoke=total&&done===total?`<g class="smoke" fill="var(--wall)" opacity=".9"><circle cx="${r-37}" cy="2" r="4"/><circle cx="${r-30}" cy="-4" r="6"/><circle cx="${r-18}" cy="-8" r="8"/></g>`:'';
  return `<svg viewBox="0 -16 360 ${H+16}" role="img" aria-label="${total?`${done} fenêtre${done>1?'s':''} allumée${done>1?'s':''} sur ${total}`:'La maison'}">${x>34?tree(x-20,.9):''}${x>34?tree(r+22,.65):''}${smoke}
  <path d="M${r-44} 34V9h14v25z" fill="var(--roof2)"/><path d="M${x} ${y}h${w}v${h+6}H${x}z" fill="var(--wall)"/><path d="M${r-9} ${y}h9v${h+6}h-9zM${x} ${y}h${w}v5H${x}z" fill="var(--wall2)"/>
  <path d="M${x-8} ${y+2}L${x+16} 18h${w-32}L${r+8} ${y+2}z" fill="var(--roof)"/><path d="M${r-16} 18L${r+8} ${y+2}h-14L${r-30} 18zM${x-8} ${y-1}h${w+16}v3H${x-8}z" fill="var(--roof2)"/>${g}</svg>`;
}

/* ---------- écrans ---------- */
const MT={aide:['a besoin d\'un coup de main','#e2552f','Besoin d\'un coup de main'],ok:['va bien','#f2b51d','Ça va'],dispo:['est dispo pour en faire plus','#3aa765','Dispo pour en faire plus']};
const live=p=>{const x=meteo[p];return x&&x.etat&&Date.now()-x.at<3*864e5?x:null};
const ago=ts=>{const m=Math.round((Date.now()-ts)/6e4);return m<60?'à l\'instant':m<1440?'il y a '+Math.round(m/60)+' h':'il y a '+Math.round(m/1440)+' j'};
const ok=t=>!cat||t.cat===cat;
// À date égale, la tâche qui attend depuis le plus longtemps passe en premier.
const sortN=(a,b)=>{const x=N(a),y=N(b);return x<y?-1:x>y?1:a.next<b.next?-1:a.next>b.next?1:0};
function chips(count){
  return `<div class="chips" role="group" aria-label="Catégorie">`+[['','Tout'],...CATS.map(c=>[c,c])].map(([k,l])=>{const n=count(k);return `<button data-cat="${k}" aria-pressed="${cat===k}" style="${k?cv(k):''}">${l}${n?` <b>${n}</b>`:''}</button>`}).join('')+'</div>';
}
function row(t){
  const b=[];
  if(t.vars&&t.vars.length)b.push(t.vars[(t.vi||0)%t.vars.length]);
  b.push(freq(t));if(t.who)b.push(nm(t.who));
  return `<div class="row" data-id="${esc(t.id)}" style="${cv(t.cat)}">${icon(t)}<button class="t" data-open="${esc(t.id)}"><b>${esc(t.name)}</b><small>${esc(b.join(' · '))}</small></button><button class="chk" data-done="${esc(t.id)}" aria-label="${t.check?'Vérifié':'Fait'} : ${esc(t.name)}">${CHECK}</button></div>`;
}
const doneRow=e=>`<div class="row fait" style="${cv(e.t.cat)}">${icon(e.t)}<div class="t"><b>${esc(e.t.name)}</b><small>${new Date(e.ts).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}${e.by?' · '+esc(nm(e.by)):''}</small></div><button class="txt" data-undo="${esc(e.t.id)}" data-ts="${e.ts}" aria-label="Annuler : ${esc(e.t.name)}">Annuler</button></div>`;
const pill=t=>`<button data-open="${esc(t.id)}" style="${cv(t.cat)}">${icon(t)}<span>${esc(t.name)}</span></button>`;
const dayRow=(d,arr)=>`<div class="day"><div><b>${parse(d).getDate()}</b>${fr(parse(d),{weekday:'long'})}</div><div class="pills">${arr.length?arr.map(pill).join(''):`<span class="note" style="padding:10px 0">${away(d)?'En vacances':'Rien de prévu'}</span>`}</div></div>`;
const events=()=>{const ev=[];for(const t of tasks)for(const [ts,w] of logOf(t))ev.push({ts,by:w,t});return ev.sort((a,b)=>b.ts-a.ts)};
const jourLong=d=>fr(parse(d),{weekday:'long',day:'numeric',month:'long'});
const vacBar=(v,td)=>`<button class="mot" data-vac><i style="background:#f2b51d"></i><span><b>${v[0]<=td?'En vacances':'Départ '+fmt(v[0])}</b>, retour ${fmt(v[1])} <span class="note">Modifier</span></span></button>`;
const V={
jour(td,due,doneEv){
  const vis=due.filter(ok).sort(sortN),dn=doneEv.filter(e=>ok(e.t)),tom=tasks.filter(t=>ok(t)&&N(t)===add(td,1));
  const o=me==='a'?'b':'a',x=me&&live(o);
  let h=x&&(x.etat!=='ok'||x.mot)?`<button class="mot" data-meteo><i style="background:${MT[x.etat][1]}"></i><span><b>${esc(nm(o))} ${MT[x.etat][0]}</b>${x.mot?' : « '+esc(x.mot)+' »':''} <span class="note">${ago(x.at)}</span></span></button>`:'';
  const v=trip();if(v&&v[0]<=add(td,14))h+=vacBar(v,td);
  h+=chips(k=>due.filter(t=>!k||t.cat===k).length);
  if(vis.length)h+=`<h2>Aujourd'hui</h2>`+vis.map(row).join('');
  if(!vis.length)h+=`<p class="empty">${cat?'Rien à faire en '+cat.toLowerCase()+' aujourd\'hui.':v&&v[0]<=td?'Bonnes vacances ! Les tâches reprennent '+jourLong(v[1])+'.':'Tout est fait. Bonne fin de journée !'}</p>`;
  if(dn.length)h+=`<h2>Déjà fait</h2>`+dn.map(doneRow).join('');
  if(tom.length)h+=`<h2>Demain</h2><div class="pills" style="padding-top:8px">${tom.map(pill).join('')}</div>`;
  return h;
},
venir(td){
  const end=add(td,7),vis=tasks.filter(ok),daily=vis.filter(t=>t.kind==='every'&&+t.every===1),rest=vis.filter(t=>!daily.includes(t)),days={};
  for(let i=1;i<=7;i++)days[add(td,i)]=[];
  for(const t of rest){let d=N(t);if(d&&d<=td)d=shift(t,nextAfter(t,td));while(d&&d<=end){days[d].push(t);d=shift(t,nextAfter(t,d))}}
  const after=rest.filter(t=>N(t)>end).sort(sortN),m=add(td,31),need=rest.filter(t=>t.kind==='need');
  const li=a=>a.map(t=>`<div class="row" style="${cv(t.cat)}">${icon(t)}<button class="t" data-open="${esc(t.id)}"><b>${esc(t.name)}</b><small>${esc(freq(t))}</small></button><span class="note" style="text-align:end">${fr(parse(N(t)),{day:'numeric',month:'short'})}${N(t).slice(0,4)!==td.slice(0,4)?'<br>'+N(t).slice(0,4):''}</span></div>`).join('');
  const s=(t,a)=>a.length?`<h2>${t}</h2>`+li(a):'';
  const v=trip();
  return (v?vacBar(v,td):'<button class="btn" data-vac style="margin-top:14px">Partir en vacances</button>')+chips(()=>0)+'<h2>Les 7 prochains jours</h2>'+Object.entries(days).map(([d,a])=>dayRow(d,a)).join('')
    +(daily.length?`<h2>Et tous les jours${Object.keys(days).some(away)?', sauf en vacances':''}</h2><div class="pills" style="padding-top:8px">${daily.map(pill).join('')}</div>`:'')
    +(need.length?`<h2>Quand il faut</h2><div class="pills" style="padding-top:8px">${need.map(pill).join('')}</div>`:'')
    +s('Dans le mois',after.filter(t=>N(t)<=m))+s('Plus tard',after.filter(t=>N(t)>m));
},
bilan(td){
  const ev=events(),mo=Date.now()-30*864e5,p={a:0,b:0};
  for(const e of ev){if(e.ts<mo)continue;const w=poids(e.t);if(e.by==='ab'){p.a+=w/2;p.b+=w/2}else if(e.by in p)p[e.by]+=w}
  const tot=p.a+p.b,pa=tot?Math.round(p.a/tot*100):50;
  let h=`<div class="bal"><h2 style="margin:0">${!tot?'L\'effort partagé':pa>=40&&pa<=60?'C\'est plutôt équilibré':'Un peu plus porté par '+esc(nm(pa>60?'a':'b'))}</h2>`
    +(tot?`<div class="bar" role="img" aria-label="Répartition de l'effort entre ${esc(nm('a'))} et ${esc(nm('b'))}"><span style="width:${pa}%">${pa>14?esc(nm('a')):''}</span><span style="width:${100-pa}%">${pa<86?esc(nm('b')):''}</span></div>`:'')
    +`<p class="note" style="margin:0">${tot?'Effort des 30 derniers jours. Une tâche lourde compte plus qu\'une légère, une tâche faite à deux compte pour moitié chacun, une tâche faite par quelqu\'un d\'autre ne compte pas.':'Pas encore assez de tâches cochées avec un prénom.'}</p></div>`+chips(()=>0);
  const days={};for(const e of ev.filter(e=>ok(e.t)).slice(0,300))(days[ymd(new Date(e.ts))]??=[]).push(e);
  for(const [d,a] of Object.entries(days))h+=`<h2>${d===td?'Aujourd\'hui':d===add(td,-1)?'Hier':cap(fr(parse(d),{weekday:'long',day:'numeric',month:'long'}))}</h2>`+a.map(doneRow).join('');
  return h+(ev.length?'':'<p class="empty">Chaque tâche faite apparaîtra ici.</p>');
},
taches(){
  return `<div style="padding-top:14px"><input id="q" type="search" placeholder="Chercher une tâche" aria-label="Chercher une tâche" value="${esc(q)}"></div>
  <div class="seg" style="margin-top:10px">${[['cat','Par catégorie'],['per','Par fréquence']].map(([k,l])=>`<button data-by="${k}" aria-pressed="${by===k}">${l}</button>`).join('')}</div><div id="all">${allList()}</div>`;
}};
function allList(){
  const td=today(),f=tasks.filter(t=>plain(t.name).includes(plain(q.trim()))).sort((a,b)=>a.name.localeCompare(b.name,'fr'));
  const gs=by==='cat'?[...new Set(CATS.concat(tasks.map(t=>t.cat)))].map(c=>[c,f.filter(t=>t.cat===c),c]):['Chaque semaine','Chaque mois','Dans l\'année','Quand il faut'].map((l,i)=>[l,f.filter(t=>period(t)===i)]);
  const when=t=>{const x=N(t);return !x?'':x===td?' · aujourd\'hui':' · '+fmt(x)};
  const h=gs.filter(g=>g[1].length||(g[2]&&!q)).map(([l,a,c])=>`<h2>${esc(l)}</h2>`+a.map(t=>`<div class="row" style="${cv(t.cat)}">${icon(t)}<button class="t" data-edit="${esc(t.id)}"><b>${esc(t.name)}</b><small>${esc(freq(t)+when(t))} · ${PN[poids(t)]}</small></button><span></span></div>`).join('')+(c&&!q?`<button class="txt" data-new="${esc(c)}">Ajouter dans ${esc(c)}</button>`:'')).join('');
  return h||'<p class="empty">Aucune tâche ne correspond.</p>';
}
const NAV=[['jour','Aujourd\'hui','<path d="M3 11l9-7 9 7v9H3zM10 20v-6h4v6"/>'],['venir','À venir','<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'],0,['bilan','Bilan','<path d="M12 4v17M6 21h12M4 7h16M4 7l-2 6h5zM20 7l-3 6h5z"/>'],['taches','Tâches','<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>']];
const HEAD={venir:['À venir','Ce qui arrive, jour par jour'],bilan:['Bilan','Ce que vous avez fait ensemble'],taches:['Tâches','']};
function render(){
  const td=today();
  $('#date').textContent=cap(fr(new Date(),{weekday:'long',day:'numeric',month:'long'}));
  $('#nav').innerHTML=NAV.map(n=>n?`<button data-tab="${n[0]}" ${tab===n[0]?'aria-current="page"':''}>${sv(n[2])}${n[1]}</button>`:`<button class="plus" data-new="" aria-label="Ajouter une tâche">${sv('<path d="M12 5v14M5 12h14" stroke-width="2.800"/>',26)}</button>`).join('');
  if(!loaded)return;
  $('#who').innerHTML=(me?[me,me==='a'?'b':'a']:['a','b']).map(p=>{const x=live(p);return `<button class="av" data-meteo aria-label="Météo de ${esc(nm(p))} : ${x?MT[x.etat][2]:'non indiquée'}">${esc(names[p]?[...names[p]][0].toUpperCase():p==='a'?'1':'2')}<i style="${x?'background:'+MT[x.etat][1]:''}"></i></button>`}).join('')
    +`<button class="av" data-set aria-label="Réglages">${sv('<circle cx="12" cy="12" r="3"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/><circle cx="12" cy="12" r="6.500"/>')}</button>`;
  const due=tasks.filter(t=>t.next&&N(t)<=td),de=events().filter(e=>ymd(new Date(e.ts))===td),nd=new Set(de.map(e=>e.t.id)).size;
  const j=tab==='jour',v=trip(),off=v&&v[0]<=td;$('#head').classList.toggle('flat',!j);
  $('#title').textContent=j?(!due.length?(off?'En vacances':'Tout est fait'):'Encore '+due.length+(due.length>1?' tâches':' tâche')):HEAD[tab][0];
  $('#sub').textContent=j&&off&&!nd?'Retour '+jourLong(v[1]):j?(nd?nd+(nd>1?' faites':' faite'):'Rien de coché')+' aujourd\'hui':tab==='taches'?tasks.length+' en tout, touche pour modifier':HEAD[tab][1];
  $('#house').innerHTML=j?house(nd,nd+due.length,lit>=0&&nd>lit):'';lit=nd;
  if(tab==='taches'&&document.activeElement?.id==='q'){$('#all').innerHTML=allList();return}
  $('#main').innerHTML=V[tab](td,due,de)+(GAS?'':'<p class="eg">Version d\'essai avec des données d\'exemple, remises à zéro chaque jour. Vos vraies tâches ne sont pas touchées.</p>');
}

/* ---------- actions ---------- */
let tt;
function toast(msg,...acts){
  clearTimeout(tt);$('.toast')?.remove();const d=document.createElement('div');d.className='toast'+(acts.length>2?' large':'');d.setAttribute('role','status');
  const s=document.createElement('span');s.textContent=msg;d.append(s);
  for(const [l,f] of acts){const b=document.createElement('button');b.textContent=l;b.onclick=()=>{d.remove();f()};d.append(b)}
  $('#layer').append(d);tt=setTimeout(()=>d.remove(),acts.length?6000:2500);
}
function done(id,w=me,ago=0){
  const t=get(id);if(!t)return;const prev={...t},td=today(),day=add(td,-ago),ts=ago?parse(day).getTime()+20*36e5:Date.now();
  const newer=t.lastAt&&t.lastAt>ts;
  const n={...t,log:logOf(t).filter(l=>l[0]>Date.now()-90*864e5).concat([[ts,w,t.next??null,t.vi||0]]).sort((a,b)=>a[0]-b[0]).slice(-90)};
  if(!newer){n.lastAt=ts;n.lastBy=w;if(t.kind!=='need')n.next=nextAfter(t,day);if(t.vars&&t.vars.length)n.vi=((t.vi||0)+1)%t.vars.length}
  const el=document.querySelector(`.row[data-id="${CSS.escape(id)}"]`);if(el){el.querySelector('.chk').classList.add('on');el.classList.add('gone')}
  setTimeout(()=>{save(n,prev);
    const acts=[['Annuler',()=>save(prev,n)]];
    const par=(k,msg)=>()=>{const c=get(id)||n,m={...c,lastBy:c.lastAt===ts?k:c.lastBy,log:c.log.map(l=>l[0]===ts?[l[0],k,...l.slice(2)]:l)};save(m,c);toast(msg)};
    if(me&&w===me)acts.unshift(['À deux',par('ab','Noté pour vous deux')],['Quelqu\'un d\'autre',par('x','Noté, sans compter dans le bilan')]);
    toast(n.next?'Fait. Prochaine fois '+fmt(N(n)):'Fait.',...acts)},el?300:0);
}
function undoLog(id,ts){
  const t=get(id);if(!t)return;const prev={...t},log=logOf(t),e=log.find(l=>l[0]===ts);if(!e)return;
  const rest=log.filter(l=>l!==e),n={...t,log:rest};
  if(ts===t.lastAt){const p=rest.at(-1);n.lastAt=p?p[0]:null;n.lastBy=p?p[1]:'';if(e.length>2)n.next=e[2];if(e.length>3)n.vi=e[3]}
  save(n,prev);toast('Décoché : '+t.name,['Rétablir',()=>save(prev,n)]);
}
function snooze(id,d){const t=get(id);if(!t)return;const prev={...t},n={...t,next:add(today(),d)};save(n,prev);toast('Reporté à '+fmt(N(n)),['Annuler',()=>save(prev,n)])}

/* ---------- retour du téléphone : 0 = Aujourd'hui, 1 = autre onglet, 2 = fiche ---------- */
const H=GAS&&google.script.history?{push:l=>google.script.history.push({lv:l}),on:f=>google.script.history.setChangeHandler(e=>f(e&&e.state))}
  :{push:l=>history.pushState({lv:l},''),on:f=>addEventListener('popstate',e=>f(e.state))};
let lv=0,hasTab=false;
const push=l=>{try{H.push(l);lv=l}catch(e){}},back=()=>{try{history.back()}catch(e){}};
H.on(st=>{const L=+(st&&st.lv)||0;lv=L;hasTab=L>=1;if(L<2)$('.ov')?.remove();if(L<1&&tab!=='jour'){q='';tab='jour';show()}});
function show(){render();$('#scroll').scrollTop=0}
function close(){const o=$('.ov');if(!o)return;o.remove();if(lv===2){lv=hasTab?1:0;back()}}
function sheet(html){
  $('.toast')?.remove();const had=$('.ov');if(had)had.remove();else if(lv<2)push(2);
  const o=document.createElement('div');o.className='ov';o.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`;
  o.addEventListener('click',e=>{if(e.target===o)close()});$('#layer').prepend(o);o.firstChild.focus();return o;
}
const seg=(id,opts,val,col)=>`<div class="seg ${col?'col':''}" id="${id}">${opts.map(([k,l,c])=>`<button type="button" data-v="${esc(k)}" aria-pressed="${[].concat(val).map(String).includes(String(k))}">${c?`<i style="background:${c}"></i>`:''}${esc(l)}</button>`).join('')}</div>`;
// Boutons à choix : un seul, ou plusieurs si multi. Renvoie une fonction qui lit la valeur.
function pick(o,id,on,multi,off){const s=o.querySelector('#'+id);
  s.onclick=e=>{const b=e.target.closest('button');if(!b)return;const was=b.getAttribute('aria-pressed')==='true';
    if(multi)b.setAttribute('aria-pressed',!was);else for(const x of s.children)x.setAttribute('aria-pressed',x===b&&!(off&&was));on&&on()};
  return ()=>{const v=[...s.querySelectorAll('[aria-pressed=true]')].map(b=>b.dataset.v);return multi?v:v[0]??''}}

function open(id){
  const t=get(id);if(!t)return;
  const last=t.lastAt?'dernière fois '+fmt(ymd(new Date(t.lastAt)))+(t.lastBy?' par '+nm(t.lastBy):''):'pas encore faite';
  const o=sheet(`<h3>${esc(t.name)}</h3><p class="note">${esc(cap(freq(t)))}, ${esc(last)}</p>
  <div class="lab">C'est fait</div>${seg('oD',[[0,'Aujourd\'hui'],[1,'Hier']],0)}
  <div class="seg" id="oW" style="margin-top:8px">${(names.a||names.b?[['a',nm('a')],['b',nm('b')],['ab','À deux'],['x','Quelqu\'un d\'autre']]:[['','Valider']]).map(([k,l])=>`<button data-w="${k}" style="min-height:56px;${k==='x'?'flex-basis:100%':'background:var(--ok);color:var(--paper)'}">${esc(l)}</button>`).join('')}</div>
  ${t.kind!=='need'?`<div class="lab">Reporter</div><div class="seg">${[[1,'Demain'],[3,'Dans 3 jours'],[7,'Dans 7 jours']].map(([d,l])=>`<button data-s="${d}">${l}</button>`).join('')}</div>`:''}
  <button class="btn" data-edit="${esc(id)}" style="margin-top:22px">Modifier la tâche</button>`);
  const d=pick(o,'oD');
  o.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if('w' in b.dataset){const v=+d();close();done(id,b.dataset.w,v)}else if(b.dataset.s){close();snooze(id,+b.dataset.s)}});
}
function editor(id,cat0){
  const t=id?get(id):{name:'',cat:cat0||cat||'Ménage',kind:'every',every:7,who:'',next:today(),vars:[]};if(!t)return;
  const ev=Math.max(1,+t.every||7),u=unit(ev),cs=[...new Set(CATS.concat(tasks.map(x=>x.cat)))],s0=(t.windows||[]).map(season);
  const o=sheet(`<h3>${id?'Modifier':'Nouvelle tâche'}</h3><form id="ed">
  <label for="eN">Nom</label><input id="eN" required value="${esc(t.name)}" autocomplete="off">
  <div class="lab">Catégorie</div>${seg('eC',cs.map(c=>[c,c]),t.cat)}
  <div class="lab">Quand ?</div>${seg('eK',[['every','Régulièrement'],['week','Jours fixes'],['season','Par saison'],['need','Quand il faut']],t.kind)}
  <div data-k="every"><label for="eE">Une fois tous les</label><div class="two"><input id="eE" type="number" min="1" inputmode="numeric" value="${ev/u[0]}"><select id="eU" aria-label="Unité">${UN.slice().reverse().map(x=>`<option value="${x[0]}" ${x===u?'selected':''}>${x[2]}</option>`).join('')}</select></div></div>
  <div data-k="week"><div class="lab">Quels jours ?</div>${seg('eJ',[1,2,3,4,5,6,0].map(d=>[d,WD[d]]),t.days||[])}</div>
  <div data-k="season"><div class="lab">Quelles saisons ?</div>${seg('eS',SA.map((s,i)=>[i,s[0]]),s0)}</div>
  <div data-k="every week season"><label for="eD">Prochaine fois</label><input id="eD" type="date" value="${esc(N(t)||'')}">
  ${id?`<div class="lab">Pendant les vacances</div>${seg('eA',[['saute','Annulée'],['retour','À faire au retour']],mode(t))}`:''}</div>
  <div class="lab">Effort</div>${seg('eP',[1,2,3].map(v=>[v,cap(PN[v])]),poids(t))}
  <div class="lab">Qui s'en occupe ?</div>${seg('eW',[['','Peu importe'],['a',nm('a')],['b',nm('b')]],t.who||'')}
  <label for="eV">À tour de rôle (facultatif)</label><input id="eV" value="${esc((t.vars||[]).join(', '))}" placeholder="chambre enfant, chambre parents" autocomplete="off">
  <button class="btn main">Enregistrer</button>${id?'<button type="button" class="btn red" id="eX">Supprimer la tâche</button>':''}</form>`);
  const g=s=>o.querySelector(s).value.trim(),vK=pick(o,'eK',()=>sync()),vC=pick(o,'eC'),vJ=pick(o,'eJ',null,true),vS=pick(o,'eS',null,true),vP=pick(o,'eP'),vW=pick(o,'eW'),vA=id&&pick(o,'eA');
  const sync=()=>{for(const d of o.querySelectorAll('[data-k]'))d.hidden=!d.dataset.k.split(' ').includes(vK())};sync();
  if(id)o.querySelector('#eX').onclick=()=>{close();drop(id);render();write('deleteTask',id,()=>put(t));toast('Supprimée : '+t.name,['Rétablir',()=>save(t)])};
  o.querySelector('#ed').onsubmit=e=>{e.preventDefault();const kind=vK(),name=g('#eN');if(!name)return;
    const n={...t,id:id||'t'+Date.now().toString(36),name,cat:vC(),kind,who:vW(),poids:+vP(),vars:g('#eV').split(',').map(s=>s.trim()).filter(Boolean)};
    if(kind==='every'){n.every=Math.max(1,parseInt(g('#eE'))||1)*+g('#eU')}
    if(kind==='week'){n.days=vJ().map(Number);if(!n.days.length){toast('Choisis au moins un jour.');return}}
    if(kind==='season'){const s=vS().map(Number);if(!s.length){toast('Choisis au moins une saison.');return}n.windows=s.map(i=>(t.windows||[]).find(w=>season(w)===i)||SA[i][1])}
    const key=x=>JSON.stringify([x.kind,x.kind==='every'&&+x.every,x.kind==='week'&&[...x.days||[]].sort(),x.kind==='season'&&x.windows]),changed=key(n)!==key(t);
    if(changed||!id)n.label='';
    const d0=g('#eD')||today();n.next=kind==='need'?null:id&&d0===N(t)?t.next:d0;
    // Rythme changé sans toucher à la date : on recale sur le prochain jour qui convient.
    if(changed&&n.next&&n.next===t.next&&(kind==='week'&&!n.days.includes(parse(n.next).getDay())||kind==='season'))n.next=nextAfter(n,add(today(),-1),true);
    const a0=id&&mode(t);close();if(id&&vA()!==a0)saveVac(vac.list,{...vac.modes,[id]:vA()});save(n,id?t:null);toast(id?'Modifié':'Ajouté'+(n.next?', prévu '+fmt(N(n)):''))};
}
function vacances(){
  const td=today(),cur=trip(),on=cur&&cur[0]<=td,past=vac.list.filter(x=>x!==cur),modes={...vac.modes};
  const o=sheet(`<h3>${on?'En vacances':cur?'Vacances prévues':'Partir en vacances'}</h3><p class="note">Aucune tâche ne s'affiche pendant l'absence.</p>
  <form id="vf"><div class="duo"><div><label for="vF">Départ</label><input id="vF" type="date" required value="${cur?cur[0]:td}"></div><div><label for="vT">Retour</label><input id="vT" type="date" required value="${cur?cur[1]:add(td,7)}"></div></div>
  <p class="note" style="margin-top:6px">Les tâches s'arrêtent le jour du départ et reprennent le jour du retour.</p><div id="vL"></div>
  <button class="btn main">Enregistrer</button>${on?'<button type="button" class="btn" id="vE">Je suis déjà rentré</button>':cur?'<button type="button" class="btn red" id="vE">Annuler ces vacances</button>':''}</form>`);
  const F=o.querySelector('#vF'),T=o.querySelector('#vT'),L=o.querySelector('#vL');
  const hit=t=>{let d=shift(t,t.next,{list:past,modes});if(!d)return false;if(td>=F.value&&d<T.value)return true;while(d&&d<F.value)d=nextAfter(t,d);return !!d&&d<T.value};
  const list=()=>{
    if(!F.value||!T.value||T.value<=F.value){L.innerHTML='<p class="note" style="margin-top:18px">Le retour doit être après le départ.</p>';return}
    const a=tasks.filter(t=>t.next&&hit(t)).sort((x,y)=>x.name.localeCompare(y.name,'fr')),g=(m,l,n)=>{const x=a.filter(t=>mode(t,modes)===m);
      return `<div class="lab">${l}</div><p class="note" style="margin:-4px 0 8px">${n}</p><div class="pills">${x.map(t=>`<button type="button" data-mv="${esc(t.id)}" style="${cv(t.cat)}">${icon(t)}<span>${esc(t.name)}</span></button>`).join('')||'<span class="note">Aucune</span>'}</div>`};
    L.innerHTML=a.length?g('retour','À faire au retour','Elles t\'attendent le '+jourLong(T.value)+'.')+g('saute','Annulées','Elles sautent, puis reprennent leur rythme.')+'<p class="note" style="margin-top:12px">Touche une tâche pour la changer de groupe. Ton choix est gardé pour les prochaines vacances.</p>':'<p class="note" style="margin-top:18px">Aucune tâche ne tombe pendant ces dates.</p>'};
  list();F.onchange=T.onchange=list;
  L.onclick=e=>{const b=e.target.closest('[data-mv]');if(!b)return;const t=get(b.dataset.mv);if(!t)return;modes[t.id]=mode(t,modes)==='saute'?'retour':'saute';list()};
  o.querySelector('#vf').onsubmit=e=>{e.preventDefault();const f=F.value,to=T.value;
    if(to<=f){toast('Le retour doit être après le départ.');return}
    if(to<=td){toast('Le retour doit être après aujourd\'hui.');return}
    close();saveVac([...past,[f,to]],modes);toast(f<=td?'Bonnes vacances ! Reprise '+fmt(to):'Vacances notées, du '+fmt(f)+' au '+fmt(to))};
  if(cur)o.querySelector('#vE').onclick=()=>{const prev=vac;close();saveVac(on&&cur[0]<td?[...past,[cur[0],td]]:past,vac.modes);toast(on?'Bon retour ! Les tâches ont repris.':'Vacances annulées',['Rétablir',()=>saveVac(prev.list,prev.modes)])};
}
function meteoSheet(){
  if(!me){settings();return}
  const o2=me==='a'?'b':'a',x=live(me),y=live(o2);
  const o=sheet(`<h3>Comment tu te sens ?</h3><p class="note">${esc(nm(o2))} le voit en haut de son écran. Ça s'efface au bout de 3 jours.</p>
  <div style="height:14px"></div>${seg('mE',Object.entries(MT).map(([k,v])=>[k,v[2],v[1]]),x?x.etat:'',true)}
  <label for="mM">Un mot (facultatif)</label><input id="mM" maxlength="80" value="${esc(x?x.mot:'')}" placeholder="grosse semaine au boulot" autocomplete="off">
  <button class="btn main" id="mS">Partager</button>${x?'<button class="btn" id="mX">Effacer</button>':''}
  <p class="note" style="margin-top:18px">${y?`${esc(nm(o2))} ${MT[y.etat][0]}${y.mot?' : « '+esc(y.mot)+' »':''}, ${ago(y.at)}.`:`${esc(nm(o2))} n'a rien indiqué.`}</p>`);
  const v=pick(o,'mE');
  const send=(etat,mot)=>{close();const prev=meteo[me],who=me,m={id:'_meteo_'+who,name:'Météo '+nm(who),cat:'_',kind:'need',who,etat,mot,at:Date.now()};meteo[who]=m;render();write('saveTask',m,()=>{meteo[who]=prev})};
  o.querySelector('#mS').onclick=()=>v()?send(v(),o.querySelector('#mM').value.trim()):toast('Choisis comment tu te sens.');
  if(x)o.querySelector('#mX').onclick=()=>send('','');
}
// Donne à la page d'accueil la couleur du ciel, pour la barre du haut du téléphone.
function fond(){if(GAS)try{const bg=getComputedStyle($('#head')).backgroundColor;if(bg==='rgba(0, 0, 0, 0)')setTimeout(fond,300);else window.top.postMessage({maison:'fond',bg},'*')}catch(e){}}
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',fond)}catch(e){}
function setTheme(t,boot){const r=document.documentElement;if(t)r.dataset.theme=t==='jour'?'light':'dark';else if(!boot)delete r.dataset.theme;
  fond()}
function settings(){
  const o=sheet(`<h3>Réglages</h3><form id="st"><label for="sA">Prénom 1</label><input id="sA" value="${esc(names.a)}" autocomplete="off"><label for="sB">Prénom 2</label><input id="sB" value="${esc(names.b)}" autocomplete="off">
  <div class="lab">Ce téléphone est celui de</div>${seg('sM',[['a',nm('a')],['b',nm('b')]],me)}<p class="note" style="margin-top:6px">Quand tu coches une tâche, elle est notée à ce prénom.</p>
  <div class="lab">Thème</div>${seg('sT',[['','Auto'],['jour','Jour'],['nuit','Nuit']],local.get(THK)||'')}
  <button type="button" class="btn" data-vac style="margin-top:22px">Vacances</button>
  <button class="btn main" style="margin-top:8px">Enregistrer</button>${GAS?'':'<button type="button" class="btn" id="sR">Remettre l\'exemple à zéro</button>'}</form>`);
  const vM=pick(o,'sM',null,false,true),vT=pick(o,'sT',()=>{local.set(THK,vT());setTheme(vT())});
  if(!GAS)o.querySelector('#sR').onclick=()=>{close();lit=-1;write('reset',undefined,()=>{})};
  o.querySelector('#st').onsubmit=e=>{e.preventDefault();me=vM();local.set(MEK,me);const n={a:o.querySelector('#sA').value.trim(),b:o.querySelector('#sB').value.trim()},prev=names;close();
    if(n.a!==prev.a||n.b!==prev.b){names=n;render();write('saveNames',n,()=>{names=prev})}else render()};
}

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.done){b.disabled=true;done(d.done)}
  else if(d.open)open(d.open);
  else if(d.edit)editor(d.edit);
  else if('new' in d)editor(null,d.new);
  else if('set' in d)settings();
  else if('meteo' in d)meteoSheet();
  else if('vac' in d)vacances();
  else if('cat' in d){cat=d.cat;render()}
  else if(d.by){by=d.by;render()}
  else if(d.undo)undoLog(d.undo,+d.ts);
  else if(d.tab){if(d.tab===tab){$('#scroll').scrollTop=0;return}
    if(d.tab!=='jour'&&!hasTab){push(1);hasTab=true}else if(d.tab==='jour'&&hasTab){hasTab=false;lv=0;back()}
    q='';tab=d.tab;show()}
});
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;$('#all').innerHTML=allList()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
setTheme(local.get(THK)||'',true);
render();refresh();
setInterval(()=>{if(document.visibilityState==='visible')refresh()},30000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh()});
}
