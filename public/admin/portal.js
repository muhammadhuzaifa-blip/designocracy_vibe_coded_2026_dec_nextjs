const search = document.querySelector('#post-search');
if (search) search.addEventListener('input', () => {
  const term = search.value.trim().toLowerCase();
  document.querySelectorAll('.post-row').forEach(row => { row.hidden = !row.textContent.toLowerCase().includes(term); });
});
const faqButton = document.querySelector('#add-faq');
if (faqButton) faqButton.addEventListener('click', () => {
  const row = document.createElement('div');
  row.className = 'faq-pair';
  row.innerHTML = '<input name="faq_question[]" placeholder="Question"><textarea name="faq_answer[]" rows="2" placeholder="Answer"></textarea>';
  document.querySelector('#faq-list').append(row);
  row.querySelector('input').focus();
});
const form = document.querySelector('#editor-form');
if (form) {
  const content = document.querySelector('#content');
  let richEditor;
  if (content && typeof RichTextEditor !== 'undefined') {
    try {
      richEditor = new RichTextEditor('#content', { skin: 'rounded-corner', toolbar: 'full' });
    } catch (error) {
      console.error('Rich text editor could not start; the HTML field remains available.', error);
    }
  }
  form.addEventListener('submit', () => {
    if (richEditor) content.value = richEditor.getHTMLCode();
  });

  const title = form.elements.title;
  const slug = form.elements.slug;
  let slugTouched = !!slug.value;
  slug.addEventListener('input', () => { slugTouched = !!slug.value; });
  title.addEventListener('input', () => {
    if (!slugTouched) slug.value = title.value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  });

  for (const field of form.querySelectorAll('[data-count]')) {
    const counter = form.querySelector(`[data-count-for="${field.id}"]`);
    if (!counter) continue;
    const update = () => { counter.textContent = `${field.value.length}/${field.maxLength}`; };
    field.addEventListener('input', update);
    update();
  }

  const status = form.querySelector('#status');
  const schedule = form.querySelector('#schedule-field');
  if (status && schedule) {
    const update = () => { schedule.hidden = status.value !== 'scheduled'; schedule.querySelector('input').required = status.value === 'scheduled'; };
    status.addEventListener('change', update);
    update();
  }

  for (const input of form.querySelectorAll('.option-search')) {
    input.addEventListener('input', () => {
      const term = input.value.trim().toLowerCase();
      document.querySelectorAll(`#${input.dataset.target} .check`).forEach(row => { row.hidden = !row.textContent.toLowerCase().includes(term); });
    });
  }

  const faqList = form.querySelector('#faq-list');
  const addFaq = form.querySelector('#add-faq');
  if (faqList && addFaq) {
    addFaq.addEventListener('click', () => {
      const row = document.createElement('div');
      row.className = 'faq-pair';
      row.innerHTML = '<span class="faq-handle" aria-hidden="true">⋮⋮</span><div><input name="faq_question[]" placeholder="Question"><textarea name="faq_answer[]" rows="2" placeholder="Answer"></textarea></div><button type="button" class="faq-remove" aria-label="Remove FAQ">×</button>';
      faqList.append(row);
      row.querySelector('input').focus();
    });
    faqList.addEventListener('click', event => {
      const button = event.target.closest('.faq-remove');
      if (button) button.closest('.faq-pair').remove();
    });
  }

  const uploadButton = form.querySelector('#open-upload');
  const uploadPanel = form.querySelector('#upload-panel');
  if (uploadButton && uploadPanel) {
    uploadButton.addEventListener('click', () => { uploadPanel.hidden = !uploadPanel.hidden; });
    const fileInput = form.querySelector('#content-image');
    const result = form.querySelector('#upload-result');
    fileInput.addEventListener('change', async () => {
      const file = fileInput.files[0];
      if (!file) return;
      result.textContent = 'Uploading image…';
      const data = new FormData();
      data.append('image', file);
      data.append('csrf', form.elements.csrf.value);
      try {
        const response = await fetch('/admin/upload.php', { method: 'POST', body: data, credentials: 'same-origin' });
        const body = await response.json();
        if (!response.ok || !body.url) throw new Error(body.error || 'Upload failed.');
        const html = `<img src="${body.url}" alt="">`;
        result.replaceChildren();
        const image = document.createElement('img');
        image.src = body.url;
        image.alt = '';
        const copy = document.createElement('button');
        copy.type = 'button';
        copy.className = 'secondary';
        copy.textContent = 'Copy image HTML';
        copy.addEventListener('click', () => navigator.clipboard.writeText(html));
        result.append(image, copy);
      } catch (error) {
        result.textContent = error.message;
      }
    });
  }
}
