// App-only: a way back from a game, since the app has no browser buttons
(function () {
  function addBack() {
    var p = location.pathname;
    if (!/^\/games\/.+\.html$/.test(p) || /index\.html$/.test(p)) return;
    var a = document.createElement('a');
    a.href = '/games/';
    a.textContent = '← Games';
    a.style.cssText = 'position:fixed;top:8px;left:8px;z-index:2147483647;padding:6px 12px;border-radius:8px;background:rgba(20,17,34,.85);color:#fff;font:600 13px system-ui;text-decoration:none';
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addBack);
  else addBack();
})();

// Settings popup
(function () {
  var s = { accent: '', size: '100%', grid: true };
  try { Object.assign(s, JSON.parse(localStorage.getItem('vsApp'))); } catch (e) {}
  function apply() {
    if (s.accent) document.body.style.setProperty('--accent-1', s.accent);
    else document.body.style.removeProperty('--accent-1');
    document.documentElement.style.fontSize = s.size;
    document.body.classList.toggle('vs-nogrid', !s.grid);
    try { localStorage.setItem('vsApp', JSON.stringify(s)); } catch (e) {}
  }
  function init() {
    var links = document.querySelector('header .nav-links');
    if (!links) return;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn-ghost'; btn.textContent = 'Settings';
    var d = document.createElement('dialog');
    d.id = 'vsSettings';
    d.innerHTML = '<div class="vs-head"><strong>Settings</strong><button type="button" id="vsClose">✕</button></div>' +
      '<div class="vs-body">' +
      '<label>Light mode<input type="checkbox" id="vsLight"></label>' +
      '<label>Accent colour<select id="vsAccent"><option value="">Venus purple</option><option value="#f472b6">Pink</option><option value="#38bdf8">Blue</option><option value="#34d399">Green</option></select></label>' +
      '<label>Text size<select id="vsSize"><option value="90%">Small</option><option value="100%">Normal</option><option value="115%">Large</option></select></label>' +
      '<label>Background grid<input type="checkbox" id="vsGrid"></label></div>';
    links.appendChild(btn);
    document.body.appendChild(d);
    var q = function (id) { return d.querySelector('#' + id); };
    btn.onclick = function () {
      q('vsLight').checked = document.body.classList.contains('light');
      q('vsAccent').value = s.accent; q('vsSize').value = s.size; q('vsGrid').checked = s.grid;
      d.showModal();
    };
    q('vsClose').onclick = function () { d.close(); };
    q('vsLight').onchange = function () { var t = document.getElementById('themeBtn'); if (t) t.click(); };
    q('vsAccent').onchange = function () { s.accent = this.value; apply(); };
    q('vsSize').onchange = function () { s.size = this.value; apply(); };
    q('vsGrid').onchange = function () { s.grid = this.checked; apply(); };
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
