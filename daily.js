(function () {
  const reader = document.getElementById('post-reader');
  const grid = document.querySelector('.post-grid');
  if (!reader || !grid) return;

  let previousFocus = null;
  let publishedPosts = [];
  let currentPostId = null;

  const language = () => document.documentElement.lang.toLowerCase().startsWith('pt') ? 'pt' : 'en';
  const localized = (value, lang = language()) => {
    if (typeof value === 'string') return value;
    if (!value) return '';
    return value[lang] || value.en || value.pt || '';
  };
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };

  function categoryName(value) {
    const map = {
      'Tecnologia': { en: 'Technology', pt: 'Tecnologia' },
      'Technology': { en: 'Technology', pt: 'Tecnologia' },
      'Aprendizado': { en: 'Learning', pt: 'Aprendizado' },
      'Learning': { en: 'Learning', pt: 'Aprendizado' },
      'Pessoal': { en: 'Personal', pt: 'Pessoal' },
      'Personal': { en: 'Personal', pt: 'Pessoal' }
    };
    return localized(map[value] || value);
  }

  function buildArticle(post) {
    const article = make('article', 'reader-article');
    article.dataset.article = 'published-' + post.id;
    article.dataset.dynamicPost = 'true';
    article.hidden = true;

    const header = make('header', 'article-heading');
    header.append(make('p', 'eyebrow', categoryName(post.category)));
    header.append(make('h1', '', localized(post.title)));
    header.append(make('p', 'article-deck', localized(post.summary)));
    const date = new Date((post.publishedAt || '') + 'T12:00:00');
    const dateText = Number.isNaN(date.getTime()) ? post.publishedAt : date.toLocaleDateString(language() === 'pt' ? 'pt-BR' : 'en-US', { month: 'long', year: 'numeric' });
    header.append(make('p', 'article-date', dateText || ''));
    article.append(header);

    const body = make('div', 'article-body');
    const paragraphs = localized(post.body) || [];
    const chunks = [[], [], []];
    const size = Math.ceil(paragraphs.length / 3) || 1;
    paragraphs.forEach((paragraph, index) => chunks[Math.min(2, Math.floor(index / size))].push(paragraph));
    chunks.forEach((chunk, index) => {
      const column = make('div', 'article-column');
      chunk.forEach((paragraph, paragraphIndex) => {
        column.append(make('p', index === 0 && paragraphIndex === 0 ? 'dropcap' : '', paragraph));
      });
      if (post.image && index === 1) {
        const figure = make('figure', 'article-figure');
        const image = make('img');
        image.src = post.image;
        image.alt = localized(post.imageAlt) || localized(post.title);
        figure.append(image);
        column.append(figure);
      }
      body.append(column);
    });
    if (post.image && chunks[1].length === 0) {
      const figure = make('figure', 'article-figure');
      const image = make('img');
      image.src = post.image;
      image.alt = localized(post.imageAlt) || localized(post.title);
      figure.append(image);
      body.children[1].append(figure);
    }
    article.append(body);
    return article;
  }

  function bindCard(card) {
    card.addEventListener('click', () => openPost(card.dataset.openPost));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPost(card.dataset.openPost);
      }
    });
  }

  function renderPosts() {
    grid.querySelectorAll('[data-dynamic-post="true"]').forEach((item) => item.remove());
    reader.querySelectorAll('[data-dynamic-post="true"]').forEach((item) => item.remove());
    const lang = language();
    const readMore = document.querySelector('[data-i18n="daily.readMore"]')?.textContent || (lang === 'pt' ? 'Ver mais' : 'Read more');
    const posts = [...publishedPosts].reverse();

    posts.forEach((post, index) => {
      const card = make('article', 'post-card');
      card.dataset.openPost = 'published-' + post.id;
      card.dataset.dynamicPost = 'true';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', (lang === 'pt' ? 'Abrir post: ' : 'Open post: ') + localized(post.title, lang));
      const top = make('div', 'card-topline');
      top.append(make('span', '', categoryName(post.category)));
      top.append(make('span', '', String(posts.length - index).padStart(2, '0')));
      card.append(top);
      if (post.image) {
        const image = make('img', 'card-image');
        image.src = post.image;
        image.alt = localized(post.imageAlt) || localized(post.title);
        card.append(image);
      } else {
        card.append(make('div', 'card-art', '✳'));
      }
      card.append(make('h2', '', localized(post.title, lang)));
      card.append(make('p', 'card-summary', localized(post.summary, lang)));
      const more = make('span', 'read-more');
      more.append(make('span', '', readMore));
      more.append(make('span', '', '↗'));
      more.lastChild.setAttribute('aria-hidden', 'true');
      card.append(more);
      grid.prepend(card);
      bindCard(card);
      reader.append(buildArticle(post));
    });

    if (currentPostId && reader.classList.contains('is-open')) {
      reader.querySelectorAll('[data-article]').forEach((item) => { item.hidden = item.dataset.article !== currentPostId; });
    }
  }

  function openPost(id) {
    const article = [...reader.querySelectorAll('[data-article]')].find((item) => item.dataset.article === id);
    if (!article) return;
    currentPostId = id;
    previousFocus = document.activeElement;
    reader.querySelectorAll('[data-article]').forEach((item) => { item.hidden = item !== article; });
    reader.classList.add('is-open');
    reader.setAttribute('aria-hidden', 'false');
    document.body.classList.add('reader-open');
    reader.scrollTop = 0;
    reader.querySelector('[data-close-reader]').focus();
  }

  function closePost() {
    currentPostId = null;
    reader.classList.remove('is-open');
    reader.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('reader-open');
    reader.querySelectorAll('[data-article]').forEach((item) => { item.hidden = true; });
    if (previousFocus) previousFocus.focus();
  }

  document.querySelectorAll('.post-card[data-open-post]').forEach(bindCard);
  reader.querySelector('[data-close-reader]').addEventListener('click', closePost);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && reader.classList.contains('is-open')) closePost();
  });
  window.addEventListener('site-language-changed', renderPosts);

  fetch('posts.json?v=1', { cache: 'no-store' })
    .then((response) => response.ok ? response.json() : [])
    .then((posts) => {
      publishedPosts = Array.isArray(posts) ? posts.filter((post) => post && post.id && post.title && post.body) : [];
      renderPosts();
    })
    .catch(() => { /* The original Daily posts remain available if the post list cannot load. */ });
})();
