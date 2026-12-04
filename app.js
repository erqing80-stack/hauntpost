'use strict';
/* HauntPost — Halloween costume poster maker (Kiroween 2026, Costume Contest)
   Single-canvas render pipeline driven by one state object. */

const W = 900, H = 1200;
const canvas = document.getElementById('poster');
const ctx = canvas.getContext('2d');

/* ---------------- Themes: a theme is data, not code ---------------- */
const THEMES = {
  pumpkin: {
    label: 'Pumpkin Patch', glyph: '🎃', accent: '#ff9e2c', deep: '#2a1503',
    filter: 'saturate(1.35) contrast(1.06) brightness(1.03)',
    tint: 'rgba(255,122,20,0.10)', motif: '🎃',
    defaultTitle: 'TRICK OR TREAT', defaultSub: 'Happy Halloween · 2026'
  },
  ghost: {
    label: 'Ghostly Manor', glyph: '👻', accent: '#d7deff', deep: '#101527',
    filter: 'brightness(1.12) saturate(0.5) contrast(0.95)',
    tint: 'rgba(150,175,255,0.13)', motif: '👻',
    defaultTitle: 'SPOOKY GREETINGS', defaultSub: 'Boo! Happy Halloween'
  },
  vampire: {
    label: "Vampire Night", glyph: '🧛', accent: '#ff3355', deep: '#1c030c',
    filter: 'contrast(1.22) saturate(0.82) brightness(0.9)',
    tint: 'rgba(170,0,35,0.15)', motif: '🦇',
    defaultTitle: 'FANGS & FUN', defaultSub: 'A bite-sized Halloween'
  },
  witch: {
    label: "Witch's Brew", glyph: '🧙', accent: '#b98cff', deep: '#150a2e',
    filter: 'hue-rotate(-14deg) saturate(1.25) contrast(1.05)',
    tint: 'rgba(105,40,200,0.13)', motif: '🌙',
    defaultTitle: 'WITCH WAY?', defaultSub: 'To the party, obviously'
  },
  skeleton: {
    label: 'Skeleton Party', glyph: '💀', accent: '#f4f4f4', deep: '#0a0a0a',
    filter: 'grayscale(0.75) contrast(1.28) brightness(1.06)',
    tint: 'rgba(255,255,255,0.05)', motif: '💀',
    defaultTitle: 'NO BODY TO SCARE', defaultSub: 'Just bone to party'
  }
};
const STICKERS = ['🎃', '👻', '🦇', '🕸️', '🕷️', '💀', '🌕', '🍬', '🧙', '⚰️', '🔮', '🦉', '🕯️'];

/* ---------------- State ---------------- */
const state = {
  photo: null,
  theme: 'pumpkin',
  title: THEMES.pumpkin.defaultTitle,
  sub: THEMES.pumpkin.defaultSub,
  stickers: [],
  selected: -1
};

