/* Read-only recommendations from registered design traits; no new tracking or data writes. */
import { profiles } from './portfolio-taste-profiles.js?v=20261224.report2';
import { likedWorks } from './portfolio-likes.js?v=20261222.1';

const array = value => (Array.isArray(value) ? value : typeof value === 'string' && value ? [value] : []).filter(x => typeof x === 'string' && x.trim());
const unique = value => [...new Set(array(value))];
const axisWeights = { styles: 5, sector: 4, discipline: 3, colorNames: 2, logo: 2, type: 1, composition: 2 };
const ownProfile = id => Object.hasOwn(profiles, id) ? profiles[id] : null;
const normalized = value => String(value || '').normalize('NFKC').toLowerCase().replace(/[^a-z0-9가-힣]/g, '');
const categories = item => unique([item.primaryCategory, ...array(item.categories), ...array(item.filters)].filter(Boolean));
const shared = (a, b) => unique(a).filter(x => unique(b).includes(x));
const baseOrder = (a, b) => a.index - b.index;
export function relatedRank(source, candidates, limit = 3, saved = likedWorks()) {
  // Only locally saved public work traits affect recommendations; no profile is uploaded.
  const likes = [...new Set(saved.filter(x=>x?.active!==false).map(x=>x?.id).filter(Boolean))];
  const known = likes.map(ownProfile).filter(Boolean);
  const likedSet = new Set(likes);
  const preference = candidate => candidate && known.length
    ? Object.entries(axisWeights).reduce((sum,[key,weight])=>sum+weight*known.reduce((n,p)=>n+(shared(candidate[key],p[key]).length?1:0),0)/known.length,0) : 0;
  const sourceProfile = ownProfile(source.id);
  const sourceClient = normalized(source.client || source.title);
  return candidates.filter(item => item.id !== source.id).map((item, index) => {
    const common = shared(categories(source), categories(item));
    const sameClient = Boolean(sourceClient && sourceClient === normalized(item.client || item.title));
    if (!common.length && !sameClient) return { item, index, score: 0 };
    const candidate = ownProfile(item.id);
    const similarity = sourceProfile && candidate
      ? Object.entries(axisWeights).reduce((sum, [key, weight]) => sum + (shared(sourceProfile[key], candidate[key]).length ? weight : 0), 0) : 0;
    return { item, index, score: (sameClient ? 30 : 0) + common.length * 4 + similarity + (item.kind === source.kind ? 1 : 0) + (likedSet.has(item.id) ? -2 : Math.min(12,preference(candidate))) };
  }).filter(row => row.score > 0).sort((a, b) => b.score - a.score || baseOrder(a, b)).slice(0, limit);
}
export function tasteRank(items, saved = likedWorks()) {
  const likes = [...new Map(saved.filter(item => item?.id && item.active !== false).map(item => [item.id, item])).values()];
  const known = likes.map(item => ownProfile(item.id)).filter(profile => profile && Object.keys(axisWeights).some(key => array(profile[key]).length));
  const votes = Object.fromEntries(Object.keys(axisWeights).map(key => [key, new Map()]));
  for (const profile of known) for (const key of Object.keys(axisWeights)) {
    for (const name of unique(profile[key])) votes[key].set(name, (votes[key].get(name) || 0) + 1);
  }
  const liked = new Set(likes.map(item => item.id));
  const rows = items.map((item, index) => {
    const profile = ownProfile(item.id);
    const score = profile && known.length ? Object.entries(axisWeights).reduce((sum, [key, weight]) => {
      const values = unique(profile[key]);
      // Average per axis avoids privileging records merely because they have more tags.
      return sum + (values.length ? weight * values.reduce((n, v) => n + (votes[key].get(v) || 0), 0) / values.length / known.length : 0);
    }, 0) : 0;
    return { item, index, score };
  });
  const matches = rows.filter(row => row.score > 0 && !liked.has(row.item.id)).length;
  // Keep the selected gallery's entire public result set; no private profile IDs can be emitted.
  const ordered = known.length && matches ? rows.sort((a, b) => {
    const aNew = a.score > 0 && !liked.has(a.item.id), bNew = b.score > 0 && !liked.has(b.item.id);
    return Number(bNew) - Number(aNew) || (aNew && bNew ? b.score - a.score : 0) || baseOrder(a, b);
  }) : rows;
  return { items: ordered.map(row => row.item), total: likes.length, known: known.length, matches };
}
export function tasteMessage(result) {
  if (!result.known) return '등록된 디자인 특성을 가진 좋아요가 아직 없습니다. 기본 순서로 표시합니다.';
  if (!result.matches) return '현재 목록에 등록 특성이 겹치는 미확인 작업이 없어 기본 순서로 표시합니다.';
  return '좋아요한 작업 ' + result.total + '개 중 등록 특성 ' + result.known + '개를 기준으로 유사 작업 ' + result.matches + '개를 먼저 표시합니다.' + (result.known < 3 ? ' 초기 참고 결과입니다.' : '');
}
