
const toggle=document.querySelector('.lang');
const labels=document.querySelectorAll('[data-es]');
labels.forEach(el=>el.dataset.en=el.textContent);
function language(lang){
 document.documentElement.lang=lang;
 labels.forEach(el=>el.textContent=el.dataset[lang]);
 toggle.setAttribute('aria-label',toggle.textContent.trim());
}

function setLanguage(lang) {
  language(lang);
  document.querySelectorAll('a[href$=".html"],a[href*=".html?"]').forEach(link=>{
    link.href=link.getAttribute('href').split('?')[0]+(lang==='es'?'?lang=es':'');
  });
}
setLanguage(new URLSearchParams(location.search).get('lang')==='es'?'es':'en');
toggle.onclick=()=>{
  const next=document.documentElement.lang==='en'?'es':'en';
  setLanguage(next);
  try {history.replaceState(null,'',location.pathname+(next==='es'?'?lang=es':''));} catch {}
};
