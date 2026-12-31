// Loaded only inside the iPhone and iPad app
(function () {
  var vp = document.querySelector('meta[name="viewport"]');
  if (vp) vp.content = 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover';

  var css = document.createElement('style');
  css.textContent = [
    'html{-webkit-text-size-adjust:100%;-webkit-tap-highlight-color:transparent}',
    'button,a,.nav{-webkit-touch-callout:none;-webkit-user-select:none;touch-action:manipulation}',
    'body{padding-top:env(safe-area-inset-top)!important}',
    '#vsTabs{position:fixed;z-index:1000;display:flex;background:rgba(20,17,34,.82);-webkit-backdrop-filter:blur(24px) saturate(1.6);backdrop-filter:blur(24px) saturate(1.6);font-family:-apple-system,system-ui,sans-serif}',
    'body.light #vsTabs{background:rgba(255,255,255,.85)}',
    '#vsTabs a{display:flex;align-items:center;text-decoration:none;color:#9b94b8;font-weight:600}',
    '#vsTabs a.on{color:#c084fc}',
    '#vsTabs svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
    '#vsTabs h2{display:none}',
    'header .nav-links{display:none!important}',
    // iPhone (and narrow iPad split view): bottom tab bar
    '@media (max-width:699px){',
    'body:has(#vsTabs){padding-bottom:calc(74px + env(safe-area-inset-bottom))!important}',
    '#vsTabs{left:0;right:0;bottom:0;justify-content:space-around;border-top:1px solid rgba(192,132,252,.18);padding:8px 4px calc(6px + env(safe-area-inset-bottom))}',
    '#vsTabs a{flex:1;flex-direction:column;gap:3px;font-size:10.5px}',
    '.grid{grid-template-columns:1fr!important}',
    '}',
    // iPad: floating sidebar
    '@media (min-width:700px){',
    'body:has(#vsTabs){padding-left:236px!important}',
    '#vsTabs{left:12px;top:calc(12px + env(safe-area-inset-top));bottom:calc(12px + env(safe-area-inset-bottom));width:212px;flex-direction:column;gap:4px;padding:18px 10px;border-radius:24px;border:1px solid rgba(192,132,252,.18);box-shadow:0 18px 50px rgba(0,0,0,.35)}',
    '#vsTabs h2{display:block;margin:0 0 14px 12px;font-size:24px;color:#c084fc}',
    '#vsTabs a{gap:14px;padding:12px;border-radius:12px;font-size:16px}',
    '#vsTabs a.on{background:rgba(192,132,252,.18)}',
    'body:has(#vsTabs) .container{width:min(1040px,calc(100% - 40px))}',
    '}'
  ].join('');
  document.head.appendChild(css);

  var path = location.pathname.replace(/index\.html$/, '');
  if (/^\/games\/.+\.html$/.test(path)) {
    if (!document.querySelector('a[href="/games/"],a[href="./index.html"],a[href="index.html"]')) {
      var back = document.createElement('a');
      back.href = '/games/';
      back.textContent = '‹ Games';
      back.style.cssText = 'position:fixed;left:10px;top:calc(env(safe-area-inset-top) + 8px);z-index:2147483647;padding:8px 14px;border-radius:99px;background:rgba(20,17,34,.85);color:#fff;font:600 14px system-ui;text-decoration:none';
      document.body.appendChild(back);
    }
    return;
  }
  if (!document.querySelector('header .nav')) return;

  var tabs = [
    ['/', 'Home', 'M3 11l9-8 9 8M5 10v10h14V10'],
    ['/videos/', 'Videos', 'M3 5h18v14H3zM10 9l5 3-5 3z'],
    ['/games/', 'Games', 'M7 8h10a5 5 0 010 10c-2 0-2-2-5-2s-3 2-5 2A5 5 0 017 8zM7 11v4M5 13h4M16 12h.01M18 14h.01'],
    ['/community/', 'Community', 'M4 5h16v11H9l-5 4z'],
    ['/profile/', 'Profile', 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6']
  ];
  var bar = document.createElement('nav');
  bar.id = 'vsTabs';
  bar.innerHTML = '<h2>Venus</h2>' + tabs.map(function (t) {
    return '<a href="' + t[0] + '"' + (path === t[0] ? ' class="on"' : '') + '><svg viewBox="0 0 24 24"><path d="' + t[2] + '"/></svg><span>' + t[1] + '</span></a>';
  }).join('');
  document.body.appendChild(bar);

  var theme = document.getElementById('themeBtn');
  if (theme) document.querySelector('header .nav').appendChild(theme);
})();

// Settings
(function () {
  var bar = document.getElementById('vsTabs');
  if (!bar) return;
  var s = { accent: '', size: '100%', grid: true };
  try { Object.assign(s, JSON.parse(localStorage.getItem('vsApp'))); } catch (e) {}
  function apply() {
    if (s.accent) document.body.style.setProperty('--accent-1', s.accent);
    else document.body.style.removeProperty('--accent-1');
    document.documentElement.style.fontSize = s.size;
    document.body.classList.toggle('vs-nogrid', !s.grid);
    try { localStorage.setItem('vsApp', JSON.stringify(s)); } catch (e) {}
  }
  var css = document.createElement('style');
  css.textContent = [
    '#themeBtn{display:none!important}',
    'body.vs-nogrid{background-image:none!important}',
    '#vsTabs a.on{color:var(--accent-1,#c084fc)}#vsTabs h2{color:var(--accent-1,#c084fc)}',
    '#vsTabs button{display:flex;align-items:center;border:0;background:none;color:#9b94b8;font:600 10.5px -apple-system,system-ui,sans-serif;padding:0;cursor:pointer}',
    '#vsSheet{padding:0;border:0;color:#f4f1ff;background:#141122;font-family:-apple-system,system-ui,sans-serif;width:100%;max-width:100%;margin:auto 0 0;border-radius:22px 22px 0 0;padding-bottom:env(safe-area-inset-bottom)}',
    '#vsSheet::backdrop{background:rgba(0,0,0,.55)}',
    '#vsSheet header{display:flex;justify-content:space-between;align-items:center;padding:18px 20px 6px;font-size:20px;font-weight:700}',
    '#vsSheet header button{border:0;background:none;color:var(--accent-1,#c084fc);font:600 17px system-ui}',
    '#vsSheet .rows{margin:12px 16px 24px;border-radius:14px;background:#211d35}',
    '#vsSheet label{display:flex;justify-content:space-between;align-items:center;min-height:50px;margin-left:16px;padding-right:16px;border-bottom:1px solid rgba(255,255,255,.08);font-size:16px}',
    '#vsSheet label:last-child{border:0}',
    '#vsSheet select{background:none;color:#9b94b8;border:0;font-size:16px}',
    '#vsSheet input{-webkit-appearance:none;appearance:none;width:51px;height:31px;border-radius:99px;background:#48445c;position:relative}',
    '#vsSheet input::after{content:"";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;transition:left .2s}',
    '#vsSheet input:checked{background:#34c759}#vsSheet input:checked::after{left:22px}',
    'body.light #vsSheet{background:#f2f2f7;color:#141122}body.light #vsSheet .rows{background:#fff}',
    '@media (max-width:699px){#vsTabs button{flex:1;flex-direction:column;gap:3px}}',
    '@media (min-width:700px){#vsTabs button{gap:14px;padding:12px;font-size:16px;margin-top:auto}#vsSheet{width:420px;margin:auto;border-radius:22px;padding-bottom:0}}'
  ].join('');
  document.head.appendChild(css);

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4"/></svg><span>Settings</span>';
  bar.appendChild(btn);

  var d = document.createElement('dialog');
  d.id = 'vsSheet';
  d.innerHTML = '<header><span>Settings</span><button type="button">Done</button></header><div class="rows">' +
    '<label>Light mode<input type="checkbox" id="vsLight"></label>' +
    '<label>Accent colour<select id="vsAccent"><option value="">Venus purple</option><option value="#f472b6">Pink</option><option value="#38bdf8">Blue</option><option value="#34d399">Green</option></select></label>' +
    '<label>Text size<select id="vsSize"><option value="90%">Small</option><option value="100%">Normal</option><option value="115%">Large</option></select></label>' +
    '<label>Background grid<input type="checkbox" id="vsGrid"></label></div>';
  document.body.appendChild(d);
  var q = function (id) { return d.querySelector('#' + id); };
  btn.onclick = function () {
    q('vsLight').checked = document.body.classList.contains('light');
    q('vsAccent').value = s.accent; q('vsSize').value = s.size; q('vsGrid').checked = s.grid;
    d.showModal();
  };
  d.querySelector('header button').onclick = function () { d.close(); };
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  q('vsLight').onchange = function () { var t = document.getElementById('themeBtn'); if (t) t.click(); };
  q('vsAccent').onchange = function () { s.accent = this.value; apply(); };
  q('vsSize').onchange = function () { s.size = this.value; apply(); };
  q('vsGrid').onchange = function () { s.grid = this.checked; apply(); };
  apply();
})();

// Liquid glass look, iOS / iPadOS 26 and up only.
// The web view doesn't report a reliable OS version, but WebGPU arrived with 26.
(function () {
  if (!document.getElementById('vsTabs') || !navigator.gpu) return;
  var css = document.createElement('style');
  css.textContent = [
    '#vsTabs,#vsSheet,header .nav{background:linear-gradient(135deg,rgba(255,255,255,.13),rgba(255,255,255,.03) 45%,rgba(255,255,255,.08)),rgba(28,23,48,.45)!important;-webkit-backdrop-filter:blur(22px) saturate(1.9)!important;backdrop-filter:blur(22px) saturate(1.9)!important;border:1px solid rgba(255,255,255,.14)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.35),inset 0 -1px 1px rgba(255,255,255,.08),0 12px 36px rgba(0,0,0,.4)!important}',
    'body.light #vsTabs,body.light #vsSheet,body.light header .nav{background:linear-gradient(135deg,rgba(255,255,255,.75),rgba(255,255,255,.4))!important}',
    '#vsSheet .rows{background:rgba(255,255,255,.07)}body.light #vsSheet .rows{background:rgba(255,255,255,.7)}',
    '#vsTabs a,#vsTabs button{border-radius:99px;transition:transform .2s cubic-bezier(.3,1.8,.5,1),background .2s}',
    '#vsTabs a:active,#vsTabs button:active{transform:scale(1.12)}',
    '#vsTabs a.on{background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.07))!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.3)}',
    '@media (max-width:699px){',
    '#vsTabs{left:10px!important;right:10px!important;bottom:calc(8px + env(safe-area-inset-bottom))!important;border-radius:99px;padding:5px!important}',
    '#vsTabs a,#vsTabs button{padding:6px 0!important;min-width:0}',
    '#vsSheet{width:calc(100% - 16px);max-width:calc(100% - 16px);margin:auto auto 8px;border-radius:32px;padding-bottom:0}',
    '}'
  ].join('');
  document.head.appendChild(css);
})();
