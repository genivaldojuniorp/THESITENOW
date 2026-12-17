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

  function richParagraph(html) {
    const paragraph = make('p');
    const template = document.createElement('template');
    template.innerHTML = html;
    const allowed = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'SPAN', 'FONT', 'A', 'BR']);
    function copy(node, parent) {
      if (node.nodeType === Node.TEXT_NODE) { parent.append(document.createTextNode(node.textContent)); return; }
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      if (!allowed.has(node.tagName)) { [...node.childNodes].forEach(child => copy(child, parent)); return; }
      const tag = node.tagName === 'FONT' ? 'span' : node.tagName.toLowerCase();
      const clean = document.createElement(tag);
      if (tag === 'span') {
        const raw = node.getAttribute('color') || node.style.color || '';
        const hex = raw.match(/^#[\da-f]{6}$/i);
        const rgb = raw.match(/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i);
        if (hex) clean.style.color = hex[0];
        else if (rgb && rgb.slice(1).every(value => Number(value) <= 255)) clean.style.color = `#${rgb.slice(1).map(value => Number(value).toString(16).padStart(2, '0')).join('')}`;
      }
      if (tag === 'a') {
        const href = node.getAttribute('href') || '';
        if (/^(https?:|mailto:|\/[^/]|#)/i.test(href)) { clean.href = href; clean.target = '_blank'; clean.rel = 'noopener noreferrer'; }
      }
      [...node.childNodes].forEach(child => copy(child, clean));
      parent.append(clean);
    }
    [...template.content.childNodes].forEach(child => copy(child, paragraph));
    return paragraph;
  }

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

  function balanceParagraphs(paragraphs, columnCount) {
    if (paragraphs.some(paragraph => /<\/?(?:b|strong|i|em|u|span|font|a)\b/i.test(String(paragraph)))) {
      const columns = Array.from({ length: columnCount }, () => []);
      const weights = Array(columnCount).fill(0);
      paragraphs.forEach(paragraph => {
        const text = new DOMParser().parseFromString(String(paragraph), 'text/html').body.textContent || '';
        const words = text.trim().split(/\s+/).filter(Boolean).length;
        const target = weights.indexOf(Math.min(...weights));
        columns[target].push(String(paragraph));
        weights[target] += words;
      });
      return columns;
    }
    const source = paragraphs.map((paragraph) => String(paragraph).trim().split(/\s+/).filter(Boolean));
    const totalWords = source.reduce((total, words) => total + words.length, 0);
    const columns = Array.from({ length: columnCount }, () => []);
    let columnIndex = 0;
    let columnWords = 0;
    let wordsAssigned = 0;

    source.forEach((words) => {
      let offset = 0;
      while (offset < words.length && columnIndex < columnCount) {
        const columnsLeft = columnCount - columnIndex;
        const target = Math.ceil((totalWords - wordsAssigned) / columnsLeft);
        const take = Math.min(words.length - offset, Math.max(1, target - columnWords));
        columns[columnIndex].push(words.slice(offset, offset + take).join(' '));
        offset += take;
        columnWords += take;
        wordsAssigned += take;
        if (columnWords >= target && columnIndex < columnCount - 1) {
          columnIndex += 1;
          columnWords = 0;
        }
      }
    });
    return columns;
  }

  function splitNearSentence(text) {
    const words = text.split(/\s+/);
    if (words.length < 2) return [text, ''];
    const middle = Math.floor(words.length / 2);
    const boundaries = [];
    text.replace(/[.!?](?:["'”’)]*)?\s+/g, (match, offset) => {
      const count = text.slice(0, offset + match.length).trim().split(/\s+/).length;
      if (count > 0 && count < words.length) boundaries.push(count);
      return match;
    });
    const splitAt = boundaries.length
      ? boundaries.reduce((best, point) => Math.abs(point - middle) < Math.abs(best - middle) ? point : best, boundaries[0])
      : middle;
    return [words.slice(0, splitAt).join(' '), words.slice(splitAt).join(' ')];
  }

  function appendImage(column, post) {
    const figure = make('figure', 'article-figure');
    const image = make('img');
    image.src = post.image;
    image.alt = localized(post.imageAlt) || localized(post.title);
    figure.append(image);
    column.append(figure);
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
    const chunks = balanceParagraphs(paragraphs, 3);
    chunks.forEach((chunk, index) => {
      const column = make('div', 'article-column');
      const rich = paragraphs.some(paragraph => /<\/?(?:b|strong|i|em|u|span|font|a)\b/i.test(String(paragraph)));
      const wordCount = chunk.reduce((total, paragraph) => total + (rich ? (new DOMParser().parseFromString(String(paragraph), 'text/html').body.textContent || '').split(/\s+/).filter(Boolean).length : paragraph.split(/\s+/).filter(Boolean).length), 0);
      const insertAfter = index === 1 && post.image ? Math.ceil(wordCount / 2) : Infinity;
      let seenWords = 0;
      let imageInserted = false;

      chunk.forEach((paragraph, paragraphIndex) => {
        const paragraphText = rich ? new DOMParser().parseFromString(String(paragraph), 'text/html').body.textContent || '' : paragraph;
        const paragraphWords = paragraphText.split(/\s+/).filter(Boolean).length;
        const dropcap = index === 0 && paragraphIndex === 0 ? 'dropcap' : '';
        if (!imageInserted && seenWords < insertAfter && seenWords + paragraphWords >= insertAfter && !rich) {
          const [before, after] = splitNearSentence(paragraph);
          if (before) column.append(make('p', dropcap, before));
          appendImage(column, post);
          imageInserted = true;
          if (after) column.append(make('p', '', after));
        } else {
          const rendered = rich ? richParagraph(paragraph) : make('p', '', paragraph);
          if (dropcap) rendered.classList.add(dropcap);
          column.append(rendered);
        }
        seenWords += paragraphWords;
        if (index === 1 && rich && post.image && !imageInserted && seenWords >= insertAfter) { appendImage(column, post); imageInserted = true; }
      });

      if (index === 1 && post.image && !imageInserted) appendImage(column, post);
      body.append(column);
    });
    article.append(body);

    const attachments = Array.isArray(post.attachments) ? post.attachments.filter((src) => typeof src === 'string' && src) : [];
    if (attachments.length) {
      const gallery = make('div', 'article-gallery');
      gallery.setAttribute('aria-label', language() === 'pt' ? 'Imagens anexadas ao post' : 'Images attached to the post');
      attachments.forEach((src, index) => {
        const figure = make('figure', 'article-figure attached-image');
        const image = make('img');
        image.src = src;
        image.alt = `${localized(post.title)} · ${index + 1}`;
        figure.append(image);
        gallery.append(figure);
      });
      article.append(gallery);
    }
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
