#!/usr/bin/env node
/* Generate public news articles from one reviewed source, without network or DB. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const source = { window: {} };
vm.runInNewContext(read('assets/js/news-data.js'), source);
const items = source.window.NW_NEWS;
if (!Array.isArray(items) || !items.length) throw new Error('News source is empty.');
const seen = new Set();
items.forEach(item => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id) || seen.has(item.id)) throw new Error('Invalid or duplicate news ID.');
  if (!['studio', 'lab'].includes(item.category) || !item.title || !item.summary || !Array.isArray(item.sections)) throw new Error('News content is incomplete: ' + item.id);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(item.date) || Number.isNaN(Date.parse(item.date))) throw new Error('Invalid news date: ' + item.id);
  seen.add(item.id);
});
const ordered = [...items].sort((a, b) => b.date.localeCompare(a.date));
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const articlePath = id => '/news/' + id + '/';
const time = item => '<time datetime="' + escape(item.date) + '">' + escape(item.date.replace(/-/g, '.')) + '</time>';
const json = value => JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const marker = (html, name, content) => {
  const start = '<!-- news:' + name + ':start -->', end = '<!-- news:' + name + ':end -->';
  const first = html.indexOf(start), last = html.indexOf(end, first + start.length);
  if (first < 0 || last < 0) throw new Error('Missing news template markers: ' + name);
  return html.slice(0, first + start.length) + '\n' + content + '\n' + html.slice(last);
};
const originalIndex = read('news.html');
const header = originalIndex.match(/<header class="nw-header"[\s\S]*?<\/header>/)?.[0];
const footer = originalIndex.match(/<footer class="nw-footer"[\s\S]*?<\/footer>/)?.[0];
const originalHead = originalIndex.match(/<head>[\s\S]*?<\/head>/)?.[0];
if (!header || !footer || !originalHead) throw new Error('Shared news page shell is missing.');
const sectionHTML = section => {
  let result = '<section>';
  if (section.title) result += '<h2>' + escape(section.title) + '</h2>';
  (section.paragraphs || []).forEach(paragraph => { result += '<p>' + escape(paragraph) + '</p>'; });
  if (section.items?.length) result += '<ul>' + section.items.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul>';
  if (section.links?.length) {
    result += '<div class="nw-news-article-links">';
    section.links.forEach(link => {
      const url = new URL(link.href, 'https://9works.kr');
      if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Unsupported news link.');
      const external = url.origin !== 'https://9works.kr';
      result += '<a href="' + escape(link.href) + '"' + (external ? ' target="_blank" rel="noopener noreferrer" aria-label="' + escape(link.label + ' (새 창)') + '"' : '') + '>' + escape(link.label) + '</a>';
    });
    result += '</div>';
  }
  return result + '</section>';
};
const relatedHTML = others => '<section class="nw-news-related" aria-label="다른 소식"><h2>다른 소식</h2>' + others.map(item => '<a data-news-article-link href="' + articlePath(item.id) + '"><span>' + escape(item.title) + '</span>' + time(item) + '</a>').join('\n') + '</section>';
const output = new Map();
const rows = ordered.map(item => '<article class="nw-news-item" data-news-category="' + item.category + '"><a data-news-article-link href="' + articlePath(item.id) + '"><span class="nw-news-category">' + escape(item.categoryLabel) + '</span><div><h2>' + escape(item.title) + '</h2><p>' + escape(item.summary) + '</p></div>' + time(item) + '</a></article>');
output.set('news.html', marker(originalIndex, 'list', rows.join('\n')));
const legacyRows = ordered.map(item => '<a data-news-legacy-id="' + item.id + '" href="' + articlePath(item.id) + '"><span>' + escape(item.title) + '</span>' + time(item) + '</a>');
output.set('news-detail.html', marker(read('news-detail.html'), 'legacy', legacyRows.join('\n')));
ordered.forEach(item => {
  const canonical = 'https://9works.kr' + articlePath(item.id);
  let head = originalHead.replace(/<title>[\s\S]*?<\/title>/, '<title>' + escape(item.title + ' | NINEWORKS') + '</title>');
  const metas = {
    description: item.summary,
    'og:type': 'article', 'og:title': item.title + ' | NINEWORKS', 'og:description': item.summary, 'og:url': canonical,
    'twitter:title': item.title + ' | NINEWORKS', 'twitter:description': item.summary
  };
  Object.entries(metas).forEach(([name, value]) => {
    const pattern = new RegExp('(<meta (?:name|property)="' + name + '" content=")[^"]*(")');
    if (!pattern.test(head)) throw new Error('Missing metadata: ' + name);
    head = head.replace(pattern, (_, before, after) => before + escape(value) + after);
  });
  head = head.replace(/(<link rel="canonical" href=")[^"]*(")/, (_, before, after) => before + canonical + after);
  const data = { '@context': 'https://schema.org', '@type': 'Article', headline: item.title, description: item.summary, datePublished: item.date, dateModified: item.date, image: 'https://9works.kr/assets/kakao-preview.png', author: { '@type': 'Organization', name: 'NINEWORKS', url: 'https://9works.kr/' }, publisher: { '@type': 'Organization', name: 'NINEWORKS', url: 'https://9works.kr/' }, mainEntityOfPage: canonical, inLanguage: 'ko-KR' };
  head = head.replace('</head>', '<script type="application/ld+json">' + json(data) + '</script>\n</head>');
  const article = '<article><header class="nw-news-article-header"><div class="nw-news-article-meta"><span>' + escape(item.categoryLabel) + '</span>' + time(item) + '</div><h1>' + escape(item.title) + '</h1><p class="nw-news-article-intro">' + escape(item.summary) + '</p></header><div class="nw-news-article-body">' + item.sections.map(sectionHTML).join('\n') + '</div></article>';
  const others = ordered.filter(other => other.id !== item.id);
  const html = '<!doctype html>\n<html lang="ko">' + head + '\n<body class="nw-news-detail-page"><a class="nw-skip" href="#main">본문 바로가기</a>' + header + '\n<main id="main"><div class="nw-wrap"><div class="nw-news-detail" data-news-root="article"><a class="nw-news-back" href="/news.html">뉴스 목록</a>' + article + (others.length ? relatedHTML(others) : '') + '</div></div></main>\n' + footer + '<script type="module" src="/assets/js/traffic-tracker-v2.js"></script></body></html>\n';
  output.set('news/' + item.id + '/index.html', html);
});
let sitemap = read('sitemap.xml');
ordered.forEach(item => {
  const old = 'https://9works.kr/news-detail.html?article=' + item.id;
  const canonical = 'https://9works.kr' + articlePath(item.id);
  sitemap = sitemap.replace('<loc>' + old + '</loc>', '<loc>' + canonical + '</loc>');
  if (!sitemap.includes('<loc>' + canonical + '</loc>')) sitemap = sitemap.replace('</urlset>', '  <url><loc>' + canonical + '</loc><lastmod>' + item.date + '</lastmod></url>\n</urlset>');
});
output.set('sitemap.xml', sitemap);
const check = process.argv.includes('--check');
const changed = [];
output.forEach((content, file) => {
  const target = path.join(root, file);
  if (fs.existsSync(target) && fs.readFileSync(target, 'utf8') === content) return;
  changed.push(file);
  if (!check) { fs.mkdirSync(path.dirname(target), { recursive: true }); fs.writeFileSync(target, content); }
});
console.log(JSON.stringify({ articles: ordered.length, mode: check ? 'check' : 'write', changed }, null, 2));
if (check && changed.length) process.exitCode = 1;
