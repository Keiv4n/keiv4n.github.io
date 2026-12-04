(function () {
  'use strict';
  function initialize() {
    const panel = document.getElementById('academic-pub-filters');
    if (!panel) return;
    const list = document.querySelector('.academic-article .publications');
    if (!list) return;
    const search = document.getElementById('academic-publication-search');
    const type = document.getElementById('academic-publication-type');
    const year = document.getElementById('academic-publication-year');
    const status = document.getElementById('academic-filter-status');
    if (!search || !type || !year || !status) return;
    const labels = {article:'Journal article',inproceedings:'Conference paper',conference:'Conference paper',incollection:'Book chapter',book:'Book',phdthesis:'Doctoral thesis',mastersthesis:'Master’s thesis',techreport:'Technical report',misc:'Other / preprint',unpublished:'Unpublished',software:'Software'};
    const normalize = (value) => (value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const entries = Array.from(list.querySelectorAll('.academic-publication')).map(function (entry) {
      const item = entry.closest('li');
      if (!item) return null;
      const metadata = Array.from(entry.querySelectorAll('.title, .author, .periodical')).map(e => e.textContent).join(' ');
      return {item, type:entry.dataset.type || '', year:entry.dataset.year || '', text:normalize(metadata + ' ' + (entry.dataset.author || '') + ' ' + (entry.dataset.year || ''))};
    }).filter(Boolean);
    if (!entries.length) return;
    const years = Array.from(new Set(entries.map(e => e.year).filter(Boolean))).sort((a,b) => b.localeCompare(a, undefined, {numeric:true}));
    const types = Array.from(new Set(entries.map(e => e.type).filter(Boolean))).sort((a,b) => (labels[a] || a).localeCompare(labels[b] || b));
    types.forEach(value => type.add(new Option(labels[value] || value.charAt(0).toUpperCase() + value.slice(1), value)));
    years.forEach(value => year.add(new Option(value,value)));
    function update() {
      const tokens = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
      let shown = 0;
      entries.forEach(e => {
        const matches = (!type.value || e.type === type.value) && (!year.value || e.year === year.value) && tokens.every(token => e.text.includes(token));
        e.item.hidden = !matches;
        if (matches) shown += 1;
      });
      status.textContent = shown ? shown + ' of ' + entries.length + ' publications' : 'No publications match these filters.';
    }
    search.addEventListener('input', update);
    type.addEventListener('change', update);
    year.addEventListener('change', update);
    panel.hidden = false;
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize);
  else initialize();
}());