/* ---------------- Sample scene (no photo yet) ---------------- */
function drawSampleScene() {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#0d1030'); sky.addColorStop(0.6, '#1c1440'); sky.addColorStop(1, '#06030f');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  // stars
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 90; i++) {
    const x = (i * 173) % W, y = (i * 271) % 640, r = (i % 3) * 0.7 + 0.8;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  // moon
  const mg = ctx.createRadialGradient(690, 220, 20, 690, 220, 190);
  mg.addColorStop(0, 'rgba(255,240,190,0.95)'); mg.addColorStop(0.35, 'rgba(255,240,190,0.35)');
  mg.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = mg; ctx.fillRect(430, 0, 470, 480);
  ctx.fillStyle = '#ffeeb8'; ctx.beginPath(); ctx.arc(690, 220, 74, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(210,190,140,0.5)';
  ctx.beginPath(); ctx.arc(664, 198, 13, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(716, 248, 9, 0, 7); ctx.fill();
  // hills
  ctx.fillStyle = '#14102b';
  ctx.beginPath(); ctx.moveTo(0, 880);
  ctx.quadraticCurveTo(240, 790, 480, 880); ctx.quadraticCurveTo(700, 950, 900, 870);
  ctx.lineTo(900, 1200); ctx.lineTo(0, 1200); ctx.fill();
  // haunted house silhouette
  ctx.fillStyle = '#05040d';
  ctx.fillRect(120, 700, 200, 190);
  ctx.beginPath(); ctx.moveTo(100, 700); ctx.lineTo(220, 610); ctx.lineTo(340, 700); ctx.fill();
  ctx.fillRect(268, 640, 34, 70);
  ctx.fillStyle = '#ffb347';
  ctx.fillRect(158, 748, 34, 44); ctx.fillRect(238, 748, 34, 44); ctx.fillRect(196, 812, 40, 78);
  ctx.fillStyle = '#05040d';
  ctx.fillRect(173, 748, 4, 44); ctx.fillRect(158, 768, 34, 4);
  // dead tree
  ctx.strokeStyle = '#05040d'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(770, 905); ctx.quadraticCurveTo(760, 800, 735, 720); ctx.stroke();
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(745, 770); ctx.quadraticCurveTo(700, 730, 668, 726); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(742, 745); ctx.quadraticCurveTo(782, 700, 812, 690); ctx.stroke();
  // bats
  ctx.font = '34px serif'; ctx.textAlign = 'center';
  ctx.fillText('🦇', 300, 300); ctx.fillText('🦇', 392, 236); ctx.fillText('🦇', 210, 200);
  // ground fog
  const fog = ctx.createLinearGradient(0, 980, 0, 1200);
  fog.addColorStop(0, 'rgba(200,190,255,0)'); fog.addColorStop(1, 'rgba(200,190,255,0.20)');
  ctx.fillStyle = fog; ctx.fillRect(0, 980, W, 220);
}

/* ---------------- Render pipeline ---------------- */
function drawPhotoCover(img, filter) {
  const scale = Math.max(W / img.width, H / img.height);
  const dw = img.width * scale, dh = img.height * scale;
  ctx.save();
  ctx.filter = filter;
  ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
  ctx.restore();
}

function drawFrame(t) {
  const band = 46;
  ctx.fillStyle = t.deep;
  ctx.fillRect(0, 0, W, band); ctx.fillRect(0, H - band, W, band);
  ctx.fillRect(0, 0, band, H); ctx.fillRect(W - band, 0, band, H);
  ctx.strokeStyle = t.accent; ctx.lineWidth = 3;
  ctx.strokeRect(band - 8, band - 8, W - 2 * (band - 8), H - 2 * (band - 8));
  ctx.font = '26px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let x = band + 26; x < W - band; x += 52) {
    ctx.fillText(t.motif, x, band / 2 + 1);
    ctx.fillText(t.motif, x, H - band / 2 + 1);
  }
  for (let y = band + 26; y < H - band; y += 52) {
    ctx.fillText(t.motif, band / 2, y);
    ctx.fillText(t.motif, W - band / 2, y);
  }
  ctx.font = '44px serif';
  ctx.fillText(t.glyph, band / 2, band / 2);
  ctx.fillText(t.glyph, W - band / 2, band / 2);
  ctx.fillText(t.glyph, band / 2, H - band / 2);
  ctx.fillText(t.glyph, W - band / 2, H - band / 2);
}

function fitFont(text, maxWidth, base, font) {
  let size = base;
  ctx.font = `${size}px ${font}`;
  while (ctx.measureText(text).width > maxWidth && size > 24) {
    size -= 4; ctx.font = `${size}px ${font}`;
  }
  return size;
}

function render() {
  const t = THEMES[state.theme];
  ctx.clearRect(0, 0, W, H);
  // 1) photo layer with color grade
  if (state.photo) {
    drawPhotoCover(state.photo, t.filter);
  } else {
    ctx.save(); ctx.filter = t.filter; drawSampleScene(); ctx.restore();
  }
  // 2) tint + vignette
  ctx.fillStyle = t.tint; ctx.fillRect(0, 0, W, H);
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.32, W / 2, H / 2, H * 0.78);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  // 3) frame
  drawFrame(t);
  // 4) stickers
  for (const s of state.stickers) {
    ctx.save();
    ctx.translate(s.x, s.y); ctx.rotate(s.rot);
    ctx.font = `${s.size}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(s.glyph, 0, 0);
    ctx.restore();
  }
  // 4b) selection ring (preview only — export clears the selection first)
  if (state.selected >= 0 && state.stickers[state.selected]) {
    const s = state.stickers[state.selected];
    const r = s.size * 0.65 + 8;
    ctx.save();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(s.x + r * 0.7071, s.y + r * 0.7071, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
  // 5) text block
  const bandG = ctx.createLinearGradient(0, H - 330, 0, H);
  bandG.addColorStop(0, 'rgba(0,0,0,0)'); bandG.addColorStop(0.45, 'rgba(0,0,0,0.55)');
  bandG.addColorStop(1, 'rgba(0,0,0,0.82)');
  ctx.fillStyle = bandG; ctx.fillRect(0, H - 330, W, 330);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = t.accent; ctx.shadowBlur = 26;
  ctx.fillStyle = t.accent;
  fitFont(state.title || ' ', W - 170, 96, "'Creepster','Nunito',sans-serif");
  ctx.fillText(state.title, W / 2, H - 196);
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  fitFont(state.sub || ' ', W - 200, 40, "'Nunito',sans-serif");
  ctx.font = `700 ${Math.min(40, parseInt(ctx.font))}px 'Nunito',sans-serif`;
  ctx.fillText(state.sub, W / 2, H - 128);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.font = "700 22px 'Nunito',sans-serif";
  ctx.fillText('H A U N T P O S T · K I R O W E E N 2 0 2 6', W / 2, H - 84);
}

/* ---------------- UI wiring ---------------- */
const themeGrid = document.getElementById('themeGrid');
for (const [key, t] of Object.entries(THEMES)) {
  const b = document.createElement('button');
  b.className = 'theme-btn' + (key === state.theme ? ' active' : '');
  b.innerHTML = `<span class="dot" style="background:${t.accent};color:${t.accent}"></span>${t.glyph} ${t.label}`;
  b.onclick = () => {
    state.theme = key;
    document.querySelectorAll('.theme-btn').forEach(el => el.classList.remove('active'));
    b.classList.add('active');
    render();
  };
  themeGrid.appendChild(b);
}

const stickerBar = document.getElementById('stickerBar');
for (const g of STICKERS) {
  const b = document.createElement('button');
  b.className = 'sticker-btn'; b.textContent = g;
  b.onclick = () => {
    state.stickers.push({
      glyph: g,
      x: 130 + Math.random() * (W - 260),
      y: 150 + Math.random() * (H - 480),
      size: 54 + Math.random() * 54,
      rot: (Math.random() - 0.5) * 0.6
    });
    state.selected = state.stickers.length - 1;
    syncStickerTools();
    render();
  };
  stickerBar.appendChild(b);
}
document.getElementById('clearStickers').onclick = () => { state.stickers = []; state.selected = -1; syncStickerTools(); render(); };

/* ---------------- Sticker editing: select, drag, resize ---------------- */
const sizeRange = document.getElementById('stickerSize');
const deleteStickerBtn = document.getElementById('deleteSticker');
function syncStickerTools() {
  const s = state.stickers[state.selected];
  sizeRange.disabled = !s;
  deleteStickerBtn.disabled = !s;
  if (s) sizeRange.value = Math.round(s.size);
}
function ringRadius(s) { return s.size * 0.65 + 8; }
function canvasPoint(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (W / rect.width),
    y: (e.clientY - rect.top) * (H / rect.height)
  };
}
function hitSticker(p) {
  for (let i = state.stickers.length - 1; i >= 0; i--) {
    const s = state.stickers[i];
    if (Math.hypot(p.x - s.x, p.y - s.y) <= Math.max(ringRadius(s), 44)) return i;
  }
  return -1;
}
let dragMode = null, dragDX = 0, dragDY = 0;
canvas.addEventListener('pointerdown', e => {
  const p = canvasPoint(e);
  const i = hitSticker(p);
  if (i < 0) {
    if (state.selected !== -1) { state.selected = -1; syncStickerTools(); render(); }
    return;
  }
  state.selected = i; syncStickerTools();
  const s = state.stickers[i];
  const r = ringRadius(s);
  if (Math.hypot(p.x - (s.x + r * 0.7071), p.y - (s.y + r * 0.7071)) <= 26) dragMode = 'resize';
  else { dragMode = 'move'; dragDX = p.x - s.x; dragDY = p.y - s.y; }
  canvas.setPointerCapture(e.pointerId);
  render();
});
canvas.addEventListener('pointermove', e => {
  if (!dragMode) return;
  const s = state.stickers[state.selected];
  if (!s) { dragMode = null; return; }
  const p = canvasPoint(e);
  if (dragMode === 'move') {
    s.x = Math.min(W - 30, Math.max(30, p.x - dragDX));
    s.y = Math.min(H - 30, Math.max(30, p.y - dragDY));
  } else {
    s.size = Math.min(260, Math.max(24, Math.hypot(p.x - s.x, p.y - s.y) / 0.65));
    sizeRange.value = Math.round(s.size);
  }
  render();
});
canvas.addEventListener('pointerup', () => { dragMode = null; });
canvas.addEventListener('pointercancel', () => { dragMode = null; });
canvas.addEventListener('wheel', e => {
  const s = state.stickers[state.selected];
  if (!s) return;
  e.preventDefault();
  s.size = Math.min(260, Math.max(24, s.size * (e.deltaY < 0 ? 1.08 : 0.93)));
  sizeRange.value = Math.round(s.size);
  render();
}, { passive: false });
sizeRange.addEventListener('input', () => {
  const s = state.stickers[state.selected];
  if (!s) return;
  s.size = Number(sizeRange.value);
  render();
});
deleteStickerBtn.onclick = () => {
  if (state.selected < 0) return;
  state.stickers.splice(state.selected, 1);
  state.selected = -1;
  syncStickerTools();
  render();
};
syncStickerTools();

const titleInput = document.getElementById('titleInput');
const subInput = document.getElementById('subInput');
titleInput.value = state.title; subInput.value = state.sub;
titleInput.addEventListener('input', () => { state.title = titleInput.value.toUpperCase(); render(); });
subInput.addEventListener('input', () => { state.sub = subInput.value; render(); });

document.getElementById('photoInput').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  const img = new Image();
  img.onload = () => { state.photo = img; render(); URL.revokeObjectURL(img.src); };
  img.src = URL.createObjectURL(file);
});

document.getElementById('surpriseBtn').onclick = () => {
  const keys = Object.keys(THEMES);
  const key = keys[Math.floor(Math.random() * keys.length)];
  state.theme = key;
  document.querySelectorAll('.theme-btn').forEach((el, i) => el.classList.toggle('active', keys[i] === key));
  state.stickers = [];
  state.selected = -1;
  for (let i = 0; i < 5; i++) {
    const g = STICKERS[Math.floor(Math.random() * STICKERS.length)];
    state.stickers.push({
      glyph: g, x: 130 + Math.random() * (W - 260), y: 150 + Math.random() * (H - 480),
      size: 54 + Math.random() * 54, rot: (Math.random() - 0.5) * 0.6
    });
  }
  syncStickerTools();
  render();
};

document.getElementById('exportBtn').onclick = () => {
  const prevSelected = state.selected;
  state.selected = -1; render();
  const done = url => {
    const a = document.createElement('a');
    a.href = url; a.download = `hauntpost-${state.theme}.png`; a.click();
    state.selected = prevSelected; render();
  };
  if (canvas.toBlob) canvas.toBlob(b => done(URL.createObjectURL(b)), 'image/png');
  else done(canvas.toDataURL('image/png'));
};

/* Creepster may load after first paint — re-render once fonts are ready. */
if (document.fonts && document.fonts.ready) document.fonts.ready.then(render);
render();
