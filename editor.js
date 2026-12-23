/* Cuatro toques abren el editor. Los ajustes locales se pueden exportar como JSON. */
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

  // Una misma curva tonal para la vista previa y el carrusel.
  var controles = ['Exposición', 'Sombras', 'Altas luces', 'Contraste'];
  function normalizar(a) {
    return controles.map(function (_,i) {
      return Math.max(-100, Math.min(100, Math.round(Number(a && a[i]) || 0)));
    });
  }
  function curva(a) {
    var valores = [];
    for (var i=0; i<=64; i++) {
      var x = i/64;
      var y = Math.pow(x, Math.pow(2, -a[0]/100));
      var peso = y < .5 ? a[1] : a[2];
      var t = 2 * Math.min(y, 1-y);
      y += peso / 100 * .15 * 16*t*t*(1-t)*(1-t);
      y += a[3] / 100 * y*(1-y)*(2*y-1)*1.5;
      valores.push(Math.max(0, Math.min(1,y)).toFixed(5));
    }
    return valores.join(' ');
  }
  var ns = 'http://www.w3.org/2000/svg', defs = document.createElementNS(ns,'svg'), numFiltro=0;
  defs.style.cssText='position:absolute;width:0;height:0;pointer-events:none';
  defs.setAttribute('aria-hidden','true');
  document.body.appendChild(defs);
  function iluminar(im,a) {
    if (!a.some(Boolean)) { im.style.filter=''; return; }
    var f=im._filtro;
    if (!f) {
      f=im._filtro=document.createElementNS(ns,'filter');
      f.id='indi-luz-'+(++numFiltro);
      f.setAttribute('color-interpolation-filters','sRGB');
      var grupo=document.createElementNS(ns,'feComponentTransfer');
      ['R','G','B'].forEach(function(c){
        var fn=document.createElementNS(ns,'feFunc'+c);
        fn.setAttribute('type','table'); grupo.appendChild(fn);
      });
      f.appendChild(grupo); defs.appendChild(f);
    }
    var tabla=curva(a);
    Array.from(f.firstChild.children).forEach(function(fn){fn.setAttribute('tableValues',tabla);});
    im.style.filter='url(#'+f.id+')';
  }
  function autoLuz(ctx) {
    var datos=ctx.getImageData(0,0,64,64).data, tonos=[];
    for(var i=0;i<datos.length;i+=4)
      tonos.push((datos[i]*.213+datos[i+1]*.715+datos[i+2]*.072)/255);
    tonos.sort(function(a,b){return a-b;});
    var bajos=tonos[409], media=tonos[2048], altos=tonos[3891];
    return normalizar([Math.max(-45,Math.min(60,(.47-media)*155)),
      Math.max(0,(.23-bajos)*200), Math.min(0,(.83-altos)*210),
      Math.max(0,(.72-altos+bajos)*55)]);
  }
  function claveLuz(img) {return '@luz:'+slug0+'/'+img.dataset.f;}
  function luzActual(img) {
    var a=store[claveLuz(img)];
    if (!a && img.dataset.luz) a=JSON.parse(img.dataset.luz);
    return normalizar(a);
  }

  css.textContent += `
    .ed{justify-content:flex-start;overflow:auto;overscroll-behavior:contain;padding: max(12px,env(safe-area-inset-top)) 12px max(14px,env(safe-area-inset-bottom));gap:12px;background:#191614;font:15px/1.3 system-ui,sans-serif}
    .ed>*{flex:none}.ed [hidden]{display:none!important}
    .ed .ed-caja{border:0;outline:1px solid #ffffff44;box-shadow:0 6px 24px #0005}
    .ed button{padding:9px 14px;cursor:pointer;font-size:14px;touch-action:manipulation}
    .ed .tabs,.ed .acciones,.ed .ed-bot,.ed .ed-fmt{display:flex;justify-content:center;flex-wrap:wrap;gap:7px}
    .ed .tabs{margin-top:auto}.ed .ed-bot{margin-bottom:auto}
    .ed .tabs button{border:0;background:transparent;color:#d0c4ba}
    .ed button[aria-pressed=true]{background:#f2d597;color:#2d2119}
    .ed .panel{width:min(100%,420px);display:grid;gap:10px;justify-items:center}
    .ed label{display:grid;grid-template-columns:88px 1fr 35px;align-items:center;width:100%;font-size:13px;text-align:left;gap:8px}
    .ed output{text-align:right;font-variant-numeric:tabular-nums;color:#f2d597}
    .ed input{min-width:0;width:100%;height:28px;accent-color:#f2d597;margin:0}
    .ed .acciones button{padding:8px 11px;font-size:13px}
    .ed .ed-bot button{min-width:112px}
    .ed .si{background:#fff1d6}
    .ed .ed-ayuda{font-size:13px}
    .ed .exportar{background:none;border:0;text-decoration:underline;font-size:12px;padding:4px}
    .ed .orden-lista{width:min(420px,100%);overflow-y:auto;max-height:60dvh}
    .ed .orden-lista div{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #ffffff24}
    .ed .orden-lista img,.ed .orden-lista canvas{width:54px;height:54px;object-fit:cover;border-radius:6px}
    .ed .orden-lista span{flex:1;text-align:left;font-size:14px}
    .ed .orden-lista button{height:44px;width:44px;padding:0;font-size:20px}
    .ed .fm{padding:8px 12px}
    .ed button:disabled{opacity:.45}
    @media(max-height:680px){.ed{gap:8px}.ed .panel{gap:6px}}
  `;

  function aplicar(img, r) {
    var orig=img.dataset.orig || img.getAttribute('src');
    if(!img.dataset.orig)img.dataset.orig=orig;
    var o=new Image();
    img._solicitud=o;
    o.onload=function(){
      if(img._solicitud!==o)return;
      var w=r[2]*o.naturalWidth,h=r[3]*o.naturalHeight;
      var f=Math.min(1,2400/Math.max(w,h));
      var cv=img._vista || document.createElement('canvas');
      cv.width=Math.max(1,Math.round(w*f));cv.height=Math.max(1,Math.round(h*f));
      cv.getContext('2d').drawImage(o,r[0]*o.naturalWidth,r[1]*o.naturalHeight,w,h,0,0,cv.width,cv.height);
      if(!img._vista){
        cv.style.cssText='max-width:100%;max-height:100%;object-fit:contain;border-radius:3px';
        cv.setAttribute('role','img');cv.setAttribute('aria-label',img.alt);
        img.after(cv);img.style.display='none';img._vista=cv;
      }
      iluminar(cv,luzActual(img));
    };
    o.src=orig;
  }
  var slug0 = c.dataset.slug || '';
  function quitaSlide(img) {
    [img,img._vista].forEach(function(i){if(i && i._filtro)i._filtro.remove();});
    var sl = img.closest('.slide'); if (sl) sl.remove();
    var pts = document.querySelectorAll('.puntos i');
    if (pts.length) pts[pts.length - 1].remove();
    if (c.querySelectorAll('.slide').length < 2) { var p = document.querySelector('.puntos'); if (p) p.remove(); }
  }
  c.querySelectorAll('.slide img').forEach(function (img) {          // fotos eliminadas en este navegador
    if (store['@fuera:' + slug0 + '/' + img.dataset.f]) quitaSlide(img);
  });
  var claveOrden='@orden:'+slug0;
  function imagenes(){return Array.from(c.querySelectorAll('.slide img'));}
  function distribuir(orden, seleccion){
    var lista=imagenes();
    var porNombre=new Map(lista.map(function(im){return [im.dataset.f,im];}));
    var cola=[];
    (orden || []).forEach(function(n){
      if(porNombre.has(n)){cola.push(porNombre.get(n));porNombre.delete(n);}
    });
    cola=cola.concat(Array.from(porNombre.values()));
    if(cola.length!==lista.length)return;
    cola.forEach(function(im){c.appendChild(im.closest('.slide'));});
    var k=Math.max(0,cola.indexOf(seleccion));
    c.scrollLeft=c.clientWidth*k;
    document.querySelectorAll('.puntos i').forEach(function(p,i){p.classList.toggle('on',i===k);});
  }
  if(Array.isArray(store[claveOrden])) distribuir(store[claveOrden]);
  else if(store['@portada:'+slug0]) distribuir([store['@portada:'+slug0]]);
  function guardar(cambios) {
    try {
      var siguiente=Object.assign({},JSON.parse(localStorage.getItem(CLAVE)||'{}'),cambios);
      localStorage.setItem(CLAVE,JSON.stringify(siguiente));
      store=siguiente;
      return true;
    } catch (e) {
      aviso('No se pudo guardar. Comprueba el espacio disponible y los permisos del navegador.');
      return false;
    }
  }
  // recortes ya guardados en este navegador
  c.querySelectorAll('.slide img').forEach(function (img) {
    var r = store['@recorte:'+slug0+'/'+img.dataset.f] || store[img.dataset.f];
    if (Array.isArray(r)) aplicar(img, r);
    else iluminar(img,luzActual(img));
  });

  function aviso(texto, copia) {
    document.querySelectorAll('.toast-ed').forEach(function(t){t.remove();});
    var t = document.createElement('div');
    t.className = 'toast-ed'; t.setAttribute('role','status');
    t.textContent = texto;
    if (copia) {
      var ta = document.createElement('textarea');
      ta.value = copia; ta.readOnly = true;
      t.appendChild(ta);
      ta.addEventListener('focus', function () { ta.select(); });
    }
    t.onclick=function(e){if(e.target===t)t.remove();};
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, copia ? 20000 : 4500);
  }

  function copiar() {
    var txt = JSON.stringify(store);
    var ok = function () { aviso('Ajustes guardados copiados al portapapeles.'); };
    var mal = function () { aviso('Copia estos ajustes guardados.', txt); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, mal); else mal();
  }

  // Las páginas anteriores al editor de luz no llevan el encuadre en el HTML.
  // Al abrirlas localmente usamos los encuadres de la última construcción.
  var encuadres = {"Víctor Castro 4.jpg":[0.1196,0.2736,0.8713,0.6532],"Víctor Castro 3.jpg":[0.2981,0.2482,0.3905,0.6938],"África Barranco.jpg":[0.1181,0.2251,0.5039,0.5039],"Alonso Baldominos.jpg":[0.147,0.2292,0.7666,0.7666],"Alonso Baldominos 2.jpg":[0.0218,0.2374,0.9778,0.7331],"Alonso Baldominos 3.jpg":[0,0.176,1,0.7497],"Andrei 2.jpg":[0.0895,0.2456,0.7266,0.7266],"Andrei.jpg":[0.1191,0.2522,0.6624,0.6624],"Andrei 3.jpg":[0.1663,0.1209,0.6144,0.6144],"Andrei 4.jpg":[0.0209,0.0552,0.9448,0.9448],"Andrés Fuica 3.jpg":[0.1107,0.2714,0.7554,0.4248],"Andrés Fuica 4.jpg":[0,0.121,0.879,0.879],"Andrés Fuica.jpg":[0.0313,0.2978,0.8904,0.6676],"Antonio 2.jpg":[0.3937,0.2002,0.6025,0.6025],"Antonio 3.jpg":[0.3719,0.09,0.6259,0.6259],"Antonio.jpg":[0,0.2503,1,0.7497],"Blanca Rosado 1.jpg":[0.0033,0.0813,0.9047,0.9047],"Blanca Rosado 2.jpg":[0.0801,0.0802,0.8584,0.8584],"Blanca Rosado 3.jpg":[0.0661,0.0976,0.9014,0.9014],"Blanca Rosado 4.jpg":[0.1793,0.2788,0.6758,0.6758],"Casta 1.jpg":[0.1543,0.2943,0.6298,0.4744],"Casta 3.jpg":[0.112,0.1106,0.8875,0.8875],"Briandita.jpg":[0.0569,0.3178,0.9294,0.5226],"Cecilia Parra 2.jpg":[0.2076,0.4044,0.4979,0.4979],"Cecilia Parra.jpg":[0,0.243,1,0.5623],"Luis Cea.jpg":[0.1598,0.2493,0.7505,0.7505],"Luis Cea 2.jpg":[0.1655,0.1355,0.6482,0.8642],"Midgalia Ibarra y Gilberto y Juan Ibarra y Alberto pareja Juan Ibarra.jpg":[0.0736,0.1456,0.8544,0.8544],"Gilberto 3.jpg":[0.0683,0.139,0.7767,0.7767],"Gilberto 2.jpg":[0.132,0.2018,0.798,0.798],"Gilberto.jpg":[0.0155,0.0573,0.942,0.942],"Migdalia Ibarra.jpg":[0.2108,0.3188,0.6747,0.6747],"Migdalia Ibarra 2.jpg":[0,0.219,1,0.5629],"Víctor Castro 2.jpg":[0,0.2503,1,0.7497],"Víctor Castro.jpg":[0,0.1783,0.8927,0.5025],"Víctor Castro 1.jpg.jpg":[0,0.4074,0.7679,0.5757],"Víctor Castro 5.jpg":[0,0.3337,0.9626,0.5418],"PXL_20250206_190445287.MP.jpg":[0.0857,0.1289,0.7381,0.5559],"PXL_20260509_133513849.jpg":[0.1032,0.1801,0.6139,0.8149],"PXL_20260509_164347959.jpg":[0.0219,0.2866,0.9473,0.7134],"Cecilia Méliz 1.jpg":[0.0452,0.3013,0.9276,0.6987],"Cecilia Méliz 2.jpg":[0,0.2666,0.9724,0.7324],"Cecilia Méliz 4.jpg":[0.2073,0.3796,0.719,0.5416],"Ceci Méliz 5.jpg":[0.238,0.1044,0.5383,0.7145],"Ceclia Méliz y Vicky.jpg":[0.092,0.2326,0.7943,0.4466],"Kat 1.jpg":[0.1197,0.0877,0.8178,0.8178],"Kat 2.jpg":[0,0.2754,0.8785,0.6586],"Kat 3.jpg":[0.1141,0,0.75,1],"Kat 4.jpg":[0.083,0,0.7533,1],"PXL_20251017_183624490.jpg":[0.0485,0.231,0.9463,0.7127],"PXL_20251017_183654126.jpg":[0.0484,0.2513,0.8353,0.6291],"PXL_20251221_000428454.jpg":[0,0,1,1],"PXL_20251221_000451413.jpg":[0,0.278,0.859,0.6446],"PXL_20251221_000449404.jpg":[0.0426,0.2419,0.9574,0.7185],"Una 1.jpg":[0.2277,0.2899,0.5509,0.5509],"Una.jpg":[0.1317,0.0239,0.7117,0.9447],"Seren Méliz.jpg":[0.0792,0.2345,0.8595,0.6474],"Seren Méliz 2.jpg":[0.0661,0.2503,0.9339,0.7034],"Seren Méliz 3.jpg":[0.0575,0.1164,0.878,0.878],"Seren Méliz 4.jpg":[0,0.3035,1,0.5623],"Juan Ibarra.jpg":[0.0718,0.2758,0.9275,0.522],"Yinna.jpg":[0.127,0.2215,0.7443,0.744],"Yinna 2.jpg":[0.0117,0.0825,0.8877,0.8877],"Yinna 3.jpg":[0.076,0.1711,0.8234,0.8234],"Sandro 1.jpg":[0,0.3555,1,0.5623],"Sandro 2.jpg":[0.0004,0.2462,0.9837,0.5531],"Sandro 3.jpg":[0.0641,0.0416,0.8889,0.8889],"Sandro 4.jpg":[0.0712,0.2045,0.805,0.6064],"PXL_20250906_161614448.jpg":[0.2266,0.4537,0.5374,0.4047],"PXL_20250906_164545940.jpg":[0.1799,0.1621,0.7486,0.7486],"PXL_20250908_124631167.jpg":[0.0598,0.077,0.8786,0.8786],"Casta 2.jpg":[0.0432,0.2426,0.9554,0.7162],"Beltrán Baldominos1.jpg":[0.1762,0.2406,0.7375,0.7375],"Beltrán Baldominos 2.jpg":[0.0195,0.4533,0.9661,0.5438],"Beltrán Baldominos 4.jpg":[0.0038,0.0048,0.9912,0.9912],"PXL_20260403_193651757.jpg":[0.1889,0.31,0.6601,0.6601],"PXL_20250905_133446595.jpg":[0.1465,0.1957,0.7844,0.7844],"IMG_20241108_160329_1.jpg":[0.0005,0.1663,0.9995,0.7493],"IMG_20240913_143247.jpg":[0,0.175,1,0.7508],"IMG_20240830_171915.jpg":[0.1419,0.1741,0.6954,0.6954],"IMG_20240726_142345.jpg":[0.0323,0.0719,0.9281,0.9281],"IMG_20240210_224912.jpg":[0.0939,0.1748,0.9061,0.6793],"IMG_20230730_183019.jpg":[0.066,0.284,0.934,0.5251],"PXL_20260519_091631954.jpg":[0.05,0.2168,0.9141,0.6885],"PXL_20260619_152727251.jpg":[0.0937,0.2258,0.7873,0.5929],"PXL_20261030_132012834.jpg":[0.0378,0.0588,0.945,0.7092],"PXL_20260403_083631471.jpg":[0.1684,0.1264,0.7239,0.7239],"PXL_20261129_105643862.jpg":[0.0838,0.2411,0.9115,0.513],"PXL_20250702_133138270.jpg":[0.0897,0.221,0.8078,0.6084],"PXL_20250201_133558137.MP.jpg":[0,0.3259,0.8951,0.6741],"PXL_20250702_174457005.jpg":[0.151,0.2183,0.7555,0.569],"PXL_20251101_115209644.jpg":[0.0369,0.0889,0.9111,0.9111],"PXL_20251102_194133342.jpg":[0,0.0975,0.8738,0.8738],"IMG_20240506_003748.jpg":[0.1707,0.2659,0.5897,0.5897],"IMG_20230910_003430.jpg":[0.0763,0.177,0.8233,0.823],"IMG_20241215_024104.jpg":[0.0597,0.237,0.904,0.6778],"Jana y bastet.jpg":[0.0601,0.0975,0.8071,0.8071],"PXL_20250719_213630989.MP.jpg":[0.1107,0.3321,0.8854,0.6668],"PXL_20260619_171611271.jpg":[0.031,0.4521,0.969,0.5473],"PXL_20260524_175439118.jpg":[0.0808,0.369,0.9192,0.388],"PXL_20260524_175437457.jpg":[0,0.3338,1,0.4221],"PXL_20260524_173726019.jpg":[0.1106,0.0052,0.7433,0.9913],"PXL_20250730_212206125.jpg":[0.3915,0.1548,0.4886,0.4864],"PXL_20250405_191933189.MP.jpg":[0.1308,0.2973,0.7035,0.7004],"PXL_20260815_184847628.jpg":[0,0.1912,0.8263,0.6201],"PXL_20250106_193836594.jpg":[0.1658,0.2602,0.6755,0.5087],"IMG20220523153611.jpg":[0.0402,0.2172,0.9072,0.6802],"IMG_20230919_184614.jpg":[0.1407,0.3179,0.7386,0.5537],"IMG_20230919_184620.jpg":[0.1451,0.2652,0.7466,0.5597],"PXL_20250206_190950571.MP~3.jpg":[0.0619,0.0652,0.8408,0.8408],"PXL_20250531_193051055.MP.jpg":[0,0.2361,1,0.7497],"PXL_20250531_222830663~2.jpg":[0.0508,0.0468,0.9411,0.9411],"PXL_20251025_174112923.jpg":[0.0441,0.3206,0.8864,0.6676],"PXL_20251025_180436096.jpg":[0.002,0.1089,0.9922,0.7473],"PXL_20260403_150029963.jpg":[0.166,0.3368,0.6632,0.6632],"PXL_20260321_172412243.jpg":[0.1626,0.2718,0.6073,0.3418],"IMG_20231208_181505.jpg":[0.0095,0.1973,0.7373,0.5528],"IMG_20231208_181144.jpg":[0.1421,0.1385,0.8579,0.8576],"PXL_20250208_211114833.MP.jpg":[0.0674,0.1753,0.8242,0.8242],"PXL_20250730_204650788.jpg":[0.2816,0.4555,0.5438,0.5438],"IMG_20241123_213852_1.jpg":[0.2469,0.1978,0.6028,0.8022],"IMG-20220212-WA0016.jpg":[0.0963,0.1619,0.8221,0.8221],"IMG_20220831_230235.jpg":[0.1641,0.4182,0.4826,0.4826],"IMG_20231001_150421.jpg":[0.1188,0.0225,0.8777,0.8777],"PXL_20250124_200504721.jpg":[0.2037,0.2251,0.6769,0.381],"PXL_20250125_105521486.jpg":[0.0831,0.3161,0.8812,0.496],"PXL_20251031_211311608.jpg":[0.2043,0.366,0.6121,0.3445],"PXL_20261107_163012004.jpg":[0.3825,0.1572,0.2679,0.4764],"IMG_20240828_223705.jpg":[0.1898,0.2009,0.7761,0.7761],"IMG_20220702_004116.jpg":[0,0.2157,1,0.7497],"IMG_20231130_230926.jpg":[0,0.0548,0.8768,0.8765],"PXL_20250201_225826593.MP.jpg":[0.1213,0.1606,0.8333,0.8333],"PXL_20250324_154357954.jpg":[0.0646,0.1181,0.8899,0.6702],"IMG_20240316_174518.jpg":[0,0.1579,1,0.7497],"IMG20220410025334.jpg":[0.1359,0.1565,0.8435,0.8435],"PXL_20250625_212841077.jpg":[0.1093,0.3764,0.2723,0.205],"PXL_20250405_092234237.jpg":[0.4452,0.1839,0.5548,0.5548],"IMG_20240225_194330.jpg":[0.1716,0.334,0.666,0.666],"PXL_20250919_201938774.jpg":[0.1162,0.245,0.8762,0.6599],"PXL_20260927_105020258.MP.jpg":[0.0846,0.1796,0.7107,0.5353],"WhatsApp Image 2026-12-10 at 21.34.17.jpeg":[0.061,0.3446,0.939,0.5282],"WhatsApp Image 2026-11-29 at 14.09.11.jpeg":[0.069,0,0.9028,0.9028],"WhatsApp Image 2026-10-07 at 22.27.37.jpeg":[0,0.2304,1,0.5625],"IMG_20240908_205520.jpg":[0.1611,0.2493,0.7507,0.7507],"PXL_20250521_223812117.jpg":[0.2834,0.1861,0.3637,0.4732],"PXL_20260403_223824890.jpg":[0.0904,0.2866,0.5921,0.4459],"PXL_20260725_212617790.jpg":[0.0009,0.1525,0.7947,0.5985],"PXL_20260811_171506249.jpg":[0.1172,0.1317,0.7098,0.5345],"PXL_20260415_184654728.jpg":[0,0.1259,1,0.7531],"PXL_20260106_193242279.jpg":[0.001,0.3369,0.2966,0.5275],"PXL_20250428_171514308.MP.jpg":[0,0.0831,0.6991,0.702],"PXL_20250319_195430311.jpg":[0,0.1234,1,0.7531],"IMG_20241224_203412.jpg":[0.1374,0.0755,0.6938,0.9245],"IMG_20231001_210817.jpg":[0.1218,0.3312,0.8577,0.643],"20200423_171403.jpg":[0.0063,0.1216,0.9913,0.7432],"PXL_20261119_191812659.jpg":[0.208,0.1405,0.6438,0.8586],"Samu Méliz 1.jpg":[0.1042,0.1824,0.6591,0.6591],"Samu Méliz 2.jpg":[0.0156,0.1734,0.9469,0.7131],"Samu Méliz 3.jpg":[0.0485,0.2304,0.7832,0.4408],"PXL_20251207_225823773.jpg":[0,0.2591,1,0.5629],"Sara.jpg":[0.2524,0.0753,0.6003,0.7968],"PXL_20261107_203228629.jpg":[0,0.0529,0.9177,0.9177],"IMG-20190210-WA0118.jpg":[0.1097,0.1832,0.815,0.815],"PXL_20250106_181619539.MP.jpg":[0.37,0.179,0.5856,0.5856],"IMG-20241109-WA0053.jpg":[0.0009,0.1219,0.8781,0.8781],"IMG-20250625-WA0018.jpg":[0.0491,0.0718,0.9276,0.9276],"PXL_20251122_144935381.jpg":[0.165,0.2304,0.5146,0.2896],"IMG_6371.jpg":[0.0864,0.1315,0.8611,0.8611],"Andrés Fuica 2.jpg":[0.198,0.1688,0.6234,0.8312],"Lazar Bukumirovic.jpg":[0.0915,0.1648,0.8345,0.8345],"PXL_20251017_184947455.jpg":[0.0988,0.2479,0.7662,0.577],"PXL_20251231_234420567.jpg":[0.1641,0.1863,0.7501,0.4222],"PXL_20260502_134958445.jpg":[0.1423,0.306,0.8506,0.4788],"IMG_20231111_181037.jpg":[0.3584,0.1432,0.5646,0.7524],"PXL_20260102_221403170.jpg":[0.1557,0.1153,0.6634,0.8847],"PXL_20260908_175256674.jpg":[0.0801,0.3988,0.5442,0.3063],"IMG_20220812_000631.jpg":[0.0611,0.3392,0.7352,0.5512],"PXL_20260417_183531832.jpg":[0.1634,0.3132,0.6198,0.6198],"PXL_20260111_162233722.jpg":[0.0235,0.2642,0.9521,0.7145],"PXL_20260417_183533298.jpg":[0.131,0.2543,0.7492,0.5642],"IMG_20240225_194307.jpg":[0.2457,0.3623,0.5537,0.5537],"IMG_20241221_235047_1.jpg":[0.2474,0.4155,0.3799,0.2849],"PXL_20251122_144941280.jpg":[0.2994,0.4082,0.2528,0.2528],"PXL_20261128_213437801.jpg":[0.3541,0.3088,0.4871,0.2742],"PXL_20260102_220009567.jpg":[0.2839,0.273,0.5529,0.415],"PXL_20260405_131704016.jpg":[0.0934,0.2867,0.6397,0.6397]};
  c.querySelectorAll('.slide img[data-orig]').forEach(function(img){
    if(!img.dataset.crop && encuadres[img.dataset.f])img.dataset.crop=JSON.stringify(encuadres[img.dataset.f]);
  });

  function abrir(img) {
    if (document.querySelector('.ed')) return;
    try {store=JSON.parse(localStorage.getItem(CLAVE)||'{}');} catch(e) {}
    var src = img.dataset.orig || img.getAttribute('src');
    var nombre = img.dataset.f;
    document.querySelectorAll('.toast-ed').forEach(function(t){t.remove();});
    var o = new Image();
    o.onload = function () { if (!document.querySelector('.ed')) editor(img, o, nombre, src); };
    o.onerror = function () { aviso('No se pudo abrir la foto original.'); };
    o.src = src;
  }

  function editor(img, o, nombre, src) {
    var nw = o.naturalWidth, nh = o.naturalHeight;
    var el = document.createElement('div');
    el.className = 'ed';
    var overflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true');
    el.setAttribute('aria-label','Editar foto');
    el.innerHTML = `
      <div class="tabs"><button class="enc" aria-pressed="true">Encuadre</button><button class="luz" aria-pressed="false">Luz</button><button class="orden" aria-pressed="false">Orden</button></div><div class="orden-lista" hidden></div>
      <div class="ed-caja"><img alt="Vista previa"></div>
      <div class="panel recorte">
        <div class="ed-ayuda">Pellizca o usa la rueda para acercar. Arrastra para encuadrar.</div>
        <div class="ed-fmt"></div>
        <button class="port"></button><button class="del"></button><button class="exportar">Copiar ajustes</button>
      </div>
      <div class="panel ajustes" hidden>
        <div class="acciones"><button class="auto">Automático</button><button class="antes" aria-pressed="false">Ver antes</button><button class="reset">Restablecer</button></div>
      </div>
      <div class="ed-bot"><button class="no">Cancelar</button><button class="si">Guardar</button></div>`;
    document.body.appendChild(el);
    var caja = el.querySelector('.ed-caja'), im = caja.querySelector('img');
    im.src = src;
    var luz=luzActual(img), ajustes=el.querySelector('.ajustes'), antes=el.querySelector('.antes');
    var previo=false, editandoLuz=false, cambioRecorte=false;
    var inputs=controles.map(function(nombre,i){
      var label=document.createElement('label');
      label.innerHTML=nombre+'<input type="range" min="-100" max="100" step="1"><output></output>';
      ajustes.insertBefore(label,ajustes.lastElementChild);
      var input=label.querySelector('input');
      input.oninput=function(){luz[i]=+input.value; refrescar(false);};
      return input;
    });
    function refrescar(comparar) {
      previo=comparar;
      antes.textContent=previo?'Ver después':'Ver antes';
      antes.setAttribute('aria-pressed',String(previo));
      inputs.forEach(function(input,i){
        input.value=luz[i]; input.nextElementSibling.textContent=(luz[i]>0?'+':'')+luz[i];
      });
      iluminar(im,previo?normalizar():luz);
    }
    function panel(enLuz){
      zona.hidden=true;caja.hidden=false;
      el.querySelector('.orden').setAttribute('aria-pressed','false');
      editandoLuz=enLuz;
      ajustes.hidden=!enLuz; el.querySelector('.recorte').hidden=enLuz;
      el.querySelector('.enc').setAttribute('aria-pressed',String(!enLuz));
      el.querySelector('.luz').setAttribute('aria-pressed',String(enLuz));
      refrescar(false);
    }
    el.querySelector('.luz').onclick=function(){panel(true);};
    el.querySelector('.enc').onclick=function(){panel(false);};
    antes.onclick=function(){refrescar(!previo);};
    el.querySelector('.reset').onclick=function(){luz=normalizar();refrescar(false);};
    el.querySelector('.auto').onclick=function(){
      var cv=document.createElement('canvas');cv.width=cv.height=64;
      var ctx=cv.getContext('2d');
      try {
        ctx.drawImage(o,-tx/s,-ty/s,W/s,H/s,0,0,64,64);
        luz=autoLuz(ctx);
      } catch(err) {
        luz=[18,32,-18,8];
        aviso('El navegador bloqueó el análisis local. Se aplicó un ajuste suave.');
      }
      refrescar(false);
    };
    refrescar(false);
    function cerrar(){
      window.removeEventListener('resize',reajustar);
      document.body.style.overflow=overflow;
      if(im._filtro)im._filtro.remove();
      el.remove();
    }
    el.onkeydown=function(e){if(e.key==='Escape')cerrar();};
    el.querySelector('.enc').focus();
    var W, H, s, minS, tx, ty;
    var formatos = [['Original', nw / nh], ['3:4', 3 / 4], ['4:3', 4 / 3], ['1:1', 1]];
    var fm = el.querySelector('.ed-fmt');
    var lista=imagenes().map(function(i){return i.dataset.f;});
    var inicial=lista.slice();
    var bp=el.querySelector('.port'), zona=el.querySelector('.orden-lista');
    function pintarOrden(){
      zona.textContent='';
      lista.forEach(function(n,i){
        var fila=document.createElement('div'), mini=document.createElement('img');
        var origen=imagenes().find(function(v){return v.dataset.f===n;});
        if(origen._vista){
          mini=document.createElement('canvas'); mini.width=mini.height=108;
          var v=origen._vista, lado=Math.min(v.width,v.height);
          mini.getContext('2d').drawImage(v,(v.width-lado)/2,(v.height-lado)/2,lado,lado,0,0,108,108);
        }else{ mini.src=origen.src;mini.alt=''; }
        mini.style.filter=(origen._vista||origen).style.filter;
        var titulo=document.createElement('span');
        titulo.textContent=(i===0?'★ Portada':'Foto '+(i+1))+(nombre===n?' · actual':'');
        fila.append(mini,titulo);
        [-1,1].forEach(function(d){
          var b=document.createElement('button');b.textContent=d<0?'↑':'↓';
          b.setAttribute('aria-label',(d<0?'Subir':'Bajar')+' foto '+(i+1));
          b.disabled=i+d<0||i+d>=lista.length;
          b.onclick=function(){lista.splice(i,1);lista.splice(i+d,0,n);pintarOrden();};
          fila.appendChild(b);
        });
        zona.appendChild(fila);
      });
      bp.classList.toggle('on',lista[0]===nombre);
      bp.textContent=lista[0]===nombre?'★ Es la portada':'☆ Poner como portada';
      bp.disabled=lista[0]===nombre;
    }
    bp.onclick=function(){lista.splice(lista.indexOf(nombre),1);lista.unshift(nombre);pintarOrden();};
    pintarOrden();
    el.querySelector('.orden').onclick=function(){
      panel(false);
      el.querySelector('.recorte').hidden=true;
      el.querySelector('.enc').setAttribute('aria-pressed','false');
      el.querySelector('.orden').setAttribute('aria-pressed','true');
      zona.hidden=false;caja.hidden=true;
    };
    el.querySelector('.exportar').onclick=copiar;
    var bd = el.querySelector('.del'), quedan = c.querySelectorAll('.slide').length, seguro = false;
    bd.textContent = '🗑 Eliminar esta foto';
    if (quedan < 2) { bd.disabled = true; bd.style.opacity = '.35'; bd.textContent = '🗑 (es la única foto)'; }
    bd.onclick = function () {
      if (!seguro) { seguro = true; bd.classList.add('si2'); bd.textContent = '¿Seguro? Toca otra vez para eliminarla'; setTimeout(function () { seguro = false; bd.classList.remove('si2'); bd.textContent = '🗑 Eliminar esta foto'; }, 4000); return; }
      var cambios={}, resto=inicial.filter(function(n){return n!==nombre;});
      cambios['@fuera:'+slug0+'/'+nombre]=1;
      cambios[claveOrden]=resto;
      cambios['@portada:'+slug0]=resto[0];
      if(!guardar(cambios))return;
      quitaSlide(img);
      distribuir(resto);
      cerrar();
      aviso('Foto retirada del carrusel en este navegador.');
    };

    function poner(ar, btn) {
      fm.querySelectorAll('.fm').forEach(function (b) { b.classList.toggle('on', b === btn); });
      var maxW = Math.min(innerWidth - 28, 520), maxH = Math.max(150, Math.min(innerHeight * .6, innerHeight - 402));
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
      b.onclick = function () { cambioRecorte=true; poner(f[1], b); };
      fm.appendChild(b);
    });
    var anterior=store['@recorte:'+slug0+'/'+nombre] || store[nombre] || (img.dataset.crop && JSON.parse(img.dataset.crop));
    if(Array.isArray(anterior) && anterior[2]>0 && anterior[3]>0){
      var ratio=nw*anterior[2]/(nh*anterior[3]);
      var idx=formatos.findIndex(function(f){return Math.abs(f[1]-ratio)<.002;});
      poner(ratio,fm.children[idx]);
      s=W/(nw*anterior[2]); tx=-anterior[0]*nw*s;ty=-anterior[1]*nh*s;pintar();
    }else poner(formatos[0][1], fm.firstChild);

    function reajustar(){
      var k=W/(s*nw),x=-tx/(s*nw),y=-ty/(s*nh),ar=W/H;
      poner(ar, fm.querySelector('.on'));
      s=W/(k*nw);tx=-x*s*nw;ty=-y*s*nh;pintar();
    }
    window.addEventListener('resize',reajustar);
    var pts = {};
    function dist() { var a = Object.values(pts); return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); }
    function medio() { var a = Object.values(pts); return { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 }; }
    caja.addEventListener('pointerdown', function (e) { caja.setPointerCapture(e.pointerId); pts[e.pointerId] = { x: e.clientX, y: e.clientY }; });
    caja.addEventListener('pointermove', function (e) {
      if (editandoLuz || !pts[e.pointerId]) return;
      cambioRecorte=true;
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
      if(editandoLuz)return;
      cambioRecorte=true; e.preventDefault(); var r = caja.getBoundingClientRect();
      zoomen(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });

    el.querySelector('.no').onclick = cerrar;
    el.querySelector('.si').onclick = function () {
      var r = [-tx / s / nw, -ty / s / nh, W / s / nw, H / s / nh].map(function (v) { return Math.round(v * 10000) / 10000; });
      r[0] = Math.max(0, r[0]); r[1] = Math.max(0, r[1]);
      r[2] = Math.min(r[2], 1 - r[0]); r[3] = Math.min(r[3], 1 - r[1]);
      var cambios={};
      if(cambioRecorte) cambios['@recorte:'+slug0+'/'+nombre]=r;
      if(store[claveLuz(img)] || img.dataset.luz || luz.some(Boolean)) cambios[claveLuz(img)]=luz;
      var reordenar=lista.some(function(n,i){return n!==inicial[i];});
      if(reordenar){
        cambios[claveOrden]=lista;
        cambios['@portada:'+slug0]=lista[0];
      }
      if(!guardar(cambios))return;
      if(cambioRecorte) aplicar(img, r);
      else iluminar(img._vista || img,luz);
      if(reordenar)distribuir(lista);
      cerrar();
      aviso('Cambios guardados en este navegador.');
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
