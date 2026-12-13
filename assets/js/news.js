(() => {
  'use strict';
  const root = document.querySelector('[data-news-root]');
  if (!root) return;
  const items = Array.isArray(window.NW_NEWS) ? window.NW_NEWS : [];
  const categories = { all: '전체', studio: '나인웍스 소식', lab: 'LAB' };
  const node = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = String(text);
    return element;
  };
  const dateText = date => String(date || '').replace(/-/g, '.');
  const dateNode = date => { const time = node('time', '', dateText(date)); time.dateTime = date; return time; };
  const detailHref = id => '/news-detail.html?article=' + encodeURIComponent(id);
  const link = (label, href, className = '') => { const anchor = node('a', className, label); anchor.href = href; return anchor; };
  function safeUrl(value) {
    try { const url = new URL(value, location.origin); return /^https?:$/.test(url.protocol) ? url.href : ''; } catch (_) { return ''; }
  }
  function renderIndex() {
    const list = root.querySelector('[data-news-list]');
    const count = root.querySelector('[data-news-count]');
    const filters = [...root.querySelectorAll('[data-news-filter]')];
    let category = 'all';
    const readState = () => { const requested = new URLSearchParams(location.search).get('category'); category = categories[requested] ? requested : 'all'; };
    const render = () => {
      const shown = items.filter(item => category === 'all' || item.category === category);
      list.replaceChildren();
      filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.newsFilter === category)));
      count.textContent = categories[category] + ' · ' + shown.length + '건';
      shown.forEach(item => {
        const article = node('article', 'nw-news-item');
        const anchor = link('', detailHref(item.id));
        const copy = node('div');
        copy.append(node('h2', '', item.title), node('p', '', item.summary));
        anchor.append(node('span', 'nw-news-category', item.categoryLabel), copy, dateNode(item.date));
        article.append(anchor); list.append(article);
      });
      if (!shown.length) list.append(node('p', 'nw-news-empty', '등록된 소식이 없습니다.'));
    };
    filters.forEach(button => button.addEventListener('click', () => {
      category = button.dataset.newsFilter;
      const url = new URL(location.href);
      if (category === 'all') url.searchParams.delete('category'); else url.searchParams.set('category', category);
      history.replaceState(null, '', url.pathname + url.search + url.hash);
      render();
    }));
    window.addEventListener('popstate', () => { readState(); render(); });
    readState(); render();
  }
  function renderDetail() {
    const id = new URLSearchParams(location.search).get('article');
    const item = items.find(entry => entry.id === id);
    root.replaceChildren();
    root.append(link('뉴스 목록', '/news.html', 'nw-news-back'));
    if (!item) {
      document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex,follow');
      const header = node('header', 'nw-news-article-header');
      header.append(node('h1', '', '게시물을 찾을 수 없습니다.'), node('p', 'nw-news-article-intro', '뉴스 목록에서 소식을 다시 선택해 주세요.'));
      root.append(header);
      document.title = '게시물을 찾을 수 없습니다 | NINEWORKS';
      return;
    }
    document.title = item.title + ' | NINEWORKS';
    const canonical = location.origin + detailHref(item.id);
    const metadata = { 'meta[name="description"]': item.summary, 'meta[property="og:title"]': item.title + ' | NINEWORKS', 'meta[property="og:description"]': item.summary, 'meta[property="og:url"]': canonical, 'meta[name="twitter:title"]': item.title + ' | NINEWORKS', 'meta[name="twitter:description"]': item.summary };
    Object.entries(metadata).forEach(([selector, value]) => document.querySelector(selector)?.setAttribute('content', value));
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    const article = node('article');
    const header = node('header', 'nw-news-article-header');
    const meta = node('div', 'nw-news-article-meta'); meta.append(node('span', '', item.categoryLabel), dateNode(item.date));
    header.append(meta, node('h1', '', item.title), node('p', 'nw-news-article-intro', item.summary));
    article.append(header);
    const body = node('div', 'nw-news-article-body');
    item.sections.forEach(section => {
      const block = node('section');
      if (section.title) block.append(node('h2', '', section.title));
      (section.paragraphs || []).forEach(paragraph => block.append(node('p', '', paragraph)));
      if (section.items?.length) { const list = node('ul'); section.items.forEach(value => list.append(node('li', '', value))); block.append(list); }
      if (section.links?.length) {
        const links = node('div', 'nw-news-article-links');
        section.links.forEach(value => {
          const href = safeUrl(value.href); if (!href) return;
          const anchor = link(value.label, href);
          if (value.external) { anchor.target = '_blank'; anchor.rel = 'noopener noreferrer'; anchor.setAttribute('aria-label', value.label + ' (새 창)'); }
          links.append(anchor);
        });
        if (links.childElementCount) block.append(links);
      }
      body.append(block);
    });
    article.append(body); root.append(article);
    const others = items.filter(entry => entry.id !== item.id);
    if (others.length) {
      const related = node('section', 'nw-news-related'); related.setAttribute('aria-label', '다른 소식');
      related.append(node('h2', '', '다른 소식'));
      others.forEach(entry => { const anchor = link('', detailHref(entry.id)); anchor.append(node('span', '', entry.title), dateNode(entry.date)); related.append(anchor); });
      root.append(related);
    }
    const structured = document.createElement('script'); structured.type = 'application/ld+json';
    structured.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: item.title, description: item.summary, datePublished: item.date, author: { '@type': 'Organization', name: 'NINEWORKS', url: 'https://9works.kr/' }, publisher: { '@type': 'Organization', name: 'NINEWORKS', url: 'https://9works.kr/' }, mainEntityOfPage: canonical, inLanguage: 'ko-KR' });
    article.append(structured);
  }
  if (root.dataset.newsRoot === 'detail') renderDetail(); else renderIndex();
})();
