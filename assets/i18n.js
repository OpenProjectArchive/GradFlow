// Locale is explicit in shareable links; otherwise keep the visitor's last choice.
const requestedLanguage = new URLSearchParams(location.search).get('lang');
const savedLanguage = localStorage.getItem('gf_lang');
const LANG = ['ko', 'en'].includes(requestedLanguage) ? requestedLanguage
  : savedLanguage === 'en' ? 'en' : 'ko';
const LOCALE = LANG === 'en' ? 'en-US' : 'ko-KR';
localStorage.setItem('gf_lang', LANG);
document.documentElement.lang = LANG;

function tr(text) {
  return LANG === 'en' && Object.hasOwn(EN, text) ? EN[text] : text;
}

function setLanguage(language) {
  if (!['ko', 'en'].includes(language)) return;
  localStorage.setItem('gf_lang', language);
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  location.assign(url.href);
}

// Translate the static document once. Dynamic UI uses tr() when it renders.
function translatePage() {
  if (LANG === 'en') {
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('script, style, .language-switch')) continue;
      const original = node.textContent.trim();
      if (Object.hasOwn(EN, original)) {
        node.textContent = node.textContent.replace(original, EN[original]);
      }
    }
    document.querySelectorAll('[title], [aria-label], meta[name="description"]').forEach(element => {
      for (const attribute of ['title', 'aria-label', 'content']) {
        if (element.hasAttribute(attribute)) element.setAttribute(attribute, tr(element.getAttribute(attribute)));
      }
    });
  }
  document.getElementById('languageSelect').value = LANG;
}
translatePage();
