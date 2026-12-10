// Populate static page blog sections from the same published posts as /blog/.
(() => {
  const sections = document.querySelectorAll('[data-blog-posts]');
  if (!sections.length) return;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function image(post, className) {
    const wrapper = element('div', className);
    if (post.image) {
      const img = element('img');
      img.src = post.image;
      img.alt = post.image_alt || post.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      wrapper.append(img);
    } else {
      wrapper.classList.add('post__img--type');
      wrapper.append(element('span', null, post.category));
    }
    return wrapper;
  }

  function homeCard(post, featured) {
    const card = element('a', featured ? 'post post--feature' : 'post');
    card.href = post.url;
    card.append(image(post, 'post__img'));
    const body = element('div', 'post__text');
    body.append(element('span', 'post__cat', featured ? `Featured guide · ${post.category}` : post.category));
    body.append(element('h3', null, post.title));
    if (featured) body.append(element('span', 'post__more', 'Read the guide →'));
    card.append(body);
    return card;
  }

  function reportCard(post) {
    const item = element('li', 'bl-card');
    const picture = element('a', 'bl-card__img');
    picture.href = post.url;
    picture.tabIndex = -1;
    picture.setAttribute('aria-hidden', 'true');
    if (post.image) {
      const img = element('img');
      img.src = post.image;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      picture.append(img);
    }
    const body = element('div', 'bl-card__body');
    const meta = element('p', 'bl-meta');
    const date = element('time', null, new Date(post.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
    date.dateTime = post.date;
    meta.append(element('span', null, post.category), date);
    const title = element('h3');
    const link = element('a', null, post.title);
    link.href = post.url;
    title.append(link);
    body.append(meta, title, element('p', 'bl-card__ex', post.excerpt || ''));
    item.append(picture, body);
    return item;
  }

  async function populate(section) {
    const pricing = section.dataset.blogPosts === 'pricing';
    try {
      const response = await fetch('/blog/featured.php' + (pricing ? '?section=pricing' : ''), { credentials: 'same-origin' });
      if (!response.ok) throw new Error('Posts unavailable');
      const { posts } = await response.json();
      if (!Array.isArray(posts) || !posts.length) throw new Error('No posts');
      if (pricing) section.replaceChildren(...posts.map(reportCard));
      else {
        const side = element('div', 'posts__side');
        side.append(...posts.slice(1).map(post => homeCard(post, false)));
        section.replaceChildren(homeCard(posts[0], true), side);
      }
    } catch {
      const fallback = element('a', 'btn btn--black', 'Browse all articles');
      fallback.href = '/blog/';
      section.replaceChildren(fallback);
    } finally {
      section.removeAttribute('aria-busy');
    }
  }

  sections.forEach(populate);
})();
