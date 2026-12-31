// Mac only: glass sidebar with icons. Load after venus-app.js
(function () {
  function init() {
    var links = document.querySelector('header .nav-links');
    if (!links) return;
    var icons = {
      Home: 'M3 11l9-8 9 8M5 10v10h14V10',
      Videos: 'M3 5h18v14H3zM10 9l5 3-5 3z',
      Games: 'M7 8h10a5 5 0 010 10c-2 0-2-2-5-2s-3 2-5 2A5 5 0 017 8zM7 11v4M5 13h4M16 12h.01M18 14h.01',
      Community: 'M4 5h16v11H9l-5 4z',
      Profile: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
      Settings: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4'
    };
    Array.prototype.forEach.call(links.children, function (el) {
      var d = icons[el.textContent.trim()];
      if (d) el.insertAdjacentHTML('afterbegin', '<svg class="vs-icon" viewBox="0 0 24 24"><path d="' + d + '"/></svg>');
    });
    // Liquid glass on macOS 26 and up only. The OS version in the user agent is frozen,
    // but WebGPU is only on from macOS 26.
    var liquid = !!navigator.gpu;
    var glass = 'background:linear-gradient(135deg,rgba(255,255,255,.13),rgba(255,255,255,.03) 45%,rgba(255,255,255,.08)),rgba(28,23,48,.45)!important;-webkit-backdrop-filter:blur(22px) saturate(1.9)!important;backdrop-filter:blur(22px) saturate(1.9)!important;border:1px solid rgba(255,255,255,.14)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.35),0 12px 36px rgba(0,0,0,.4)!important';
    var css = document.createElement('style');
    var icon = '.vs-icon{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}' +
      'header .nav-links>a,header .nav-links>button{display:flex;align-items:center;gap:12px}' +
      'header .nav-links>#themeBtn{display:none}';
    css.textContent = icon + (!liquid ? '' : [
      'header .nav-links>*{display:flex!important;align-items:center;gap:12px;border-color:transparent!important;border-radius:99px!important;background:transparent;transition:transform .2s cubic-bezier(.3,1.8,.5,1),background .2s}',
      'header .nav-links>*:hover{background:rgba(255,255,255,.08)}',
      'header .nav-links>*:active{transform:scale(1.05)}',
      'header .nav-links>a.active{background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.07))!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.3)}',
      'header .nav-links>#themeBtn{display:none!important}',
      '#vsSettings{' + glass + ';border-radius:26px!important}',
      '@media (min-width:700px){',
      'body:has(> header > .nav){padding-left:236px!important}',
      'body > header.container:has(> .nav){top:12px!important;bottom:12px!important;left:12px!important;width:212px!important}',
      'header > .nav{' + glass + ';border-radius:26px!important}',
      '}',
      'body.light header > .nav,body.light #vsSettings{background:rgba(255,255,255,.65)!important;color:#141122}'
    ].join(''));
    document.head.appendChild(css);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
