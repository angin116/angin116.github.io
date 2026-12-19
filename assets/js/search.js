/* Search the Jekyll-generated index locally. GPL-2.0-or-later. */
(async () => {
  const panel = document.querySelector('#search-panel');
  const result = document.querySelector('#search-results');
  const status = document.querySelector('#search-status');
  const input = document.querySelector('#main-search');
  const query = new URLSearchParams(location.search).get('q')?.trim() || '';
  input.value = query;
  if (!query) return;
  status.textContent = '正在搜索…';
  try {
    const response = await fetch(panel.dataset.index, {credentials: 'same-origin'});
    if (!response.ok) throw Error('Index unavailable');
    const posts = await response.json();
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = posts.filter(p => {
      const value = [p.title, p.content, p.categories, p.tags].flat().join(' ').toLowerCase();
      return terms.every(t => value.includes(t));
    });
    status.textContent = '“' + query + '” 的搜索结果：' + hits.length + ' 篇文章';
    for (const p of hits) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = p.url;
      link.textContent = p.title;
      const date = document.createElement('time');
      date.textContent = p.date;
      const desc = document.createElement('p');
      desc.textContent = p.excerpt;
      item.append(date, link, desc);
      result.append(item);
    }
    if (!hits.length) status.textContent += '。请尝试其他关键词。';
  } catch (error) {
    status.textContent = '无法读取搜索索引，请稍后重试。';
  }
})();
