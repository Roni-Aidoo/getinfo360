/* Trending slideshow: shows the first 5 items from trend-data.js
   just above the article category. It loads trend-data.js itself. */
(function () {
  const INTERVAL = 4000;                 // milliseconds per slide
  const CLOSED_KEY = 'gio-trend-closed';

  /* Names the list in trend-data.js might have. Add yours here if different. */
  const NAMES = ['TRENDS', 'TREND', 'TREND_DATA', 'TRENDING', 'TRENDING_NEWS', 'trends',
    'trendData', 'trendsData', 'trendingData', 'trendingNews', 'trendArticles'];

  /* trend-data.js is loaded inside a hidden frame, so nothing in it can
     overwrite the article data or functions used by this page. */
  async function loadList(done) {
    // read the variable names declared in trend-data.js, whatever they are called
    let found = [];
    try {
      const res = await fetch('trend-data.js');
      if (!res.ok) console.warn('Trend slider: trend-data.js not found (' + res.status + '). Check the file name.');
      else {
        const text = await res.text();
        found = Array.from(text.matchAll(/(?:\b(?:const|let|var)\s+|\bwindow\.)([A-Za-z_$][\w$]*)\s*=/g), m => m[1]);
      }
    } catch (e) {}
    const isNews = v => Array.isArray(v) && v.some(n => n && (n.title || n.headline));

    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.onload = () => {
      let list = null;
      for (const name of NAMES.concat(found)) {
        try {
          list = frame.contentWindow.eval('typeof ' + name + " !== 'undefined' ? " + name + ' : null');
        } catch (e) {}
        if (isNews(list)) break;
        list = null;
      }
      // copy the data out before removing the frame
      const copy = list && typeof list.length === 'number' ? JSON.parse(JSON.stringify(list)) : null;
      frame.remove();
      done(copy);
    };
    frame.srcdoc = '<script src="trend-data.js"><\/script>';
    document.body.appendChild(frame);
  }

  // Once closed, stay closed until the browser tab is closed
  try { if (sessionStorage.getItem(CLOSED_KEY) === '1') return; } catch (e) {}

  const category = document.getElementById('art-category');
  if (!category) return;

  loadList(function (list) {
  if (!Array.isArray(list)) {
    console.warn('Trend slider: no list found. Check trend-data.js and NAMES.');
    return;
  }

  const items = list.slice(0, 5)
    .map(n => ({
      title: n.title || n.headline,
      image: n.image || n.img || n.thumbnail,
      href: n.link || n.url ||
            (n.slug ? '/articles/' + encodeURIComponent(n.slug) + '.html' : 'Treanding.html')
    }))
    .filter(n => n.title);
  if (!items.length) return;

  const style = document.createElement('style');
  style.textContent = `
    .trend-slider{display:flex;align-items:center;gap:6px;max-width:460px;margin-bottom:14px;
      padding:8px;border:1px solid var(--line);border-left:3px solid var(--ember);
      border-radius:12px;background:var(--surface);box-shadow:var(--shadow);}
    .trend-slider a{flex:1;min-width:0;display:flex;align-items:center;gap:10px;}
    .trend-slider img{width:64px;height:48px;object-fit:cover;border-radius:8px;flex-shrink:0;}
    .trend-slider .ts-label{display:block;font-size:10px;font-weight:700;text-transform:uppercase;
      letter-spacing:.08em;color:var(--ember);}
    .trend-slider .ts-title{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;
      overflow:hidden;font-size:13px;font-weight:600;line-height:1.35;color:var(--ink);}
    .trend-slider button{width:26px;height:26px;border-radius:50%;flex-shrink:0;color:var(--ink-soft);}
    .trend-slider button:hover{background:var(--brand-light);color:var(--brand);}
  `;
  document.head.appendChild(style);

  const box = document.createElement('div');
  box.className = 'trend-slider';
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', 'Trending news');
  box.innerHTML = `
    <button type="button" data-act="prev" aria-label="Previous story"><i class="fas fa-chevron-left"></i></button>
    <a><img alt=""><span><span class="ts-label"></span><span class="ts-title"></span></span></a>
    <button type="button" data-act="next" aria-label="Next story"><i class="fas fa-chevron-right"></i></button>
    <button type="button" data-act="close" aria-label="Close trending news"><i class="fas fa-xmark"></i></button>`;

  const link = box.querySelector('a');
  const img = box.querySelector('img');
  const label = box.querySelector('.ts-label');
  const title = box.querySelector('.ts-title');
  img.onerror = () => { img.style.display = 'none'; };

  let index = 0, timer = null;
  function show(i) {
    index = (i + items.length) % items.length;
    const item = items[index];
    link.href = item.href;
    img.style.display = item.image ? '' : 'none';
    if (item.image) img.src = item.image;
    label.textContent = 'Trending ' + (index + 1) + '/' + items.length;
    title.textContent = item.title;
  }
  function stop() { clearInterval(timer); }
  function start() {
    stop();
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm && items.length > 1) timer = setInterval(() => show(index + 1), INTERVAL);
  }

  box.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.dataset.act === 'close') {
      stop();
      box.remove();
      try { sessionStorage.setItem(CLOSED_KEY, '1'); } catch (err) {}
      return;
    }
    show(index + (button.dataset.act === 'next' ? 1 : -1));
  });
  // pause while the reader is on it
  box.addEventListener('mouseenter', stop);
  box.addEventListener('mouseleave', start);
  box.addEventListener('focusin', stop);
  box.addEventListener('focusout', start);

  category.parentNode.insertBefore(box, category);
  show(0);
  start();
  });
})();