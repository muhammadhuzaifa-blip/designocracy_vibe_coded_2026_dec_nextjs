let testimonialModal;
let testimonialReturnFocus;

function getTestimonialModal() {
  if (testimonialModal) return testimonialModal;
  testimonialModal = document.createElement('dialog');
  testimonialModal.className = 'testimonial-modal';
  testimonialModal.setAttribute('aria-label', 'Video testimonial');
  testimonialModal.innerHTML = '<div class="testimonial-modal__inner"><button class="testimonial-modal__close" type="button" aria-label="Close video">×</button><video controls playsinline preload="none"></video><p class="testimonial-modal__name"></p></div>';
  document.body.append(testimonialModal);
  testimonialModal.querySelector('.testimonial-modal__close').addEventListener('click', () => testimonialModal.close());
  testimonialModal.addEventListener('click', (event) => {
    if (event.target === testimonialModal) testimonialModal.close();
  });
  testimonialModal.addEventListener('close', () => {
    const player = testimonialModal.querySelector('video');
    player.pause();
    player.removeAttribute('src');
    player.load();
    testimonialReturnFocus?.focus();
  });
  return testimonialModal;
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('.person__play');
  if (!button) return;
  const card = button.closest('.person--video');
  const source = card?.querySelector('video source');
  if (!source) return;
  testimonialReturnFocus = button;
  const modal = getTestimonialModal();
  const player = modal.querySelector('video');
  const name = card.querySelector('figcaption b')?.textContent || 'Partner';
  player.src = source.src;
  player.poster = card.querySelector('video')?.poster || '';
  player.setAttribute('aria-label', `Video testimonial from ${name}`);
  modal.querySelector('.testimonial-modal__name').textContent = name;
  modal.showModal();
  try { await player.play(); } catch { /* Native controls remain available. */ }
});
