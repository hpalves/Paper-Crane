// Language menu shared by all pages: #pt/#en/... in the address, then the saved choice, then the device language, else English.
{
  const LANGS = ['pt', 'en', 'es', 'fr', 'de', 'it'];
  const root = document.documentElement;
  function pick(){
    const h = location.hash.replace('#', '');
    if (LANGS.includes(h)) return h;
    try { const s = localStorage.getItem('pc-lang'); if (LANGS.includes(s)) return s; } catch(e){}
    const nav = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (const l of nav){ const c = String(l).slice(0, 2).toLowerCase(); if (LANGS.includes(c)) return c; }
    return 'en';
  }
  function set(l, save){
    root.dataset.lang = l;
    root.lang = l;
    const sel = document.getElementById('langSel');
    if (sel) sel.value = l;
    const h1 = document.querySelector('.doc-head h1 [lang="' + l + '"]');
    if (h1) document.title = 'Paper Crane – ' + h1.textContent;
    if (save){ try { localStorage.setItem('pc-lang', l); } catch(e){} }
  }
  set(pick(), false);
  document.addEventListener('DOMContentLoaded', () => {
    set(root.dataset.lang, false);
    const sel = document.getElementById('langSel');
    if (sel) sel.addEventListener('change', () => set(sel.value, true));
  });
  window.addEventListener('hashchange', () => set(pick(), false));
}
