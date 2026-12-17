/* Recorte manual: 4 toques seguidos sobre una foto abren el editor.
   Los recortes se guardan en este navegador y se copian al portapapeles
   (para pegarlos a Claude y publicarlos para todos). */
(function () {
  var c = document.getElementById('c');
  if (!c) return;
  var CLAVE = 'recortes-indi';
  var store = {};
  try { store = JSON.parse(localStorage.getItem(CLAVE) || '{}'); } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    '.c-slide img{}.ed{position:fixed;inset:0;z-index:9999;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:Georgia,serif;color:#fdf3e7;user-select:none;-webkit-user-select:none}' +
    '.ed-ayuda{font-size:.9rem;opacity:.8;text-align:center;padding:0 16px}' +
    '.ed-caja{position:relative;overflow:hidden;border:2px solid #fdf3e7;border-radius:4px;touch-action:none;background:#111}' +
    '.ed-caja img{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;pointer-events:none}' +
    '.ed-fmt,.ed-bot{display:flex;gap:10px}' +
    '.ed button{font:inherit;font-size:1rem;border:0;border-radius:999px;padding:11px 22px;background:#3b2a20;color:#fdf3e7;border:1px solid rgba(253,243,231,.4)}' +
    '.ed .fm{font-size:.85rem;padding:7px 14px}.ed .fm.on{background:#fdf3e7;color:#3b2a20}' +
    '.ed .si{background:#fdf3e7;color:#3b2a20;font-weight:bold}' +
    '.ed .del{font-size:.85rem;padding:8px 16px;background:transparent;color:#ff9c8f;border-color:rgba(255,156,143,.6)}.ed .del.si2{background:#c0392b;color:#fff;border-color:#c0392b}.ed .port{font-size:.9rem;padding:8px 16px}.ed .port.on{background:#e8b84a;color:#3b2a20;border-color:#e8b84a}' +
    '.toast-ed{position:fixed;left:12px;right:12px;bottom:18px;z-index:9999;background:#3b2a20;color:#fdf3e7;border-radius:14px;padding:12px 14px;font:0.9rem Georgia,serif;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.4)}' +
    '.toast-ed textarea{width:100%;margin-top:8px;height:60px}';
  document.head.appendChild(css);

  function imgActual() {
    var k = Math.round(c.scrollLeft / c.clientWidth);
    return c.querySelectorAll('.slide img')[k];
  }

  function aplicar(img, r) {
    var orig = img.dataset.orig || img.getAttribute('src');
    if (!img.dataset.orig) img.dataset.orig = orig;
    var o = new Image();
    o.onload = function () {
      var w = Math.round(r[2] * o.naturalWidth), h = Math.round(r[3] * o.naturalHeight);
      var f = Math.min(1, 2400 / Math.max(w, h));
      var cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.round(w * f)); cv.height = Math.max(1, Math.round(h * f));
      cv.getContext('2d').drawImage(o, r[0] * o.naturalWidth, r[1] * o.naturalHeight, w, h, 0, 0, cv.width, cv.height);
      cv.toBlob(function (b) { if (b) img.src = URL.createObjectURL(b); }, 'image/jpeg', 0.95);
    };
    o.src = orig;
  }

  var slug0 = c.dataset.slug || '';
  function quitaSlide(img) {
    var sl = img.closest('.slide'); if (sl) sl.remove();
    var pts = document.querySelectorAll('.puntos i');
    if (pts.length) pts[pts.length - 1].remove();
    if (c.querySelectorAll('.slide').length < 2) { var p = document.querySelector('.puntos'); if (p) p.remove(); }
  }
  c.querySelectorAll('.slide img').forEach(function (img) {          // fotos eliminadas en este navegador
    if (store['@fuera:' + slug0 + '/' + img.dataset.f]) quitaSlide(img);
  });
  (function () {                                                     // la portada elegida va primera
    var p = store['@portada:' + slug0]; if (!p) return;
    var im = Array.prototype.filter.call(c.querySelectorAll('.slide img'), function (i) { return i.dataset.f === p; })[0];
    if (im) { c.insertBefore(im.closest('.slide'), c.firstChild); c.scrollLeft = 0; }
  })();

  // recortes ya guardados en este navegador
  c.querySelectorAll('.slide img').forEach(function (img) {
    var r = store[img.dataset.f];
    if (Array.isArray(r)) aplicar(img, r);
  });

  function aviso(texto, copia) {
    var t = document.createElement('div');
    t.className = 'toast-ed';
    t.textContent = texto;
    if (copia) {
      var ta = document.createElement('textarea');
      ta.value = copia; ta.readOnly = true;
      t.appendChild(ta);
      ta.addEventListener('focus', function () { ta.select(); });
    }
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, copia ? 20000 : 4500);
  }

  function copiar() {
    var txt = JSON.stringify(store);
    var ok = function () { aviso('Guardado ✓ Cambios copiados: pégalos en el chat con Claude cuando termines.'); };
    var mal = function () { aviso('Guardado ✓ Copia este texto y pégalo en el chat con Claude:', txt); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, mal); else mal();
  }

  function abrir(img) {
    var src = img.dataset.orig || img.getAttribute('src');
    var nombre = img.dataset.f;
    var o = new Image();
    o.onload = function () { editor(img, o, nombre, src); };
    o.src = src;
  }

  function editor(img, o, nombre, src) {
    var nw = o.naturalWidth, nh = o.naturalHeight;
    var el = document.createElement('div');
    el.className = 'ed';
    el.innerHTML = '<div class="ed-ayuda">Pellizca para acercar · arrastra para encuadrar</div>' +
      '<div class="ed-caja"><img alt=""></div>' +
      '<div class="ed-fmt"></div>' +
      '<button class="port"></button>' +
      '<button class="del"></button>' +
      '<div class="ed-bot"><button class="no">Cancelar</button><button class="si">Guardar</button></div>';
    document.body.appendChild(el);
    var caja = el.querySelector('.ed-caja'), im = caja.querySelector('img');
    im.src = src;
    var W, H, s, minS, tx, ty;
    var formatos = [['Original', nw / nh], ['3:4', 3 / 4], ['4:3', 4 / 3], ['1:1', 1]];
    var fm = el.querySelector('.ed-fmt');
    var slug = c.dataset.slug || '', claveP = '@portada:' + slug;
    var actual = store[claveP] !== undefined ? store[claveP] : (c.dataset.portada || '');
    var esPortada = actual === nombre, eraPortada = esPortada;
    var bp = el.querySelector('.port');
    function pintaP() { bp.classList.toggle('on', esPortada); bp.textContent = esPortada ? '★ Es la primera foto y la portada' : '☆ Poner como primera foto y portada'; }
    bp.onclick = function () { esPortada = !esPortada; pintaP(); };
    pintaP();
    var bd = el.querySelector('.del'), quedan = c.querySelectorAll('.slide').length, seguro = false;
    bd.textContent = '🗑 Eliminar esta foto';
    if (quedan < 2) { bd.disabled = true; bd.style.opacity = '.35'; bd.textContent = '🗑 (es la única foto)'; }
    bd.onclick = function () {
      if (!seguro) { seguro = true; bd.classList.add('si2'); bd.textContent = '¿Seguro? Toca otra vez para eliminarla'; setTimeout(function () { seguro = false; bd.classList.remove('si2'); bd.textContent = '🗑 Eliminar esta foto'; }, 4000); return; }
      store['@fuera:' + slug0 + '/' + nombre] = 1;
      if (eraPortada) store[claveP] = '';
      try { localStorage.setItem(CLAVE, JSON.stringify(store)); } catch (er) {}
      quitaSlide(img);
      el.remove();
      copiar();
    };

    function poner(ar, btn) {
      fm.querySelectorAll('.fm').forEach(function (b) { b.classList.toggle('on', b === btn); });
      var maxW = Math.min(innerWidth * 0.92, 520), maxH = innerHeight * 0.6;
      W = maxW; H = W / ar;
      if (H > maxH) { H = maxH; W = H * ar; }
      caja.style.width = W + 'px'; caja.style.height = H + 'px';
      minS = Math.max(W / nw, H / nh); s = minS;
      tx = (W - nw * s) / 2; ty = (H - nh * s) / 2;
      pintar();
    }
    function limitar() {
      s = Math.min(Math.max(s, minS), minS * 10);
      tx = Math.min(0, Math.max(W - nw * s, tx));
      ty = Math.min(0, Math.max(H - nh * s, ty));
    }
    function pintar() {
      limitar();
      im.style.width = nw * s + 'px'; im.style.height = nh * s + 'px';
      im.style.transform = 'translate(' + tx + 'px,' + ty + 'px)';
    }
    function zoomen(f, mx, my) {
      var s2 = Math.min(Math.max(s * f, minS), minS * 10), r = s2 / s;
      tx = mx - (mx - tx) * r; ty = my - (my - ty) * r; s = s2; pintar();
    }

    formatos.forEach(function (f, i) {
      var b = document.createElement('button');
      b.className = 'fm'; b.textContent = f[0];
      b.onclick = function () { poner(f[1], b); };
      fm.appendChild(b);
    });
    poner(formatos[0][1], fm.firstChild);

    var pts = {};
    function dist() { var a = Object.values(pts); return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); }
    function medio() { var a = Object.values(pts); return { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 }; }
    caja.addEventListener('pointerdown', function (e) { caja.setPointerCapture(e.pointerId); pts[e.pointerId] = { x: e.clientX, y: e.clientY }; });
    caja.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return;
      var n = Object.keys(pts).length, r = caja.getBoundingClientRect();
      if (n === 1) {
        tx += e.clientX - pts[e.pointerId].x; ty += e.clientY - pts[e.pointerId].y;
        pts[e.pointerId] = { x: e.clientX, y: e.clientY }; pintar();
      } else if (n === 2) {
        var d0 = dist(), m0 = medio();
        pts[e.pointerId] = { x: e.clientX, y: e.clientY };
        var d1 = dist(), m1 = medio();
        tx += m1.x - m0.x; ty += m1.y - m0.y;
        if (d0 > 0) zoomen(d1 / d0, m1.x - r.left, m1.y - r.top); else pintar();
      }
    });
    function suelta(e) { delete pts[e.pointerId]; }
    caja.addEventListener('pointerup', suelta); caja.addEventListener('pointercancel', suelta);
    caja.addEventListener('wheel', function (e) {
      e.preventDefault(); var r = caja.getBoundingClientRect();
      zoomen(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });

    el.querySelector('.no').onclick = function () { el.remove(); };
    el.querySelector('.si').onclick = function () {
      var r = [-tx / s / nw, -ty / s / nh, W / s / nw, H / s / nh].map(function (v) { return Math.round(v * 10000) / 10000; });
      r[0] = Math.max(0, r[0]); r[1] = Math.max(0, r[1]);
      r[2] = Math.min(r[2], 1 - r[0]); r[3] = Math.min(r[3], 1 - r[1]);
      store[nombre] = r;
      if (esPortada) store[claveP] = nombre; else if (eraPortada) store[claveP] = '';
      try { localStorage.setItem(CLAVE, JSON.stringify(store)); } catch (e) {}
      aplicar(img, r);
      if (esPortada) { c.insertBefore(img.closest('.slide'), c.firstChild); c.scrollLeft = 0; }
      el.remove();
      copiar();
    };
  }

  // 4 toques seguidos (sin arrastrar) sobre la foto
  var toques = 0, reinicio = null, ini = null;
  c.addEventListener('pointerdown', function (e) { ini = { x: e.clientX, y: e.clientY, t: Date.now() }; });
  c.addEventListener('pointercancel', function () { ini = null; toques = 0; });
  c.addEventListener('pointerup', function (e) {
    if (!ini) return;
    var quieto = Math.hypot(e.clientX - ini.x, e.clientY - ini.y) < 10 && Date.now() - ini.t < 450;
    ini = null;
    if (!quieto) { toques = 0; return; }
    toques++; clearTimeout(reinicio);
    reinicio = setTimeout(function () { toques = 0; }, 650);
    if (toques >= 4) { toques = 0; var im = imgActual(); if (im) abrir(im); }
  });
})();
