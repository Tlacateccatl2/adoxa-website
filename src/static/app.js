(() => {
  const { lang, t, countries } = JSON.parse(document.getElementById('data').textContent);
  const $ = (id) => document.getElementById(id);
  const fmt = (n, d = 0) => new Intl.NumberFormat(lang === 'es' ? 'es-MX' : 'en-US', { maximumFractionDigits: d }).format(n);
  const fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DAY = 864e5, COLS = 52;
  // `free` weeks are hollow, like the ones ahead in the logo.
  const DAYLIGHT = { lived: '#0A0A0A', now: '#0A0A0A', free: null, edge: '#A3A39E', sleep: '#B9B9B4', phone: '#B45730', ring: '#B45730' };
  const NIGHT = { lived: '#FFFFFF', now: '#FFFFFF', free: null, edge: 'rgba(255,255,255,.55)', sleep: 'rgba(255,255,255,.3)', phone: '#E58A5C', ring: '#E58A5C' };

  // The same sums as the app: src/domain/life/{lifeStats,lifeGridLayout,phoneProjection}.ts
  const utc = (y, m, d) => Date.UTC(y, m, d);
  function life(b, years, phoneH) {
    const n = new Date(), ty = n.getFullYear(), today = utc(ty, n.getMonth(), n.getDate());
    // Feb 29 birthdays fall on Feb 28 in common years.
    const birthdayIn = (y) => (b.m === 1 && b.d === 29 && new Date(utc(y, 1, 29)).getUTCMonth() !== 1 ? utc(y, 1, 28) : utc(y, b.m, b.d));
    const lastY = birthdayIn(ty) <= today ? ty : ty - 1;
    const age = lastY - b.y;
    const now = age * COLS + Math.min(COLS - 1, Math.floor((today - birthdayIn(lastY)) / DAY / 7));
    const lived = Math.floor((today - utc(b.y, b.m, b.d)) / DAY / 7);
    const total = Math.round((years * 365.25) / 7);
    const left = Math.max(0, total - lived);
    const sleep = Math.round((left * 8) / 24);
    const phone = Math.min(left - sleep, Math.round((left * Math.min(16, phoneH)) / 24));
    const expected = Math.round(years * COLS);
    const cells = left === 0 || now >= expected ? Math.max(expected, (age + 1) * COLS) : expected;
    return { now, lived, left, sleep, phone, free: left - sleep - phone, cells };
  }

  const kind = (s, i) => (i < s.now ? 'lived' : i === s.now ? 'now' : i >= s.cells - s.phone ? 'phone' : i >= s.cells - s.phone - s.sleep ? 'sleep' : 'free');
  function paint(ctx, s, C, x, y, w, upto = s.cells) {
    const p = w / COLS, c = p * 0.76, gap = p * 0.9, lw = Math.max(0.6, Math.min(1, p * 0.09));
    const box = (px, py, side, r) => { ctx.beginPath(); ctx.roundRect(px, py, side, side, r); };
    ctx.lineWidth = lw;
    for (let i = 0; i < Math.min(upto, s.cells); i++) {
      const r = Math.floor(i / COLS), k = kind(s, i), px = x + (i % COLS) * p, py = y + r * p + Math.floor(r / 10) * gap;
      if (C[k]) { ctx.fillStyle = C[k]; box(px, py, c, c * 0.24); ctx.fill(); }
      else { ctx.strokeStyle = C.edge; box(px + lw / 2, py + lw / 2, c - lw, c * 0.22); ctx.stroke(); }
    }
    if (upto > s.now) {
      const r = Math.floor(s.now / COLS), g = Math.max(1.6, p * 0.22);
      ctx.strokeStyle = C.ring; ctx.lineWidth = Math.max(1.2, p * 0.13);
      box(x + (s.now % COLS) * p - g, y + r * p + Math.floor(r / 10) * gap - g, c + 2 * g, c * 0.4); ctx.stroke();
    }
  }
  const gridH = (s, w) => { const p = w / COLS, r = Math.ceil(s.cells / COLS); return r * p + Math.floor((r - 1) / 10) * p * 0.9; };

  const cv = $('grid'), ctx = cv.getContext('2d');
  let state, raf;
  function size() {
    const w = cv.clientWidth, dpr = Math.min(3, devicePixelRatio || 1), h = Math.ceil(gridH(state, w - 6)) + 6;
    cv.style.height = h + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return [w, h];
  }
  function draw(sweep) {
    cancelAnimationFrame(raf);
    const [w, h] = size();
    if (!sweep || still) return paint(ctx, state, DAYLIGHT, 3, 3, w - 6);
    let t0;
    const step = (ts) => {
      t0 ??= ts;
      const f = Math.min(1, (ts - t0) / 1100), e = 1 - (1 - f) ** 3;
      ctx.clearRect(0, 0, w, h);
      paint(ctx, state, DAYLIGHT, 3, 3, w - 6, Math.ceil(state.cells * e));
      if (f < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  const bday = $('bday'), born = $('born'), hours = $('hours');
  const nowD = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  bday.max = `${nowD.getFullYear()}-${pad(nowD.getMonth() + 1)}-${pad(nowD.getDate())}`;
  const sample = { y: nowD.getFullYear() - 30, m: 0, d: 1 };
  const region = (navigator.language || '').split('-')[1]?.toUpperCase();
  born.value = countries[region] ? region : 'XX';
  hours.value = countries[born.value][1];
  let ownHours = false;

  function birth() {
    if (!bday.value) return bday.validity.badInput ? undefined : null;
    const [y, m, d] = bday.value.split('-').map(Number);
    return y < 1910 || bday.value > bday.max ? undefined : { y, m: m - 1, d };
  }
  function update(sweep) {
    const b = birth();
    $('bad').textContent = b === undefined ? t.bad : '';
    bday.setAttribute('aria-invalid', b === undefined);
    if (b === undefined) return;
    const [years, , name] = countries[born.value], h = +hours.value;
    state = life(b || sample, years, h);
    const s = state;
    $('hoursOut').textContent = fill(t.h, { n: fmt(h, 1) });
    hours.setAttribute('aria-valuetext', $('hoursOut').textContent);
    $('note').textContent = fill(born.value === 'XX' ? t.noteWorld : t.note, { c: name, n: fmt(years, 1) });
    $('line').textContent = s.left === 0 ? t.bonus : s.phone === 0 ? t.noPhone : fill(b ? t.phoneLine : t.exLine, { n: fmt(s.phone), h: fmt(h, 1) });
    $('sub').textContent = !b ? t.example : s.left === 0 ? fill(t.bonusSub, { n: fmt(s.lived) }) : s.phone >= 78 ? fill(t.phoneYears, { n: fmt((s.phone * 7) / 365.25, 1) }) : '';
    $('nLived').textContent = fmt(s.lived); $('nSleep').textContent = fmt(s.sleep); $('nPhone').textContent = fmt(s.phone); $('nFree').textContent = fmt(s.free);
    draw(sweep);
  }
  const bday0 = $('bday0');
  bday0.max = bday.max;
  bday.addEventListener('change', () => { bday0.value = bday.value; update(true); });
  bday0.addEventListener('change', () => { bday.value = bday0.value; update(true); });
  $('start').addEventListener('submit', (e) => {
    e.preventDefault();
    $(bday.value && innerWidth <= 860 ? 'line' : 'weeks').scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
    if (!bday.value) bday.focus({ preventScroll: true });
    else setTimeout(() => update(true), still ? 0 : 450);
  });
  born.addEventListener('change', () => { if (!ownHours) hours.value = countries[born.value][1]; update(true); });
  hours.addEventListener('input', () => { ownHours = true; update(false); });
  $('life').addEventListener('submit', (e) => e.preventDefault());
  let lastW = 0;
  new ResizeObserver(() => { if (cv.clientWidth !== lastW) { lastW = cv.clientWidth; if (state) draw(false); } }).observe(cv);
  update(true);

  // The hero's sky, for the picture people share.
  function sky(x, W, H) {
    x.fillStyle = '#0B1014'; x.fillRect(0, 0, W, H);
    [[0.95, 0.96, 0.75, '190,104,62', 0.95], [0.5, 0.8, 0.45, '150,128,112', 0.45], [1, 0.12, 0.7, '40,92,110', 0.95], [0.2, 0, 0.6, '20,62,78', 0.9], [0, 0.95, 0.5, '17,50,64', 0.9]].forEach(([cx, cy, r, rgb, a]) => {
      const g = x.createRadialGradient(cx * W, cy * H, 0, cx * W, cy * H, r * H * 0.72);
      g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.5, `rgba(${rgb},${a * 0.42})`); g.addColorStop(1, `rgba(${rgb},0)`);
      x.fillStyle = g; x.fillRect(0, 0, W, H);
    });
    const d = x.getImageData(0, 0, W, H), px = d.data;
    for (let i = 0; i < px.length; i += 4) { const n = (Math.random() - 0.5) * 26; px[i] += n; px[i + 1] += n; px[i + 2] += n; }
    x.putImageData(d, 0, 0);
  }

  // A 9:16 picture for stories. It never carries the birthday.
  $('save').addEventListener('click', async () => {
    const W = 1080, H = 1920, L = 96, im = document.createElement('canvas'); im.width = W; im.height = H;
    const x = im.getContext('2d'), s = state;
    await Promise.all(['400 90px Newsreader', '400 30px Geist'].map((f) => document.fonts.load(f)));
    sky(x, W, H);
    const text = (str, px, py, font, color) => { x.font = font; x.fillStyle = color; x.fillText(str, px, py); };
    x.letterSpacing = '-2px'; text(t.img1, L - 4, 236, '400 100px Newsreader, serif', '#fff'); x.letterSpacing = '0px';
    [['lived', s.lived], ['free', s.free], ['sleep', s.sleep], ['phone', s.phone]].forEach(([k, n], i) => {
      const px = L + i * 226;
      text(fmt(n), px, 338, '400 54px Newsreader, serif', '#fff');
      x.beginPath(); x.roundRect(px + 1, 361, 18, 18, 5);
      if (NIGHT[k]) { x.fillStyle = NIGHT[k]; x.fill(); } else { x.strokeStyle = NIGHT.edge; x.lineWidth = 1.5; x.stroke(); }
      text(t[k], px + 30, 379, '400 26px Geist, sans-serif', 'rgba(255,255,255,.8)');
    });
    const maxW = W - 2 * L, maxH = 1240, k = Math.min(1, maxH / gridH(s, maxW)), gw = maxW * k;
    paint(x, s, NIGHT, L, 440, gw);
    text(t.img2, L, 1790, '400 40px Geist, sans-serif', '#fff');
    const blob = await new Promise((r) => im.toBlob(r, 'image/png'));
    const file = new File([blob], t.file, { type: 'image/png' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = t.file; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  });

  const src = (n, m) => (window.__pals ? window.__pals[`${n}-${m}`] : `/c/${n}-${m}.svg`);
  const boxes = [0, 1, 2].map((i) => $('h' + i)), pals = [...document.querySelectorAll('.picker button')];
  let who = 'lumo';
  function pal() {
    const n = boxes.filter((b) => b.checked).length;
    $('pal').src = src(who, n === 0 ? 'sick' : n === 3 ? 'thriving' : 'okay');
    $('mood').textContent = fill(t.moods[n], { n: who[0].toUpperCase() + who.slice(1) });
  }
  boxes.forEach((b) => b.addEventListener('change', pal));
  pals.forEach((p) => p.addEventListener('click', () => { who = p.dataset.n; pals.forEach((q) => q.setAttribute('aria-pressed', q === p)); pal(); }));
  pal();
})();
