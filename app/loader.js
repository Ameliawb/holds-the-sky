/* WHO HOLDS THE SKY loader. (c) 2026 Amelia Winger-Bearskin. All rights reserved. */
(function () {
  var base = 'https://ameliawb.github.io/holds-the-sky/app/';
  function load(u, cb) { var e = document.createElement('script'); e.src = u; e.onload = cb || null; document.head.appendChild(e); }
  function go() { load(base + 'app.js?v=' + Math.floor(Date.now() / 60000)); }
  if (window.L) go(); else load('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js', go);
})();
