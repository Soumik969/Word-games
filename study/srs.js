const GAPS=[0,1,3,7,14,30,60];
const GRE_BASE=new Set(GRE.map(g=>g[0]));
for(const c of load('gre-custom',[]))if(!GRE_BASE.has(c[0]))GRE.push(c);
const GRE_BY=Object.fromEntries(GRE.map(g=>[g[0],g]));

function wordHash(w){let h=2166136261;for(const ch of w){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
const NEW_ORDER=GRE.slice().sort((a,b)=>(GRE_BASE.has(a[0])-GRE_BASE.has(b[0]))||(wordHash(a[0])-wordHash(b[0]))).map(g=>g[0]);

function srsState(){return load('gre-srs',{});}
function perDay(){return load('gre-daily',10);}
function isKnown(w,srs,box){return !!srs[w]||(box[w]||0)>=2;}

function nextNew(n,srs,box,skip){
  const out=[];
  for(const w of NEW_ORDER){
    if(out.length>=n)break;
    if(!isKnown(w,srs,box)&&!skip.includes(w))out.push(w);
  }
  return out;
}

function todayPlan(){
  const t=todayIndex();
  let plan=load('gre-plan',null);
  if(!plan||plan.day!==t){
    plan={day:t,new:nextNew(perDay(),srsState(),load('gre-box',{}),[]),done:[],complete:false};
    save('gre-plan',plan);
  }
  return plan;
}

function dueReviews(srs,plan){
  const t=todayIndex();
  return Object.keys(srs).filter(w=>GRE_BY[w]&&srs[w].d<=t&&!plan.new.includes(w));
}

function studyQueue(){
  const srs=srsState(),plan=todayPlan();
  const rev=dueReviews(srs,plan);
  const fresh=plan.new.filter(w=>!plan.done.includes(w)&&GRE_BY[w]);
  return {rev,fresh,plan,srs};
}

function streakNow(){
  const s=load('gre-streak',{last:-9,n:0}),t=todayIndex();
  return s.last>=t-1?s.n:0;
}

function addCustomWord(entry){
  const list=load('gre-custom',[]);
  if(GRE_BY[entry[0]]||list.some(c=>c[0]===entry[0]))return false;
  list.push(entry);save('gre-custom',list);
  const plan=todayPlan();
  if(!plan.new.includes(entry[0])){plan.new.push(entry[0]);plan.complete=false;save('gre-plan',plan);}
  return true;
}
