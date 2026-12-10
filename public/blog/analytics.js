(() => {
  let sessionId = sessionStorage.getItem('blog_analytics_session');
  if (!sessionId) {
    sessionId = crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`;
    sessionStorage.setItem('blog_analytics_session', sessionId);
  }
  const send = (event, values = {}, beacon = false) => {
    const data = new FormData();
    data.append('event', event);
    data.append('session_id', sessionId);
    data.append('path', location.pathname);
    const params = new URLSearchParams(location.search);
    for (const key of ['source', 'medium', 'campaign']) {
      const value = params.get('utm_' + key);
      if (value) data.append('utm_' + key, value);
    }
    for (const [key, value] of Object.entries(values)) {
      if (Array.isArray(value)) value.forEach(item => data.append(key + '[]', item));
      else if (value !== null && value !== undefined) data.append(key, value);
    }
    if (beacon && navigator.sendBeacon) return navigator.sendBeacon('/blog/track.php', data);
    return fetch('/blog/track.php', { method: 'POST', body: data, credentials: 'same-origin', keepalive: true }).catch(() => {});
  };
  const postId = document.body.dataset.postId;
  if (postId) {
    const key = `blog_view_${postId}`;
    if (!sessionStorage.getItem(key)) { send('view', { post_id: postId }); sessionStorage.setItem(key, '1'); }
    let started = Date.now(), maxScroll = 0, sent = false;
    const update = () => {
      const page = document.documentElement;
      maxScroll = Math.max(maxScroll, Math.min(100, Math.round((scrollY + innerHeight) / page.scrollHeight * 100)));
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('pagehide', () => {
      if (sent) return;
      sent = true;
      update();
      send('engagement', { post_id: postId, seconds: Math.min(21600, Math.round((Date.now() - started) / 1000)), scroll: maxScroll }, true);
    });
  }
  const query = document.body.dataset.searchQuery;
  if (query) send('search', { query, results_count: document.querySelectorAll('[data-analytics-post]').length });
  const cards = [...document.querySelectorAll('[data-analytics-post]')];
  if (cards.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const ids = [];
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = entry.target.dataset.analyticsPost;
        if (!sessionStorage.getItem(`blog_impression_${id}`)) { ids.push(id); sessionStorage.setItem(`blog_impression_${id}`, '1'); }
        observer.unobserve(entry.target);
      }
      if (ids.length) send('impression', { post_ids: ids });
    }, { threshold: .35 });
    cards.forEach(card => observer.observe(card));
  }
  document.addEventListener('click', event => {
    const card = event.target.closest('[data-analytics-post]');
    if (card && query) send('search_click', { post_id: card.dataset.analyticsPost, query }, true);
  });
})();
