document.addEventListener('submit', async (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.matches('[data-qf], [data-gate], [data-review-form]')) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (form.dataset.sending === '1') return;
  const button = form.querySelector('[type="submit"]');
  const note = form.querySelector('[data-qf-note], .review-form__note, [data-gate-note]');
  const original = note?.textContent || '';
  const data = new FormData(form);
  data.set('_form', form.id || (form.matches('[data-review-form]') ? 'video-review' : 'website-form'));
  data.set('_page', location.pathname);
  if (form.dataset.title) data.set('_title', form.dataset.title);
  form.dataset.sending = '1';
  if (button) button.disabled = true;
  if (note) note.textContent = 'Sending…';
  try {
    const response = await fetch('/form/submit.php', { method: 'POST', body: data, headers: { Accept: 'application/json' }, credentials: 'same-origin' });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.message || 'Could not send your message.');
    form.reset();
    form.classList.add('is-sent');
    if (note) note.textContent = result.message;
    if (form.matches('[data-gate]')) {
      const done = form.querySelector('[data-gate-done]');
      if (done) done.hidden = false;
      const message = form.querySelector('[data-gate-msg]');
      if (message) message.textContent = 'Thanks for your interest.';
      if (note) note.textContent = 'We received your request. This resource is not available for download yet.';
    }
  } catch (error) {
    form.classList.remove('is-sent');
    if (note) note.textContent = error.message || original;
  } finally {
    form.dataset.sending = '0';
    if (button) button.disabled = false;
  }
}, true);
