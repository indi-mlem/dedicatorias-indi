(() => {
  const tiles = document.querySelectorAll('#rejilla a.t[href]');
  if (!tiles.length) return;

  // Read the same defaults and local selections that the gallery editor uses.
  const settings = fetch('editor.js?v=7f6a0cc7', { cache: 'reload' })
    .then(response => {
      if (!response.ok) throw new Error('No se pudo leer el editor');
      return response.text();
    })
    .then(script => {
      const readObject = name => {
        const match = script.match(new RegExp('^\\s*var ' + name + ' = (\\{.*\\});$', 'm'));
        return match ? JSON.parse(match[1]) : {};
      };
      let local = {};
      try { local = JSON.parse(localStorage.getItem('recortes-indi') || '{}'); } catch {}
      return { store: { ...readObject('publicados'), ...local }, baked: readObject('encuadres') };
    });
  settings.catch(() => {});

  function findCover(gallery, store) {
    const slug = gallery.dataset.slug;
    const slides = Array.from(gallery.querySelectorAll('.slide img[data-f]'))
      .filter(image => !store['@fuera:' + slug + '/' + image.dataset.f]);
    const order = store['@orden:' + slug];
    const preferred = Array.isArray(order) ? order : [store['@portada:' + slug]];
    for (const name of preferred) {
      const image = slides.find(candidate => candidate.dataset.f === name);
      if (image) return image;
    }
    return slides[0];
  }

  function pixelFrame(page, key) {
    for (const script of page.scripts) {
      for (const line of script.textContent.split('\n')) {
        if (!/for\s*\(const\s*\[file,\s*x,\s*y,/.test(line)) continue;
        const rows = line.matchAll(/\[\s*["']([^"']+)["']\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\]/g);
        for (const [, file, ...values] of rows) {
          if (file === key) return values.map(Number);
        }
      }
    }
    return null;
  }

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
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

  function applyLight(context, width, height, adjustment) {
    if (!Array.isArray(adjustment) || !adjustment.some(Boolean)) return;
    const curve = curva(adjustment).split(' ').map(Number);
    const lookup = Array.from({length:256}, (_, value) => {
      const offset = value * 64 / 255;
      const i = Math.min(63, Math.floor(offset));
      return Math.round(255 * (curve[i] + (curve[i + 1] - curve[i]) * (offset - i)));
    });
    const pixels = context.getImageData(0, 0, width, height);
    for (let i = 0; i < pixels.data.length; i += 4) {
      for (let channel = 0; channel < 3; channel++) {
        pixels.data[i + channel] = lookup[pixels.data[i + channel]];
      }
    }
    context.putImageData(pixels, 0, 0);
  }

  async function syncCover(tile) {
    const target = tile.querySelector('img');
    if (!target || new URL(tile.href).origin !== location.origin) return;
    const { store, baked } = await settings;
    const response = await fetch(tile.href);
    if (!response.ok) return;
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const gallery = page.querySelector('#c');
    if (!gallery) return;
    const ownCover = findCover(gallery, store);
    if (!ownCover) return;
    const key = ownCover.dataset.f;
    const crop = store['@recorte:' + gallery.dataset.slug + '/' + key] || store[key];
    const adjustment = store['@luz:' + gallery.dataset.slug + '/' + key];
    const normalized = Array.isArray(crop) && crop.length === 4 ? crop : null;
    const pixels = normalized ? null : pixelFrame(page, key);
    // Older galleries already serve the cropped image as the slide's src.
    if (!normalized && !pixels && !ownCover.dataset.crop && !baked[key] && !adjustment?.some(Boolean)) return;
    const source = normalized
      ? ownCover.dataset.orig || ownCover.getAttribute('src')
      : ownCover.getAttribute('src');
    if (!source) return;
    const url = new URL(source, response.url);
    if (url.origin !== location.origin && url.protocol !== 'data:') return;
    const photo = await loadImage(url.href);
    const sw = photo.naturalWidth;
    const sh = photo.naturalHeight;
    if (!sw || !sh) return;

    const frame = normalized
      ? [normalized[0] * sw, normalized[1] * sh, normalized[2] * sw, normalized[3] * sh]
      : pixels || [0, 0, sw, sh];
    const [x, y, width, height] = frame;
    if (!frame.every(Number.isFinite) || width <= 0 || height <= 0) return;
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 600 / Math.max(width, height));
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext('2d');
    context.drawImage(photo, x, y, width, height, 0, 0, canvas.width, canvas.height);
    applyLight(context, canvas.width, canvas.height, adjustment);
    target.width = canvas.width;
    target.height = canvas.height;
    target.src = canvas.toDataURL('image/webp', 0.9);
    target.dataset.galleryCover = key;
    tile.dataset.r = String(height / width);
    tile._r = height / width;
  }

  // Load only cards near the viewport, with a small limit for mobile connections.
  const queue = [];
  let active = 0;
  function drain() {
    while (active < 4 && queue.length) {
      const tile = queue.shift();
      active++;
      syncCover(tile).catch(() => {}).finally(() => { active--; drain(); });
    }
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        queue.push(entry.target);
      }
      drain();
    }, { rootMargin: '220px' });
    tiles.forEach(tile => observer.observe(tile));
  } else {
    queue.push(...tiles);
    drain();
  }
})();
