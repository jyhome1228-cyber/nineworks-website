/* Progressive navigation for pre-rendered news pages. */
(() => {
  'use strict';
  const root = document.querySelector('[data-news-root]');
  if (!root) return;
  const categories = { all: '전체', studio: '나인웍스 소식', lab: '연구개발' };
  const hasCategory = value => Object.prototype.hasOwnProperty.call(categories, value);
  const readCategory = () => {
    const requested = new URLSearchParams(location.search).get('category');
    return hasCategory(requested) ? requested : 'all';
  };
  const withCategory = (href, category) => {
    const url = new URL(href, location.origin);
    if (category === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    return url.pathname + url.search + url.hash;
  };

  if (root.dataset.newsRoot === 'legacy') {
    const category = readCategory();
    root.querySelectorAll('.nw-news-back, [data-news-legacy-id]').forEach(link => {
      link.href = withCategory(link.getAttribute('href'), category);
    });
    const id = new URLSearchParams(location.search).get('article');
    const target = [...root.querySelectorAll('[data-news-legacy-id]')].find(link => link.dataset.newsLegacyId === id);
    if (target) {
      location.replace(withCategory(target.getAttribute('href'), category));
    } else if (id) {
      root.querySelector('h1').textContent = '게시물을 찾을 수 없습니다.';
      root.querySelector('[data-news-legacy-message]').textContent = '아래 소식을 선택하거나 뉴스 목록으로 이동해 주세요.';
      document.title = '게시물을 찾을 수 없습니다 | NINEWORKS';
    }
    return;
  }

  const updateArticleLinks = category => {
    root.querySelectorAll('[data-news-article-link]').forEach(link => {
      link.href = withCategory(link.getAttribute('href'), category);
    });
  };
  if (root.dataset.newsRoot === 'article') {
    const back = root.querySelector('.nw-news-back');
    if (back) back.href = withCategory('/news.html', readCategory());
    updateArticleLinks(readCategory());
    return;
  }

  const filters = [...root.querySelectorAll('[data-news-filter]')];
  const rows = [...root.querySelectorAll('[data-news-category]')];
  const empty = root.querySelector('[data-news-empty]');
  const status = root.querySelector('[data-news-status]');
  const render = () => {
    const category = readCategory();
    let visible = false;
    rows.forEach(row => {
      row.hidden = category !== 'all' && row.dataset.newsCategory !== category;
      if (!row.hidden) visible = true;
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.newsFilter === category)));
    if (empty) empty.hidden = visible;
    if (status) status.textContent = category === 'all' ? '모든 소식을 표시합니다.' : categories[category] + ' 소식을 표시합니다.';
    updateArticleLinks(category);
  };
  filters.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.newsFilter;
    if (!hasCategory(category)) return;
    history.replaceState(null, '', withCategory(location.href, category));
    render();
  }));
  window.addEventListener('popstate', render);
  render();
  const tools = root.querySelector('[data-news-tools]');
  if (tools) tools.hidden = false;
})();
