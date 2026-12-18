(()=>{const R=document.documentElement,th=document.getElementById('th'),eff=()=>R.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),ti=()=>{if(th)th.innerHTML='<i class="ic '+(eff()==='dark'?'ic-sun':'ic-moon')+'"></i>'};
try{const v=localStorage.getItem('theme');if(v)R.dataset.theme=v}catch(e){}
if(th)th.onclick=()=>{const n=eff()==='dark'?'light':'dark';R.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}ti()};ti();
const g=n=>{try{ym(114853623,'reachGoal',n)}catch(e){}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"],a[href*="t.me"],a[href^="mailto:"],a[href*="instagram.com"]');if(!a)return;const h=a.getAttribute('href');g(h.startsWith('tel:')?'call':h.includes('t.me')?'telegram':h.startsWith('mailto:')?'email':'instagram')})})();
