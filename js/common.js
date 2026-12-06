// Shared helpers: theme, toast, modals, storage
const PLAYER_NAME='Soumik'; // change this to change the name shown on the site

(function(){
  if(localStorage.getItem('wg-night')==='1') document.body.classList.add('night');
  document.addEventListener('DOMContentLoaded',syncThemeLabel);
})();
function syncThemeLabel(){
  document.querySelectorAll('[data-theme-btn]').forEach(b=>b.textContent=document.body.classList.contains('night')?'Day':'Night');
}
function toggleTheme(){
  document.body.classList.toggle('night');
  localStorage.setItem('wg-night',document.body.classList.contains('night')?'1':'0');
  syncThemeLabel();
}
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
