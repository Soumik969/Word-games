const PLAYER_NAME='Soumik';

const darkMQ=matchMedia('(prefers-color-scheme: dark)');
function isNight(){return document.body.classList.contains('night')||(!document.body.classList.contains('day')&&darkMQ.matches);}
function applyTheme(){
  const pref=localStorage.getItem('wg-night'); // '1' night, '0' day, null = follow device
  document.body.classList.toggle('night',pref==='1');
  document.body.classList.toggle('day',pref==='0');
  syncThemeLabel();
}
function syncThemeLabel(){
  document.querySelectorAll('[data-theme-btn]').forEach(b=>b.textContent=isNight()?'Day':'Night');
}
function toggleTheme(){localStorage.setItem('wg-night',isNight()?'0':'1');applyTheme();}
darkMQ.addEventListener('change',()=>{localStorage.removeItem('wg-night');applyTheme();});
applyTheme();
document.addEventListener('DOMContentLoaded',syncThemeLabel);
function toast(msg,ms=1500){
  let t=document.querySelector('.toast');
  if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);}
  t.textContent=msg;t.classList.add('show');
  clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),ms);
}
function openModal(id){document.getElementById(id).classList.add('open');}
function closeModal(id){document.getElementById(id).classList.remove('open');}
document.addEventListener('click',e=>{
  if(e.target.classList.contains('modal-bg')) e.target.classList.remove('open');
  if(e.target.classList.contains('close')) e.target.closest('.modal-bg').classList.remove('open');
});
function load(key,def){try{const v=JSON.parse(localStorage.getItem(key));return v??def;}catch{return def;}}
function save(key,v){localStorage.setItem(key,JSON.stringify(v));}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function todayIndex(){const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,0,1))/864e5);}

const RANKS=[
  [0,'Paperboy'],[150,'Copy Runner'],[400,'Proofreader'],[750,'Cub Reporter'],[1200,'Columnist'],
  [1800,'Sub-Editor'],[2600,'Puzzle Setter'],[3600,'Senior Editor'],[5000,'Editor-in-Chief'],[7000,'Lexicon Legend']
];
function getWallet(){return load('wg-wallet',{points:50,xp:0});}
function rankInfo(xp){
  let i=0;while(i+1<RANKS.length&&xp>=RANKS[i+1][0])i++;
  const next=RANKS[i+1];
  return {n:i+1,title:RANKS[i][1],next:next?next[1]:null,toNext:next?next[0]-xp:0,
          pct:next?Math.round(100*(xp-RANKS[i][0])/(next[0]-RANKS[i][0])):100};
}
function addPoints(n,why){
  if(n<=0)return;
  const w=getWallet(),before=rankInfo(w.xp).n;
  w.points+=n;w.xp+=n;save('wg-wallet',w);renderTicker();
  const r=rankInfo(w.xp);
  if(r.n>before)setTimeout(()=>toast(`Promoted! You are now ${r.title}`,3000),1600);
  else if(why)toast(`+${n} points · ${why}`,1800);
}
function spendPoints(n){
  const w=getWallet();
  if(w.points<n){toast(`Need ${n} points. You have ${w.points}.`,2000);return false;}
  w.points-=n;save('wg-wallet',w);renderTicker();return true;
}
function renderTicker(){
  const el=document.getElementById('ticker');if(!el)return;
  const w=getWallet(),r=rankInfo(w.xp);
  el.innerHTML=`<span>Rank ${r.n} · <b>${r.title}</b></span>`+
    `<span class="tk-bar" title="${r.next?r.toNext+' XP to '+r.next:'Top rank!'}"><i style="width:${r.pct}%"></i></span>`+
    `<span><b>${w.points}</b> pts</span>`;
}
document.addEventListener('DOMContentLoaded',renderTicker);

const SPEAKER_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
function speak(text){
  if(!('speechSynthesis' in window))return toast('Your browser cannot read aloud');
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  const v=speechSynthesis.getVoices().find(v=>/en[-_](GB|US|IN)/i.test(v.lang));
  if(v)u.voice=v;u.lang=v?v.lang:'en-US';u.rate=.92;
  speechSynthesis.speak(u);
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

function seeded(seed){let a=0;for(const c of String(seed))a=Math.imul(a^c.charCodeAt(0),2654435761);return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function polyCss(pts){return 'polygon('+pts.map(([x,y])=>`${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')+')';}
function tornRect(w,h,amp,seed){
  const r=seeded(seed),pts=[];let off=amp/2;
  const edge=(len,map)=>{for(let s=0;s<len;s+=2+r()*5){off=Math.max(0,Math.min(amp,off+(r()-.5)*amp*.9));if(r()<.05)off=amp*(.6+r()*.4);pts.push(map(s,off));}};
  edge(w,(s,o)=>[s,o]);edge(h,(s,o)=>[w-o,s]);edge(w,(s,o)=>[w-s,h-o]);edge(h,(s,o)=>[o,h-s]);
  return polyCss(pts);
}
function tornHole(w,h,seed){
  const r=seeded(seed),ph=[0,1,2,3].map(()=>r()*6.28),hole=[],rim=[];
  const rx=(w/2-12)/1.2,ry=(h/2-12)/1.2;
  for(let a=0;a<6.283;a+=.035){
    const f=1+.1*Math.sin(2*a+ph[0])+.06*Math.sin(5*a+ph[1])+.03*Math.sin(9*a+ph[2])+.012*Math.sin(23*a+ph[3])+(r()-.5)*.025;
    const cx=Math.cos(a),cy=Math.sin(a),g=3+r()*7;
    hole.push([w/2+cx*rx*f,h/2+cy*ry*f]);
    rim.push([w/2+cx*(rx*f+g),h/2+cy*(ry*f+g)]);
  }
  return [polyCss(hole),polyCss(rim)];
}
function applyTorn(el){
  const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;
  if(el.classList.contains('tear')){const [hole,rim]=tornHole(w,h,el.dataset.seed||'tear');el.querySelector('.under').style.clipPath=hole;el.querySelector('.rim').style.clipPath=rim;}
  else el.style.clipPath=tornRect(w,h,+el.dataset.torn||5,el.dataset.seed||'clip');
}
if('ResizeObserver' in window){const tornRO=new ResizeObserver(es=>es.forEach(e=>applyTorn(e.target)));document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-torn],.tear').forEach(el=>tornRO.observe(el)));}
