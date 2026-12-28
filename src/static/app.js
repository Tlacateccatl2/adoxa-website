(() => {
  const { lang, t, countries } = JSON.parse(document.getElementById('data').textContent);
  const $ = (id) => document.getElementById(id);
  const fmt = (n, d = 0) => new Intl.NumberFormat(lang === 'es' ? 'es-MX' : 'en-US', { maximumFractionDigits: d }).format(n);
  const fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DAY = 864e5, COLS = 52;
  const C = { lived: '#E9E7E2', now: '#E2A856', free: '#2F8F62', sleep: '#7C86D9', phone: '#D46D45' };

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
  function paint(ctx, s, x, y, w, upto = s.cells) {
    const p = w / COLS, c = p * 0.8, gap = p * 0.9;
    for (let i = 0; i < Math.min(upto, s.cells); i++) {
      const r = Math.floor(i / COLS), k = kind(s, i);
      ctx.fillStyle = C[k];
      const g = k === 'now' ? p * 0.18 : 0;
      ctx.beginPath();
      ctx.roundRect(x + (i % COLS) * p - g, y + r * p + Math.floor(r / 10) * gap - g, c + 2 * g, c + 2 * g, c * 0.22);
      ctx.fill();
    }
  }
  const gridH = (s, w) => { const p = w / COLS, r = Math.ceil(s.cells / COLS); return r * p + Math.floor((r - 1) / 10) * p * 0.9; };

  const cv = $('grid'), ctx = cv.getContext('2d');
  let state, raf;
  function size() {
    const w = cv.clientWidth, dpr = Math.min(3, devicePixelRatio || 1), h = Math.ceil(gridH(state, w)) + 2;
    cv.style.height = h + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return [w, h];
  }
  function draw(sweep) {
    cancelAnimationFrame(raf);
    const [w, h] = size();
    if (!sweep || still) return paint(ctx, state, 1, 1, w - 2);
    let t0;
    const step = (ts) => {
      t0 ??= ts;
      const f = Math.min(1, (ts - t0) / 1100), e = 1 - (1 - f) ** 3;
      ctx.clearRect(0, 0, w, h);
      paint(ctx, state, 1, 1, w - 2, Math.ceil(state.cells * e));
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
  bday.addEventListener('change', () => update(true));
  born.addEventListener('change', () => { if (!ownHours) hours.value = countries[born.value][1]; update(true); });
  hours.addEventListener('input', () => { ownHours = true; update(false); });
  $('life').addEventListener('submit', (e) => e.preventDefault());
  let lastW = 0;
  new ResizeObserver(() => { if (cv.clientWidth !== lastW) { lastW = cv.clientWidth; if (state) draw(false); } }).observe(cv);
  update(true);

  // A 9:16 picture for stories. It never carries the birthday.
  $('save').addEventListener('click', async () => {
    const W = 1080, H = 1920, im = document.createElement('canvas'); im.width = W; im.height = H;
    const x = im.getContext('2d'), s = state;
    await document.fonts.ready;
    x.fillStyle = '#0D0E11'; x.fillRect(0, 0, W, H);
    const text = (str, px, py, sizePx, color, wt = 700) => { x.font = `${wt} ${sizePx}px Jakarta, sans-serif`; x.fillStyle = color; x.fillText(str, px, py); };
    x.textAlign = 'left'; text(t.img1, 90, 215, 76, '#EDEBE6');
    let gw = 900; const maxH = 1230; const hh = gridH(s, gw); if (hh > maxH) gw *= maxH / hh;
    const gx = 90, gy = 420, gh = gridH(s, gw);
    [['lived', s.lived], ['sleep', s.sleep], ['phone', s.phone], ['free', s.free]].forEach(([k, n], i) => {
      const px = 90 + i * 228;
      x.fillStyle = C[k]; x.fillRect(px, 272, 204, 8);
      text(fmt(n), px, 330, 46, '#EDEBE6'); text(t[k], px, 368, 28, '#A9ABB3', 500);
    });
    paint(x, s, gx + (900 - gw) / 2, gy, gw);
    text(t.img2, 90, Math.max(gy + gh + 90, 1760), 44, '#E2A856');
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
