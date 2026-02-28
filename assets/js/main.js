(() => {
  const STORAGE_KEY = 'gateway_lang';

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  function setActiveLangButton(lang) {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const v = btn.getAttribute('data-lang-btn');
      btn.classList.toggle('active', v === lang);
      btn.setAttribute('aria-pressed', v === lang ? 'true' : 'false');
    });
  }

  function applyLanguage(lang) {
    const html = document.documentElement;
    const next = (lang === 'ml' || lang === 'kn' || lang === 'en') ? lang : 'en';
    html.setAttribute('data-lang', next);
    // Update the standard lang attribute as well
    html.setAttribute('lang', next);
    setActiveLangButton(next);
    safeSet(STORAGE_KEY, next);
  }

  function initLanguageSwitcher() {
    const saved = safeGet(STORAGE_KEY);
    const initial = saved || document.documentElement.getAttribute('data-lang') || 'en';
    applyLanguage(initial);

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang-btn') || 'en';
        applyLanguage(lang);
      });
    });
  }

  function initLightbox() {
    const lb = document.querySelector('.lightbox');
    if (!lb) return;

    const img = lb.querySelector('.lightbox-img');
    const closeBtn = lb.querySelector('[data-lb-close]');

    const open = (src, alt) => {
      if (!img) return;
      img.src = src;
      img.alt = alt || '';
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const close = () => {
      lb.classList.remove('open');
      if (img) {
        img.src = '';
        img.alt = '';
      }
      document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-lightbox]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const src = a.getAttribute('href');
        const alt = a.getAttribute('data-alt') || a.getAttribute('data-lightbox-alt') || a.querySelector('img')?.getAttribute('alt') || '';
        if (src) open(src, alt);
      });
    });

    closeBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      close();
    });

    lb.addEventListener('click', (e) => {
      if (e.target === lb) close();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lb.classList.contains('open')) close();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    initLightbox();
  });
})();
