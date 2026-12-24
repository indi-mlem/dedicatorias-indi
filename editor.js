// fondoIndira252
(() => {
  const base = new URL('.',document.currentScript.src).href;

  const nombres={"Iván Jesús (Papá)":"Papá","Migdalia Ibarra":"Mamá","Tío Alberto Alcázar":"Tío Alberto","Sara":"Sara Campos","Juan Ibarra":"Tío Juan","Mari Carmen Escribano":"Yaya Mari Carmen"};
  const presentacion=document.querySelector('main > p');
  if(presentacion)for(const [antes,ahora] of Object.entries(nombres)){
    if(!presentacion.textContent.includes('Soy '+antes+','))continue;
    for(const nodo of presentacion.childNodes)if(nodo.nodeType===3)nodo.nodeValue=nodo.nodeValue.replace(antes,ahora);
    document.title=document.title.replace(antes,ahora);
    for(const elemento of document.querySelectorAll('img[alt], [aria-label]')){
      for(const atributo of ['alt','aria-label']){
        const texto=elemento.getAttribute(atributo);
        if(texto?.includes(antes))elemento.setAttribute(atributo,texto.replace(antes,ahora));
      }
    }
  }
  if(document.querySelector('[data-slug="yenny"]')){
    const original=document.querySelector('.hoja img');
    if(original){
      original.src=base+'yenny-tinta.svg';
      original.closest('a').href=original.src;
      original.style.mixBlendMode='normal';
      original.closest('a').style.setProperty('mix-blend-mode','normal','important');
    }
  }
  const style = document.createElement('style');
  style.textContent = `
    @font-face{font-family:Almendra;src:url("${base}Almendra-Regular.ttf") format("truetype");font-display:swap}
    html {background:#e9a365}
    html body {background:transparent;isolation:isolate;color:#542915}
    body::before {content:"";position:fixed;inset:0;pointer-events:none;z-index:-1;background:#e9a365 url("${base}atardecer-pergamino.webp") center/cover no-repeat}
    @media (orientation:portrait) {
      body::before {background-image:url("${base}atardecer-pergamino-vertical.webp");background-size:100% 100%}
    }
    main .todas {background:transparent;color:#542915;font:1.12rem/1.2 Almendra,Georgia,serif;padding:10px 6px;border-radius:0;text-shadow:0 1px 3px #ffd797}
    main .todas:hover,main .todas:focus-visible {text-decoration:underline;text-underline-offset:4px}
    main .fila {text-align:center}
    main .puntos i {background:#622d15}

    @font-face{font-family:Almendra;src:url("${base}Almendra-Bold.ttf") format("truetype");font-weight:700;font-display:swap}
    main h1,main > p{font-family:Almendra,Georgia,serif;color:#48200c;text-wrap:balance;text-shadow:0 1px 3px #ffdda6}
    main h1{font-size:clamp(1.48rem,7.3vw,2rem);font-variant:small-caps;line-height:1.12;margin:14px 0 5px}
    main > p{font-size:1.18rem;line-height:1.2;opacity:1;margin-bottom:14px}
    main #c.carrusel{background:none;box-shadow:none;border-radius:0;height:min(54svh,115vw,480px)}
    #c .slide{padding:10px 6px 15px;background:none}
    #c .slide::before,#c .slide::after{content:none}
    #c .slide :is(img,canvas){--rail:clamp(8px,2.4vw,11px);border:var(--rail) solid transparent;border-image:url("${base}marco.svg") 76 / calc(var(--rail) * 3.8) stretch;border-radius:0!important;box-shadow:0 3px 4px #54240c45,0 7px 13px #692d1029;box-sizing:border-box;object-fit:contain}
    main .puntos{flex-wrap:wrap;margin:2px 0 10px}
  `;
  document.head.appendChild(style);
  document.querySelectorAll('main h1').forEach(h=>{if(h.textContent.includes('🎂'))h.textContent=h.textContent.replace(/🎂️?\s*/gu,'')});
})();
/* Cuatro toques abren el editor. Los ajustes locales se pueden exportar como JSON. */
(function () {
  var c = document.getElementById('c');
  if (!c) return;
  var CLAVE = 'recortes-indi';
  var publicados = {"@recorte:samu-meliz/recreativa.webp":[0.035,0.249,0.965,0.724],"Víctor Castro 4.jpg":[0.1196,0.2736,0.8713,0.6532],"Víctor Castro 3.jpg":[0.2981,0.2482,0.3905,0.6938],"África Barranco.jpg":[0.1181,0.2251,0.5039,0.5039],"Alonso Baldominos.jpg":[0.147,0.2292,0.7666,0.7666],"Alonso Baldominos 2.jpg":[0.0218,0.2374,0.9778,0.7331],"Alonso Baldominos 3.jpg":[0,0.176,1,0.7497],"Andrei 2.jpg":[0.0895,0.2456,0.7266,0.7266],"Andrei.jpg":[0.1191,0.2522,0.6624,0.6624],"Andrei 3.jpg":[0.1663,0.1209,0.6144,0.6144],"Andrei 4.jpg":[0.0209,0.0552,0.9448,0.9448],"Andrés Fuica 3.jpg":[0.1107,0.2714,0.7554,0.4248],"Andrés Fuica 4.jpg":[0,0.121,0.879,0.879],"Andrés Fuica.jpg":[0.0313,0.2978,0.8904,0.6676],"Antonio 2.jpg":[0.3937,0.2002,0.6025,0.6025],"Antonio 3.jpg":[0.3719,0.09,0.6259,0.6259],"Antonio.jpg":[0,0.2503,1,0.7497],"Blanca Rosado 1.jpg":[0.0033,0.0813,0.9047,0.9047],"Blanca Rosado 2.jpg":[0.0801,0.0802,0.8584,0.8584],"Blanca Rosado 3.jpg":[0.0661,0.0976,0.9014,0.9014],"Blanca Rosado 4.jpg":[0.1793,0.2788,0.6758,0.6758],"Casta 1.jpg":[0.1543,0.2943,0.6298,0.4744],"Casta 3.jpg":[0.112,0.1106,0.8875,0.8875],"Briandita.jpg":[0.0569,0.3178,0.9294,0.5226],"Cecilia Parra 2.jpg":[0.2076,0.4044,0.4979,0.4979],"Cecilia Parra.jpg":[0,0.243,1,0.5623],"Luis Cea.jpg":[0.1598,0.2493,0.7505,0.7505],"Luis Cea 2.jpg":[0.1655,0.1355,0.6482,0.8642],"Midgalia Ibarra y Gilberto y Juan Ibarra y Alberto pareja Juan Ibarra.jpg":[0.0736,0.1456,0.8544,0.8544],"Gilberto 3.jpg":[0.0683,0.139,0.7767,0.7767],"Gilberto 2.jpg":[0.132,0.2018,0.798,0.798],"Gilberto.jpg":[0.0155,0.0573,0.942,0.942],"Migdalia Ibarra.jpg":[0.2108,0.3188,0.6747,0.6747],"Migdalia Ibarra 2.jpg":[0,0.219,1,0.5629],"Víctor Castro 2.jpg":[0,0.2503,1,0.7497],"Víctor Castro.jpg":[0,0.1783,0.8927,0.5025],"Víctor Castro 1.jpg.jpg":[0,0.4074,0.7679,0.5757],"Víctor Castro 5.jpg":[0,0.3337,0.9626,0.5418],"PXL_20250206_190445287.MP.jpg":[0.0857,0.1289,0.7381,0.5559],"PXL_20260509_133513849.jpg":[0.1032,0.1801,0.6139,0.8149],"PXL_20260509_164347959.jpg":[0.0219,0.2866,0.9473,0.7134],"Casta 2.jpg":[0.0432,0.2426,0.9554,0.7162],"Yinna.jpg":[0.127,0.2215,0.7443,0.744],"Yinna 2.jpg":[0.0117,0.0825,0.8877,0.8877],"Yinna 3.jpg":[0.076,0.1711,0.8234,0.8234],"Beltrán Baldominos1.jpg":[0.1762,0.2406,0.7375,0.7375],"Beltrán Baldominos 2.jpg":[0.0195,0.4533,0.9661,0.5438],"Beltrán Baldominos 4.jpg":[0.0038,0.0048,0.9912,0.9912],"Sandro 1.jpg":[0,0.3555,1,0.5623],"Sandro 2.jpg":[0.0004,0.2462,0.9837,0.5531],"Sandro 3.jpg":[0.0641,0.0416,0.8889,0.8889],"Sandro 4.jpg":[0.0712,0.2045,0.805,0.6064],"PXL_20260403_193651757.jpg":[0.1889,0.31,0.6601,0.6601],"@portada:abuela-claudia":"PXL_20260403_193651757.jpg","PXL_20250905_133446595.jpg":[0.1465,0.1957,0.7844,0.7844],"IMG_20241108_160329_1.jpg":[0.0005,0.1663,0.9995,0.7493],"IMG_20240913_143247.jpg":[0,0.175,1,0.7508],"IMG_20240830_171915.jpg":[0.1419,0.1741,0.6954,0.6954],"IMG_20240726_142345.jpg":[0.0323,0.0719,0.9281,0.9281],"IMG_20240210_224912.jpg":[0.0939,0.1748,0.9061,0.6793],"IMG_20230730_183019.jpg":[0.066,0.284,0.9339999999999999,0.5251],"PXL_20260519_091631954.jpg":[0.05,0.2168,0.9141,0.6885],"PXL_20260619_152727251.jpg":[0.0937,0.2258,0.7873,0.5929],"PXL_20261030_132012834.jpg":[0.0378,0.0588,0.945,0.7092],"PXL_20260403_083631471.jpg":[0.1684,0.1264,0.7239,0.7239],"PXL_20261129_105643862.jpg":[0.0838,0.2411,0.9115,0.513],"PXL_20250702_133138270.jpg":[0.0897,0.221,0.8078,0.6084],"PXL_20250201_133558137.MP.jpg":[0,0.3259,0.8951,0.6740999999999999],"@portada:aurene":"PXL_20250201_133558137.MP.jpg","PXL_20250702_174457005.jpg":[0.151,0.2183,0.7555,0.569],"PXL_20251101_115209644.jpg":[0.0369,0.0889,0.9111,0.9111],"PXL_20251102_194133342.jpg":[0,0.0975,0.8738,0.8738],"IMG_20240506_003748.jpg":[0.1707,0.2659,0.5897,0.5897],"IMG_20230910_003430.jpg":[0.0763,0.177,0.8233,0.823],"@portada:bastet":"IMG_20241215_024104.jpg","IMG_20241215_024104.jpg":[0.0597,0.237,0.904,0.6778],"Jana y bastet.jpg":[0.0601,0.0975,0.8071,0.8071],"PXL_20250719_213630989.MP.jpg":[0.1107,0.3321,0.8854,0.6668],"PXL_20260619_171611271.jpg":[0.031,0.4521,0.969,0.5473],"PXL_20260524_175439118.jpg":[0.0808,0.369,0.9192,0.388],"PXL_20260524_175437457.jpg":[0,0.3338,1,0.4221],"PXL_20260524_173726019.jpg":[0.1106,0.0052,0.7433,0.9913],"@portada:benja-garcia":"PXL_20260524_175439118.jpg","PXL_20250730_212206125.jpg":[0.3915,0.1548,0.4886,0.4864],"PXL_20250405_191933189.MP.jpg":[0.1308,0.2973,0.7035,0.7004],"PXL_20260815_184847628.jpg":[0,0.1912,0.8263,0.6201],"@portada:beltran-abanades":"PXL_20260815_184847628.jpg","PXL_20250106_193836594.jpg":[0.1658,0.2602,0.6755,0.5087],"IMG20220523153611.jpg":[0.0402,0.2172,0.9072,0.6802],"IMG_20230919_184614.jpg":[0.1407,0.3179,0.7386,0.5537],"IMG_20230919_184620.jpg":[0.1451,0.2652,0.7466,0.5597],"PXL_20250206_190950571.MP~3.jpg":[0.127,0.1116,0.6909,0.6909],"@portada:david-lorenzo":"PXL_20250206_190950571.MP~3.jpg","PXL_20250531_193051055.MP.jpg":[0,0.2361,1,0.7497],"PXL_20250531_222830663~2.jpg":[0.0508,0.0468,0.9411,0.9411],"PXL_20251025_174112923.jpg":[0.0441,0.3206,0.8864,0.6676],"PXL_20251025_180436096.jpg":[0.002,0.1089,0.9922,0.7473],"PXL_20260403_150029963.jpg":[0.166,0.3368,0.6632,0.6632],"PXL_20260321_172412243.jpg":[0.1626,0.2718,0.6073,0.3418],"@portada:ivan":"Iván Peña.jpg","IMG_20231208_181505.jpg":[0.0095,0.1973,0.7373,0.5528],"IMG_20231208_181144.jpg":[0.1421,0.1385,0.8579,0.8576],"PXL_20250208_211114833.MP.jpg":[0.0674,0.1753,0.8242,0.8242],"@portada:irene-abanades":"PXL_20250208_211114833.MP.jpg","PXL_20250730_204650788.jpg":[0.2816,0.4555,0.5438,0.5438],"IMG_20241123_213852_1.jpg":[0.2469,0.1978,0.6028,0.8022],"IMG-20220212-WA0016.jpg":[0.0963,0.1619,0.8221,0.8221],"IMG_20220831_230235.jpg":[0.1641,0.4182,0.4826,0.4826],"IMG_20231001_150421.jpg":[0.1188,0.0225,0.8777,0.8777],"PXL_20250124_200504721.jpg":[0.2037,0.2251,0.6769,0.381],"@portada:eli":"eli-abrazo.webp","PXL_20250125_105521486.jpg":[0.0831,0.3161,0.8812,0.496],"PXL_20251031_211311608.jpg":[0.2043,0.366,0.6121,0.3445],"PXL_20261107_163012004.jpg":[0.3825,0.1572,0.2679,0.4764],"IMG_20240828_223705.jpg":[0.1898,0.2009,0.7761,0.7761],"@portada:gabriel-abanades":"IMG_20240828_223705.jpg","IMG_20220702_004116.jpg":[0,0.2157,1,0.7497],"IMG_20231130_230926.jpg":[0,0.0548,0.8768,0.8765],"@portada:jana":"IMG_20231130_230926.jpg","PXL_20250201_225826593.MP.jpg":[0.1213,0.1606,0.8333,0.8333],"PXL_20250324_154357954.jpg":[0.0646,0.1181,0.8899,0.6702],"IMG_20240316_174518.jpg":[0,0.1579,1,0.7497],"IMG20220410025334.jpg":[0.1359,0.1565,0.8435,0.8435],"PXL_20250625_212841077.jpg":[0.1093,0.3764,0.2723,0.205],"PXL_20250405_092234237.jpg":[0.4452,0.1839,0.5548,0.5548],"@portada:yayo-vicente":"PXL_20250625_212841077.jpg","Kat 1.jpg":[0.1197,0.0877,0.8178,0.8178],"@portada:kat":"Kat 1.jpg","IMG_20240225_194330.jpg":[0.1716,0.334,0.666,0.6659999999999999],"PXL_20250919_201938774.jpg":[0.1162,0.245,0.8762,0.6599],"@portada:briandita":"briandita-foto1.webp","PXL_20260927_105020258.MP.jpg":[0.0846,0.1796,0.7107,0.5353],"@portada:matilde":"PXL_20260927_105020258.MP.jpg","WhatsApp Image 2026-12-10 at 21.34.17.jpeg":[0.061,0.3446,0.939,0.5282],"WhatsApp Image 2026-11-29 at 14.09.11.jpeg":[0.069,0,0.9028,0.9028],"@portada:nilo":"nilo-abrazo.webp","WhatsApp Image 2026-10-07 at 22.27.37.jpeg":[0,0.2304,1,0.5625],"IMG_20240908_205520.jpg":[0.1611,0.2493,0.7507,0.7507],"PXL_20250521_223812117.jpg":[0.2834,0.1861,0.3637,0.4732],"PXL_20260403_223824890.jpg":[0.0904,0.2866,0.5921,0.4459],"PXL_20260725_212617790.jpg":[0.0009,0.1525,0.7947,0.5985],"PXL_20260811_171506249.jpg":[0.1172,0.1317,0.7098,0.5345],"PXL_20260415_184654728.jpg":[0,0.1259,1,0.7531],"PXL_20260106_193242279.jpg":[0.001,0.3369,0.2966,0.5275],"PXL_20250428_171514308.MP.jpg":[0,0.0831,0.6991,0.702],"PXL_20250319_195430311.jpg":[0,0.1234,1,0.7531],"IMG_20241224_203412.jpg":[0.1374,0.0755,0.6938,0.9245],"IMG_20231001_210817.jpg":[0.1218,0.3312,0.8577,0.643],"20200423_171403.jpg":[0.0063,0.1216,0.9913,0.7432],"@portada:naza":"IMG_20231001_210817.jpg","PXL_20261119_191812659.jpg":[0.208,0.1405,0.6438,0.8586],"@portada:lucia":"PXL_20261119_190510110.jpg","Samu Méliz 1.jpg":[0.125,0.2035,0.6344,0.6344],"@portada:samu-meliz":"Samu Méliz 1.jpg","Samu Méliz 2.jpg":[0.1733,0.1943,0.6847,0.6847],"Samu Méliz 3.jpg":[0.0485,0.2304,0.7832,0.4408],"PXL_20251207_225823773.jpg":[0,0.2591,1,0.5629],"@portada:tio-vicen":"PXL_20251207_225823773.jpg","Sara.jpg":[0.2524,0.0753,0.6003,0.7968],"@portada:sara":"Sara.jpg","PXL_20261107_203228629.jpg":[0,0.0529,0.9177,0.9177],"@portada:tio-miki-y-tia-nuria-conjunto":"PXL_20261107_203228629.jpg","IMG-20190210-WA0118.jpg":[0.1097,0.1832,0.815,0.815],"@portada:tios-juan-claudio-y-yolanda":"IMG-20190210-WA0118.jpg","PXL_20250106_181619539.MP.jpg":[0.37,0.179,0.5856,0.5856],"IMG-20241109-WA0053.jpg":[0.0009,0.1219,0.8781,0.8781],"@portada:tio-alberto-alcazar":"tio-alberto-alcazar-foto1.webp","IMG-20250625-WA0018.jpg":[0.0491,0.0718,0.9276,0.9276],"PXL_20251122_144935381.jpg":[0.165,0.2304,0.5146,0.2896],"@portada:luis-felipe-meliz":"PXL_20251122_144935381.jpg","IMG_6371.jpg":[0.0864,0.1315,0.8611,0.8611],"Andrés Fuica 2.jpg":[0.198,0.1688,0.6234,0.8311999999999999],"@portada:andres-fuica":"Andrés Fuica 3.jpg","Lazar Bukumirovic.jpg":[0.0915,0.1648,0.8345,0.8345],"@portada:lazar-bukumirovic":"lazar-indira.webp","PXL_20251017_184947455.jpg":[0.0988,0.2479,0.7662,0.577],"@portada:tia-mamen":"PXL_20260502_134958445.jpg","PXL_20251231_234420567.jpg":[0.1641,0.1863,0.7501,0.4222],"PXL_20260502_134958445.jpg":[0.1423,0.306,0.8506,0.4788],"IMG_20231111_181037.jpg":[0.3584,0.1432,0.5646,0.7524],"PXL_20260102_221403170.jpg":[0.1557,0.1153,0.6634,0.8847],"PXL_20260908_175256674.jpg":[0.0801,0.3988,0.5442,0.3063],"IMG_20220812_000631.jpg":[0.0611,0.3392,0.7352,0.5512],"@portada:adrian-baldominos":"PXL_20260908_175256674.jpg","PXL_20260417_183531832.jpg":[0.1634,0.3132,0.6198,0.6198],"@portada:leon":"PXL_20260417_183531832.jpg","PXL_20260111_162233722.jpg":[0.0235,0.2642,0.9521,0.7145],"PXL_20260417_183533298.jpg":[0.131,0.2543,0.7492,0.5642],"IMG_20240225_194307.jpg":[0.2457,0.3623,0.5537,0.5537],"@portada:prima-maria":"PXL_20261128_213437801.jpg","IMG_20241221_235047_1.jpg":[0.2474,0.4155,0.3799,0.2849],"PXL_20251122_144941280.jpg":[0.2994,0.4082,0.2528,0.2528],"PXL_20261128_213437801.jpg":[0.3541,0.3088,0.4871,0.2742],"PXL_20260102_220009567.jpg":[0.2839,0.273,0.5529,0.415],"@portada:nadia-y-rafael-conjunto":"PXL_20260102_220009567.jpg","PXL_20260405_131704016.jpg":[0.0934,0.2867,0.6397,0.6397],"IMG_20240908_204634.jpg":[0.1658,0.2308,0.7365,0.7365],"@portada:monica-baldominos":"IMG_20240908_204634.jpg","PXL_20261128_194149555.jpg":[0,0.3592,1,0.5629],"Iván Peña.jpg":[0,0,1,1],"PXL_20260525_010908913.jpg":[0,0.2322,1,0.5629],"PXL_20260527_185016685.MP.jpg":[0.0468,0,0.7498,1],"PXL_20260527_191603278.jpg":[0.0325,0.2922,0.9675,0.5445],"@portada:moni":"PXL_20261128_194149555.jpg","IMG20220413162225.jpg":[0.0007,0.1923,0.8053,0.6038],"@portada:mari-carmen-escribano":"PXL_20250211_140441936.MP.jpg","IMG_20240126_213245.jpg":[0.0814,0.077,0.9069,0.9069],"@fuera:mari-carmen-escribano/IMG_20241107_145616.jpg":1,"IMG_20241210_160049.jpg":[0.2224,0.1194,0.6617,0.8806],"PXL_20250211_140441936.MP.jpg":[0.2013,0.1852,0.7153,0.7182],"@fuera:ivan/PXL_20260621_113948516.jpg":1,"@orden:ivan":["Iván Peña.jpg","PXL_20260321_172412243.jpg","IMG_20231208_181144.jpg","IMG_20231208_181505.jpg","PXL_20261129_110319021.jpg"],"@recorte:mari-carmen-escribano/PXL_20250211_140441936.MP.jpg":[0.3064,0.2118,0.5809,0.4375],"@recorte:jacobo-baldominos/Jacobo Baldominos.jpg":[0,0.3557,0.9997,0.5647],"@recorte:jacobo-baldominos/PXL_20251231_230134656.jpg":[0,0.269,1,0.5629],"@recorte:nico/Nico.jpg":[0.6331,0.2411,0.1431,0.1899],"@luz:mari-carmen-madrina/PXL_20250920_200057416.jpg":[48,0,18,0],"@recorte:mari-carmen-madrina/PXL_20250920_200057416.jpg":[0.1085,0.2631,0.8399,0.6326],"@recorte:migdalia-ibarra/Migdalia Ibarra.jpg":[0,0.1347,1,0.8219],"@recorte:alvarito/Alvarito.jpg":[0.1579,0.3057,0.804,0.6035],"@recorte:alvarito/Alvarito 4.jpg":[0.1636,0.2087,0.4654,0.4654],"@orden:alvarito":["Alvarito 4.jpg","Alvarito.jpg","Alvarito 2.jpg","Alvarito 3.jpg","Alvarito 5.jpg","Alvarito 6.jpg"],"@portada:alvarito":"Alvarito 4.jpg","@recorte:alvarito/Alvarito 6.jpg":[0,0.2226,1,0.7503],"@recorte:alvarito/Alvarito 3.jpg":[0.025,0.2148,0.9554,0.5379],"@recorte:clara-abradelo/Clara Abradelo.jpg":[0.0847,0.1926,0.8655,0.6491],"@recorte:lucas-y-alba-conjunto/Lucas y Alba (conjunto).jpg":[0.0313,0.2028,0.9677,0.7282],"@recorte:lucia/PXL_20260529_014958086.jpg":[0.2476,0.0874,0.4962,0.8824],"@recorte:lucia/PXL_20260602_235252964.jpg":[0,0.0688,0.9312,0.9312],"@recorte:lucia/PXL_20261119_190510110.jpg":[0.1573,0.2559,0.6292,0.3542],"@orden:lucia":["PXL_20261119_190510110.jpg","PXL_20261119_191812659.jpg","PXL_20260529_014958086.jpg","PXL_20260602_235252964.jpg"],"@recorte:seren-meliz/PXL_20260403_223705024.jpg":[0.0519,0.2625,0.9480999999999999,0.714],"@recorte:seren-meliz/PXL_20250706_201948959.MP.jpg":[0,0.1899,1,0.7497],"@recorte:seren-meliz/PXL_20250706_201939546.jpg":[0.0276,0.2833,0.9502,0.7156],"@recorte:seren-meliz/Seren Méliz 2.jpg":[0.0661,0.2503,0.9339,0.7034],"@orden:seren-meliz":["Seren Méliz 2.jpg","Seren Méliz.jpg","Seren Méliz 3.jpg","Seren Méliz 4.jpg","PXL_20250706_201939546.jpg","PXL_20250706_201948959.MP.jpg","PXL_20260403_223705024.jpg"],"@portada:seren-meliz":"Seren Méliz 2.jpg","@luz:samu-meliz/Samu Méliz 1.jpg":[43,0,0,24],"@orden:samu-meliz":["Samu Méliz 1.jpg","Samu Méliz 2.jpg","Samu Méliz 3.jpg"],"@recorte:nat/Nat.jpg":[0.0021,0.2606,0.886,0.6645],"@luz:nat/Nat.jpg":[25,0,0,0],"@recorte:patri/Patri.jpg":[0.1533,0.331,0.7102,0.3995],"@recorte:fabiola/Fabiola.jpg":[0.0506,0.2967,0.8784,0.7027],"@recorte:tio-alberto-alcazar/tio-alberto-alcazar-foto1.webp":[0.2106,0.278,0.7265,0.5453],"@recorte:tio-alberto-alcazar/tio-alberto-alcazar-foto2.webp":[0.2895,0.2611,0.5541,0.7389],"@orden:tio-alberto-alcazar":["tio-alberto-alcazar-foto1.webp","tio-alberto-alcazar-foto2.webp","IMG-20250625-WA0018.jpg","IMG-20230611-WA0021.jpg","IMG-20241109-WA0053.jpg","tio-alberto-alcazar-foto3.webp"],"@recorte:mandy/mandy-foto1.webp":[0.0704,0.1941,0.9296,0.5234],"@recorte:mandy/mandy-foto2.webp":[0.1545,0.1971,0.8455,0.476],"@recorte:mandy/mandy-foto3.webp":[0.0556,0.1183,0.8681,0.8681],"@recorte:mandy/mandy-foto4.webp":[0.1629,0.1786,0.5533,0.5535],"@orden:mandy":["mandy-foto4.webp","mandy-foto1.webp","mandy-foto2.webp","mandy-foto3.webp"],"@portada:mandy":"mandy-foto4.webp","@recorte:tio-rober/IMG_20240428_165616.jpg":[0.1155,0.3509,0.8659,0.6491],"@recorte:tio-rober/PXL_20250404_193145892.jpg":[0,0.2619,0.7018,0.5286],"@recorte:tio-rober/PXL_20251017_190856833.jpg":[0.1337,0.3898,0.5044,0.3799],"@recorte:tio-rober/PXL_20251122_151146841.jpg":[0,0.1538,0.9666,0.544],"@recorte:tio-rober/PXL_20251122_153327682.jpg":[0,0.2266,0.7627,0.4293],"@recorte:tio-rober/PXL_20260425_183155709.jpg":[0.0813,0.2205,0.9187,0.6919],"@fuera:tio-rober/PXL_20260908_174541718.jpg":1,"@orden:tio-rober":["IMG_20240428_165616.jpg","PXL_20250404_193145892.jpg","PXL_20251017_190856833.jpg","PXL_20251122_151146841.jpg","PXL_20251122_153327682.jpg","PXL_20260425_183155709.jpg"],"@portada:tio-rober":"IMG_20240428_165616.jpg","@recorte:travis/travis-foto1.webp":[0,0.2494,1,0.75],"@recorte:fede-villamagna/fede-villamagna-foto1.webp":[0.5446,0.1613,0.1846,0.3269],"@orden:fede-villamagna":["fede-selfie-invierno.webp","fede-villamagna-foto1.webp","Fede Villamagna.jpg","fede-noche.webp","grupo-helados.webp"],"@portada:fede-villamagna":"fede-selfie-invierno.webp","@recorte:carfer/carfer-foto1.webp":[0.0921,0.1247,0.7898,0.5926],"@recorte:carfer/carfer-foto2.webp":[0.002,0.2112,0.912,0.5134],"@recorte:carfer/carfer-foto3.webp":[0.0112,0.2183,0.9489,0.5342],"@recorte:cris/cris-karaoke.webp":[0.1353,0.2095,0.7883,0.7883],"@recorte:cris/Cris.jpg":[0.0244,0.2077,0.9733,0.73],"@recorte:rosi-y-miguel/rosi-y-miguel-foto1.webp":[0.1149,0.195,0.8348,0.6281],"@luz:rosi-y-miguel/rosi-y-miguel-foto1.webp":[14,0,0,0],"@recorte:marc/marc-foto1.webp":[0.1976,0.4893,0.5688,0.428],"@recorte:andrei/Andrei 4.jpg":[0,0.2132,1,0.7497],"@orden:yinna":["Yinna e Indi abrazo.jpg","Yinna.jpg","Yinna 2.jpg","Yinna 3.jpg","Yinna e Indi de pequeñas.jpg","Yinna y Noah.jpeg"],"@portada:yinna":"Yinna e Indi abrazo.jpg","@recorte:fabiola/fabiola-foto1.webp":[0.0679,0.007,0.5102,0.9079],"@recorte:celia-alaman/Celia Alamán.jpg":[0.4429,0.1819,0.4542,0.8069],"@recorte:victoria-baldominos/Victoria Baldominos 2.jpg":[0.0209,0.2005,0.7995,0.7995],"@recorte:victoria-baldominos/Victoria Baldominos.jpg":[0.049,0.2634,0.8701,0.6547],"@recorte:victoria-baldominos/Victoria Baldominos 3.jpg":[0,0.2003,0.9992,0.5625],"@orden:victoria-baldominos":["Victoria Baldominos 2.jpg","Victoria Baldominos.jpg","Victoria Baldominos 3.jpg"],"@portada:victoria-baldominos":"Victoria Baldominos 2.jpg","@recorte:gilberto/Gilberto.jpg":[0.0349,0,0.9091,0.9091],"@recorte:monica-vicoco/Mònica Vicoco.jpg":[0.0744,0.14,0.86,0.86],"@recorte:monica-vicoco/Mònica Vicoco 2.jpg":[0.0937,0.1527,0.7081,0.7081],"@recorte:monica-vicoco/Mònica Vicoco 3.jpg":[0.0429,0.3065,0.9243,0.6935],"@luz:naza/IMG_20231001_210817.jpg":[17,0,0,0],"@orden:naza":["IMG_20231001_210817.jpg","PXL_20250319_195430311.jpg","20200423_171403.jpg","IMG_20241224_203412.jpg","PXL_20250428_171514308.MP.jpg","PXL_20260106_193242279.jpg","PXL_20260415_184654728.jpg"],"@fuera:monica-baldominos/IMG_20240908_205528.jpg":1,"@orden:monica-baldominos":["IMG_20240908_204634.jpg","PXL_20260403_223824890.jpg","PXL_20260811_171506249.jpg","IMG_20240908_205520.jpg","PXL_20250919_201938774.jpg","PXL_20260725_212617790.jpg","PXL_20260811_173836856.jpg"],"@fuera:monica-baldominos/PXL_20250521_223812117.jpg":1,"@recorte:monica-baldominos/PXL_20260811_173836856.jpg":[0.091,0.1165,0.8302,0.8302],"@recorte:ale-thompson/Ale Thompson 2.jpg":[0.2091,0.2704,0.5116,0.6809],"@recorte:ale-thompson/Ale Thompson.jpg":[0.0496,0.0826,0.9052,0.9052],"@luz:ale-thompson/Ale Thompson.jpg":[21,0,0,0],"@recorte:ale-thompson/Ale Thompson 3.jpg":[0.0673,0.083,0.8994,0.8994],"@recorte:prima-candela/PXL_20250420_175429711.MP.jpg":[0.119,0.1391,0.881,0.6635],"@recorte:prima-candela/PXL_20250420_162205604.MP.jpg":[0,0.183,1,0.7531],"@recorte:prima-candela/PXL_20250420_162204569.MP.jpg":[0,0.1012,1,0.7531],"@recorte:prima-candela/PXL_20250420_181455629.jpg":[0.2043,0.4068,0.5458,0.4111],"@recorte:prima-candela/PXL_20250420_182202383.MP.jpg":[0.1872,0,0.7505,1],"@fuera:prima-candela/PXL_20250420_205533849.jpg":1,"@orden:prima-candela":["PXL_20250420_162204569.MP.jpg","PXL_20250420_162205604.MP.jpg","PXL_20250420_175429711.MP.jpg","PXL_20250420_181455629.jpg","PXL_20250420_182202383.MP.jpg","PXL_20251231_230134656.jpg"],"@portada:prima-candela":"PXL_20250420_162204569.MP.jpg","@fuera:prima-candela/PXL_20251122_144941280.jpg":1,"@fuera:prima-candela/PXL_20250420_205535277.jpg":1,"@luz:bastet/Jana y bastet.jpg":[31,0,0,0],"@recorte:juan/juan-01.webp":[0,0.3644,0.9363,0.5271],"@recorte:juan/juan-02.webp":[0.0788,0.2589,0.7037,0.5295],"@recorte:juan/juan-03.webp":[0.0693,0.0037,0.7622,0.7622],"@recorte:juan/juan-04.webp":[0.0291,0.2655,0.9709,0.7284],"@recorte:juan/juan-05.webp":[0,0.3002,0.9327,0.6998],"@recorte:juan/juan-06.webp":[0,0.2321,0.8952,0.504],"@recorte:juan/juan-07.webp":[0.0203,0.1365,0.9797,0.735],"@recorte:juan/juan-09.webp":[0,0,1,1],"@recorte:juan/juan-10.webp":[0.0085,0.2888,0.8887,0.5003],"@recorte:juan/juan-12.webp":[0.1373,0.2686,0.8117,0.457],"@recorte:juan/juan-13.webp":[0,0.4132,1,0.563],"@recorte:juan/juan-14.webp":[0.0043,0.3282,0.7591,0.5712],"@recorte:juan/juan-barcelona.webp":[0.1628,0.1391,0.6595,0.6595],"@recorte:juan/juan-fresas.webp":[0.1723,0,0.7529,1],"@recorte:juan/juan-rosas.webp":[0.0003,0.0005,0.9995,0.9995],"@recorte:juan/juan-mirador.webp":[0.3958,0.3113,0.6042,0.4546],"@recorte:juan/juan-espejo.webp":[0.0098,0.3293,0.6266,0.4715],"@recorte:juan/juan-lago.webp":[0.2893,0.4282,0.4306,0.5718],"@orden:eli":["eli-abrazo.webp","PXL_20250124_200504721.jpg","IMG-20230201-WA0000.jpg","IMG_20220831_230235.jpg","IMG_20231001_150421.jpg","PXL_20250125_105521486.jpg","PXL_20250203_211723838.jpg","PXL_20251031_211311608.jpg"],"@recorte:eli/eli-abrazo.webp":[0.0613,0.3267,0.8948,0.6733],"@recorte:lazar-bukumirovic/lazar-indira.webp":[0.0737,0.2753,0.448,0.5966],"@orden:lazar-bukumirovic":["lazar-indira.webp","Lazar Bukumirovic.jpg"],"@luz:abuela-claudia/PXL_20260403_193651757.jpg":[68,0,0,57],"@recorte:luis-cea/Luis Cea.jpg":[0.1258,0.2832,0.7966,0.6],"@recorte:una/Una 1.jpg":[0.2618,0.3389,0.5055,0.3807],"@luz:lucia/PXL_20261119_190510110.jpg":[39,26,0,30],"@recorte:mari-carmen-madrina/PXL_20250920_200102073.jpg":[0.1648,0.1501,0.8002,0.8002],"@luz:mari-carmen-madrina/PXL_20250920_200102073.jpg":[51,0,0,16],"@luz:nilo/nilo-portal.webp":[50,0,0,18],"@recorte:prima-maria/PXL_20261128_213437801.jpg":[0.3442,0.3169,0.4523,0.2546],"@recorte:prima-maria/maria-tiara.webp":[0.1251,0.1978,0.8239,0.6182],"@recorte:prima-maria/maria-abrazo.webp":[0.139,0.2758,0.7209,0.7209],"@recorte:prima-maria/maria-sofa.webp":[0.0001,0.2646,0.8646,0.6506],"@luz:prima-maria/maria-sofa.webp":[30,0,0,32],"@recorte:prima-maria/maria-fresas.webp":[0.1964,0.2303,0.7606,0.5723],"@recorte:prima-maria/maria-vela.webp":[0,0.215,0.986,0.7398],"@recorte:prima-maria/maria-plancha.webp":[0,0.2197,1,0.7503],"@recorte:prima-maria/maria-fiesta-jardin.webp":[0,0.2469,1,0.7525],"@luz:prima-maria/IMG_20240225_194330.jpg":[53,0,0,0],"@recorte:yenny/Yenny.jpg":[0,0.2134,1,0.75],"@recorte:jacobo-baldominos/PXL_20251221_000428454.jpg":[0,0.1632,1,0.7505],"@recorte:juan-bruno/juan-bruno-atardecer.webp":[0,0.3612,0.6022,0.4534],"@luz:juan-bruno/juan-bruno-atardecer.webp":[53,24,0,10],"@recorte:fede-villamagna/fede-selfie-invierno.webp":[0.2645,0.0862,0.6854,0.9138],"@recorte:yayo-vicente/vicente-paseo.webp":[0.182,0.3248,0.5846,0.4399],"@orden:yayo-vicente":["PXL_20250625_212841077.jpg","vicente-paseo.webp","PXL_20250405_092234237.jpg"],"@recorte:kat/Kat 1.jpg":[0.1505,0.2285,0.7796,0.4383],"@recorte:abuela-claudia/PXL_20260403_193651757.jpg":[0.14,0.3594,0.7083,0.5335],"@recorte:moni/PXL_20261128_194149555.jpg":[0,0,1,1],"@recorte:nilo/nilo-abrazo.webp":[0.0354,0.2502,0.8353,0.4702],"@orden:nilo":["nilo-abrazo.webp","WhatsApp Image 2026-11-29 at 14.09.11.jpeg","WhatsApp Image 2026-10-07 at 22.27.37.jpeg","WhatsApp Image 2026-12-10 at 21.34.17.jpeg","nilo-en-brazos.webp","nilo-portal.webp"],"@recorte:david-lorenzo/PXL_20250206_190950571.MP~3.jpg":[0.1108,0.11,0.7266,0.5472],"@luz:mari-carmen-escribano/PXL_20250211_140441936.MP.jpg":[31,0,0,20],"@recorte:yayo-vicente/PXL_20250625_212841077.jpg":[0.1103,0.3834,0.257,0.1935],"@recorte:sandro/Sandro 1.jpg":[0.0992,0.3311,0.8783,0.4938],"@recorte:abuelo-enrique/enrique-cecilia-portada.jpg":[0.0688,0,0.9077,0.9077],"@recorte:jacobo-baldominos/PXL_20251221_000451413.jpg":[0,0.2982,0.6381,0.4788],"@recorte:emi/emi-indira.webp":[0.0763,0.114,0.8697,0.8697],"@recorte:briandita/briandita-foto1.webp":[0.2327,0.3106,0.5206,0.3918],"@luz:briandita/briandita-foto1.webp":[25,0,0,0],"@recorte:briandita/IMG_20240225_194330.jpg":[0.1716,0.334,0.666,0.6659999999999999],"@luz:briandita/IMG_20240225_194330.jpg":[53,0,0,0],"@orden:briandita":["briandita-foto1.webp","PXL_20250919_201938774.jpg","Briandita.jpg","IMG_20240225_194330.jpg"],"@recorte:andrei/Andrei 2.jpg":[0.0932,0.2633,0.6767,0.5097],"@luz:andrei/Andrei 2.jpg":[15,0,0,0]};
  var store = Object.assign({}, publicados);
  var claveBase = 'recortes-indi-base-247';
  var baseLocal = {};
  function ajustesLocales() {
    try { return JSON.parse(localStorage.getItem(CLAVE) || '{}'); } catch (e) { return {}; }
  }
  try {
    var copiaBase = localStorage.getItem(claveBase);
    baseLocal = copiaBase === null ? ajustesLocales() : JSON.parse(copiaBase);
    if (copiaBase === null) localStorage.setItem(claveBase, JSON.stringify(baseLocal));
  } catch (e) {}
  store = Object.assign({}, publicados, ajustesLocales());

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
      store=Object.assign({},publicados,siguiente);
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
    var locales = ajustesLocales();
    var cambios = {};
    Object.keys(locales).forEach(function (clave) {
      var actual = JSON.stringify(locales[clave]);
      if (actual !== JSON.stringify(baseLocal[clave]) && actual !== JSON.stringify(publicados[clave])) {
        cambios[clave] = locales[clave];
      }
    });
    if (!Object.keys(cambios).length) {
      aviso('Todavía no hay cambios nuevos para copiar.');
      return;
    }
    var txt = JSON.stringify(cambios);
    var ok = function () { aviso('Cambios nuevos copiados al portapapeles.'); };
    var mal = function () { aviso('Copia los cambios nuevos.', txt); };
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
    store=Object.assign({},publicados,ajustesLocales());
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
        <button class="port"></button><button class="del"></button><button class="exportar">Copiar cambios nuevos</button>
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

/* El valle de Indi. Ilustraciones vectoriales, sin peticiones externas. */
(function pergamino(){
  const carta=document.querySelector('#carta'), hoja=carta?.querySelector('.hoja');
  const audio=document.getElementById('aud');
  if((!hoja&&!audio)||carta?.classList.contains('valle'))return;
  const tinta='#503921', oro='#e1aa46', miel='#b1772e', pino='#38564b';
  let semilla=43;
  function azar(){semilla=(semilla*16807)%2147483647;return semilla/2147483647;}
  function serie(n,fn){return Array.from({length:n},(_,i)=>fn(i)).join('');}
  const path=(d,f='none',s=tinta,w=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const punto=(x,y,r,f,s='none',w=.7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const grupo=(x,y,a,k,g)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${g}</g>`;
  const reflejo=g=>`<g transform="translate(400 0) scale(-1 1)">${g}</g>`;
  const ambos=g=>g+reflejo(g);
  const estrella=(x,y,k)=>grupo(x,y,6,k,path('M0-8Q.9-.9 6 0Q1 .5 0 8Q-.8 1-6 0Q-1-1 0-8Z','#f4bd52','#85541d',.8));
  const hojaVerde=(x,y,a,k,f)=>grupo(x,y,a,k,
    path('M0 0C-6-4-7-10 1-18C.6-13 9-7 0 0Z',f,tinta,1.05)+path('M0 1Q-1-7 .6-14M-.4-5L2-9M-.6-8L-3-11','none','#f8e6ae',.75));
  function rama(){
    return path('M179 54C148 39 116 66 84 46S44 33 23 48M120 54Q104 55 95 65T80 67Q76 60 83 61Q86 62 84 65M84 46Q73 35 71 24M56 35Q37 34 31 25Q29 19 34 19Q40 20 36 24','none',tinta,1.45)
    +[[34,41,-71,.9],[42,37,-35,.82],[51,36,19,.78],[61,37,-7,1],[72,31,-44,.79],[73,31,16,1.12],[77,42,128,.87],[89,48,-18,.83],[96,50,12,.63],[103,53,134,.8],[109,54,30,.8],[126,52,-3,.74],[139,50,48,.65],[155,49,131,.58],[46,37,-137,.73],[62,38,151,.84],[30,44,-127,.9],[26,47,-88,.7]].map(([x,y,a,k],i)=>hojaVerde(x,y,a,k,[pino,'#839257','#577660','#b89448'][i%4])).join('')
    +[[47,29],[52,27],[56,30],[82,32],[86,27],[90,31],[118,45],[122,42],[147,56]].map(([x,y])=>punto(x,y,2.4,'#a5442c',tinta)+punto(x-.6,y-.8,.75,'#ffe7ab')).join('')
    +path('M46 40Q29 59 44 66Q52 69 51 60Q50 56 46 58M37 49V71M37 85V90','none',miel,.9)+estrella(37,78,.95)+punto(37,92,1.7,oro,tinta)
    +estrella(63,61,.64)+estrella(102,34,.78)+estrella(137,65,.56)+estrella(21,27,.56);
  }
  function papel(){
    const borde=path('M36 13Q71 10 119 14T209 14Q267 10 315 13L365 12C357 16 357 29 364 34Q323 37 276 34T165 36Q95 32 36 36Z','url(#rollo)',tinta,1.6)
      +path('M43 32Q84 29 136 32T230 31M275 31Q322 33 358 30M44 16Q80 13 113 17M191 18Q248 12 300 16','none','#925623',.85)
      +path('M44 20Q75 16 143 21M221 19Q279 15 350 19','none','#fff6cf',1.9)
      +serie(54,()=>{let x=39+azar()*320;return path('M'+x+' '+(28+azar()*4)+'l2 -'+(1+azar()*3),'none','#936031',.42);});
    const extremo=path('M39 12C26 9 23 36 36 36C46 36 47 17 39 17C32 16 31 30 37 30C41 30 41 22 38 22Q36 22 37 25','#f1ce89',tinta,1.5)
      +path('M31 17Q26 26 33 33','none','#fff6da',1.7)+path('M46 12Q39 23 46 35L51 35Q46 23 52 12Z','#b58c40',tinta,1)
      +path('M49 13Q44 21 47 29','none','#ffe5a0',1.2);
    return borde+ambos(extremo);
  }
  function cabecera(){
    let luna=path('M204 33A15 15 0 1 0 216 55C202 60 193 42 204 33Z','#f4c656','#7c4a24',1.3)+path('M198 37Q188 48 199 58','none','#fff4ba',1.7)
      +estrella(210,42,.86)+punto(201,66,2.2,oro,tinta)
      +ambos(path('M177 52C158 41 154 30 170 24C182 20 187 35 179 36Q171 37 173 31M185 59Q173 65 159 61','none','#895825',1)
        +estrella(161,35,.77)+estrella(180,63,.52)+punto(187,32,1.2,miel));
    return ambos(rama())+luna+serie(32,()=>punto(72+azar()*256,27+azar()*41,azar()*.95+.25,'#b0803c'));
  }
  function abeto(x,y,k){
    return grupo(x,y,azar()*6-3,k,path('M-1 0L0-33L2 0Z',tinta)+path('M0-42Q-3-30-7-26L-3-27Q-7-20-10-17L-5-18L-12-8L-6-10L-12-4Q0 0 12-5L6-11L11-9L5-19L9-17L3-27L6-25Q1-36 0-42Z',azar()>.5?pino:'#627050',tinta,.95)+path('M0-34L0-5M-1-22L-4-19M0-15L5-11M0-12L-6-7','none','#e2c47a',.84));
  }
  function casita(x,y,k){
    return grupo(x,y,-3,k,path('M0 0L-1-17L12-28L25-15L25 1Z','#fce0a4')+path('M17-25L17-33L22-33L22-21','#995332')
      +path('M-5-14Q6-19 12-36Q17-23 30-13L24-13Q16-18 12-26Q5-15-5-14Z','#a04a2d',tinta,1.3)
      +path('M4 0V-8A4 4 0 0 1 12-8V0Z',pino)+punto(19,-8,3.8,'#ffb631',tinta,1.2)+path('M16-8H22M19-11V-5M17-35C7-41 28-43 18-51','none',miel,.8));
  }
  function pie(){
    const fondo=punto(202,37,18,'#f3c468','#ac7528',.8)+serie(21,i=>grupo(202,37,i*16,1,path('M0-21v-'+(i%2?3:6),'none',miel,.8)))
      +path('M68 62L102 41L117 48L149 20L178 46L197 39L213 48L252 16L279 42L294 36L333 63Z','#b1b396','#756347')
      +path('M128 39L149 20L169 38L153 31L151 37L144 30ZM225 38L252 16L271 35L254 27L250 35L245 28Z','#fff2cb','#887350',.8)
      +serie(11,i=>path('M'+(151+i*2)+' '+(34+i*1.1)+'l7 10M'+(253+i*2)+' '+(32+i*.92)+'l8 13','none','#72684f',.55))
      +path('M33 78Q100 30 187 52T363 55V83H33Z','#97a265')
      +path('M34 67Q98 46 167 66Q262 17 365 71V86H34Z','#71834e')
      +path('M36 72Q103 45 191 68T362 59V87H36Z','#acb669')
      +path('M203 52Q157 61 203 65T199 86H239Q258 70 206 63Q166 60 203 52','#f9dc91','#86582c',.85)
      +path('M101 26q6-3 10 2q3-6 9-6M278 15q5-2 7 2q4-6 8-5M301 25q4-2 6 1q2-4 6-4','none',tinta,1.15);
    const bosque=ambos(abeto(61,74,1.21)+abeto(81,66,.84)+abeto(45,76,.8)+abeto(94,71,.52)
      +hojaVerde(39,77,-48,1.45,pino)+hojaVerde(41,76,15,1.42,'#879349')+hojaVerde(30,81,-69,.97,'#64754b')+estrella(23,54,.43)+estrella(38,39,.63)+estrella(76,20,.7));
    return fondo+casita(121,64,.78)+casita(141,66,.56)+abeto(165,64,.6)+abeto(245,60,.75)+abeto(269,63,.6)+casita(280,63,.66)+bosque
      +serie(42,i=>{let x=i<21?53+azar()*125:239+azar()*110;return punto(x,68+azar()*10,azar()*1.25+.4,i%4?'#ffe3a2':'#aa4524');})
      ;
  }
  function lacre(){
    const cinta=path('M181 3Q196 0 217 3L218 83L200 72L181 86Z','#31554b',tinta,1.7)
      +path('M185 6L185 78L199 68L214 76V6','none','#edc46f',1.3);
    return cinta+grupo(200,40,-9,1,
      path('M-25-3Q-27-12-19-16C-17-25-10-21-5-25Q1-29 10-24Q24-24 23-11Q31-3 25 6Q26 20 13 22Q4 29-8 25Q-22 26-23 13Q-30 6-25-3Z','url(#cera)','#61291d',1.6)+punto(0,0,20,'#d9563d','#f29464',1.3)+punto(0,0,17,'none','#692323',1.2)
      +grupo(0,0,9,1,
        path('M-9-8L-10-15L-5-11Q-2-12 1-11L6-15L5-8Q8-3 2 0C3 3 8 4 7 11Q5 14-9 12Q-10 11-7 10Q-9 6-5 0Q-11-2-9-8Z','#151418','#151418',.8)
        +path('M4 11C16 12 16 0 12-1Q9-2 9 2','none','#151418',2.45)
        +path('M-8-4L-13-5M-8-3L-13-2M4-4L9-6M4-3L9-3','none','#151418',.78)
        +estrella(11,-9,.45)+punto(-12,5,1.1,'#ffdb85')));
  }
  function dibujo(alto,contenido){
    return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="${alto}" viewBox="0 0 400 ${alto}" stroke-linejoin="round" stroke-linecap="round">
      <defs><linearGradient id="rollo" x2="0" y2="1"><stop stop-color="#b4793c"/><stop offset=".25" stop-color="#ffe8ac"/><stop offset=".48" stop-color="#f9dda1"/><stop offset=".82" stop-color="#d69e58"/><stop offset="1" stop-color="#92542e"/></linearGradient>
      <radialGradient id="cera" cx=".28" cy=".2" r=".82"><stop stop-color="#ef8863"/><stop offset=".58" stop-color="#bb3f2a"/><stop offset="1" stop-color="#76201e"/></radialGradient></defs>
      ${contenido}</svg>`.replace(/(\d+\.\d{2})\d+/g,'$1');
  }
  const url=svg=>'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
  function instalarVoz(audio) {
    if(!audio||audio.dataset.valle)return;
    const dorado='#f9d998', oscuro='#243f36';
    const tallo=path('M14 39Q34 7 73 16C97 21 112 8 136 14Q146 16 153 26M30 22Q20 9 10 16Q6 23 14 23Q19 22 17 18M108 15Q115 27 125 23Q128 19 124 18','none','#695025',1.45)
      +[[15,39,-75,.82],[21,31,-43,1],[32,22,148,.94],[38,20,-28,.96],[48,15,34,.76],[55,15,147,.82],[68,16,53,.88],[79,17,121,.67],[95,16,30,.81],[112,13,72,.72],[136,14,140,.67]].map(([x,y,a,k],i)=>hojaVerde(x,y,a,k,[pino,'#82905c','#a37439'][i%3])).join('')
      +[[39,25],[44,23],[44,29],[88,12],[93,9],[91,16]].map(([x,y])=>punto(x,y,2.4,'#af4430',tinta)+punto(x-.6,y-.8,.75,'#ffe9b2')).join('')
      +estrella(145,32,.65)+estrella(67,30,.43)+estrella(12,65,.66);
    const marco=dibujo(142,
      path('M17 33Q20 24 43 23Q102 19 135 22C165 25 165 6 200 6C233 6 237 25 265 22Q330 19 359 23Q380 22 383 35Q387 73 382 108Q365 109 362 124Q276 128 224 125Q200 139 176 125Q110 127 38 124Q35 109 18 108Q15 72 17 33Z','url(#vitela)',tinta,1.65)
      +ambos(path('M22 37Q37 22 63 26L139 26Q157 28 171 18M22 44Q20 79 23 103Q36 105 42 119Q108 121 179 120L193 126','none','#ab7737',1)
        +path('M24 89Q26 95 33 90T39 88Q41 93 37 93M32 91Q26 78 23 85','none','#977036',.9)
        +path('M26 101Q21 124 49 126Q41 110 26 101Z',pino,tinta,.95)
        +path('M26 102Q32 117 44 123','none',dorado,.9)
        +hojaVerde(34,116,-95,.86,'#849453')+hojaVerde(41,121,22,.58,'#b58238')
        +tallo+estrella(183,125,.53))
      +punto(200,127,3,oro,tinta)+punto(200,127,1.1,'#fffada'))
      .replace('<defs>','<defs><radialGradient id="vitela" r=".65"><stop stop-color="#fff9df"/><stop offset=".7" stop-color="#fbe8b6"/><stop offset="1" stop-color="#dfae68"/></radialGradient>');
    const medalla=punto(40,40,36,'#a87534',tinta,1.6)+punto(40,39,34,'#f1cc7d',tinta,1)
      +punto(40,39,30.5,oscuro,tinta,1)+punto(40,39,27.7,'none','#d5ac61',1)
      +serie(20,i=>grupo(40,39,i*18,1,punto(0,-32,1,'#82542e')))
      +ambosMedalla()+path('M33 25Q32 24 32 27L32 51Q32 54 35 52L54 40Q56 39 54 37Z',dorado,'#f8eaca',1);
    function ambosMedalla(){return estrella(40,17,.47)+estrella(40,61,.47);}
    const svg=(n,body)=>`<svg viewBox="0 0 ${n} ${n}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
    const pausa=medalla.slice(0,medalla.lastIndexOf('<path'))+path('M32 29H37V49H32ZM43 29H48V49H43Z',dorado,'#ffecc5',1);
    const salto=dir=>svg(40,`<g transform="${dir<0?'translate(40 0) scale(-1 1)':'translate(0 0)'}">${path('M28 10A14 14 0 1 0 34 22M20 10H29L26 2','none',oscuro,2.2)}</g><text x="20" y="26" text-anchor="middle" fill="${oscuro}" font-size="15" font-weight="bold" font-family="Georgia,serif">10</text>`);
    const altavoz=muted=>svg(32,path('M3 13H9L16 7V25L9 19H3Z',oscuro,oscuro,1.3)+path(muted?'M21 12L28 20M28 12L21 20':'M20 12Q24 16 20 20M24 8Q32 16 24 24','none',oscuro,2.2));
    const boton=(cl,t,icono)=>`<button type="button" class="${cl}" aria-label="${t}" title="${t}">${icono}</button>`;
    const caja=document.createElement('div');
    caja.className='voz-valle';caja.setAttribute('role','group');caja.setAttribute('aria-label','Reproductor de la dedicatoria');
    caja.innerHTML=`<div class="voz-botones">
      ${boton('silencio','Silenciar',altavoz(false))}
      ${boton('menos','Retroceder 10 segundos',salto(-1))}
      ${boton('tocar','Reproducir',svg(80,medalla))}
      ${boton('mas','Adelantar 10 segundos',salto(1))}
      ${boton('ritmo','Cambiar velocidad','1×')}
    </div><div class="voz-tiempo"><span>0:00</span><input type="range" min="0" max="1" step="0.01" value="0" aria-label="Posición de la grabación" disabled><span>–:––</span></div>`;
    const css=document.createElement('style');
    css.textContent=`
      .voz-valle{position:relative;width:100%;margin:12px auto 4px;aspect-ratio:400/142;min-height:117px;background:${url(marco)} center/100% 100% no-repeat;filter:drop-shadow(0 3px 3px #60321621);font-family:Georgia,serif;color:#273d32}
      .voz-botones,.voz-tiempo{display:flex;align-items:center;position:absolute;justify-content:space-between}
      .voz-botones{inset:10% 8.5% 40%}
      .voz-valle button{border:0;background:transparent;color:inherit;padding:0;display:grid;place-items:center;min-height:44px;min-width:44px;width:15%;border-radius:50%;font:700 16px Georgia,serif;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
      .voz-valle button:active{transform:scale(.94)}
      .voz-valle button:focus-visible,.voz-valle input:focus-visible{outline:2px solid #954119;outline-offset:1px}
      .voz-valle button svg{width:72%;display:block;max-width:35px}
      .voz-valle button.silencio svg{width:57%;max-width:27px}
      .voz-valle button.tocar{width:24%;filter:drop-shadow(0 2px 1px #5d391c50)}
      .voz-valle button.tocar svg{width:100%;max-width:79px}
      .voz-tiempo{inset:57% 12.5% 11%;gap:7px;font-size:13px;font-weight:bold;font-variant-numeric:tabular-nums}
      .voz-tiempo span{min-width:2.25em;white-space:nowrap}
      .voz-tiempo input{height:36px;width:100%;min-width:0;margin:0;cursor:pointer;appearance:none;-webkit-appearance:none;background:transparent;touch-action:pan-y;--avance:0%}
      .voz-tiempo input::-webkit-slider-runnable-track{height:5px;border-radius:8px;box-shadow:inset 0 0 0 1px #78582b80;background:linear-gradient(to right,#365b45 var(--avance),#dabb80 var(--avance))}
      .voz-tiempo input::-moz-range-track{height:5px;border-radius:8px;background:linear-gradient(to right,#365b45 var(--avance),#dabb80 var(--avance))}
      .voz-tiempo input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:15px;height:15px;margin-top:-5px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#fff5b4,#de9c39 55%,#8d4a20);border:1.5px solid #5f381f;box-shadow:0 1px 2px #40230d66}
      .voz-tiempo input::-moz-range-thumb{width:14px;height:14px;border:1px solid #623a17;border-radius:50%;background:#dfa73d}
      .voz-valle[hidden]{display:none}
    `;
    const el=sel=>caja.querySelector(sel),play=el('.tocar'),mute=el('.silencio'),rate=el('.ritmo'),barra=el('input');
    const [ahora,total]=caja.querySelectorAll('span');
    const tiempo=n=>Number.isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'–:––';
    function estado(){
      const parado=audio.paused||audio.ended;
      play.innerHTML=svg(80,parado?medalla:pausa);
      play.setAttribute('aria-label',play.title=parado?(audio.ended?'Volver a reproducir':'Reproducir'):'Pausar');
    }
    function volumen(){
      mute.innerHTML=altavoz(audio.muted);
      mute.setAttribute('aria-label',mute.title=audio.muted?'Activar sonido':'Silenciar');
    }
    function velocidad(){
      rate.textContent=String(audio.playbackRate).replace('.',',')+'×';
      rate.setAttribute('aria-label',rate.title='Cambiar velocidad. Actual: '+rate.textContent);
    }
    function pintarTiempo(){
      const d=audio.duration,t=audio.currentTime;
      const listo=Number.isFinite(d)&&d>0;
      barra.disabled=el('.menos').disabled=el('.mas').disabled=!listo;
      barra.max=listo?d:1;barra.value=t;
      barra.style.setProperty('--avance',(listo?100*t/d:0)+'%');
      ahora.textContent=tiempo(t);total.textContent=tiempo(d);
      barra.setAttribute('aria-valuetext',tiempo(t)+' de '+tiempo(d));
    }
    function alternativa(){
      caja.hidden=true;audio.controls=true;audio.hidden=false;
    }
    play.onclick=async()=>{if(!audio.paused&&!audio.ended){audio.pause();return;}
      try{if(audio.ended)audio.currentTime=0;await audio.play();}
      catch(e){if(e.name!=='AbortError')alternativa();}
    };
    mute.onclick=()=>{audio.muted=!audio.muted;volumen();};
    rate.onclick=()=>{const opciones=[1,1.25,1.5,2,.75];audio.playbackRate=opciones[(opciones.indexOf(audio.playbackRate)+1)%opciones.length];velocidad();};
    const ir=t=>{if(Number.isFinite(audio.duration))audio.currentTime=Math.max(0,Math.min(audio.duration,t));pintarTiempo();};
    el('.menos').onclick=()=>ir(audio.currentTime-10);
    el('.mas').onclick=()=>ir(audio.currentTime+10);
    barra.oninput=()=>ir(Number(barra.value));
    ['play','pause','ended','playing'].forEach(ev=>audio.addEventListener(ev,estado));
    ['loadedmetadata','timeupdate','durationchange','seeked','ended'].forEach(ev=>audio.addEventListener(ev,pintarTiempo));
    audio.addEventListener('volumechange',volumen);audio.addEventListener('ratechange',velocidad);
    audio.addEventListener('error',alternativa);
    pintarTiempo();estado();volumen();velocidad();
    document.head.append(css);audio.after(caja);audio.dataset.valle='1';
    if(audio.error)alternativa();else{audio.controls=false;audio.hidden=true;}
  }
  if(audio)instalarVoz(audio);
  if(!hoja)return;
  const cilindro=dibujo(42,papel());
  const luna=dibujo(96,cabecera()), valle=dibujo(114,pie()), sello=dibujo(92,lacre());
  const textura=`<svg xmlns="http://www.w3.org/2000/svg" width="168" height="168"><filter id="fibra"><feTurbulence type="fractalNoise" baseFrequency=".52" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#fibra)" opacity=".16"/></svg>`;
  const papelFondo='linear-gradient(90deg,#bd854599,transparent 4%,#fff5cf50 25%,transparent 90%,#aa69287a),radial-gradient(ellipse at center,#fffae6 20%,#fff2cd 69%,#efd195 100%)';
  const estilo=document.createElement('style');
  estilo.textContent=`
    #carta.valle {margin:20px -10px 38px;overflow-anchor:none;isolation:isolate;filter:drop-shadow(0 6px 5px #5a320f29);container-type:inline-size}
    .valle .rodillo,.valle .boton{background:none!important;box-shadow:none;border-radius:0;pointer-events:none}
    .valle .rodillo{height:auto;margin:0;width:100%;overflow:visible}
    .valle .rodillo.t{aspect-ratio:400/29}
    .valle .rodillo.b{aspect-ratio:400/29}
    .valle .rodillo::after,.valle .cinta,.valle .mariq{display:none}
    .valle .rodillo::before,.valle .hoja::before,.valle .hoja::after,.valle .boton::before{content:"";position:absolute;inset:auto 0;width:100%;height:auto;border-radius:0;box-shadow:none;background:center/100% 100% no-repeat;pointer-events:none}
    .valle .rodillo.t::before{top:0;aspect-ratio:400/42;background-image:${url(cilindro)}}
    .valle .rodillo.b::before{bottom:0;aspect-ratio:400/42;background-image:${url(cilindro)};transform:scaleY(-1)}
    .valle .desplegable,.valle .enrollado{margin:0 9%;background:${papelFondo};border-radius:0;box-shadow:inset 1px 0 #80562d,inset -1px 0 #80562d}

    #carta.valle .enrollado{display:none}
    #carta.valle .desplegable{height:5cqw;overflow:visible;clip-path:inset(-2.2cqw -11cqw)}
    #carta.valle .rodillo{z-index:8}
    #carta.valle .boton{z-index:9}
    #carta.valle:not(.ver) .hoja{visibility:hidden}
    #carta.valle.desenrollando .hoja{top:var(--desfase,0px)}
    #carta.valle .hoja img{transition:none}
    #carta.valle .desplegable::before,#carta.valle .desplegable::after{z-index:4}
    .valle .hoja{background:transparent;padding:16% 4.1% 25%;isolation:isolate}
    .valle .hoja::before{inset:0 2.2%;width:auto;border-left:1px solid #ab783c90;border-right:1px solid #ab783c90;outline:1px dotted #b77c354a;outline-offset:2px}
    .valle .hoja::after{inset:0;background:${url(textura)} repeat;mix-blend-mode:multiply;z-index:0}
    .valle .hoja a,.valle .hoja img{mix-blend-mode:normal}
    .valle .hoja img{transition:opacity .7s ease .6s}
    .valle .desplegable::before,.valle .desplegable::after{height:12px}
    .valle .boton{width:100%;height:auto;aspect-ratio:400/92;top:0;left:0;margin:0;opacity:1;transform-origin:50% 35%;filter:drop-shadow(0 3px 2px #4e291d59);transition:transform .7s ease .25s,opacity .45s ease .42s}
    .valle .boton::before{inset:0;background-image:${url(sello)}}

    #carta.valle.ver .boton{display:none}
    #carta.valle .boton{transition:opacity .28s ease,transform .28s ease}
    #carta.valle.soltar .boton{opacity:0;transform:translateY(12px) rotate(9deg)}
    .valle .ornamento{position:absolute;left:50%;width:100cqw;transform:translateX(-50%);pointer-events:none;background-size:100% 100%;z-index:2}
    .valle .ornamento.superior{top:-7.25cqw;aspect-ratio:400/96;background-image:${url(luna)}}
    .valle .ornamento.inferior{bottom:-7.25cqw;aspect-ratio:400/114;background-image:${url(valle)}}
    .valle .rodillo.b{transform-origin:top;z-index:6}
    @media(prefers-reduced-motion:reduce){.valle *,.valle *::before{animation:none!important;transition:none!important}}
  `;
  document.head.appendChild(estilo);
  for (const posicion of ['superior','inferior']) {
    const dibujo = document.createElement('i');
    dibujo.className = 'ornamento ' + posicion;
    dibujo.setAttribute('aria-hidden','true');
    hoja.append(dibujo);
  }
  carta.classList.add('valle');
  if(audio)carta.classList.add('con-voz');
})();

// El blanco del manuscrito deja ver el papel. Multiplicar conserva la tinta de color.
if (document.querySelector('.valle .hoja img')) {
  const estiloCarta = document.createElement('style');
  estiloCarta.textContent = `
    #carta.valle .hoja { isolation: auto; }
    #carta.valle .hoja a { mix-blend-mode: multiply; }
  `;
  document.head.append(estiloCarta);
}


(function permitirAbrirCarta() {
  const carta=document.querySelector('#carta.valle');
  const panel=carta?.querySelector('.desplegable'), hoja=panel?.querySelector('.hoja');
  if(!hoja)return;
  const audio=document.getElementById('aud');

  const css=document.createElement('style');
  css.textContent=`
    .abrir-pergamino{display:block;width:100%;margin:12px auto 0;padding:9px 0;min-height:48px;appearance:none;border:0;border-radius:0;box-shadow:none;background:none;color:#492009;font:small-caps 700 clamp(1.15rem,5.6vw,1.42rem)/1.22 Almendra,Georgia,serif;text-shadow:0 1px 3px #ffe2af;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}

    .abrir-pergamino:focus-visible{outline:2px solid #814021;outline-offset:2px}


    .abrir-pergamino,#carta.valle,#carta.valle *{-webkit-tap-highlight-color:transparent}
    #carta.valle.en-gesto,#carta.valle.en-gesto *,.abrir-pergamino{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-user-drag:none}
    #carta.valle:focus,.abrir-pergamino[aria-expanded=true]:focus{outline:none}
    #carta.valle.pulso{transform-origin:50% 38px;animation:latidoPapel 440ms ease-out}
    #carta.valle.pulso .boton::before{transform-origin:50% 40%;animation:latidoLacre 540ms ease-out}
    #carta.valle.pulso::after{content:"";position:absolute;pointer-events:none;z-index:10;left:50%;top:9.6cqw;width:13cqw;aspect-ratio:1;border:2px solid #ffdc7f;border-radius:50%;box-shadow:0 0 11px #ffb13c,inset 0 0 7px #ffdb86;opacity:0;animation:ondaLacre 560ms 75ms ease-out}
    @keyframes latidoPapel{0%,100%{transform:none}20%{transform:scale(.965,.92)}52%{transform:scale(1.015,1.05)}}
    @keyframes latidoLacre{0%,100%{transform:none}17%{transform:scale(.89)}48%{transform:scale(1.16) rotate(-4deg);filter:drop-shadow(0 2px 6px #f7a523)}76%{transform:scale(.985) rotate(1deg)}}
    @keyframes ondaLacre{0%{opacity:0;transform:translate(-50%,-50%) scale(.87)}18%{opacity:.9}100%{opacity:0;transform:translate(-50%,-50%) scale(2.35)}}
    #carta.valle.espera{cursor:pointer;touch-action:manipulation}
    #carta.valle.espera .boton::before{transform-origin:50% 40%;animation:invitar 3.6s ease-in-out infinite}
    @keyframes invitar{0%,55%,100%{transform:none}68%{transform:translateY(-3px) rotate(-2.2deg) scale(1.035)}82%{transform:translateY(-1px) rotate(1.6deg) scale(1.018)}}
    @media(prefers-reduced-motion:reduce){#carta.valle.espera .boton::before{animation:none}}

    .abrir-pergamino + #carta.valle{margin-top:5px}
    #carta.valle .boton{transition:none;transform:none}
    #carta.valle.en-gesto .boton{display:block}
    #carta.valle.en-gesto .desplegable{pointer-events:none}
    #carta.valle.en-gesto{touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none}
  `;
  document.head.append(css);
  const reducido=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sello=carta.querySelector('.boton');
  carta.classList.remove('ver');
  carta.classList.add('en-gesto');
  carta.hidden=false;
  panel.style.height='5cqw';
  panel.inert=true;
  hoja.querySelectorAll('img').forEach(im=>im.loading='eager');
  let boton,fin=false,animando=false;
  const limite=x=>Math.min(1,Math.max(0,x));
  const suave=x=>x*x*(3-2*x);
  function mostrar(p){
    const estado=limite(p);
    const levantar=suave(limite(estado/.28));
    if(sello){
      sello.style.opacity=1-suave(limite((estado-.14)/.14));
      if(!reducido)sello.style.transform='translate('+8*levantar+'px,'+(-15*levantar)+'px) rotate('+6*levantar+'deg) scale('+(1+.055*levantar)+')';
    }
    const avance=limite((estado-.28)/.72);
    carta.classList.toggle('ver',avance>0);
    carta.classList.toggle('desenrollando',avance>0);
    const alto=hoja.offsetHeight,cerrado=carta.clientWidth*.05;
    const visible=cerrado+(alto-cerrado)*avance;
    panel.style.height=visible+'px';
    hoja.style.setProperty('--desfase',(visible-alto)/2+'px');
    if(boton)boton.style.opacity=1-.86*avance;
  }
  function terminar(){
    fin=true;
    panel.inert=false;
    panel.style.height='auto';
    hoja.style.removeProperty('--desfase');
    carta.classList.add('ver');
    carta.classList.remove('desenrollando','en-gesto','pulso');
    if(boton){
      const enfocado=document.activeElement===boton && boton.matches(':focus-visible');
      boton.remove();
      if(enfocado){carta.tabIndex=-1;carta.focus({preventScroll:true})}
    }
  }
  function abrirCarta(){
    if(fin||animando)return;
    animando=true;
    carta.classList.remove('espera');
    if(!reducido)carta.classList.add('pulso');
    boton.setAttribute('aria-expanded','true');
    const duracion=reducido?0:2800;
    const inicio=performance.now();
    let seguir=!reducido;
    const detener=()=>seguir=false;
    const eventos=['wheel','touchstart','pointerdown','keydown'];
    eventos.forEach(ev=>window.addEventListener(ev,detener,{passive:true}));
    const y=window.scrollY;
    function paso(t){
      const x=duracion?limite((t-inicio)/duracion):1;
      mostrar(suave(x));
      if(seguir){
        const r=carta.getBoundingClientRect();
        const extra=Math.max(0,r.top+window.scrollY-y-Math.max(14,(innerHeight-r.height)/2));
        window.scrollTo(0,y+extra*suave(limite(x*2.5)));
      }
      if(x<1)return requestAnimationFrame(paso);
      eventos.forEach(ev=>window.removeEventListener(ev,detener));
      animando=false;
      terminar();
      if(seguir)carta.scrollIntoView({block:carta.offsetHeight>innerHeight?'start':'center',behavior:'smooth'});
    }
    requestAnimationFrame(paso);
  }
  boton=document.createElement('button');
  boton.type='button';
  boton.className='abrir-pergamino';
  boton.setAttribute('aria-controls',carta.id);
  boton.setAttribute('aria-expanded','false');
  boton.textContent='Pulsa para abrir la carta';
  carta.before(boton);
  carta.classList.add('espera');
  boton.addEventListener('click',abrirCarta);
  carta.addEventListener('click',abrirCarta,{once:true});
  if(audio)audio.addEventListener('ended',e=>e.stopImmediatePropagation(),true);
})();

;(()=>{
const c=document.querySelector('#c.carrusel');
if(!c||c.querySelectorAll('.slide').length<2)return;
// Keep native touch scrolling and snapping. Only wrap a swipe begun at an edge.
Object.assign(c.style,{overflowX:'auto',touchAction:'auto',overscrollBehaviorX:'contain',scrollSnapType:'x mandatory',userSelect:'none',webkitUserSelect:'none'});
c.tabIndex=0;
const count=()=>slides().length;
const index=()=>Math.max(0,Math.min(count()-1,Math.round(c.scrollLeft/c.clientWidth)));
const edge=()=>c.scrollLeft<=2?-1:c.scrollLeft>=c.scrollWidth-c.clientWidth-2?1:0;
const slides=()=>Array.from(c.children).filter(el=>el.classList.contains('slide'));
for(const slide of [slides()[0],slides().at(-1)]){
 slide.querySelectorAll('img').forEach(img=>img.loading='eager');
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let touch,mouse,transition,lastWheel=-Infinity;

function startWrap(direction){
 if(transition)return null;
 const photos=slides(),current=index(), width=c.clientWidth;
 const target=direction>0?0:photos.length-1;
 const layer=document.createElement('div');
 layer.setAttribute('aria-hidden','true');
 Object.assign(layer.style,{
  position:'absolute',top:'0',left:c.scrollLeft+'px',width:width+'px',
  height:'100%',overflow:'hidden',pointerEvents:'none',zIndex:'3'
 });
 const track=document.createElement('div');
 Object.assign(track.style,{position:'relative',width:'100%',height:'100%'});
 for(const [number,offset] of [[current,0],[target,direction*width]]){
  const original=photos[number],copy=original.cloneNode(true);
  Object.assign(copy.style,{position:'absolute',top:'0',left:offset+'px',width:'100%',height:'100%',boxSizing:'border-box'});
  copy.querySelectorAll('img').forEach(img=>img.loading='eager');
  const originals=original.querySelectorAll('canvas');
  copy.querySelectorAll('canvas').forEach((canvas,i)=>{
   const source=originals[i];
   canvas.width=source.width;
   canvas.height=source.height;
   if(source.width&&source.height)canvas.getContext('2d').drawImage(source,0,0);
  });
  track.append(copy);
 }
 const visibility=photos.map(photo=>photo.style.visibility);
 c.style.position='relative';
 layer.append(track);
 c.append(layer);
 photos.forEach(photo=>photo.style.visibility='hidden');
 transition={direction,target,current,width,track,layer,photos,visibility,distance:0};
 return transition;
}

function positionWrap(wrap,distance){
 wrap.distance=Math.min(wrap.width,Math.max(0,distance));
 wrap.track.style.transform='translate3d('+(-wrap.direction*wrap.distance)+'px,0,0)';
}

function finishWrap(wrap,advance){
 const complete=()=>{
  c.scrollTo({left:(advance?wrap.target:wrap.current)*c.clientWidth,behavior:'instant'});
  wrap.layer.remove();
  wrap.photos.forEach((photo,i)=>photo.style.visibility=wrap.visibility[i]);
  transition=null;
 };
 const destination=advance?wrap.width:0;
 if(reducedMotion.matches||!wrap.track.animate){complete();return}
 try {
  const animation=wrap.track.animate([
   {transform:wrap.track.style.transform||'translate3d(0,0,0)'},
   {transform:'translate3d('+(-wrap.direction*destination)+'px,0,0)'}
  ],{duration:185,easing:'ease-out',fill:'forwards'});
  animation.finished.then(complete,complete);
 } catch (error) {
  complete();
 }
}

function step(direction){
 if(transition||count()<2)return;
 const target=index()+direction;
 if(target>=0&&target<count()){
  c.scrollTo({left:target*c.clientWidth,behavior:reducedMotion.matches?'instant':'smooth'});
  return;
 }
 const wrap=startWrap(direction);
 if(wrap)finishWrap(wrap,true);
}

function release(start,p){
 if(!start||!p)return;
 const dx=start.x-p.clientX,dy=start.y-p.clientY;
 if(Math.abs(dx)>=Math.max(27,Math.abs(dy)*1.25))step(Math.sign(dx));
}

c.addEventListener('touchstart',event=>{
 const point=event.touches[0], boundary=edge();
 if(event.touches.length!==1||!boundary||transition)return;
 touch={x:point.clientX,y:point.clientY,boundary,wrap:null};
},{passive:true});
c.addEventListener('touchmove',event=>{
 if(!touch)return;
 if(event.touches.length!==1||!event.cancelable){
  if(touch.wrap)finishWrap(touch.wrap,false);
  touch=null;
  return;
 }
 const point=event.touches[0];
 const distance=(touch.x-point.clientX)*touch.boundary;
 if(!touch.wrap){
  const vertical=Math.abs(touch.y-point.clientY);
  if(distance<-4||vertical>Math.max(7,distance)){touch=null;return}
  if(distance<4)return;
  touch.wrap=startWrap(touch.boundary);
 }
 if(touch.wrap){event.preventDefault();positionWrap(touch.wrap,distance)}
},{passive:false});
c.addEventListener('touchend',()=>{
 if(touch?.wrap)finishWrap(touch.wrap,touch.wrap.distance>=Math.min(48,touch.wrap.width*.14));
 touch=null;
},{passive:true});
c.addEventListener('touchcancel',()=>{
 if(touch?.wrap)finishWrap(touch.wrap,false);
 touch=null;
},{passive:true});
c.addEventListener('dragstart',e=>e.preventDefault());
c.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='mouse'||e.button!==0)return;
 mouse={x:e.clientX,y:e.clientY};c.setPointerCapture(e.pointerId);
});
c.addEventListener('pointerup',e=>{
 if(e.pointerType==='mouse'){release(mouse,e);mouse=null}
});
c.addEventListener('lostpointercapture',e=>{if(e.pointerType==='mouse')mouse=null});
c.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
});
c.addEventListener('wheel',e=>{
 if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;
 e.preventDefault();
 const now=performance.now();if(now-lastWheel>160)step(Math.sign(e.deltaX));lastWheel=now;
},{passive:false});
})();
