/* andu OS — Kamera & Galeri (AnduMedia)
 * Satu modul untuk dua aplikasi. Dimuat malas oleh BaseLayout saat Kamera/Galeri dibuka.
 * - Penyimpanan: IndexedDB `anduMediaDB` (foto & video), pengaturan kamera di localStorage `andu_cam_prefs_v1`.
 * - Pipeline gambar (filter, percantik, stempel waktu) satu jalur dipakai pratinjau, jepretan, dan editor Galeri.
 * - Tanpa dependensi eksternal.
 */
(function () {
  'use strict';
  const W = typeof window !== 'undefined' ? window : globalThis;
  if (W.AnduMedia && W.AnduMedia.version) return;

  /* ------------------------------------------------------------------ util */
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const pad2 = (n) => String(n).padStart(2, '0');
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const raf = () => new Promise((r) => requestAnimationFrame(() => r()));
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const MONTHS_L = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const DAYS_L = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const host = () => W.AnduHost || {};
  const toast = (m) => { try { (host().toast || (() => {}))(m); } catch (e) {} };

  /* ----------------------------------------------------------------- prefs */
  const PREF_KEY = 'andu_cam_prefs_v1';
  const DEFAULTS = () => ({
    facing: 'user', ratio: '4:3', grid: false, timer: 0, flash: 'off', mode: 'photo',
    res: '1080', quality: 'hd', mirrorSave: false, sound: true, saveOriginal: false,
    filter: 'normal', filterAmt: 100,
    beauty: { smooth: 0, bright: 0, blush: 0, sharpen: 0 },
    stamp: {
      on: false, date: true, time: true, seconds: true, weekday: false, tz: false, tzMode: 'device',
      dateFmt: 'dmy', timeFmt: '24', gps: false, address: false, counter: false, device: false, custom: '',
      layout: 'stack', pos: 'br', size: 3.4, margin: 2.6, font: 'sans', color: '#ffffff', style: 'shadow', bgOpacity: 0.5, opacity: 1
    },
    counter: 0
  });
  function deepMerge(base, over) {
    if (!over || typeof over !== 'object') return base;
    for (const k of Object.keys(base)) {
      if (!(k in over)) continue;
      if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) deepMerge(base[k], over[k]);
      else if (typeof over[k] === typeof base[k]) base[k] = over[k];
    }
    return base;
  }
  function loadPrefs() { let o = null; try { o = JSON.parse(localStorage.getItem(PREF_KEY)); } catch (e) {} return deepMerge(DEFAULTS(), o); }
  let prefs = loadPrefs();
  function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) {} }
  function setPath(obj, path, val) { const ks = path.split('.'); let o = obj; for (let i = 0; i < ks.length - 1; i++) o = o[ks[i]]; o[ks[ks.length - 1]] = val; }

  /* ----------------------------------------------------------------- icons */
  const ICON = {
    camera: '<path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 12.5h9l1-12.5M10 11v5M14 11v5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    download: '<path d="M12 4v11M7.5 11L12 15.5 16.5 11M5 19.5h14"/>',
    upload: '<path d="M12 16V5M7.5 9L12 4.5 16.5 9M5 19.5h14"/>',
    share: '<circle cx="6" cy="12" r="2.2"/><circle cx="17.5" cy="6" r="2.2"/><circle cx="17.5" cy="18" r="2.2"/><path d="M8 11l7.5-4M8 13l7.5 4"/>',
    send: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>',
    edit: '<path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/>',
    flash: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
    timer: '<circle cx="12" cy="13.5" r="7"/><path d="M12 10v3.8l2.4 1.4M9.5 3.5h5"/>',
    grid: '<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
    ratio: '<rect x="4" y="6.5" width="16" height="11" rx="1.5"/>',
    flip: '<path d="M4 9a8 8 0 0 1 14-3.5L20 8M20 4.5V8h-3.5M20 15a8 8 0 0 1-14 3.5L4 16M4 19.5V16h3.5"/>',
    sparkle: '<path d="M12 3.5l1.9 5.2 5.2 1.9-5.2 1.9L12 17.7l-1.9-5.2L4.9 10.6l5.2-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    filters: '<circle cx="9" cy="10" r="5"/><circle cx="15" cy="10" r="5"/><circle cx="12" cy="15" r="5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    sliders: '<path d="M5 7h9M18 7h1M5 17h1M10 17h9"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
    video: '<rect x="3.5" y="6.5" width="12" height="11" rx="2"/><path d="M15.5 10.5l5-3v9l-5-3"/>',
    chevL: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    chevR: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    wallpaper: '<rect x="3.5" y="5" width="17" height="11" rx="1.8"/><path d="M9 20h6M12 16v4"/>',
    select: '<circle cx="12" cy="12" r="8.5"/><path d="M8.2 12.3l2.7 2.7 5-5.4"/>',
    zoom: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5M8.5 11h5M11 8.5v5"/>'
  };
  const ic = (n, s) => `<svg class="am-ic" viewBox="0 0 24 24" width="${s || 20}" height="${s || 20}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ''}</svg>`;

  /* ============================================================ FX pipeline */
  // Operasi warna ditulis sebagai transformasi afin RGB (0..1): out = A·in + b. Semua operasi digabung jadi satu matriks.
  const OPS = {
    brightness: (k) => ({ A: [k, 0, 0, 0, k, 0, 0, 0, k], b: [0, 0, 0] }),
    contrast: (c) => ({ A: [c, 0, 0, 0, c, 0, 0, 0, c], b: [0.5 * (1 - c), 0.5 * (1 - c), 0.5 * (1 - c)] }),
    saturate: (s) => ({ A: [0.213 + 0.787 * s, 0.715 - 0.715 * s, 0.072 - 0.072 * s, 0.213 - 0.213 * s, 0.715 + 0.285 * s, 0.072 - 0.072 * s, 0.213 - 0.213 * s, 0.715 - 0.715 * s, 0.072 + 0.928 * s], b: [0, 0, 0] }),
    grayscale: (g) => { const k = 1 - g; return { A: [0.2126 + 0.7874 * k, 0.7152 - 0.7152 * k, 0.0722 - 0.0722 * k, 0.2126 - 0.2126 * k, 0.7152 + 0.2848 * k, 0.0722 - 0.0722 * k, 0.2126 - 0.2126 * k, 0.7152 - 0.7152 * k, 0.0722 + 0.9278 * k], b: [0, 0, 0] }; },
    sepia: (a) => { const k = 1 - a; return { A: [0.393 + 0.607 * k, 0.769 - 0.769 * k, 0.189 - 0.189 * k, 0.349 - 0.349 * k, 0.686 + 0.314 * k, 0.168 - 0.168 * k, 0.272 - 0.272 * k, 0.534 - 0.534 * k, 0.131 + 0.869 * k], b: [0, 0, 0] }; },
    hue: (deg) => { const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return { A: [0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928, 0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.14, 0.072 - c * 0.072 - s * 0.283, 0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072], b: [0, 0, 0] }; },
    gain: (v) => ({ A: [v[0], 0, 0, 0, v[1], 0, 0, 0, v[2]], b: [0, 0, 0] }),
    lift: (v) => ({ A: [1, 0, 0, 0, 1, 0, 0, 0, 1], b: v.slice() })
  };
  function compose(list) {
    let A = [1, 0, 0, 0, 1, 0, 0, 0, 1], b = [0, 0, 0];
    for (const [name, v] of list) {
      const o = OPS[name](v), A2 = o.A, b2 = o.b, nA = new Array(9), nb = [0, 0, 0];
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) nA[i * 3 + j] = A2[i * 3] * A[j] + A2[i * 3 + 1] * A[3 + j] + A2[i * 3 + 2] * A[6 + j];
        nb[i] = A2[i * 3] * b[0] + A2[i * 3 + 1] * b[1] + A2[i * 3 + 2] * b[2] + b2[i];
      }
      A = nA; b = nb;
    }
    return { A, b };
  }
  const FILTERS = [
    { id: 'normal', name: 'Normal', ops: [] },
    { id: 'vivid', name: 'Vivid', ops: [['saturate', 1.45], ['contrast', 1.1], ['brightness', 1.03]] },
    { id: 'bright', name: 'Cerah', ops: [['brightness', 1.14], ['contrast', 1.05], ['saturate', 1.1]] },
    { id: 'warm', name: 'Hangat', ops: [['sepia', 0.16], ['saturate', 1.2], ['gain', [1.06, 1.0, 0.9]]] },
    { id: 'cool', name: 'Sejuk', ops: [['gain', [0.92, 1.0, 1.1]], ['saturate', 1.05], ['contrast', 1.03]] },
    { id: 'sunset', name: 'Senja', ops: [['gain', [1.1, 0.95, 0.8]], ['saturate', 1.3], ['contrast', 1.05]], vig: 0.2 },
    { id: 'pastel', name: 'Pastel', ops: [['saturate', 0.8], ['brightness', 1.12], ['contrast', 0.9]] },
    { id: 'fade', name: 'Pudar', ops: [['contrast', 0.82], ['brightness', 1.12], ['saturate', 0.85], ['lift', [0.02, 0.02, 0.025]]] },
    { id: 'vintage', name: 'Vintage', ops: [['sepia', 0.35], ['saturate', 0.85], ['contrast', 0.92], ['brightness', 1.08], ['lift', [0.02, 0.015, 0]]], vig: 0.3, grain: 0.04 },
    { id: 'film', name: 'Film', ops: [['saturate', 1.1], ['contrast', 1.08], ['gain', [1.04, 1.0, 0.94]]], vig: 0.15, grain: 0.06 },
    { id: 'cinema', name: 'Sinema', ops: [['saturate', 1.15], ['contrast', 1.12], ['gain', [1.05, 1.0, 0.95]], ['lift', [-0.02, 0.01, 0.03]]], vig: 0.2 },
    { id: 'dramatic', name: 'Dramatis', ops: [['contrast', 1.35], ['saturate', 1.15], ['brightness', 0.92]], vig: 0.4 },
    { id: 'mono', name: 'Mono', ops: [['grayscale', 1], ['contrast', 1.1]] },
    { id: 'noir', name: 'Noir', ops: [['grayscale', 1], ['contrast', 1.5], ['brightness', 0.9]], vig: 0.45 },
    { id: 'sepia', name: 'Sepia', ops: [['sepia', 0.85], ['contrast', 1.05]] },
    { id: 'neon', name: 'Neon', ops: [['saturate', 1.8], ['contrast', 1.2], ['hue', 8], ['gain', [1.05, 0.95, 1.15]]], vig: 0.15 }
  ];
  const FILTER_BY_ID = Object.fromEntries(FILTERS.map((f) => [f.id, f]));

  function beautyActive(b) { return !!b && (b.smooth > 0 || b.bright > 0 || b.blush > 0 || b.sharpen > 0); }
  function adjActive(a) { return !!a && (a.b !== 0 || a.c !== 0 || a.s !== 100); }
  function fxActive(P) { return (P.filter && P.filter !== 'normal' && P.filterAmt > 0) || beautyActive(P.beauty) || adjActive(P.adj); }

  // Hitung matriks warna akhir: penyesuaian manual → filter (diinterpolasi dengan intensitas).
  function buildColor(P) {
    const f = FILTER_BY_ID[P.filter] || FILTER_BY_ID.normal, t = clamp((P.filterAmt == null ? 100 : P.filterAmt) / 100, 0, 1);
    let m = compose(f.ops);
    const I = [1, 0, 0, 0, 1, 0, 0, 0, 1];
    m = { A: m.A.map((v, i) => I[i] + t * (v - I[i])), b: m.b.map((v) => v * t) };
    let out = m;
    if (adjActive(P.adj)) {
      const a = compose([['brightness', 1 + P.adj.b / 100], ['contrast', 1 + P.adj.c / 100], ['saturate', P.adj.s / 100]]);
      const A2 = m.A, nA = new Array(9), nb = [0, 0, 0];
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) nA[i * 3 + j] = A2[i * 3] * a.A[j] + A2[i * 3 + 1] * a.A[3 + j] + A2[i * 3 + 2] * a.A[6 + j];
        nb[i] = A2[i * 3] * a.b[0] + A2[i * 3 + 1] * a.b[1] + A2[i * 3 + 2] * a.b[2] + m.b[i];
      }
      out = { A: nA, b: nb };
    }
    return { A: out.A, b: out.b, vig: (f.vig || 0) * t, grain: (f.grain || 0) * t };
  }

  function runColor(data, w, h, cm) {
    const A = cm.A, b = cm.b, n = w * h;
    const a0 = A[0], a1 = A[1], a2 = A[2], a3 = A[3], a4 = A[4], a5 = A[5], a6 = A[6], a7 = A[7], a8 = A[8];
    const b0 = b[0] * 255, b1 = b[1] * 255, b2 = b[2] * 255;
    const identity = a0 === 1 && a1 === 0 && a2 === 0 && a3 === 0 && a4 === 1 && a5 === 0 && a6 === 0 && a7 === 0 && a8 === 1 && !b0 && !b1 && !b2;
    if (!identity) {
      for (let i = 0, p = 0; i < n; i++, p += 4) {
        const r = data[p], g = data[p + 1], bl = data[p + 2];
        data[p] = a0 * r + a1 * g + a2 * bl + b0;
        data[p + 1] = a3 * r + a4 * g + a5 * bl + b1;
        data[p + 2] = a6 * r + a7 * g + a8 * bl + b2;
      }
    }
    if (cm.vig > 0) {
      const vx = new Float32Array(w), vy = new Float32Array(h), cx = (w - 1) / 2, cy = (h - 1) / 2;
      for (let x = 0; x < w; x++) { const d = (x - cx) / (cx || 1); vx[x] = d * d; }
      for (let y = 0; y < h; y++) { const d = (y - cy) / (cy || 1); vy[y] = d * d; }
      const v = cm.vig;
      for (let y = 0, p = 0; y < h; y++) {
        for (let x = 0; x < w; x++, p += 4) {
          const d2 = (vx[x] + vy[y]) * 0.5, f = 1 - v * (0.35 * d2 + 0.65 * d2 * d2);
          data[p] *= f; data[p + 1] *= f; data[p + 2] *= f;
        }
      }
    }
    if (cm.grain > 0) {
      const amp = cm.grain * 255 * 2; let s = (w * 73856093) ^ (h * 19349663) ^ 0x9e3779b9;
      for (let i = 0, p = 0; i < n; i++, p += 4) {
        s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
        const nz = (((s >>> 0) % 1000) / 1000 - 0.5) * amp;
        data[p] += nz; data[p + 1] += nz; data[p + 2] += nz;
      }
    }
    // Uint8ClampedArray menjepit 0..255 saat tulis; untuk array biasa (tes) jepit manual.
    if (!(data instanceof Uint8ClampedArray)) for (let i = 0; i < data.length; i++) data[i] = data[i] < 0 ? 0 : data[i] > 255 ? 255 : data[i];
  }

  /* ---------- percantik: halus kulit (menjaga tepi), cerah, rona, ketajaman ---------- */
  function blurH(src, dst, w, h, r) {
    const d = r * 2 + 1;
    for (let y = 0; y < h; y++) {
      const row = y * w * 4;
      for (let c = 0; c < 3; c++) {
        let sum = 0;
        for (let k = -r; k <= r; k++) sum += src[row + (k < 0 ? 0 : k >= w ? w - 1 : k) * 4 + c];
        for (let x = 0; x < w; x++) {
          dst[row + x * 4 + c] = (sum / d + 0.5) | 0;
          const xo = x - r, xn = x + r + 1;
          sum += src[row + (xn >= w ? w - 1 : xn) * 4 + c] - src[row + (xo < 0 ? 0 : xo) * 4 + c];
        }
      }
    }
  }
  function blurV(src, dst, w, h, r) {
    const d = r * 2 + 1, st = w * 4;
    for (let x = 0; x < w; x++) {
      const col = x * 4;
      for (let c = 0; c < 3; c++) {
        let sum = 0;
        for (let k = -r; k <= r; k++) sum += src[(k < 0 ? 0 : k >= h ? h - 1 : k) * st + col + c];
        for (let y = 0; y < h; y++) {
          dst[y * st + col + c] = (sum / d + 0.5) | 0;
          const yo = y - r, yn = y + r + 1;
          sum += src[(yn >= h ? h - 1 : yn) * st + col + c] - src[(yo < 0 ? 0 : yo) * st + col + c];
        }
      }
    }
  }
  function boxBlurRGBA(src, w, h, r, passes) {
    let a = new Uint8ClampedArray(src), b = new Uint8ClampedArray(src.length);
    for (let i = 0; i < passes; i++) { blurH(a, b, w, h, r); blurV(b, a, w, h, r); }
    return a;
  }
  function blurMask(m, w, h, r) {
    const d = r * 2 + 1, t = new Float32Array(m.length), o = new Float32Array(m.length);
    for (let y = 0; y < h; y++) {
      const row = y * w; let sum = 0;
      for (let k = -r; k <= r; k++) sum += m[row + (k < 0 ? 0 : k >= w ? w - 1 : k)];
      for (let x = 0; x < w; x++) { t[row + x] = sum / d; const xo = x - r, xn = x + r + 1; sum += m[row + (xn >= w ? w - 1 : xn)] - m[row + (xo < 0 ? 0 : xo)]; }
    }
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let k = -r; k <= r; k++) sum += t[(k < 0 ? 0 : k >= h ? h - 1 : k) * w + x];
      for (let y = 0; y < h; y++) { o[y * w + x] = sum / d; const yo = y - r, yn = y + r + 1; sum += t[(yn >= h ? h - 1 : yn) * w + x] - t[(yo < 0 ? 0 : yo) * w + x]; }
    }
    return o;
  }
  const trap = (v, a, b, c, d) => (v <= a || v >= d ? 0 : v < b ? (v - a) / (b - a) : v <= c ? 1 : (d - v) / (d - c));
  function skinMask(data, w, h) {
    const m = new Float32Array(w * h);
    for (let i = 0, p = 0; i < m.length; i++, p += 4) {
      const r = data[p], g = data[p + 1], b = data[p + 2];
      const y = 0.299 * r + 0.587 * g + 0.114 * b, cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b, cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
      const yy = y < 35 ? 0 : y < 60 ? (y - 35) / 25 : y > 245 ? 0 : y > 232 ? (245 - y) / 13 : 1;
      m[i] = trap(cb, 72, 80, 122, 132) * trap(cr, 128, 136, 170, 180) * yy;
    }
    return m;
  }
  function runBeauty(data, w, h, B) {
    const short = Math.min(w, h), n = w * h;
    const sm = clamp(B.smooth, 0, 100) / 100, br = clamp(B.bright, 0, 100) / 100, bl = clamp(B.blush, 0, 100) / 100, sh = clamp(B.sharpen, 0, 100) / 100;
    let mask = null;
    if (sm > 0 || br > 0 || bl > 0) {
      mask = skinMask(data, w, h);
      mask = blurMask(mask, w, h, Math.max(1, Math.round(short * 0.006)));
    }
    if (sm > 0) {
      const r = Math.max(1, Math.round(short * 0.0045 * (0.6 + sm * 1.2)));
      const blur = boxBlurRGBA(data, w, h, r, 2), sigma = 10 + 22 * sm, k = 0.92 * sm;
      for (let i = 0, p = 0; i < n; i++, p += 4) {
        const s = mask[i];
        if (s < 0.02) continue;
        const l0 = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2], l1 = 0.299 * blur[p] + 0.587 * blur[p + 1] + 0.114 * blur[p + 2];
        const dl = (l0 - l1) / sigma, a = k * s / (1 + dl * dl);
        data[p] += (blur[p] - data[p]) * a; data[p + 1] += (blur[p + 1] - data[p + 1]) * a; data[p + 2] += (blur[p + 2] - data[p + 2]) * a;
      }
    }
    if (br > 0 || bl > 0) {
      for (let i = 0, p = 0; i < n; i++, p += 4) {
        const s = mask[i];
        if (s < 0.02) continue;
        if (br > 0) { const k = br * 0.24 * s; data[p] += (255 - data[p]) * k; data[p + 1] += (255 - data[p + 1]) * k; data[p + 2] += (255 - data[p + 2]) * k; }
        if (bl > 0) { const k = bl * s; data[p] += 12 * k; data[p + 1] -= 3 * k; data[p + 2] += 2 * k; }
      }
    }
    if (sh > 0) {
      const fine = boxBlurRGBA(data, w, h, Math.max(1, Math.round(short * 0.0016)), 1), amt = sh * 0.9;
      for (let i = 0, p = 0; i < n; i++, p += 4) {
        const wgt = amt * (mask ? 1 - 0.7 * mask[i] * sm : 1);
        data[p] += (data[p] - fine[p]) * wgt; data[p + 1] += (data[p + 1] - fine[p + 1]) * wgt; data[p + 2] += (data[p + 2] - fine[p + 2]) * wgt;
      }
    }
    if (!(data instanceof Uint8ClampedArray)) for (let i = 0; i < data.length; i++) data[i] = data[i] < 0 ? 0 : data[i] > 255 ? 255 : data[i];
  }
  // P = { filter, filterAmt, beauty, adj }
  function processPixels(data, w, h, P) {
    if (beautyActive(P.beauty)) runBeauty(data, w, h, P.beauty);
    if ((P.filter && P.filter !== 'normal' && P.filterAmt > 0) || adjActive(P.adj)) runColor(data, w, h, buildColor(P));
  }

  /* ============================================================== stempel waktu */
  const TZ_NAMES = { wib: 'Asia/Jakarta', wita: 'Asia/Makassar', wit: 'Asia/Jayapura', utc: 'UTC' };
  const TZ_LABEL = { 'Asia/Jakarta': 'WIB', 'Asia/Makassar': 'WITA', 'Asia/Jayapura': 'WIT', UTC: 'UTC' };
  const tzOf = (S) => (S.tzMode === 'device' ? undefined : TZ_NAMES[S.tzMode]);
  function dateParts(date, tz) {
    const f = new Intl.DateTimeFormat('en-GB', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
    const o = {};
    for (const p of f.formatToParts(date)) o[p.type] = p.value;
    return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second, wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday) };
  }
  function tzLabel(date, S) {
    let tz = tzOf(S);
    if (!tz) { try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {} }
    if (TZ_LABEL[tz]) return TZ_LABEL[tz];
    const p = dateParts(date, tz), asUTC = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s);
    const off = Math.round((asUTC - Math.floor(date.getTime() / 1000) * 1000) / 60000), a = Math.abs(off);
    return 'UTC' + (off >= 0 ? '+' : '-') + Math.floor(a / 60) + (a % 60 ? ':' + pad2(a % 60) : '');
  }
  function fmtDate(p, fmt) {
    switch (fmt) {
      case 'mdy': return `${pad2(p.mo)}/${pad2(p.d)}/${p.y}`;
      case 'ymd': return `${p.y}-${pad2(p.mo)}-${pad2(p.d)}`;
      case 'dMy': return `${pad2(p.d)} ${MONTHS[p.mo - 1]} ${p.y}`;
      case 'dMMMMy': return `${p.d} ${MONTHS_L[p.mo - 1]} ${p.y}`;
      case 'film': return `'${String(p.y).slice(2)} ${pad2(p.mo)} ${pad2(p.d)}`;
      default: return `${pad2(p.d)}/${pad2(p.mo)}/${p.y}`;
    }
  }
  function fmtTime(p, S) {
    const sec = S.seconds ? ':' + pad2(p.s) : '';
    if (S.timeFmt === '12') return `${pad2(p.h % 12 || 12)}:${pad2(p.mi)}${sec} ${p.h < 12 ? 'AM' : 'PM'}`;
    return `${pad2(p.h)}:${pad2(p.mi)}${sec}`;
  }
  // Mengembalikan baris-baris stempel: [{t, s(skala font), wrap}]. ctx: {geo, address, counter, final}
  function stampLines(S, date, ctx) {
    ctx = ctx || {};
    if (!S.on) return [];
    const p = dateParts(date, tzOf(S)), lines = [];
    const dateStr = S.date ? fmtDate(p, S.dateFmt) : '', wd = S.weekday ? DAYS_L[p.wd] : '', tm = S.time ? fmtTime(p, S) : '', tzl = S.tz ? tzLabel(date, S) : '';
    if (S.layout === 'film') {
      const t = [dateStr, tm].filter(Boolean).join('  '), all = [t, tzl].filter(Boolean).join(' ');
      if (all) lines.push({ t: all, s: 1.15 });
    } else if (S.layout === 'compact') {
      const d = wd && dateStr ? wd + ', ' + dateStr : wd || dateStr, t = [d, tm, tzl].filter(Boolean).join('  ');
      if (t) lines.push({ t, s: 1 });
    } else {
      const l1 = wd && dateStr ? wd + ', ' + dateStr : wd || dateStr;
      if (l1) lines.push({ t: l1, s: 1 });
      const l2 = [tm, tzl].filter(Boolean).join(' ');
      if (l2) lines.push({ t: l2, s: tm ? 1.45 : 1 });
    }
    if (S.gps) {
      if (ctx.geo) lines.push({ t: `${ctx.geo.lat.toFixed(5)}, ${ctx.geo.lng.toFixed(5)}` + (ctx.geo.acc ? ` (±${Math.round(ctx.geo.acc)} m)` : ''), s: 0.8 });
      else if (!ctx.final) lines.push({ t: 'Lokasi: mencari…', s: 0.8 });
    }
    if (S.address && ctx.address) lines.push({ t: ctx.address, s: 0.75, wrap: true });
    if (S.custom && S.custom.trim()) lines.push({ t: S.custom.trim().slice(0, 80), s: 0.9 });
    const extra = [];
    if (S.counter) extra.push('#' + String(ctx.counter || 0).padStart(4, '0'));
    if (S.device) extra.push('andu OS');
    if (extra.length) lines.push({ t: extra.join(' • '), s: 0.75 });
    return lines;
  }
  const FONTS = {
    sans: '600 {s}px system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif',
    mono: '700 {s}px "JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace',
    serif: '600 {s}px Georgia,"Times New Roman",serif',
    digital: '700 {s}px "Courier New",ui-monospace,monospace'
  };
  const luma = (hex) => { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return 255; const n = parseInt(m[1], 16); return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255); };
  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function drawStamp(ctx, w, h, S, lines) {
    if (!lines || !lines.length) return;
    const base = Math.min(w, h), fs = Math.max(8, (base * S.size) / 100), margin = (base * S.margin) / 100, pad = fs * 0.5;
    const fam = FONTS[S.font] || FONTS.sans, maxW = Math.max(40, w - margin * 2 - pad * 2), rows = [];
    ctx.save();
    for (const L of lines) {
      const sz = fs * L.s;
      ctx.font = fam.replace('{s}', sz.toFixed(1));
      if (L.wrap) {
        let cur = '';
        for (const word of L.t.split(' ')) {
          const t = cur ? cur + ' ' + word : word;
          if (ctx.measureText(t).width > maxW && cur) { rows.push({ t: cur, sz, w: ctx.measureText(cur).width }); cur = word; } else cur = t;
        }
        if (cur) rows.push({ t: cur, sz, w: ctx.measureText(cur).width });
      } else rows.push({ t: L.t, sz, w: Math.min(ctx.measureText(L.t).width, maxW) });
    }
    let bw = 0, bh = 0;
    for (const r of rows) { bw = Math.max(bw, r.w); r.lh = r.sz * 1.22; bh += r.lh; }
    const boxed = S.style === 'box' || S.style === 'solid', padX = boxed ? pad : 0, padY = boxed ? pad * 0.8 : 0, BW = bw + padX * 2, BH = bh + padY * 2;
    const row = S.pos[0], col = S.pos[1];
    const x = col === 'l' ? margin : col === 'r' ? w - margin - BW : (w - BW) / 2;
    const y = row === 't' ? margin : row === 'b' ? h - margin - BH : (h - BH) / 2;
    if (boxed) {
      ctx.globalAlpha = S.style === 'solid' ? clamp(S.opacity, 0.1, 1) : 1;
      ctx.fillStyle = S.style === 'solid' ? S.color : `rgba(0,0,0,${clamp(S.bgOpacity, 0, 1)})`;
      roundRect(ctx, x, y, BW, BH, fs * 0.45); ctx.fill();
    }
    ctx.globalAlpha = clamp(S.opacity, 0.1, 1);
    ctx.fillStyle = S.style === 'solid' ? (luma(S.color) > 150 ? '#111111' : '#ffffff') : S.color;
    ctx.textBaseline = 'top'; ctx.textAlign = col === 'l' ? 'left' : col === 'r' ? 'right' : 'center';
    let cy = y + padY;
    const tx = col === 'l' ? x + padX : col === 'r' ? x + BW - padX : x + BW / 2;
    for (const r of rows) {
      ctx.font = fam.replace('{s}', r.sz.toFixed(1));
      if (S.style === 'shadow') { ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = fs * 0.2; ctx.shadowOffsetX = fs * 0.04; ctx.shadowOffsetY = fs * 0.05; }
      if (S.style === 'outline') { ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(2, r.sz * 0.16); ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.strokeText(r.t, tx, cy, maxW); }
      ctx.fillText(r.t, tx, cy, maxW);
      ctx.shadowColor = 'transparent'; cy += r.lh;
    }
    ctx.restore();
  }

  /* ----------------------------------------------------------------- lokasi (GPS) */
  const GEO = { watch: null, pos: null, addr: '', addrFor: null, busy: false, err: null, onChange: null };
  function geoStart() {
    if (GEO.watch != null || !navigator.geolocation) return;
    try {
      GEO.watch = navigator.geolocation.watchPosition((p) => {
        GEO.pos = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }; GEO.err = null;
        if (prefs.stamp.address) geoAddress();
        if (GEO.onChange) GEO.onChange();
      }, (e) => { GEO.err = e; if (GEO.onChange) GEO.onChange(); }, { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 });
    } catch (e) {}
  }
  function geoStop() { if (GEO.watch != null) { try { navigator.geolocation.clearWatch(GEO.watch); } catch (e) {} GEO.watch = null; } }
  async function geoAddress() {
    const p = GEO.pos;
    if (!p || GEO.busy) return;
    const k = p.lat.toFixed(3) + ',' + p.lng.toFixed(3);
    if (GEO.addrFor === k) return;
    GEO.busy = true;
    try {
      const r = await fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=17&accept-language=id&lat=' + p.lat + '&lon=' + p.lng);
      const j = await r.json(), a = j.address || {};
      const parts = [a.road || a.neighbourhood, a.village || a.suburb || a.city_district, a.city || a.town || a.county, a.state].filter(Boolean);
      GEO.addr = [...new Set(parts)].slice(0, 4).join(', ') || j.display_name || '';
      GEO.addrFor = k;
    } catch (e) {}
    GEO.busy = false;
    if (GEO.onChange) GEO.onChange();
  }

  /* ============================================================= penyimpanan */
  const mem = [];
  let dbP = null;
  function dbOpen() {
    if (dbP) return dbP;
    dbP = new Promise((res) => {
      if (!W.indexedDB) { res(null); return; }
      let rq;
      try { rq = indexedDB.open('anduMediaDB', 1); } catch (e) { res(null); return; }
      rq.onupgradeneeded = () => { const d = rq.result; if (!d.objectStoreNames.contains('media')) d.createObjectStore('media', { keyPath: 'id' }).createIndex('created', 'created'); };
      rq.onsuccess = () => res(rq.result);
      rq.onerror = () => res(null);
    });
    return dbP;
  }
  const reqP = (rq) => new Promise((res, rej) => { rq.onsuccess = () => res(rq.result); rq.onerror = () => rej(rq.error); });
  async function mPut(rec) {
    const db = await dbOpen();
    if (!db) { const i = mem.findIndex((x) => x.id === rec.id); if (i >= 0) mem[i] = rec; else mem.push(rec); return rec; }
    return new Promise((res, rej) => { const t = db.transaction('media', 'readwrite'); t.objectStore('media').put(rec); t.oncomplete = () => res(rec); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('abort')); });
  }
  async function mAll() {
    const db = await dbOpen();
    const list = db ? await reqP(db.transaction('media').objectStore('media').getAll()) : mem.slice();
    return list.sort((a, b) => b.created - a.created);
  }
  async function mGet(id) { const db = await dbOpen(); return db ? reqP(db.transaction('media').objectStore('media').get(id)) : mem.find((x) => x.id === id); }
  async function mDel(id) {
    const db = await dbOpen();
    if (!db) { const i = mem.findIndex((x) => x.id === id); if (i >= 0) mem.splice(i, 1); return; }
    return new Promise((res, rej) => { const t = db.transaction('media', 'readwrite'); t.objectStore('media').delete(id); t.oncomplete = () => res(); t.onerror = () => rej(t.error); });
  }
  async function mLatest() {
    const db = await dbOpen();
    if (!db) return mem.slice().sort((a, b) => b.created - a.created)[0] || null;
    return new Promise((res) => {
      const rq = db.transaction('media').objectStore('media').index('created').openCursor(null, 'prev');
      rq.onsuccess = () => res(rq.result ? rq.result.value : null); rq.onerror = () => res(null);
    });
  }
  async function mCount() { const db = await dbOpen(); return db ? reqP(db.transaction('media').objectStore('media').count()) : mem.length; }
  async function saveRec(rec) {
    try { return await mPut(rec); }
    catch (e) { toast(e && e.name === 'QuotaExceededError' ? 'Penyimpanan penuh — hapus beberapa item dari Galeri' : 'Gagal menyimpan ke Galeri'); throw e; }
  }

  /* ---------------------------------------------------------- helper kanvas/berkas */
  const makeCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const toBlob = (cv, type, q) => new Promise((res) => cv.toBlob((b) => res(b), type, q));
  async function makeThumb(src, sw, sh, size) {
    const k = Math.min(1, (size || 360) / Math.max(sw, sh)), c = makeCanvas(Math.max(1, Math.round(sw * k)), Math.max(1, Math.round(sh * k)));
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    return toBlob(c, 'image/jpeg', 0.8);
  }
  function stampName(kind, ms, ext) {
    const d = new Date(ms);
    return `${kind === 'video' ? 'VID' : 'IMG'}_${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}_${pad2(d.getHours())}${pad2(d.getMinutes())}${pad2(d.getSeconds())}.${ext}`;
  }
  function fmtBytes(n) { return n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(0) + ' KB' : (n / 1048576).toFixed(1) + ' MB'; }
  function fmtDur(s) { s = Math.round(s || 0); return Math.floor(s / 60) + ':' + pad2(s % 60); }
  function downloadBlob(blob, name) {
    const a = document.createElement('a'), u = URL.createObjectURL(blob);
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
  }
  async function loadBitmap(blob) {
    if (W.createImageBitmap) { try { return await createImageBitmap(blob); } catch (e) {} }
    return new Promise((res, rej) => { const im = new Image(), u = URL.createObjectURL(blob); im.onload = () => { URL.revokeObjectURL(u); res(im); }; im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('decode')); }; im.src = u; });
  }
  const srcSize = (s) => ({ w: s.naturalWidth || s.videoWidth || s.width, h: s.naturalHeight || s.videoHeight || s.height });
  // Proses gambar penuh (dipakai jepretan & editor). Mengembalikan canvas.
  function renderProcessed(source, sx, sy, sw, sh, ow, oh, opt) {
    const cv = makeCanvas(ow, oh), ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingQuality = 'high';
    if (opt && opt.mirror) { ctx.translate(ow, 0); ctx.scale(-1, 1); }
    ctx.drawImage(source, sx, sy, sw, sh, 0, 0, ow, oh);
    if (opt && opt.mirror) ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (opt && opt.P && fxActive(opt.P)) {
      const id = ctx.getImageData(0, 0, ow, oh);
      processPixels(id.data, ow, oh, opt.P);
      ctx.putImageData(id, 0, 0);
    }
    return cv;
  }

  /* ================================================================== CSS */
  const CSS = `
.am-root{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;background:var(--app-bg,#0e1118);color:var(--app-text,#f8fafc);overflow:hidden;font-family:inherit;-webkit-tap-highlight-color:transparent}
.am-root *{box-sizing:border-box}
.am-ic{display:block;flex-shrink:0}
.am-root button{font-family:inherit}
.am-root [hidden]{display:none!important}
.am-cam,.am-view,.am-edit{background:#000;color:#fff}
.am-stage{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#000}
.am-frame{position:relative;overflow:hidden;background:#05070c;flex-shrink:0}
.am-video,.am-fx,.am-stampcv,.am-grid{position:absolute;inset:0;width:100%;height:100%}
.am-video{object-fit:cover;background:#05070c}
.am-video.mir{transform:scaleX(-1)}
.am-fx{display:none}
.am-stampcv,.am-grid{pointer-events:none}
.am-grid{display:none;background:linear-gradient(rgba(255,255,255,.34),rgba(255,255,255,.34)) 33.3333% 0/1px 100% no-repeat,linear-gradient(rgba(255,255,255,.34),rgba(255,255,255,.34)) 66.6667% 0/1px 100% no-repeat,linear-gradient(rgba(255,255,255,.34),rgba(255,255,255,.34)) 0 33.3333%/100% 1px no-repeat,linear-gradient(rgba(255,255,255,.34),rgba(255,255,255,.34)) 0 66.6667%/100% 1px no-repeat}
.am-grid.on{display:block}
.am-focus{position:absolute;width:64px;height:64px;border:2px solid #facc15;border-radius:14px;transform:translate(-50%,-50%) scale(1.5);opacity:0;pointer-events:none;transition:transform .2s,opacity .25s}
.am-focus.show{opacity:1;transform:translate(-50%,-50%) scale(1)}
.am-count{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:clamp(64px,18vw,120px);font-weight:800;color:#fff;text-shadow:0 4px 30px rgba(0,0,0,.65);pointer-events:none;z-index:4}
.am-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .22s;z-index:6}
.am-screenflash{position:absolute;inset:0;background:#fff;z-index:7;display:none}
.am-top{position:absolute;top:0;left:0;right:0;display:flex;gap:8px;align-items:center;justify-content:center;padding:10px;z-index:3;pointer-events:none}
.am-chip{height:34px;min-width:34px;padding:0 11px;border-radius:999px;background:rgba(0,0,0,.5);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#fff;border:1px solid rgba(255,255,255,.16);display:inline-flex;align-items:center;justify-content:center;gap:6px;font-size:12px;font-weight:700;cursor:pointer;pointer-events:auto;white-space:nowrap}
.am-chip.on{background:var(--accent,#6366f1);border-color:transparent}
.am-chip.act{color:#facc15;border-color:rgba(250,204,21,.6)}
.am-rec{position:absolute;top:54px;left:50%;transform:translateX(-50%);background:rgba(239,68,68,.94);color:#fff;border-radius:99px;padding:5px 12px;font-size:12px;font-weight:800;display:none;z-index:4;font-variant-numeric:tabular-nums}
.am-rec.show{display:block}
.am-msg{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:24px;background:#05070c;z-index:8;color:#e2e8f0;font-size:13.5px;line-height:1.55}
.am-msg.show{display:flex}
.am-msg b{font-size:15px;color:#fff}
.am-busy{position:absolute;inset:0;background:rgba(0,0,0,.5);display:none;align-items:center;justify-content:center;flex-direction:column;gap:8px;z-index:9;font-weight:700;font-size:13px}
.am-busy.show{display:flex}
.am-bar{background:#000;padding:8px 12px 12px;display:flex;flex-direction:column;gap:8px;flex-shrink:0;position:relative;z-index:4}
.am-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;justify-content:safe center}
.am-tabs::-webkit-scrollbar{display:none}
.am-tab{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.1);color:#fff;border:none;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}
.am-tab.on{background:#fff;color:#000}
.am-tab.sep{margin-left:6px}
.am-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.am-left,.am-right{flex:1;display:flex;align-items:center;gap:8px;min-width:0}
.am-right{justify-content:flex-end}
.am-thumb{width:48px;height:48px;flex:none;border-radius:13px;background:#1b2030 center/cover no-repeat;border:2px solid rgba(255,255,255,.55);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;padding:0;overflow:hidden}
.am-quick-send{display:none;align-items:center;gap:5px;padding:7px 11px;border-radius:999px;border:1px solid rgba(96,165,250,.55);background:linear-gradient(135deg,#3b82f6,#2563eb);color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap;box-shadow:0 4px 14px rgba(37,99,235,.4);transition:transform .14s,opacity .18s}
.am-quick-send.show{display:inline-flex}
.am-quick-send:active{transform:scale(.94)}
@media (max-width:400px){.am-quick-send span{display:none}.am-quick-send{padding:9px}}
.am-round{width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.14);border:none;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}
.am-shutter{width:70px;height:70px;border-radius:50%;border:4px solid #fff;background:transparent;padding:4px;cursor:pointer;display:flex}
.am-shutter i{flex:1;border-radius:50%;background:#fff;transition:transform .12s,border-radius .2s,background .2s}
.am-shutter:active i{transform:scale(.88)}
.am-shutter.video i{background:#ef4444}
.am-shutter.rec i{border-radius:9px;transform:scale(.52)}
.am-shutter:disabled{opacity:.5}
.am-sheet{position:absolute;left:0;right:0;bottom:0;max-height:52%;background:rgba(14,17,24,.95);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-top-left-radius:18px;border-top-right-radius:18px;border-top:1px solid rgba(255,255,255,.12);transform:translateY(105%);transition:transform .28s cubic-bezier(.22,1,.36,1);z-index:5;display:flex;flex-direction:column;overflow:hidden;color:#f8fafc}
.am-sheet.open{transform:none}
.am-sh{display:flex;align-items:center;justify-content:space-between;padding:10px 14px 4px;font-weight:800;font-size:13.5px;flex-shrink:0}
.am-sb{overflow-y:auto;padding:0 14px 14px;flex:1;min-height:0}
.am-x{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.12);border:none;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}
.am-sec{padding:8px 0;border-top:1px solid rgba(255,255,255,.08)}
.am-sec:first-child{border-top:none}
.am-sec h4{margin:2px 0 8px;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:#94a3b8}
.am-r2{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 0;font-size:13px}
.am-r2 .am-val{font-size:11.5px;color:#94a3b8;font-variant-numeric:tabular-nums}
.am-sw{width:42px;height:24px;border-radius:99px;background:rgba(148,163,184,.38);position:relative;border:none;cursor:pointer;flex-shrink:0;transition:background .2s}
.am-sw::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .2s}
.am-sw.on{background:var(--accent,#6366f1)}
.am-sw.on::after{transform:translateX(18px)}
.am-rng{width:100%;accent-color:var(--accent,#6366f1);margin:2px 0 6px}
.am-sel,.am-inp{background:#1b2030;color:#fff;border:1px solid rgba(255,255,255,.16);border-radius:10px;padding:7px 9px;font-size:12.5px;font-family:inherit;max-width:100%}
.am-inp{width:100%}
.am-chips{display:flex;gap:6px;flex-wrap:wrap}
.am-c{padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.1);color:#fff;border:1px solid transparent;font-size:12px;font-weight:700;cursor:pointer}
.am-c.on{background:var(--accent,#6366f1)}
.am-fstrip{display:flex;gap:9px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:thin}
.am-f{flex:0 0 66px;text-align:center;cursor:pointer;font-size:10.5px;font-weight:700;color:#cbd5e1}
.am-f img,.am-f .ph{width:64px;height:64px;border-radius:13px;object-fit:cover;display:block;border:2px solid transparent;background:#1b2030;margin-bottom:4px}
.am-f.on{color:#fff}
.am-f.on img,.am-f.on .ph{border-color:var(--accent,#6366f1)}
.am-pos{display:grid;grid-template-columns:repeat(3,30px);gap:5px}
.am-pos button{width:30px;height:22px;border-radius:6px;background:rgba(255,255,255,.12);border:none;cursor:pointer}
.am-pos button.on{background:var(--accent,#6366f1)}
.am-sw-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.am-col{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.3);cursor:pointer;padding:0}
.am-col.on{border-color:#fff;box-shadow:0 0 0 2px var(--accent,#6366f1)}
.am-color{width:34px;height:28px;padding:0;border:none;background:none;cursor:pointer}
.am-note{font-size:11.5px;line-height:1.5;color:#94a3b8;margin:6px 0 2px}
.am-link{background:none;border:none;color:#a5b4fc;font-weight:700;font-size:12px;cursor:pointer;padding:4px 0}
.am-gal{background:var(--app-bg,#0e1118)}
.am-gh{display:flex;align-items:center;gap:8px;padding:12px 16px 8px;flex-shrink:0;flex-wrap:wrap}
.am-gh h2{font-size:15px;font-weight:800;margin:0;flex:1;min-width:90px}
.am-gh h2 small{font-weight:600;color:var(--app-subtext,#94a3b8);font-size:12px;margin-left:6px}
.am-gbtn{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:12px;background:var(--app-card,#181c28);color:var(--app-text,#f8fafc);border:1px solid var(--app-border,rgba(255,255,255,.08));font-size:12px;font-weight:700;cursor:pointer}
.am-gbtn.pri{background:var(--accent,#6366f1);color:#fff;border-color:transparent}
.am-gbtn.on{outline:2px solid var(--accent,#6366f1)}
.am-gbtn.dng{color:#fff;background:#dc2626;border-color:transparent}
.am-gt{display:flex;gap:6px;padding:4px 16px 8px;overflow-x:auto;flex-shrink:0;scrollbar-width:none}
.am-gt button{flex:0 0 auto;padding:6px 13px;border-radius:999px;background:var(--app-card,#181c28);color:var(--app-subtext,#94a3b8);border:1px solid var(--app-border,rgba(255,255,255,.08));font-size:12px;font-weight:700;cursor:pointer}
.am-gt button.on{background:var(--accent,#6366f1);color:#fff;border-color:transparent}
.am-banner{margin:0 16px 8px;padding:9px 12px;border-radius:12px;background:var(--accent-soft,rgba(99,102,241,.22));font-size:12.5px;font-weight:600;display:flex;align-items:center;justify-content:space-between;gap:8px}
.am-gscroll{flex:1;min-height:0;overflow-y:auto;padding:4px 12px 16px;position:relative}
.am-ggrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:5px}
.am-gday{grid-column:1/-1;font-size:11.5px;font-weight:800;color:var(--app-subtext,#94a3b8);padding:10px 3px 2px}
.am-gi{position:relative;aspect-ratio:1;border-radius:11px;overflow:hidden;background:var(--app-card,#181c28);cursor:pointer;border:none;padding:0;color:#fff}
.am-gi img{width:100%;height:100%;object-fit:cover;display:block}
.am-gi .tl,.am-gi .tr,.am-gi .bl{position:absolute;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 1px 3px rgba(0,0,0,.7))}
.am-gi .tr{top:6px;right:6px;color:#fb7185}
.am-gi .bl{bottom:6px;left:6px;font-size:10.5px;font-weight:800;gap:4px}
.am-gi .tl{top:6px;left:6px;width:22px;height:22px;border-radius:50%;border:2px solid #fff;background:rgba(0,0,0,.25)}
.am-gi.sel img{opacity:.6;transform:scale(.92);border-radius:9px}
.am-gi.sel .tl{background:var(--accent,#6366f1);border-color:var(--accent,#6366f1)}
.am-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:48px 20px;color:var(--app-subtext,#94a3b8);font-size:13px;line-height:1.55}
.am-empty .big{width:64px;height:64px;border-radius:20px;background:var(--app-card,#181c28);display:flex;align-items:center;justify-content:center;color:var(--accent,#6366f1)}
.am-seltb{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;background:var(--app-card,#181c28);border-top:1px solid var(--app-border,rgba(255,255,255,.08));flex-shrink:0;flex-wrap:wrap}
.am-seltb .l{font-size:12.5px;font-weight:700}
.am-seltb .r{display:flex;gap:6px;flex-wrap:wrap}
.am-drop{position:absolute;inset:6px;border:2px dashed var(--accent,#6366f1);border-radius:16px;background:rgba(99,102,241,.14);display:none;align-items:center;justify-content:center;font-weight:800;font-size:14px;z-index:6;pointer-events:none}
.am-drop.show{display:flex}
.am-view,.am-edit{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column}
.am-vt{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;background:linear-gradient(rgba(0,0,0,.65),transparent);position:absolute;top:0;left:0;right:0;z-index:3}
.am-vt .t{font-size:12.5px;font-weight:700;text-align:center;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.am-vt .t small{display:block;font-weight:600;color:#cbd5e1;font-size:11px}
.am-vmain{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;touch-action:pan-y}
.am-vmain img,.am-vmain video{max-width:100%;max-height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none;transform-origin:0 0;will-change:transform}
.am-vnav{position:absolute;top:50%;transform:translateY(-50%);width:42px;height:42px;border-radius:50%;background:rgba(0,0,0,.5);border:none;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2}
.am-vnav.l{left:10px}.am-vnav.r{right:10px}
.am-vb{display:flex;align-items:center;justify-content:space-around;gap:4px;padding:8px 8px 12px;background:linear-gradient(transparent,rgba(0,0,0,.7));flex-shrink:0}
.am-va{display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:none;color:#fff;font-size:10.5px;font-weight:700;cursor:pointer;padding:6px 8px;min-width:50px;border-radius:12px}
.am-va.on{color:#fb7185}
.am-va.dng{color:#fca5a5}
.am-va.armed{background:#dc2626;color:#fff}
.am-info{position:absolute;left:0;right:0;bottom:0;background:#0e1118;border-top-left-radius:18px;border-top-right-radius:18px;padding:14px 16px 18px;z-index:5;font-size:12.5px;max-height:60%;overflow-y:auto}
.am-info dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:8px 0 0}
.am-info dt{color:#94a3b8}.am-info dd{margin:0;word-break:break-word}
.am-pv{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;background:#000;position:relative;overflow:hidden}
.am-pv canvas{max-width:100%;max-height:100%}
.am-ep{background:rgba(14,17,24,.97);max-height:50%;overflow-y:auto;padding:6px 14px 10px;flex-shrink:0;border-top:1px solid rgba(255,255,255,.1)}
.am-ef{display:flex;gap:8px;padding:10px 12px;background:#000;border-top:1px solid rgba(255,255,255,.1);flex-shrink:0;justify-content:flex-end;flex-wrap:wrap}
@media (max-width:520px){.am-gh{padding:10px 12px 6px}.am-gscroll{padding:4px 8px 12px}.am-va{min-width:44px;padding:6px 4px}}
`;
  function injectCss() {
    if (document.getElementById('am-css')) return;
    const s = document.createElement('style'); s.id = 'am-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  /* ================================================================= KAMERA */
  const RATIOS = ['4:3', '16:9', '1:1', 'native'];
  const RATIO_LABEL = { '4:3': '4:3', '16:9': '16:9', '1:1': '1:1', native: 'Asli' };
  const TIMERS = [0, 3, 5, 10];
  const BEAUTY_PRESETS = { off: [0, 0, 0, 0], alami: [35, 15, 10, 10], lembut: [60, 30, 20, 0], glam: [80, 45, 35, 15] };
  const STAMP_PRESETS = {
    standar: { date: true, time: true, seconds: true, weekday: false, tz: false, gps: false, address: false, dateFmt: 'dmy', timeFmt: '24', layout: 'stack', pos: 'br', font: 'sans', color: '#ffffff', style: 'shadow', size: 3.4 },
    film: { date: true, time: false, seconds: false, weekday: false, tz: false, gps: false, address: false, dateFmt: 'film', layout: 'film', pos: 'br', font: 'digital', color: '#ff9a1f', style: 'shadow', size: 3.2 },
    dokumentasi: { date: true, time: true, seconds: true, weekday: true, tz: true, gps: true, address: true, dateFmt: 'dMMMMy', timeFmt: '24', layout: 'stack', pos: 'bl', font: 'sans', color: '#ffffff', style: 'box', bgOpacity: 0.55, size: 2.8 },
    minimal: { date: true, time: true, seconds: false, weekday: false, tz: false, gps: false, address: false, dateFmt: 'dmy', timeFmt: '24', layout: 'compact', pos: 'bc', font: 'sans', color: '#ffffff', style: 'shadow', size: 2.8 }
  };
  const getPath = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const conv = (v, t) => (t === 'n' ? parseFloat(v) : t === 'b' ? v === 'true' : v);
  const getP = () => ({ filter: prefs.filter, filterAmt: prefs.filterAmt, beauty: prefs.beauty });
  function cropRect(vw, vh, R) {
    if (vw / vh > R) { const sw = vh * R; return { sx: (vw - sw) / 2, sy: 0, sw, sh: vh }; }
    const sh = vw / R; return { sx: 0, sy: (vh - sh) / 2, sw: vw, sh };
  }
  function pickMime() {
    if (!W.MediaRecorder || !MediaRecorder.isTypeSupported) return '';
    return ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'].find((m) => MediaRecorder.isTypeSupported(m)) || '';
  }
  let audioCtx = null;
  function beep(f, d, v) {
    if (!prefs.sound) return;
    try {
      audioCtx = audioCtx || new (W.AudioContext || W.webkitAudioContext)();
      const o = audioCtx.createOscillator(), g = audioCtx.createGain(), t = audioCtx.currentTime;
      o.frequency.value = f; o.type = 'sine'; o.connect(g); g.connect(audioCtx.destination);
      g.gain.setValueAtTime(v || 0.08, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.start(t); o.stop(t + d);
    } catch (e) {}
  }
  const chip = (path, val, label, cur, t) => `<button class="am-c ${cur === val ? 'on' : ''}" data-set="${path}" data-v="${val}"${t ? ` data-t="${t}"` : ''}>${label}</button>`;
  const tog = (label, path) => { const v = !!getPath(prefs, path); return `<div class="am-r2"><span>${label}</span><button class="am-sw ${v ? 'on' : ''}" data-tog="${path}" role="switch" aria-checked="${v}" aria-label="${esc(label)}"></button></div>`; };
  const sld = (label, path, min, max, step, unit) => { const v = getPath(prefs, path); return `<div class="am-r2"><span>${label}</span><span class="am-val" data-lbl="${path}">${v}${unit || ''}</span></div><input type="range" class="am-rng" min="${min}" max="${max}" step="${step}" value="${v}" data-path="${path}" data-t="n" data-u="${unit || ''}" aria-label="${esc(label)}">`; };
  const sel = (label, path, opts) => `<div class="am-r2"><span>${label}</span><select class="am-sel" data-path="${path}">${opts.map((o) => `<option value="${o[0]}" ${getPath(prefs, path) === o[0] ? 'selected' : ''}>${o[1]}</option>`).join('')}</select></div>`;

  function camHTML() {
    return `<div class="am-root am-cam">
<div class="am-stage" id="amStage">
  <div class="am-frame" id="amFrame">
    <video class="am-video" id="amVideo" autoplay muted playsinline></video>
    <canvas class="am-fx" id="amFx"></canvas>
    <canvas class="am-stampcv" id="amStampCv"></canvas>
    <div class="am-grid" id="amGrid"></div>
    <div class="am-focus" id="amFocus"></div>
    <div class="am-count" id="amCount" hidden></div>
    <div class="am-flash" id="amFlash"></div>
  </div>
  <div class="am-top">
    <button class="am-chip" data-act="flash" id="amChipFlash" title="Lampu kilat" aria-label="Lampu kilat">${ic('flash', 16)}</button>
    <button class="am-chip" data-act="timer" id="amChipTimer" title="Timer" aria-label="Timer">${ic('timer', 16)}<span></span></button>
    <button class="am-chip" data-act="ratio" id="amChipRatio" title="Rasio gambar" aria-label="Rasio gambar">${ic('ratio', 16)}<span></span></button>
    <button class="am-chip" data-act="grid" id="amChipGrid" title="Garis bantu" aria-label="Garis bantu">${ic('grid', 16)}</button>
  </div>
  <div class="am-rec" id="amRec"></div>
  <div class="am-sheet" id="amSheet" role="dialog" aria-label="Pengaturan kamera">
    <div class="am-sh"><span id="amSheetTitle"></span><button class="am-x" data-act="closesheet" aria-label="Tutup panel">${ic('x', 16)}</button></div>
    <div class="am-sb" id="amSheetBody"></div>
  </div>
  <div class="am-msg" id="amMsg"></div>
  <div class="am-busy" id="amBusy"><span class="piner-loader pl-md"></span><span>Memproses…</span></div>
  <div class="am-screenflash" id="amSF"></div>
</div>
<div class="am-bar">
  <div class="am-tabs">
    <button class="am-tab" data-act="mode" data-v="photo" id="amModePhoto">${ic('camera', 15)} Foto</button>
    <button class="am-tab" data-act="mode" data-v="video" id="amModeVideo">${ic('video', 15)} Video</button>
    <button class="am-tab sep" data-act="tab" data-v="filter">${ic('filters', 15)} Filter</button>
    <button class="am-tab" data-act="tab" data-v="beauty">${ic('sparkle', 15)} Percantik</button>
    <button class="am-tab" data-act="tab" data-v="stamp">${ic('clock', 15)} Stempel</button>
    <button class="am-tab" data-act="tab" data-v="settings">${ic('sliders', 15)} Setelan</button>
  </div>
  <div class="am-row">
    <div class="am-left">
      <button class="am-thumb" data-act="gallery" id="amThumb" title="Buka Galeri" aria-label="Buka Galeri">${ic('image', 20)}</button>
      <button class="am-quick-send" data-act="sendpesan" id="amQuickSend" title="Kirim hasil terakhir ke Pesan" aria-label="Kirim ke Pesan">${ic('send', 15)}<span>Kirim ke Pesan</span></button>
    </div>
    <button class="am-shutter" data-act="snap" id="amShutter" aria-label="Ambil foto"><i></i></button>
    <div class="am-right">
      <button class="am-round" data-act="switch" title="Ganti kamera" aria-label="Ganti kamera">${ic('flip', 22)}</button>
    </div>
  </div>
</div>
<input type="file" accept="image/*" capture="environment" id="amFile" hidden>
</div>`;
  }

  function mountCamera(root) {
    root.innerHTML = camHTML();
    const q = (s) => root.querySelector(s);
    const C = {
      alive: true, stream: null, track: null, audio: null, facing: prefs.facing, devId: null, devs: [], hasTorch: false, mir: false,
      vw: 0, vh: 0, fw: 0, fh: 0, raf: 0, lastT: 0, pvMax: 720, ms: 0, useCv: null, stampSec: 0, tab: null, fthumbs: {},
      busy: false, counting: false, cancel: false, rec: null, recTimer: 0, thumbUrl: null, lastRec: null, rt: 0, torchOn: false
    };
    C.stage = q('#amStage'); C.frame = q('#amFrame'); C.video = q('#amVideo'); C.fx = q('#amFx'); C.stampCv = q('#amStampCv');
    const TAB_TITLE = { filter: 'Filter warna', beauty: 'Percantik wajah', stamp: 'Stempel waktu', settings: 'Setelan kamera' };

    /* ---------------- UI sinkron */
    function syncChips() {
      const fl = q('#amChipFlash'); fl.classList.toggle('act', prefs.flash === 'on');
      fl.title = prefs.flash === 'on' ? (C.hasTorch ? 'Lampu kilat: nyala' : 'Flash layar: nyala') : 'Lampu kilat: mati';
      const tm = q('#amChipTimer'); tm.classList.toggle('on', prefs.timer > 0); tm.querySelector('span').textContent = prefs.timer > 0 ? prefs.timer + ' dtk' : '';
      q('#amChipRatio span').textContent = RATIO_LABEL[prefs.ratio];
      const gr = q('#amChipGrid'); gr.classList.toggle('on', prefs.grid); q('#amGrid').classList.toggle('on', prefs.grid);
      q('#amModePhoto').classList.toggle('on', prefs.mode === 'photo'); q('#amModeVideo').classList.toggle('on', prefs.mode === 'video');
      root.querySelectorAll('[data-act="tab"]').forEach((b) => b.classList.toggle('on', C.tab === b.dataset.v));
      syncShutter();
    }
    function syncShutter() {
      const sh = q('#amShutter');
      sh.classList.toggle('video', prefs.mode === 'video'); sh.classList.toggle('rec', !!C.rec);
      sh.setAttribute('aria-label', prefs.mode === 'video' ? (C.rec ? 'Hentikan rekaman' : 'Mulai rekam') : 'Ambil foto');
      sh.disabled = C.busy;
    }
    const busy = (on) => q('#amBusy').classList.toggle('show', !!on);
    function showMsg(kind, err) {
      const m = q('#amMsg');
      if (!kind) { m.classList.remove('show'); m.innerHTML = ''; return; }
      const T = {
        denied: ['Izin kamera ditolak', 'Aktifkan izin kamera untuk situs ini lewat ikon gembok di bilah alamat peramban, lalu coba lagi.'],
        nocam: ['Kamera tidak ditemukan', 'Tidak ada kamera yang terdeteksi di perangkat ini atau sedang dipakai aplikasi lain.'],
        nomedia: ['Kamera tidak tersedia', 'Peramban ini tidak mendukung akses kamera, atau halaman tidak dibuka lewat HTTPS.'],
        error: ['Kamera gagal dibuka', (err && err.message) || 'Terjadi kesalahan saat membuka kamera.']
      }[kind] || ['Kamera tidak tersedia', ''];
      m.innerHTML = `<div style="color:#818cf8">${ic('camera', 40)}</div><b>${T[0]}</b><div style="max-width:340px">${esc(T[1])}</div><div class="am-chips" style="justify-content:center">${kind !== 'nomedia' ? '<button class="am-c on" data-act="retry">Coba lagi</button>' : ''}<button class="am-c" data-act="filepick">Ambil dari berkas</button></div>`;
      m.classList.add('show');
    }

    /* ---------------- tata letak bingkai (rasio) */
    function ratioNum() {
      if (prefs.ratio === 'native') return Math.max(C.vw, C.vh, 4) / Math.max(1, Math.min(C.vw || 3, C.vh || 3));
      const [a, b] = prefs.ratio.split(':').map(Number); return a / b;
    }
    function layout() {
      const sw = C.stage.clientWidth, sh = C.stage.clientHeight;
      if (!sw || !sh) return;
      const vw = C.vw || 4, vh = C.vh || 3, R0 = ratioNum(), R = vh > vw ? 1 / R0 : R0;
      let fw = sw, fh = sw / R;
      if (fh > sh) { fh = sh; fw = sh * R; }
      C.fw = Math.floor(fw); C.fh = Math.floor(fh);
      C.frame.style.width = C.fw + 'px'; C.frame.style.height = C.fh + 'px';
      redrawStamp();
    }
    const curLines = (final) => stampLines(prefs.stamp, new Date(), { geo: GEO.pos, address: GEO.addr, counter: prefs.counter + 1, final: !!final });
    function redrawStamp() {
      const cv = C.stampCv, dpr = Math.min(W.devicePixelRatio || 1, 2), pw = Math.round(C.fw * dpr), ph = Math.round(C.fh * dpr);
      if (!pw || !ph) return;
      if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
      const x = cv.getContext('2d'); x.clearRect(0, 0, pw, ph);
      if (prefs.stamp.on && !C.useCv) drawStamp(x, pw, ph, prefs.stamp, curLines(false));
    }

    /* ---------------- aliran kamera */
    function stopStream() {
      if (C.stream) C.stream.getTracks().forEach((t) => { try { t.stop(); } catch (e) {} });
      C.stream = null; C.track = null; C.hasTorch = false; C.torchOn = false;
      if (C.video) { try { C.video.srcObject = null; } catch (e) {} }
    }
    async function start() {
      stopStream(); showMsg(null);
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { showMsg('nomedia'); return; }
      const r = { '720': [1280, 720], '1080': [1920, 1080], max: [3840, 2160] }[prefs.res] || [1920, 1080];
      const tries = [
        { video: Object.assign(C.devId ? { deviceId: { exact: C.devId } } : { facingMode: { ideal: C.facing } }, { width: { ideal: r[0] }, height: { ideal: r[1] } }), audio: false },
        { video: true, audio: false }
      ];
      let err = null, s = null;
      for (const c of tries) {
        try { s = await navigator.mediaDevices.getUserMedia(c); break; }
        catch (e) { err = e; if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) break; }
      }
      if (!C.alive) { if (s) s.getTracks().forEach((t) => t.stop()); return; }
      if (!s) { showMsg(err && err.name === 'NotAllowedError' ? 'denied' : err && /NotFound|DevicesNotFound/.test(err.name) ? 'nocam' : 'error', err); return; }
      C.stream = s; C.video.srcObject = s;
      try { await C.video.play(); } catch (e) {}
      if (C.video.readyState < 1) await new Promise((res) => { C.video.onloadedmetadata = res; setTimeout(res, 2000); });
      C.track = s.getVideoTracks()[0];
      const st = (C.track.getSettings && C.track.getSettings()) || {}, caps = (C.track.getCapabilities && C.track.getCapabilities()) || {};
      C.facing = st.facingMode || (C.facing === 'environment' && !C.devId ? 'environment' : 'user');
      C.mir = C.facing === 'user'; C.video.classList.toggle('mir', C.mir);
      C.hasTorch = !!caps.torch;
      C.vw = C.video.videoWidth; C.vh = C.video.videoHeight;
      try { C.devs = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'videoinput'); if (st.deviceId) C.devId = st.deviceId; } catch (e) {}
      layout(); syncChips();
      if (!C.raf) C.raf = requestAnimationFrame(loop);
      if (C.tab === 'filter') { buildFilterThumbs(); renderSheet(); }
    }
    async function switchCam() {
      if (C.devs.length > 1) {
        const i = C.devs.findIndex((d) => d.deviceId === C.devId), n = C.devs[(i + 1) % C.devs.length];
        C.devId = n.deviceId; C.facing = /back|rear|environment|belakang/i.test(n.label) ? 'environment' : /front|user|depan/i.test(n.label) ? 'user' : (C.facing === 'user' ? 'environment' : 'user');
      } else if ('ontouchstart' in W || (navigator.maxTouchPoints || 0) > 0) {
        C.devId = null; C.facing = C.facing === 'user' ? 'environment' : 'user';
      } else { toast('Hanya satu kamera terdeteksi'); return; }
      prefs.facing = C.facing; savePrefs(); await start();
    }

    /* ---------------- pratinjau (kanvas hanya dipakai bila ada efek/rekam berefek) */
    function loop(ts) {
      C.raf = requestAnimationFrame(loop);
      const v = C.video;
      if (!C.alive || !C.stream || v.readyState < 2 || !v.videoWidth) return;
      if (v.videoWidth !== C.vw || v.videoHeight !== C.vh) { C.vw = v.videoWidth; C.vh = v.videoHeight; layout(); }
      const P = getP(), fx = fxActive(P), rec = C.rec, useCv = fx || !!(rec && rec.fx);
      if (useCv !== C.useCv) {
        C.useCv = useCv; C.fx.style.display = useCv ? 'block' : 'none'; v.style.visibility = useCv ? 'hidden' : 'visible'; C.stampCv.style.display = useCv ? 'none' : 'block';
        if (!useCv) redrawStamp();
      }
      if (!useCv) { const sec = Math.floor(Date.now() / 1000); if (sec !== C.stampSec) { C.stampSec = sec; redrawStamp(); } return; }
      if (ts - C.lastT < 28 || !C.fw) return;
      C.lastT = ts;
      const t0 = performance.now(), dpr = Math.min(W.devicePixelRatio || 1, 2), q2 = Math.min(dpr, C.pvMax / Math.max(C.fw, C.fh));
      const pw = Math.max(2, Math.round(C.fw * q2)), ph = Math.max(2, Math.round(C.fh * q2)), cv = C.fx;
      if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; C.fxCtx = cv.getContext('2d', { willReadFrequently: true }); }
      const ctx = C.fxCtx || (C.fxCtx = cv.getContext('2d', { willReadFrequently: true })), cr = cropRect(v.videoWidth, v.videoHeight, C.fw / C.fh);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (C.mir) { ctx.translate(pw, 0); ctx.scale(-1, 1); }
      ctx.drawImage(v, cr.sx, cr.sy, cr.sw, cr.sh, 0, 0, pw, ph);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (fx) { const id = ctx.getImageData(0, 0, pw, ph); processPixels(id.data, pw, ph, P); ctx.putImageData(id, 0, 0); }
      if (prefs.stamp.on) drawStamp(ctx, pw, ph, prefs.stamp, curLines(false));
      const dt = performance.now() - t0; C.ms = C.ms ? C.ms * 0.85 + dt * 0.15 : dt;
      if (C.ms > 38 && C.pvMax > 360) C.pvMax = Math.max(360, C.pvMax * 0.85);
      else if (C.ms < 14 && C.pvMax < 1080 && !rec) C.pvMax = Math.min(1080, C.pvMax * 1.06);
    }

    /* ---------------- jepret foto */
    async function produce(source, sw, sh, o) {
      const cr = cropRect(sw, sh, o.R), cap = { sd: 1280, hd: 1920, max: Infinity }[prefs.quality] || 1920;
      let ow = Math.round(cr.sw), oh = Math.round(cr.sh);
      const k = Math.min(1, cap / Math.max(ow, oh)); ow = Math.max(1, Math.round(ow * k)); oh = Math.max(1, Math.round(oh * k));
      const P = getP(), eff = fxActive(P) || prefs.stamp.on;
      let orig = null;
      if (prefs.saveOriginal && eff) {
        const c0 = renderProcessed(source, cr.sx, cr.sy, cr.sw, cr.sh, ow, oh, { mirror: o.mirror });
        orig = { blob: await toBlob(c0, 'image/jpeg', 0.92), thumb: await makeThumb(c0, ow, oh, 360) };
      }
      const cv = renderProcessed(source, cr.sx, cr.sy, cr.sw, cr.sh, ow, oh, { mirror: o.mirror, P });
      if (prefs.stamp.on) drawStamp(cv.getContext('2d'), ow, oh, prefs.stamp, stampLines(prefs.stamp, o.date, { geo: GEO.pos, address: GEO.addr, counter: prefs.counter + 1, final: true }));
      const blob = await toBlob(cv, 'image/jpeg', 0.92), thumb = await makeThumb(cv, ow, oh, 360), t = o.date.getTime();
      const rec = {
        id: uid(), kind: 'photo', created: t, w: ow, h: oh, size: blob.size, mime: 'image/jpeg', blob, thumb, fav: false, src: o.src || 'camera', name: stampName('photo', t, 'jpg'),
        meta: { filter: P.filter, filterAmt: P.filterAmt, beauty: Object.assign({}, P.beauty), stamp: !!prefs.stamp.on, facing: o.facing || null, geo: prefs.stamp.gps && GEO.pos ? { lat: GEO.pos.lat, lng: GEO.pos.lng } : null }
      };
      await saveRec(rec);
      if (orig) await saveRec({ id: uid(), kind: 'photo', created: t - 1, w: ow, h: oh, size: orig.blob.size, mime: 'image/jpeg', blob: orig.blob, thumb: orig.thumb, fav: false, src: o.src || 'camera', name: stampName('photo', t - 1, 'jpg').replace('IMG_', 'ORI_'), meta: { original: true } });
      if (prefs.stamp.on && prefs.stamp.counter) { prefs.counter++; savePrefs(); }
      return rec;
    }
    async function preFlash() {
      if (prefs.flash !== 'on') return;
      if (C.hasTorch) { try { await C.track.applyConstraints({ advanced: [{ torch: true }] }); C.torchOn = true; } catch (e) {} await sleep(260); }
      else { q('#amSF').style.display = 'block'; await sleep(380); }
    }
    async function postFlash() {
      q('#amSF').style.display = 'none';
      if (C.torchOn && prefs.mode !== 'video') { try { await C.track.applyConstraints({ advanced: [{ torch: false }] }); } catch (e) {} C.torchOn = false; }
    }
    async function countdown(n) {
      C.counting = true; C.cancel = false;
      const el = q('#amCount');
      for (let i = n; i > 0; i--) {
        if (C.cancel || !C.alive) break;
        el.hidden = false; el.textContent = i; beep(i === 1 ? 1100 : 760, 0.09, 0.06); await sleep(1000);
      }
      el.hidden = true; C.counting = false;
      return !C.cancel && C.alive;
    }
    async function updateThumb(rec) {
      const r = rec || (await mLatest());
      if (!C.alive) return;
      C.lastRec = r || null;
      const b = q('#amThumb');
      if (C.thumbUrl) { URL.revokeObjectURL(C.thumbUrl); C.thumbUrl = null; }
      if (r && r.thumb) { C.thumbUrl = URL.createObjectURL(r.thumb); b.style.backgroundImage = `url(${C.thumbUrl})`; b.innerHTML = ''; }
      else { b.style.backgroundImage = ''; b.innerHTML = ic('image', 20); }
      const qs = q('#amQuickSend');
      if (qs) qs.classList.toggle('show', !!(r && host().shareToPesaner));
    }
    async function snap() {
      if (C.counting) { C.cancel = true; return; }
      if (!C.stream) { q('#amFile').click(); return; }
      if (prefs.mode === 'video') { if (C.rec) recStop(); else recStart(); return; }
      if (C.busy) return;
      if (prefs.timer > 0 && !(await countdown(prefs.timer))) return;
      C.busy = true; syncShutter();
      try {
        await preFlash();
        const fl = q('#amFlash'); fl.style.opacity = '0.85'; setTimeout(() => { fl.style.opacity = '0'; }, 140);
        beep(1500, 0.05, 0.07); beep(900, 0.08, 0.05);
        try { if (navigator.vibrate) navigator.vibrate(18); } catch (e) {}
        const v = C.video, date = new Date();
        busy(true); await raf();
        const rec = await produce(v, v.videoWidth, v.videoHeight, { R: C.fw / C.fh, mirror: C.mir && prefs.mirrorSave, date, facing: C.facing });
        toast('Foto disimpan ke Galeri'); updateThumb(rec);
      } catch (e) { if (!(e && e.name === 'QuotaExceededError')) toast('Gagal mengambil foto'); }
      finally { await postFlash(); C.busy = false; busy(false); syncShutter(); }
    }
    async function processFile(file) {
      if (!file) return;
      busy(true); await raf();
      try {
        const bmp = await loadBitmap(file), d = srcSize(bmp);
        const rec = await produce(bmp, d.w, d.h, { R: d.w / d.h, mirror: false, date: new Date(), src: 'camera' });
        toast('Foto disimpan ke Galeri'); updateThumb(rec);
      } catch (e) { toast('Berkas gambar tidak dapat dibaca'); }
      busy(false);
    }

    /* ---------------- rekam video */
    function recStart() {
      return recStart0().catch((e) => {
        if (W.console) console.error('rekam video gagal', e);
        const r = C.rec; C.rec = null; clearInterval(C.recTimer);
        try { if (r && r.mr && r.mr.state !== 'inactive') r.mr.stop(); } catch (er) {}
        if (C.audio) { C.audio.getTracks().forEach((t) => t.stop()); C.audio = null; }
        if (C.alive) { q('#amRec').classList.remove('show'); syncShutter(); }
        toast('Gagal memulai rekaman video');
      });
    }
    async function recStart0() {
      const fx = prefs.stamp.on || fxActive(getP());
      const rec = { fx, chunks: [], mr: null, t0: 0, posterP: null, size: null, stopped: false };
      C.rec = rec; syncShutter();
      const lab = q('#amRec'); lab.textContent = '● Menyiapkan…'; lab.classList.add('show');
      const abort = () => { if (C.audio) { C.audio.getTracks().forEach((t) => t.stop()); C.audio = null; } if (C.alive && C.rec === rec) { C.rec = null; } if (C.alive) { lab.classList.remove('show'); syncShutter(); } };
      let vt;
      if (fx) {
        await raf(); await raf();
        if (rec.stopped || !C.alive) { abort(); return; }
        if (!C.fx.captureStream) { abort(); toast('Peramban ini belum mendukung rekam video dengan efek'); return; }
        vt = C.fx.captureStream(30).getVideoTracks();
      } else vt = C.stream.getVideoTracks();
      let at = [];
      try { C.audio = await navigator.mediaDevices.getUserMedia({ audio: true }); at = C.audio.getAudioTracks(); } catch (e) { toast('Mikrofon tidak tersedia — video direkam tanpa suara'); }
      if (rec.stopped || !C.alive) { abort(); return; }
      const mime = pickMime();
      let mr;
      try { mr = new MediaRecorder(new MediaStream(vt.concat(at)), mime ? { mimeType: mime, videoBitsPerSecond: fx ? 3500000 : 6000000 } : undefined); }
      catch (e) { abort(); toast('Perekaman video tidak didukung peramban ini'); return; }
      const src = fx ? C.fx : C.video, sz = srcSize(src);
      rec.size = sz; rec.mr = mr;
      rec.posterP = makeThumb(src, sz.w, sz.h, 360).catch(() => null); // bingkai awal diambil sekarang, kompresi di latar
      mr.ondataavailable = (ev) => { if (ev.data && ev.data.size) rec.chunks.push(ev.data); };
      mr.onstop = () => finishRec(rec, mime, mr.mimeType);
      rec.t0 = Date.now(); mr.start(400);
      if (prefs.flash === 'on' && C.hasTorch) { try { await C.track.applyConstraints({ advanced: [{ torch: true }] }); C.torchOn = true; } catch (e) {} }
      const tick = () => { lab.textContent = '● REC ' + fmtDur((Date.now() - rec.t0) / 1000); };
      tick(); C.recTimer = setInterval(tick, 250); syncShutter();
    }
    function recStop() {
      const rec = C.rec; if (!rec) return;
      rec.stopped = true; clearInterval(C.recTimer); C.rec = null;
      try { if (rec.mr && rec.mr.state !== 'inactive') rec.mr.stop(); } catch (e) {}
      if (C.alive) { q('#amRec').classList.remove('show'); syncShutter(); }
      if (C.torchOn) { try { C.track.applyConstraints({ advanced: [{ torch: false }] }); } catch (e) {} C.torchOn = false; }
    }
    async function finishRec(rec, mime, realMime) {
      if (C.audio) { C.audio.getTracks().forEach((t) => t.stop()); C.audio = null; }
      const type = realMime || mime || 'video/webm';
      if (!rec.chunks.length) { toast('Rekaman terlalu singkat — coba lagi'); return; }
      const blob = new Blob(rec.chunks, { type }), t = rec.t0, dur = (Date.now() - rec.t0) / 1000, ext = /mp4/.test(type) ? 'mp4' : 'webm';
      const poster = rec.posterP ? await rec.posterP : null;
      const r = { id: uid(), kind: 'video', created: t, w: rec.size ? rec.size.w : 0, h: rec.size ? rec.size.h : 0, size: blob.size, mime: type, blob, thumb: poster, fav: false, src: 'camera', name: stampName('video', t, ext), dur, meta: { filter: prefs.filter, stamp: rec.fx && prefs.stamp.on } };
      try { await saveRec(r); toast('Video disimpan ke Galeri (' + fmtDur(dur) + ')'); if (C.alive) updateThumb(r); } catch (e) {}
    }

    /* ---------------- panel (sheet) */
    function buildFilterThumbs() {
      const S = 64, c = makeCanvas(S, S), x = c.getContext('2d', { willReadFrequently: true });
      if (C.video && C.video.videoWidth > 0) {
        const cr = cropRect(C.video.videoWidth, C.video.videoHeight, 1);
        x.save(); if (C.mir) { x.translate(S, 0); x.scale(-1, 1); } x.drawImage(C.video, cr.sx, cr.sy, cr.sw, cr.sh, 0, 0, S, S); x.restore();
      } else {
        const g = x.createLinearGradient(0, 0, S, S); g.addColorStop(0, '#f59e0b'); g.addColorStop(0.5, '#ec4899'); g.addColorStop(1, '#3b82f6');
        x.fillStyle = g; x.fillRect(0, 0, S, S); x.fillStyle = 'rgba(255,224,200,.92)'; x.beginPath(); x.arc(32, 28, 12, 0, 7); x.fill(); x.fillStyle = 'rgba(30,40,70,.9)'; x.fillRect(0, 46, S, 18);
      }
      const base = x.getImageData(0, 0, S, S);
      for (const f of FILTERS) {
        const id = new ImageData(new Uint8ClampedArray(base.data), S, S);
        if (f.id !== 'normal') runColor(id.data, S, S, buildColor({ filter: f.id, filterAmt: 100 }));
        x.putImageData(id, 0, 0); C.fthumbs[f.id] = c.toDataURL('image/jpeg', 0.72);
      }
    }
    const bodies = {
      filter() {
        return `<div class="am-sec"><div class="am-fstrip" role="listbox" aria-label="Filter">${FILTERS.map((f) => `<div class="am-f ${prefs.filter === f.id ? 'on' : ''}" role="option" aria-selected="${prefs.filter === f.id}" tabindex="0" data-act="filter" data-id="${f.id}">${C.fthumbs[f.id] ? `<img src="${C.fthumbs[f.id]}" alt="">` : '<div class="ph"></div>'}<span>${f.name}</span></div>`).join('')}</div>${sld('Intensitas filter', 'filterAmt', 0, 100, 1, '%')}</div>`;
      },
      beauty() {
        const b = prefs.beauty, cur = Object.keys(BEAUTY_PRESETS).find((k) => BEAUTY_PRESETS[k].join() === [b.smooth, b.bright, b.blush, b.sharpen].join()) || '';
        return `<div class="am-sec"><h4>Preset</h4><div class="am-chips">${[['off', 'Mati'], ['alami', 'Alami'], ['lembut', 'Lembut'], ['glam', 'Glam']].map((p) => `<button class="am-c ${cur === p[0] ? 'on' : ''}" data-act="bpreset" data-v="${p[0]}">${p[1]}</button>`).join('')}</div></div>
<div class="am-sec">${sld('Haluskan kulit', 'beauty.smooth', 0, 100, 1, '')}${sld('Cerahkan kulit', 'beauty.bright', 0, 100, 1, '')}${sld('Rona pipi', 'beauty.blush', 0, 100, 1, '')}${sld('Ketajaman detail', 'beauty.sharpen', 0, 100, 1, '')}
<p class="am-note">Efek mengenali area berwarna kulit lalu menghaluskannya sambil menjaga tepi (mata, bibir, rambut). Tidak membentuk ulang wajah. Hasil terbaik dengan cahaya merata.</p></div>`;
      },
      stamp() {
        const S = prefs.stamp, colors = ['#ffffff', '#facc15', '#ff9a1f', '#ef4444', '#4ade80', '#22d3ee', '#f472b6', '#000000'];
        const geoNote = S.on && (S.gps || S.address) ? (GEO.pos ? `Lokasi aktif (akurasi ±${Math.round(GEO.pos.acc || 0)} m).` : GEO.err ? 'Izin lokasi ditolak atau tidak tersedia — baris lokasi dilewati pada hasil foto.' : 'Mencari lokasi…') : '';
        return `<div class="am-sec">${tog('Aktifkan stempel waktu', 'stamp.on')}<div class="am-chips" style="margin-top:6px">${[['standar', 'Standar'], ['film', 'Film retro'], ['dokumentasi', 'Dokumentasi'], ['minimal', 'Minimal']].map((p) => `<button class="am-c" data-act="spreset" data-v="${p[0]}">${p[1]}</button>`).join('')}</div></div>
<div class="am-sec"><h4>Isi stempel</h4>${tog('Tanggal', 'stamp.date')}${tog('Jam', 'stamp.time')}${tog('Detik', 'stamp.seconds')}${tog('Nama hari', 'stamp.weekday')}${tog('Zona waktu (WIB/WITA/WIT)', 'stamp.tz')}${tog('Koordinat GPS', 'stamp.gps')}${tog('Alamat (butuh internet)', 'stamp.address')}${tog('Nomor foto berurutan', 'stamp.counter')}${tog('Label “andu OS”', 'stamp.device')}
<div class="am-r2" style="display:block"><div style="margin-bottom:5px">Teks kustom</div><input class="am-inp" type="text" maxlength="80" placeholder="Nama, proyek, lokasi kerja…" value="${esc(S.custom)}" data-path="stamp.custom" data-t="s"></div>${geoNote ? `<p class="am-note">${geoNote}</p>` : ''}</div>
<div class="am-sec"><h4>Format</h4>${sel('Format tanggal', 'stamp.dateFmt', [['dmy', '06/12/2026'], ['mdy', '12/06/2026'], ['ymd', '2026-12-06'], ['dMy', '06 Des 2026'], ['dMMMMy', '6 Desember 2026'], ['film', '’26 12 06 (film)']])}${sel('Format jam', 'stamp.timeFmt', [['24', '24 jam'], ['12', '12 jam (AM/PM)']])}${sel('Zona waktu', 'stamp.tzMode', [['device', 'Mengikuti perangkat'], ['wib', 'WIB (UTC+7)'], ['wita', 'WITA (UTC+8)'], ['wit', 'WIT (UTC+9)'], ['utc', 'UTC']])}${sel('Tata letak', 'stamp.layout', [['stack', 'Bertumpuk'], ['compact', 'Satu baris'], ['film', 'Gaya film']])}</div>
<div class="am-sec"><h4>Tampilan</h4><div class="am-r2"><span>Posisi</span><div class="am-pos">${['tl', 'tc', 'tr', 'ml', 'mc', 'mr', 'bl', 'bc', 'br'].map((p) => `<button class="${S.pos === p ? 'on' : ''}" data-set="stamp.pos" data-v="${p}" aria-label="Posisi ${p}"></button>`).join('')}</div></div>
${sld('Ukuran teks', 'stamp.size', 1.5, 8, 0.1, '%')}${sld('Jarak dari tepi', 'stamp.margin', 0.5, 8, 0.1, '%')}
<div class="am-r2"><span>Jenis huruf</span><div class="am-chips">${[['sans', 'Sans'], ['mono', 'Mono'], ['serif', 'Serif'], ['digital', 'Digital']].map((f) => chip('stamp.font', f[0], f[1], S.font)).join('')}</div></div>
<div class="am-r2"><span>Warna</span><div class="am-sw-row">${colors.map((c) => `<button class="am-col ${S.color.toLowerCase() === c ? 'on' : ''}" style="background:${c}" data-set="stamp.color" data-v="${c}" aria-label="Warna ${c}"></button>`).join('')}<input type="color" class="am-color" value="${S.color}" data-path="stamp.color" data-t="s" aria-label="Warna kustom"></div></div>
<div class="am-r2"><span>Gaya</span><div class="am-chips">${[['none', 'Polos'], ['shadow', 'Bayangan'], ['outline', 'Garis tepi'], ['box', 'Kotak gelap'], ['solid', 'Kotak warna']].map((f) => chip('stamp.style', f[0], f[1], S.style)).join('')}</div></div>
${S.style === 'box' ? sld('Kepekatan latar kotak', 'stamp.bgOpacity', 0, 1, 0.05, '') : ''}${sld('Opasitas teks', 'stamp.opacity', 0.2, 1, 0.05, '')}</div>
<p class="am-note">Stempel dicetak permanen pada foto saat dijepret (juga pada video bila stempel aktif). Pratinjau di layar sama dengan hasil akhir.</p>`;
      },
      settings() {
        return `<div class="am-sec"><h4>Pengambilan</h4><div class="am-r2"><span>Rasio</span><div class="am-chips">${RATIOS.map((r) => chip('ratio', r, RATIO_LABEL[r], prefs.ratio)).join('')}</div></div>
<div class="am-r2"><span>Timer</span><div class="am-chips">${TIMERS.map((t) => chip('timer', t, t ? t + ' dtk' : 'Mati', prefs.timer, 'n')).join('')}</div></div>
${sel('Kualitas foto', 'quality', [['sd', 'Hemat (maks. 1280 px)'], ['hd', 'Tinggi (maks. 1920 px)'], ['max', 'Maksimum (resolusi kamera)']])}${sel('Resolusi kamera', 'res', [['720', '720p'], ['1080', '1080p'], ['max', 'Setinggi mungkin (4K)']])}</div>
<div class="am-sec"><h4>Pilihan</h4>${tog('Garis bantu 3×3', 'grid')}${tog('Cerminkan hasil kamera depan', 'mirrorSave')}${tog('Suara rana & timer', 'sound')}${tog('Simpan juga salinan asli (tanpa efek)', 'saveOriginal')}</div>
<div class="am-sec"><button class="am-link" data-act="reset">Kembalikan semua pengaturan kamera ke bawaan</button></div>`;
      }
    };
    function renderSheet() {
      const body = q('#amSheetBody'), top = body.scrollTop;
      if (!C.tab) return;
      body.innerHTML = bodies[C.tab](); body.scrollTop = top;
      q('#amSheetTitle').textContent = TAB_TITLE[C.tab];
    }
    function openTab(t) {
      if (C.tab === t) { closeSheet(); return; }
      C.tab = t;
      if (t === 'filter') buildFilterThumbs();
      renderSheet(); q('#amSheet').classList.add('open'); syncChips();
    }
    function closeSheet() { C.tab = null; q('#amSheet').classList.remove('open'); syncChips(); }

    /* ---------------- preferensi */
    function afterPref(path, val) {
      if (path.indexOf('stamp.') === 0) {
        if (prefs.stamp.on && (prefs.stamp.gps || prefs.stamp.address)) geoStart();
        if (path === 'stamp.address' && val) geoAddress();
        redrawStamp();
      }
      if (path === 'ratio') layout();
      if (path === 'res') { clearTimeout(C.rt); C.rt = setTimeout(() => { if (C.alive) start(); }, 250); }
      syncChips();
    }
    function setPref(path, val) { setPath(prefs, path, val); savePrefs(); afterPref(path, val); }

    function act(name, t) {
      const v = t.dataset.v;
      switch (name) {
        case 'snap': snap(); break;
        case 'switch': switchCam(); break;
        case 'gallery': (host().navigate || (() => {}))('gallery'); break;
        case 'sendpesan':
          if (C.lastRec && C.lastRec.blob) {
            const r = C.lastRec;
            const file = new File(
              [r.blob],
              r.name || `IMG_${r.created || Date.now()}.${r.kind === 'video' ? 'webm' : 'jpg'}`,
              { type: r.mime || (r.blob && r.blob.type) || 'image/jpeg' }
            );
            if (host().shareToPesaner) host().shareToPesaner([file]);
            else shareRecs([r]);
          } else {
            toast('Ambil foto atau video terlebih dahulu');
          }
          break;
        case 'tab': openTab(v); break;
        case 'closesheet': closeSheet(); break;
        case 'mode':
          if (C.rec) { toast('Hentikan rekaman dulu'); break; }
          prefs.mode = v; savePrefs(); syncChips(); break;
        case 'flash': setPref('flash', prefs.flash === 'on' ? 'off' : 'on'); if (prefs.flash === 'on') toast(C.hasTorch ? 'Lampu kilat nyala' : 'Flash layar nyala'); break;
        case 'timer': setPref('timer', TIMERS[(TIMERS.indexOf(prefs.timer) + 1) % TIMERS.length]); break;
        case 'ratio': setPref('ratio', RATIOS[(RATIOS.indexOf(prefs.ratio) + 1) % RATIOS.length]); break;
        case 'grid': setPref('grid', !prefs.grid); break;
        case 'filter': prefs.filter = t.dataset.id; savePrefs(); renderSheet(); break;
        case 'bpreset': { const p = BEAUTY_PRESETS[v]; prefs.beauty = { smooth: p[0], bright: p[1], blush: p[2], sharpen: p[3] }; savePrefs(); renderSheet(); break; }
        case 'spreset': Object.assign(prefs.stamp, STAMP_PRESETS[v], { on: true }); savePrefs(); afterPref('stamp.on', true); renderSheet(); break;
        case 'retry': start(); break;
        case 'filepick': q('#amFile').click(); break;
        case 'reset': prefs = DEFAULTS(); savePrefs(); C.facing = prefs.facing; renderSheet(); layout(); syncChips(); start(); break;
      }
    }
    root.addEventListener('click', (e) => {
      const t = e.target.closest('[data-act],[data-set],[data-tog]');
      if (t && root.contains(t)) {
        if (t.dataset.act) return act(t.dataset.act, t);
        if (t.dataset.set) { setPref(t.dataset.set, conv(t.dataset.v, t.dataset.t)); renderSheet(); return; }
        if (t.dataset.tog) { setPref(t.dataset.tog, !getPath(prefs, t.dataset.tog)); renderSheet(); return; }
      }
      // ketuk di bingkai = fokus
      const fr = e.target.closest('#amFrame');
      if (fr && C.stream) {
        const r = fr.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, f = q('#amFocus');
        f.style.left = x + 'px'; f.style.top = y + 'px'; f.classList.add('show'); setTimeout(() => f.classList.remove('show'), 700);
        try { if (C.track && C.track.applyConstraints) C.track.applyConstraints({ advanced: [{ pointsOfInterest: [{ x: x / r.width, y: y / r.height }] }] }).catch(() => {}); } catch (err) {}
      }
    });
    root.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-act="filter"]')) { e.preventDefault(); act('filter', e.target); } });
    root.addEventListener('input', (e) => {
      const t = e.target;
      if (!t.dataset || !t.dataset.path) return;
      const v = conv(t.value, t.dataset.t);
      setPath(prefs, t.dataset.path, v); savePrefs();
      const l = root.querySelector(`[data-lbl="${t.dataset.path}"]`); if (l) l.textContent = v + (t.dataset.u || '');
      afterPref(t.dataset.path, v);
    });
    root.addEventListener('change', (e) => {
      const t = e.target;
      if (t.tagName === 'SELECT' && t.dataset.path) { setPref(t.dataset.path, conv(t.value, t.dataset.t)); renderSheet(); }
      if (t.id === 'amFile') { processFile(t.files && t.files[0]); t.value = ''; }
    });
    const onKey = (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (/INPUT|SELECT|TEXTAREA|BUTTON/.test(tag) && e.key === ' ') return;
      if (/INPUT|SELECT|TEXTAREA/.test(tag)) return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); snap(); }
    };
    document.addEventListener('keydown', onKey);
    const onVis = () => { if (document.hidden) { if (!C.rec) stopStream(); } else if (C.alive && !C.stream) start(); };
    document.addEventListener('visibilitychange', onVis);
    const ro = W.ResizeObserver ? new ResizeObserver(() => layout()) : null;
    if (ro) ro.observe(C.stage);
    GEO.onChange = () => { redrawStamp(); if (C.tab === 'stamp') renderSheet(); };
    if (prefs.stamp.on && (prefs.stamp.gps || prefs.stamp.address)) geoStart();

    function destroy() {
      C.alive = false; clearTimeout(C.rt); cancelAnimationFrame(C.raf); clearInterval(C.recTimer); C.cancel = true;
      if (C.rec) { try { if (C.rec.mr && C.rec.mr.state !== 'inactive') C.rec.mr.stop(); } catch (e) {} C.rec = null; }
      if (C.audio) C.audio.getTracks().forEach((t) => t.stop());
      stopStream(); geoStop(); GEO.onChange = null;
      if (ro) ro.disconnect();
      document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onVis);
      if (C.thumbUrl) URL.revokeObjectURL(C.thumbUrl);
      root.innerHTML = '';
    }
    syncChips(); layout(); updateThumb(); start();
    return { destroy, _C: C };
  }

  /* ================================================================= GALERI */
  function dayLabel(ms) {
    const d = new Date(ms), n = new Date(), sd = (a) => new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime();
    const diff = Math.round((sd(n) - sd(d)) / 86400000);
    return diff === 0 ? 'Hari ini' : diff === 1 ? 'Kemarin' : `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }
  function fullDate(ms) { const d = new Date(ms); return `${DAYS_L[d.getDay()]}, ${d.getDate()} ${MONTHS_L[d.getMonth()]} ${d.getFullYear()} • ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`; }
  async function wallpaperBlob(rec) {
    const bmp = await loadBitmap(rec.blob), d = srcSize(bmp), k = Math.min(1, 1920 / Math.max(d.w, d.h));
    const c = makeCanvas(Math.max(1, Math.round(d.w * k)), Math.max(1, Math.round(d.h * k)));
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return toBlob(c, 'image/jpeg', 0.86);
  }
  async function nativeShareFiles(files) {
    if (navigator.canShare && navigator.canShare({ files })) {
      try { await navigator.share({ files, title: 'andu OS' }); return true; }
      catch (e) { if (e && e.name === 'AbortError') return true; }
    }
    return false;
  }

  async function shareRecs(recs) {
    if (!recs || !recs.length) return;
    const files = recs.map((r, i) => new File(
      [r.blob],
      r.name || `IMG_${r.created || Date.now()}_${i}.${r.kind === 'video' ? 'webm' : 'jpg'}`,
      { type: r.mime || (r.blob && r.blob.type) || 'image/jpeg' }
    ));

    // Jika berjalan di dalam andu OS dengan dukungan shareToPesaner, tampilkan pilihan tujuan
    if (W.AnduHost && typeof W.AnduHost.shareToPesaner === 'function') {
      const old = document.getElementById('amShareSheet');
      if (old) old.remove();

      const sheet = document.createElement('div');
      sheet.id = 'amShareSheet';
      sheet.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);backdrop-filter:blur(8px);display:flex;align-items:flex-end;justify-content:center;padding:16px;';
      sheet.innerHTML = `
        <div style="width:100%;max-width:360px;background:rgba(24,26,34,.96);color:#fff;border:1px solid rgba(255,255,255,.15);border-radius:22px;padding:16px;box-shadow:0 20px 50px rgba(0,0,0,.5);font-family:inherit;">
          <div style="font-weight:700;font-size:15px;text-align:center;margin-bottom:12px;">Bagikan ${files.length} Media</div>
          <div style="display:flex;flex-direction:column;gap:9px;">
            <button type="button" data-sh="pesaner" style="padding:12px 14px;border:0;border-radius:14px;background:linear-gradient(135deg,#3b82f6,#2563eb);color:#fff;font-weight:700;font-size:14px;cursor:pointer;">💬 Kirim ke Pesan (Pesaner)</button>
            <button type="button" data-sh="native" style="padding:11px 14px;border:1px solid rgba(255,255,255,.16);border-radius:14px;background:rgba(255,255,255,.08);color:#fff;font-weight:600;font-size:13.5px;cursor:pointer;">📤 Bagikan ke Aplikasi Lain (Sistem)</button>
            <button type="button" data-sh="close" style="padding:9px;border:0;border-radius:12px;background:transparent;color:#94a3b8;font-size:13px;cursor:pointer;">Batal</button>
          </div>
        </div>`;

      sheet.addEventListener('click', async (ev) => {
        if (ev.target === sheet) { sheet.remove(); return; }
        const btn = ev.target.closest('[data-sh]');
        if (!btn) return;
        const actSh = btn.dataset.sh;
        sheet.remove();
        if (actSh === 'pesaner') {
          W.AnduHost.shareToPesaner(files);
        } else if (actSh === 'native') {
          const ok = await nativeShareFiles(files);
          if (!ok) {
            recs.forEach((r) => downloadBlob(r.blob, r.name));
            toast('Berbagi sistem tidak didukung — berkas diunduh');
          }
        }
      });
      document.body.appendChild(sheet);
      return;
    }

    const ok = await nativeShareFiles(files);
    if (!ok) {
      recs.forEach((r) => downloadBlob(r.blob, r.name));
      toast('Berbagi langsung tidak didukung — berkas diunduh');
    }
  }
  function filterThumbs(src, sw, sh) {
    const S = 64, c = makeCanvas(S, S), x = c.getContext('2d', { willReadFrequently: true }), out = {}, cr = cropRect(sw, sh, 1);
    x.drawImage(src, cr.sx, cr.sy, cr.sw, cr.sh, 0, 0, S, S);
    const base = x.getImageData(0, 0, S, S);
    for (const f of FILTERS) {
      const id = new ImageData(new Uint8ClampedArray(base.data), S, S);
      if (f.id !== 'normal') runColor(id.data, S, S, buildColor({ filter: f.id, filterAmt: 100 }));
      x.putImageData(id, 0, 0); out[f.id] = c.toDataURL('image/jpeg', 0.72);
    }
    return out;
  }

  function mountGallery(root, opts) {
    opts = opts || {};
    const G = { alive: true, items: [], tab: 'all', sel: new Set(), selMode: false, urls: new Map(), view: null, edit: null, info: false, pick: !!opts.pick, armed: null, armT: 0, Z: { s: 1, x: 0, y: 0 }, vurl: null };
    root.innerHTML = `<div class="am-root am-gal">
<div class="am-gh"><h2>Galeri <small id="amGCount"></small></h2>
  <button class="am-gbtn" data-act="import">${ic('upload', 15)} Impor</button>
  <button class="am-gbtn" data-act="selmode" id="amSelBtn">${ic('select', 15)} Pilih</button>
  <button class="am-gbtn pri" data-act="camera">${ic('camera', 15)} Kamera</button></div>
<div class="am-banner" id="amBanner" hidden><span>Pilih satu foto untuk dijadikan wallpaper</span><button class="am-link" data-act="cancelpick">Batal</button></div>
<div class="am-gt" id="amGTabs">${[['all', 'Semua'], ['fav', 'Favorit'], ['photo', 'Foto'], ['video', 'Video']].map((t) => `<button data-act="gtab" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>
<div class="am-gscroll" id="amScroll"><div class="am-ggrid" id="amGGrid"></div><div class="am-empty" id="amEmpty" hidden></div><div class="am-drop" id="amDrop">Lepas berkas untuk mengimpor ke Galeri</div></div>
<div class="am-seltb" id="amSelTb" hidden><span class="l" id="amSelCount"></span><span class="r">
  <button class="am-gbtn" data-act="selfav">${ic('heart', 14)} Favorit</button><button class="am-gbtn" data-act="seldl">${ic('download', 14)} Unduh</button><button class="am-gbtn" data-act="selshare">${ic('share', 14)} Bagikan</button><button class="am-gbtn" data-act="seldel" id="amSelDel">${ic('trash', 14)} Hapus</button><button class="am-gbtn" data-act="selcancel">Batal</button></span></div>
<input type="file" id="amImp" multiple accept="image/*,video/*" hidden>
<div id="amLayer"></div></div>`;
    const q = (s) => root.querySelector(s), layer = q('#amLayer');

    /* ---------- data & daftar */
    const urlOf = (r) => { let u = G.urls.get(r.id); if (!u && r.thumb) { u = URL.createObjectURL(r.thumb); G.urls.set(r.id, u); } return u || ''; };
    const dropUrl = (id) => { const u = G.urls.get(id); if (u) { URL.revokeObjectURL(u); G.urls.delete(id); } };
    const filtered = () => G.items.filter((r) => (G.tab === 'fav' ? r.fav : G.tab === 'photo' ? r.kind === 'photo' : G.tab === 'video' ? r.kind === 'video' : true));
    async function load() {
      G.items = await mAll();
      const ids = new Set(G.items.map((r) => r.id));
      for (const id of [...G.urls.keys()]) if (!ids.has(id)) dropUrl(id);
      render();
    }
    function render() {
      if (!G.alive) return;
      const list = filtered(), grid = q('#amGGrid'), empty = q('#amEmpty');
      q('#amGCount').textContent = G.items.length ? G.items.length + ' item' : '';
      root.querySelectorAll('[data-act="gtab"]').forEach((b) => b.classList.toggle('on', b.dataset.v === G.tab));
      q('#amSelBtn').classList.toggle('on', G.selMode);
      q('#amBanner').hidden = !G.pick;
      q('#amSelTb').hidden = !G.selMode;
      if (G.selMode) q('#amSelCount').textContent = G.sel.size ? G.sel.size + ' dipilih' : 'Pilih item';
      if (!list.length) {
        grid.innerHTML = ''; empty.hidden = false;
        const msg = G.items.length === 0
          ? ['Galeri masih kosong', 'Ambil foto atau rekam video dengan Kamera, atau impor dari perangkat Anda.', `<button class="am-gbtn pri" data-act="camera">${ic('camera', 15)} Buka Kamera</button> <button class="am-gbtn" data-act="import">${ic('upload', 15)} Impor</button>`]
          : ['Tidak ada item di tab ini', 'Coba tab lain untuk melihat koleksi Anda.', ''];
        empty.innerHTML = `<div class="big">${ic(G.tab === 'fav' ? 'heart' : 'image', 30)}</div><b style="color:var(--app-text)">${msg[0]}</b><div>${msg[1]}</div><div>${msg[2]}</div>`;
        return;
      }
      empty.hidden = true;
      let html = '', last = '';
      for (const r of list) {
        const dl = dayLabel(r.created);
        if (dl !== last) { html += `<div class="am-gday">${dl}</div>`; last = dl; }
        const sel = G.sel.has(r.id);
        html += `<button class="am-gi ${sel ? 'sel' : ''}" data-id="${r.id}" aria-label="${esc(r.kind === 'video' ? 'Video ' : 'Foto ')}${esc(fullDate(r.created))}"><img src="${urlOf(r)}" alt="" loading="lazy" draggable="false">`
          + (G.selMode ? `<span class="tl">${sel ? ic('check', 14) : ''}</span>` : '')
          + (r.fav ? `<span class="tr">${ic('heart', 16).replace('fill="none"', 'fill="currentColor"')}</span>` : '')
          + (r.kind === 'video' ? `<span class="bl">${ic('play', 12)}${fmtDur(r.dur)}</span>` : '') + '</button>';
      }
      grid.innerHTML = html;
    }

    /* ---------- impor */
    async function importFiles(files) {
      files = [...files].filter((f) => /^(image|video)\//.test(f.type));
      if (!files.length) { toast('Tidak ada berkas gambar/video yang dikenali'); return; }
      let ok = 0;
      for (const f of files) {
        try {
          const t = f.lastModified || Date.now();
          if (f.type.startsWith('image/')) {
            const bmp = await loadBitmap(f), d = srcSize(bmp), thumb = await makeThumb(bmp, d.w, d.h, 360);
            await saveRec({ id: uid(), kind: 'photo', created: t, w: d.w, h: d.h, size: f.size, mime: f.type, blob: f, thumb, fav: false, src: 'import', name: f.name || stampName('photo', t, 'jpg'), meta: {} });
          } else {
            const v = await new Promise((res, rej) => { const el = document.createElement('video'), u = URL.createObjectURL(f); el.muted = true; el.preload = 'metadata'; el.onloadeddata = () => { el.currentTime = Math.min(0.1, el.duration || 0); }; el.onseeked = () => res({ el, u }); el.onerror = () => rej(new Error('video')); el.src = u; });
            const thumb = await makeThumb(v.el, v.el.videoWidth, v.el.videoHeight, 360);
            await saveRec({ id: uid(), kind: 'video', created: t, w: v.el.videoWidth, h: v.el.videoHeight, size: f.size, mime: f.type, blob: f, thumb, fav: false, src: 'import', name: f.name, dur: v.el.duration || 0, meta: {} });
            URL.revokeObjectURL(v.u);
          }
          ok++;
        } catch (e) { toast('Tidak dapat membaca: ' + (f.name || 'berkas')); }
      }
      if (ok) { toast(ok + ' berkas diimpor ke Galeri'); await load(); }
    }

    /* ---------- pemilihan banyak */
    function exitSel() { G.selMode = false; G.sel.clear(); disarm(); render(); }
    function disarm() { clearTimeout(G.armT); G.armed = null; const b = q('#amSelDel'); if (b) b.innerHTML = `${ic('trash', 14)} Hapus`; }
    async function delRecs(ids) {
      for (const id of ids) { await mDel(id); dropUrl(id); }
      G.items = G.items.filter((r) => !ids.includes(r.id));
    }

    /* ---------- penampil */
    const cur = () => (G.view ? filtered()[G.view.i] : null);
    function setZ() { const el = q('#amVMain img'); if (el) el.style.transform = `translate(${G.Z.x}px,${G.Z.y}px) scale(${G.Z.s})`; }
    function openViewer(id) {
      const list = filtered(), i = list.findIndex((r) => r.id === id);
      if (i < 0) return;
      G.view = { i }; G.info = false; renderViewer();
    }
    function renderViewer() {
      const r = cur();
      if (!r) { closeViewer(); return; }
      if (G.vurl) { URL.revokeObjectURL(G.vurl); G.vurl = null; }
      G.vurl = URL.createObjectURL(r.blob); G.Z = { s: 1, x: 0, y: 0 }; disarm();
      const n = filtered().length, photo = r.kind === 'photo';
      layer.innerHTML = `<div class="am-view" id="amViewer">
<div class="am-vt"><button class="am-x" data-v="close" aria-label="Tutup">${ic('x', 16)}</button><div class="t">${esc(dayLabel(r.created))} • ${pad2(new Date(r.created).getHours())}:${pad2(new Date(r.created).getMinutes())}<small>${G.view.i + 1} / ${n}</small></div><button class="am-x" data-v="info" aria-label="Info">${ic('info', 16)}</button></div>
<div class="am-vmain" id="amVMain">${photo ? `<img src="${G.vurl}" alt="${esc(r.name)}" draggable="false">` : `<video src="${G.vurl}" controls playsinline autoplay></video>`}
${G.view.i > 0 ? `<button class="am-vnav l" data-v="prev" aria-label="Sebelumnya">${ic('chevL', 20)}</button>` : ''}${G.view.i < n - 1 ? `<button class="am-vnav r" data-v="next" aria-label="Berikutnya">${ic('chevR', 20)}</button>` : ''}</div>
<div class="am-vb">
 <button class="am-va ${r.fav ? 'on' : ''}" data-v="fav">${ic('heart', 21).replace('fill="none"', r.fav ? 'fill="currentColor"' : 'fill="none"')}<span>${r.fav ? 'Favorit' : 'Suka'}</span></button>
 ${photo ? `<button class="am-va" data-v="edit">${ic('edit', 21)}<span>Edit</span></button><button class="am-va" data-v="wall">${ic('wallpaper', 21)}<span>Wallpaper</span></button>` : ''}
 <button class="am-va" data-v="share">${ic('share', 21)}<span>Bagikan</span></button>
 <button class="am-va" data-v="dl">${ic('download', 21)}<span>Unduh</span></button>
 <button class="am-va dng" data-v="del" id="amVDel">${ic('trash', 21)}<span>Hapus</span></button></div>
${G.info ? infoHTML(r) : ''}</div>`;
    }
    function infoHTML(r) {
      const f = r.meta && r.meta.filter && r.meta.filter !== 'normal' ? `${(FILTER_BY_ID[r.meta.filter] || {}).name || r.meta.filter} (${r.meta.filterAmt == null ? 100 : r.meta.filterAmt}%)` : 'Tidak ada';
      const b = r.meta && r.meta.beauty, bt = b && beautyActive(b) ? `Halus ${b.smooth} • Cerah ${b.bright} • Rona ${b.blush} • Tajam ${b.sharpen}` : 'Tidak ada';
      const rows = [['Nama', r.name], ['Jenis', r.kind === 'video' ? 'Video' : 'Foto'], ['Tanggal', fullDate(r.created)], ['Ukuran', fmtBytes(r.size)], ['Resolusi', r.w && r.h ? `${r.w} × ${r.h} px` : '—']];
      if (r.kind === 'video') rows.push(['Durasi', fmtDur(r.dur)]);
      rows.push(['Sumber', { camera: 'Kamera andu OS', import: 'Impor dari perangkat', edit: 'Hasil edit' }[r.src] || r.src]);
      if (r.kind === 'photo') { rows.push(['Filter', f], ['Percantik', bt], ['Stempel waktu', r.meta && r.meta.stamp ? 'Ya' : 'Tidak']); }
      if (r.meta && r.meta.geo) rows.push(['Lokasi', `${r.meta.geo.lat.toFixed(5)}, ${r.meta.geo.lng.toFixed(5)}`]);
      return `<div class="am-info" id="amInfo"><div style="display:flex;justify-content:space-between;align-items:center"><b>Detail</b><button class="am-x" data-v="info" aria-label="Tutup">${ic('x', 16)}</button></div><dl>${rows.map((x) => `<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl></div>`;
    }
    function closeViewer() { G.view = null; G.info = false; if (G.vurl) { URL.revokeObjectURL(G.vurl); G.vurl = null; } disarm(); layer.innerHTML = ''; render(); }
    function nav(d) { if (!G.view) return; const n = filtered().length, i = G.view.i + d; if (i < 0 || i >= n) return; G.view.i = i; renderViewer(); }
    async function setWallpaperFrom(r) {
      try { const b = await wallpaperBlob(r); await (host().setWallpaper || (async () => {}))(b); toast('Wallpaper diganti'); if (G.pick) { G.pick = false; (host().navigate || (() => {}))('settings'); } else closeViewer(); }
      catch (e) { toast('Gagal mengganti wallpaper'); }
    }
    async function viewerAction(a) {
      const r = cur(); if (!r) return;
      switch (a) {
        case 'close': closeViewer(); break;
        case 'prev': nav(-1); break;
        case 'next': nav(1); break;
        case 'info': G.info = !G.info; renderViewer(); break;
        case 'fav': r.fav = !r.fav; await saveRec(r); renderViewer(); break;
        case 'dl': downloadBlob(r.blob, r.name); break;
        case 'share': shareRecs([r]); break;
        case 'wall': setWallpaperFrom(r); break;
        case 'edit': openEdit(r); break;
        case 'del': {
          if (G.armed !== r.id) { G.armed = r.id; const b = q('#amVDel'); b.classList.add('armed'); b.querySelector('span').textContent = 'Yakin?'; G.armT = setTimeout(() => { if (G.alive && G.view) renderViewer(); }, 3000); break; }
          const id = r.id; disarm(); await delRecs([id]);
          if (!filtered().length) { closeViewer(); } else { G.view.i = Math.min(G.view.i, filtered().length - 1); renderViewer(); }
          toast('Dihapus dari Galeri'); break;
        }
      }
    }

    /* ---------- editor */
    async function openEdit(r) {
      busy('Membuka editor…');
      try {
        const bmp = await loadBitmap(r.blob), d = srcSize(bmp), k = Math.min(1, 900 / Math.max(d.w, d.h));
        const pw = Math.max(2, Math.round(d.w * k)), ph = Math.max(2, Math.round(d.h * k)), pc = makeCanvas(pw, ph), px = pc.getContext('2d', { willReadFrequently: true });
        px.drawImage(bmp, 0, 0, pw, ph);
        const E = { r, bmp, d, pw, ph, base: px.getImageData(0, 0, pw, ph), tab: 'filter', P: { filter: 'normal', filterAmt: 100, beauty: { smooth: 0, bright: 0, blush: 0, sharpen: 0 }, adj: { b: 0, c: 0, s: 100 } }, stamp: false, thumbs: filterThumbs(pc, pw, ph), raf: 0 };
        G.edit = E; renderEdit(); paintEdit();
      } catch (e) { toast('Gagal membuka foto untuk diedit'); }
      busy(false);
    }
    function busy(msg) {
      let b = q('#amGBusy');
      if (!msg) { if (b) b.remove(); return; }
      if (!b) { b = document.createElement('div'); b.id = 'amGBusy'; b.className = 'am-busy show'; root.querySelector('.am-root').appendChild(b); }
      b.innerHTML = '<span class="piner-loader pl-md"></span><span></span>'; b.lastChild.textContent = msg;
    }
    function editSliders(items) { return items.map((s) => { const v = getPath(G.edit.P, s[1]); return `<div class="am-r2"><span>${s[0]}</span><span class="am-val" data-elbl="${s[1]}">${v}${s[5] || ''}</span></div><input type="range" class="am-rng" min="${s[2]}" max="${s[3]}" step="${s[4]}" value="${v}" data-ep="${s[1]}" data-u="${s[5] || ''}" aria-label="${s[0]}">`; }).join(''); }
    function renderEdit() {
      const E = G.edit, S = prefs.stamp;
      let body = '';
      if (E.tab === 'filter') body = `<div class="am-fstrip">${FILTERS.map((f) => `<div class="am-f ${E.P.filter === f.id ? 'on' : ''}" tabindex="0" data-e="filter" data-id="${f.id}"><img src="${E.thumbs[f.id]}" alt=""><span>${f.name}</span></div>`).join('')}</div>${editSliders([['Intensitas filter', 'filterAmt', 0, 100, 1, '%']])}`;
      else if (E.tab === 'beauty') body = editSliders([['Haluskan kulit', 'beauty.smooth', 0, 100, 1], ['Cerahkan kulit', 'beauty.bright', 0, 100, 1], ['Rona pipi', 'beauty.blush', 0, 100, 1], ['Ketajaman detail', 'beauty.sharpen', 0, 100, 1]]);
      else if (E.tab === 'adjust') body = editSliders([['Kecerahan', 'adj.b', -50, 50, 1], ['Kontras', 'adj.c', -50, 50, 1], ['Saturasi', 'adj.s', 0, 200, 1, '%']]);
      else body = `<div class="am-r2"><span>Tambahkan stempel waktu</span><button class="am-sw ${E.stamp ? 'on' : ''}" data-e="stamp" role="switch" aria-checked="${E.stamp}" aria-label="Stempel waktu"></button></div>
<div class="am-r2"><span>Posisi</span><div class="am-pos">${['tl', 'tc', 'tr', 'ml', 'mc', 'mr', 'bl', 'bc', 'br'].map((p) => `<button class="${S.pos === p ? 'on' : ''}" data-e="pos" data-id="${p}" aria-label="Posisi ${p}"></button>`).join('')}</div></div>
<div class="am-r2"><span>Ukuran teks</span><span class="am-val" data-elbl="size">${S.size}%</span></div><input type="range" class="am-rng" min="1.5" max="8" step="0.1" value="${S.size}" data-ep="size" data-u="%" aria-label="Ukuran teks">
<p class="am-note">Memakai tanggal & jam asli foto (${esc(fullDate(E.r.created))}). Isi, format, warna, dan gaya mengikuti pengaturan di Kamera → Stempel.</p>`;
      layer.innerHTML = `<div class="am-edit" id="amEdit">
<div class="am-vt"><button class="am-x" data-e="cancel" aria-label="Tutup editor">${ic('x', 16)}</button><div class="t">Edit foto<small>${esc(E.r.name)}</small></div><span style="width:30px"></span></div>
<div class="am-pv" id="amPv" style="margin-top:0"><canvas id="amPvCv" width="${E.pw}" height="${E.ph}"></canvas></div>
<div class="am-ep"><div class="am-chips" style="margin:8px 0 6px">${[['filter', 'Filter'], ['beauty', 'Percantik'], ['adjust', 'Sesuaikan'], ['stamp', 'Stempel']].map((t) => `<button class="am-c ${E.tab === t[0] ? 'on' : ''}" data-e="tab" data-id="${t[0]}">${t[1]}</button>`).join('')}</div>${body}</div>
<div class="am-ef"><button class="am-gbtn" data-e="reset">Setel ulang</button><button class="am-gbtn" data-e="saveas">Simpan salinan</button><button class="am-gbtn pri" data-e="replace">Timpa asli</button></div></div>`;
    }
    function editStampCfg() {
      const E = G.edit, S = Object.assign({}, prefs.stamp, { on: true, counter: false, address: false });
      const geo = E.r.meta && E.r.meta.geo ? { lat: E.r.meta.geo.lat, lng: E.r.meta.geo.lng, acc: 0 } : null;
      return { S, lines: stampLines(S, new Date(E.r.created), { geo, final: true }) };
    }
    function paintEdit() {
      const E = G.edit; if (!E) return;
      const cv = layer.querySelector('#amPvCv'); if (!cv) return;
      const ctx = cv.getContext('2d', { willReadFrequently: true }), id = new ImageData(new Uint8ClampedArray(E.base.data), E.pw, E.ph);
      if (fxActive(E.P)) processPixels(id.data, E.pw, E.ph, E.P);
      ctx.putImageData(id, 0, 0);
      if (E.stamp) { const c = editStampCfg(); drawStamp(ctx, E.pw, E.ph, c.S, c.lines); }
    }
    const schedPaint = () => { const E = G.edit; if (!E || E.raf) return; E.raf = requestAnimationFrame(() => { E.raf = 0; paintEdit(); }); };
    async function saveEdit(replace) {
      const E = G.edit; if (!E) return;
      busy('Menyimpan…'); await raf();
      try {
        const k = Math.min(1, 4096 / Math.max(E.d.w, E.d.h)), ow = Math.round(E.d.w * k), oh = Math.round(E.d.h * k);
        const cv = renderProcessed(E.bmp, 0, 0, E.d.w, E.d.h, ow, oh, { P: E.P });
        if (E.stamp) { const c = editStampCfg(); drawStamp(cv.getContext('2d'), ow, oh, c.S, c.lines); }
        const blob = await toBlob(cv, 'image/jpeg', 0.92), thumb = await makeThumb(cv, ow, oh, 360), t = replace ? E.r.created : Date.now();
        const rec = { id: replace ? E.r.id : uid(), kind: 'photo', created: t, w: ow, h: oh, size: blob.size, mime: 'image/jpeg', blob, thumb, fav: replace ? E.r.fav : false, src: 'edit', name: replace ? E.r.name.replace(/\.\w+$/, '.jpg') : stampName('photo', t, 'jpg').replace('IMG_', 'EDT_'),
          meta: { filter: E.P.filter, filterAmt: E.P.filterAmt, beauty: Object.assign({}, E.P.beauty), stamp: E.stamp, geo: E.r.meta && E.r.meta.geo || null } };
        await saveRec(rec); if (replace) dropUrl(rec.id);
        toast(replace ? 'Foto asli diperbarui' : 'Salinan disimpan ke Galeri');
        closeEdit(true); await load(); G.tab = G.tab === 'video' ? 'all' : G.tab; openViewer(rec.id);
      } catch (e) { toast('Gagal menyimpan hasil edit'); }
      busy(false);
    }
    function closeEdit(skip) { const E = G.edit; if (E && E.raf) cancelAnimationFrame(E.raf); G.edit = null; if (!skip) renderViewer(); }

    /* ---------- peristiwa */
    root.addEventListener('click', async (e) => {
      const ev = e.target.closest('[data-e]');
      if (ev && G.edit) {
        const E = G.edit, a = ev.dataset.e, id = ev.dataset.id;
        if (a === 'cancel') closeEdit();
        else if (a === 'tab') { E.tab = id; renderEdit(); paintEdit(); }
        else if (a === 'filter') { E.P.filter = id; renderEdit(); paintEdit(); }
        else if (a === 'stamp') { E.stamp = !E.stamp; renderEdit(); paintEdit(); }
        else if (a === 'pos') { prefs.stamp.pos = id; savePrefs(); renderEdit(); paintEdit(); }
        else if (a === 'reset') { E.P = { filter: 'normal', filterAmt: 100, beauty: { smooth: 0, bright: 0, blush: 0, sharpen: 0 }, adj: { b: 0, c: 0, s: 100 } }; E.stamp = false; renderEdit(); paintEdit(); }
        else if (a === 'saveas') saveEdit(false);
        else if (a === 'replace') saveEdit(true);
        return;
      }
      const vv = e.target.closest('[data-v]');
      if (vv && G.view && layer.contains(vv)) { viewerAction(vv.dataset.v); return; }
      const t = e.target.closest('[data-act]');
      if (t) {
        const a = t.dataset.act;
        if (a === 'camera') (host().navigate || (() => {}))('camera');
        else if (a === 'import') q('#amImp').click();
        else if (a === 'gtab') { G.tab = t.dataset.v; render(); }
        else if (a === 'selmode') { G.selMode = !G.selMode; G.sel.clear(); render(); }
        else if (a === 'selcancel') exitSel();
        else if (a === 'cancelpick') { G.pick = false; render(); (host().navigate || (() => {}))('settings'); }
        else if (a === 'selfav') { const recs = G.items.filter((r) => G.sel.has(r.id)); const all = recs.every((r) => r.fav); for (const r of recs) { r.fav = !all; await saveRec(r); } render(); }
        else if (a === 'seldl') { G.items.filter((r) => G.sel.has(r.id)).forEach((r, i) => setTimeout(() => downloadBlob(r.blob, r.name), i * 250)); }
        else if (a === 'selshare') { const recs = G.items.filter((r) => G.sel.has(r.id)); if (recs.length) shareRecs(recs); }
        else if (a === 'seldel') {
          if (!G.sel.size) return;
          if (G.armed !== 'sel') { G.armed = 'sel'; const b = q('#amSelDel'); b.textContent = `Yakin hapus ${G.sel.size}?`; b.classList.add('dng'); G.armT = setTimeout(() => { if (G.alive) { disarm(); const bb = q('#amSelDel'); if (bb) bb.classList.remove('dng'); } }, 3000); return; }
          const ids = [...G.sel]; disarm(); await delRecs(ids); toast(ids.length + ' item dihapus'); exitSel();
        }
        return;
      }
      const gi = e.target.closest('.am-gi');
      if (gi) {
        const id = gi.dataset.id, r = G.items.find((x) => x.id === id); if (!r) return;
        if (G.selMode) { if (G.sel.has(id)) G.sel.delete(id); else G.sel.add(id); render(); }
        else if (G.pick) { if (r.kind !== 'photo') { toast('Pilih sebuah foto'); return; } setWallpaperFrom(r); }
        else openViewer(id);
      }
    });
    root.addEventListener('input', (e) => {
      const t = e.target, E = G.edit;
      if (!E || !t.dataset || !t.dataset.ep) return;
      const v = parseFloat(t.value), p = t.dataset.ep;
      if (p === 'size') { prefs.stamp.size = v; savePrefs(); } else setPath(E.P, p, v);
      const l = root.querySelector(`[data-elbl="${p}"]`); if (l) l.textContent = v + (t.dataset.u || '');
      schedPaint();
    });
    root.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && G.edit && e.target.dataset && e.target.dataset.e === 'filter') { e.preventDefault(); e.target.click(); } });
    root.addEventListener('change', (e) => { if (e.target.id === 'amImp') { importFiles(e.target.files); e.target.value = ''; } });
    // seret & lepas
    const scroll = q('#amScroll'), drop = q('#amDrop'); let dragN = 0;
    scroll.addEventListener('dragenter', (e) => { if (e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files')) { dragN++; drop.classList.add('show'); e.preventDefault(); } });
    scroll.addEventListener('dragover', (e) => { if (e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files')) e.preventDefault(); });
    scroll.addEventListener('dragleave', () => { dragN = Math.max(0, dragN - 1); if (!dragN) drop.classList.remove('show'); });
    scroll.addEventListener('drop', (e) => { e.preventDefault(); dragN = 0; drop.classList.remove('show'); if (e.dataTransfer && e.dataTransfer.files.length) importFiles(e.dataTransfer.files); });
    // zoom/geser/gesek pada penampil
    let drag = null;
    layer.addEventListener('wheel', (e) => {
      const m = e.target.closest('#amVMain'); if (!m || !m.querySelector('img')) return;
      e.preventDefault();
      const r = m.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, s = G.Z.s, ns = clamp(s * (e.deltaY < 0 ? 1.18 : 1 / 1.18), 1, 6);
      G.Z.x = e.clientX - cx - (ns / s) * (e.clientX - cx - G.Z.x); G.Z.y = e.clientY - cy - (ns / s) * (e.clientY - cy - G.Z.y); G.Z.s = ns;
      if (ns === 1) { G.Z.x = 0; G.Z.y = 0; } setZ();
    }, { passive: false });
    layer.addEventListener('dblclick', (e) => {
      const m = e.target.closest('#amVMain'); if (!m || !m.querySelector('img')) return;
      const r = m.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, s = G.Z.s, ns = s > 1 ? 1 : 2.5;
      G.Z.x = ns === 1 ? 0 : e.clientX - cx - (ns / s) * (e.clientX - cx - G.Z.x); G.Z.y = ns === 1 ? 0 : e.clientY - cy - (ns / s) * (e.clientY - cy - G.Z.y); G.Z.s = ns; setZ();
    });
    layer.addEventListener('pointerdown', (e) => { const m = e.target.closest('#amVMain'); if (!m || e.target.closest('button') || e.target.tagName === 'VIDEO') return; drag = { x: e.clientX, y: e.clientY, zx: G.Z.x, zy: G.Z.y, t: Date.now() }; });
    layer.addEventListener('pointermove', (e) => { if (!drag || G.Z.s <= 1) return; G.Z.x = drag.zx + e.clientX - drag.x; G.Z.y = drag.zy + e.clientY - drag.y; setZ(); });
    layer.addEventListener('pointerup', (e) => {
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y, d = drag; drag = null;
      if (G.Z.s === 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - d.t < 700) nav(dx < 0 ? 1 : -1);
    });
    const onKey = (e) => {
      const handled = () => { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); };
      if (e.key === 'Escape') {
        if (G.edit) { closeEdit(); handled(); } else if (G.info) { G.info = false; renderViewer(); handled(); } else if (G.view) { closeViewer(); handled(); } else if (G.selMode) { exitSel(); handled(); }
        return;
      }
      if (G.view && !G.edit) {
        if (e.key === 'ArrowRight') { nav(1); handled(); } else if (e.key === 'ArrowLeft') { nav(-1); handled(); }
      }
    };
    W.addEventListener('keydown', onKey, true);

    function destroy() {
      G.alive = false; clearTimeout(G.armT);
      if (G.edit && G.edit.raf) cancelAnimationFrame(G.edit.raf);
      W.removeEventListener('keydown', onKey, true);
      for (const u of G.urls.values()) URL.revokeObjectURL(u);
      G.urls.clear(); if (G.vurl) URL.revokeObjectURL(G.vurl);
      root.innerHTML = '';
    }
    load();
    return { destroy, _G: G, reload: load };
  }

  /* ==================================================================== API */
  let current = null, currentKind = null;
  function unmount() {
    if (current) { try { current.destroy(); } catch (e) { if (W.console) console.error(e); } current = null; currentKind = null; }
  }
  function mount(kind, root, opts) {
    unmount(); injectCss(); currentKind = kind;
    current = kind === 'gallery' ? mountGallery(root, opts) : mountCamera(root);
    return current;
  }
  W.AnduMedia = {
    version: '1.0.0', mount, unmount,
    get current() { return currentKind; },
    prefs: () => prefs,
    _cur: () => current,
    // dipakai pengujian
    _t: { compose, buildColor, runColor, runBeauty, processPixels, skinMask, stampLines, FILTERS, fxActive, dateParts, tzLabel, DEFAULTS, mAll, mPut, mDel, mCount, mLatest, wallpaperBlob }
  };
})();
