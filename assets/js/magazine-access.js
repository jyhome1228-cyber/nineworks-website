// Resolve the unfiltered editorial order once per page, including newly published posts.
window.nwMagazineAccess = (async () => {
  const base = window.NW_MAGAZINE || [];
  let list = base, mergeArticles = () => {};
  try {
    const store = await import('./post-store.js?v=29b');
    const rows = await Promise.race([store.published(), new Promise((_,reject)=>setTimeout(reject,6000))]);
    list = store.merge(base, null, rows);
    mergeArticles = articles => store.merge(base, articles, rows);
  } catch { /* Keep the bundled archive available offline. */ }
  const open = new Set(list.slice(0,4).map(item=>item.id));
  return { list, mergeArticles, isFree: id => open.has(id) };
})();
