const pages=[...document.querySelectorAll('.page')];
const nav=[...document.querySelectorAll('.nav-item')];
function showPage(id){
  pages.forEach(p=>p.classList.toggle('active',p.id===id));
  nav.forEach(n=>n.classList.toggle('active',n.dataset.page===id));
  window.scrollTo({top:0,behavior:'smooth'});
}
nav.forEach(n=>n.addEventListener('click',()=>showPage(n.dataset.page)));
document.querySelectorAll('.jump').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));

const sun=document.getElementById('sunBtn'), moon=document.getElementById('moonBtn');
function setTheme(light){
  document.body.classList.toggle('light',light);
  localStorage.setItem('portfolio-theme',light?'light':'dark');
}
sun.addEventListener('click',()=>setTheme(true));
moon.addEventListener('click',()=>setTheme(false));
if(localStorage.getItem('portfolio-theme')==='light') setTheme(true);

const search=document.getElementById('searchBox');
search.addEventListener('keydown',e=>{
  if(e.key==='Enter'){
    const q=search.value.trim().toLowerCase();
    if(!q) return;
    const matches=[
      ['about',['about','profile','education','mba','language']],['skills',['skill','biotech','molecular','elisa','pcr','mushroom','excel','supply','inventory','agribusiness','marketing']],
      ['projects',['experience','internship','jeevan','tulasi','ken tech','intern']],['certifications',['certificate','certification','read','yojana','seminar','nss','training']],
      ['contact',['contact','email','phone','linkedin']]
    ];
    const found=matches.find(([id,words])=>words.some(w=>q.includes(w)));
    showPage(found?found[0]:'home');
    if(!found) alert('No matching section found. Try: skills, experience, certifications, about, or contact.');
  }
});
