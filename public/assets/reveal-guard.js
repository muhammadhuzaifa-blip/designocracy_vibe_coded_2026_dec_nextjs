// Keep content accessible when a scroll reveal never completes.
// Normal animations get time to run; only elements still faded in the viewport
// are released. This does not touch hidden menus, slides, or decorative scenes.
(() => {
  const selector = [
    '[data-fade]',
    '[data-hero-in]',
    '.nav > .nav__brand',
    '.nav > .nav__right',
    '.dhero__art > *',
    '.svc-stage',
    '.svc-hero .logos',
    '.simple-hero .logos'
  ].join(',');

  function start() {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        observer.unobserve(element);
        setTimeout(() => {
          if (!element.isConnected) return;
          const rect = element.getBoundingClientRect();
          if (rect.bottom <= 0 || rect.top >= innerHeight || getComputedStyle(element).visibility === 'hidden') {
            observer.observe(element);
            return;
          }
          if (Number(getComputedStyle(element).opacity) < 0.98) {
            element.style.setProperty('opacity', '1', 'important');
            element.style.removeProperty('transform');
          }
        }, 1800);
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });

    document.querySelectorAll(selector).forEach(element => observer.observe(element));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
