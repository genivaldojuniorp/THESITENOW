(function () {
  const reader = document.getElementById('post-reader');
  if (!reader) return;
  const articles = reader.querySelectorAll('[data-article]');
  let previousFocus = null;

  function openPost(id) {
    const article = reader.querySelector('[data-article="' + id + '"]');
    if (!article) return;
    previousFocus = document.activeElement;
    articles.forEach((item) => { item.hidden = item !== article; });
    reader.classList.add('is-open');
    reader.setAttribute('aria-hidden', 'false');
    document.body.classList.add('reader-open');
    reader.scrollTop = 0;
    reader.querySelector('[data-close-reader]').focus();
  }

  function closePost() {
    reader.classList.remove('is-open');
    reader.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('reader-open');
    articles.forEach((item) => { item.hidden = true; });
    if (previousFocus) previousFocus.focus();
  }

  document.querySelectorAll('.post-card[data-open-post]').forEach((card) => {
    card.addEventListener('click', () => openPost(card.dataset.openPost));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPost(card.dataset.openPost);
      }
    });
  });
  reader.querySelector('[data-close-reader]').addEventListener('click', closePost);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && reader.classList.contains('is-open')) closePost();
  });
})();
