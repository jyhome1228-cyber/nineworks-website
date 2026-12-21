// Generate the RSS feed from public magazine listings; never read member-only articles.
import { readFileSync, writeFileSync } from 'node:fs';
const input = readFileSync(new URL('../assets/js/magazine-data.js', import.meta.url), 'utf8');
const match = input.match(/^\s*window\.NW_MAGAZINE\s*=\s*(\[[\s\S]*\])\s*;?\s*$/);
if (!match) throw new Error('Unexpected magazine data format');
const articles = JSON.parse(match[1]);
const ids = new Set();
if (!articles.length) throw new Error('Magazine feed must contain at least one item');
const escapes = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'};
const escapeXML = value => String(value).replace(/[&<>"']/g, char => escapes[char]);
const labels = {strategy:'브랜드 전략',story:'브랜드 스토리',experience:'리테일 & 경험'};
const lines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
  '  <channel>',
  '    <title>NINEWORKS Magazine</title>',
  '    <link>https://9works.kr/magazine.html</link>',
  '    <description>나인웍스 매거진의 공개 기사 소개: 브랜드 전략, 브랜드 스토리, 리테일 경험. 상세 본문은 회원 열람 정책에 따릅니다.</description>',
  '    <language>ko-KR</language>',
  '    <atom:link href="https://9works.kr/rss.xml" rel="self" type="application/rss+xml" />'
];
for (const article of articles) {
  const { id, title, subtitle, category } = article;
  if (typeof id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(id) || ids.has(id)) throw new Error('Invalid or duplicate article ID: ' + id);
  if (typeof title !== 'string' || !title.trim() || typeof subtitle !== 'string' || !subtitle.trim()) throw new Error('Missing public title or summary for ' + id);
  ids.add(id);
  const url = 'https://9works.kr/magazine-detail.html?article=' + encodeURIComponent(id);
  lines.push('    <item>',
    '      <title>' + escapeXML(title) + '</title>',
    '      <link>' + escapeXML(url) + '</link>',
    '      <guid isPermaLink="true">' + escapeXML(url) + '</guid>',
    '      <description>' + escapeXML(subtitle) + '</description>',
    '      <category>' + escapeXML(labels[category] ?? category ?? 'Magazine') + '</category>',
    '    </item>');
}
lines.push('  </channel>', '</rss>', '');
const output = lines.join('\n');
const path = new URL('../rss.xml', import.meta.url);
if (process.argv.includes('--check')) {
  if (readFileSync(path, 'utf8') !== output) throw new Error('RSS is out of date; run node scripts/generate-rss.mjs');
} else {
  writeFileSync(path, output, 'utf8');
}
console.log('RSS: ' + articles.length + ' public magazine listings');
