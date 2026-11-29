// ===== Episodio 04 — Un día siendo faraón (Ramsés II, 1250 a. C.) =====
RELOJ.palacio = '06:00 · El palacio';
RELOJ.ritual = 'Amanecer · El ritual';
RELOJ.visir = '09:00 · La audiencia';
RELOJ.obras = 'Abu Simbel';
RELOJ.familia = 'La familia real';
RELOJ.tumba = 'Valle de los Reyes';
RELOJ.paris = 'París · 1976';
TRANSICION.paris = 'negro';
TRANSICION.final = 0.8;

const EG = { piel: '#a8704a', oro: ['#ffe08a', '#d8a030', '#7a5212'], lapis: '#1e4a9a', lino: '#f4eedc' };

// ---------- personajes ----------
function sobre(ctx, o, fn) { const bob = o.fase == null ? 0 : Math.abs(Math.cos(o.fase)) * -8; ctx.save(); ctx.translate(o.x, o.y + bob * o.s); ctx.scale(o.s * o.dir, o.s); fn(ctx); ctx.restore(); }
function collar(g) { [[0, EG.oro[1]], [1, EG.lapis], [2, EG.oro[0]], [3, '#2a8a7a']].forEach(([i, c]) => { g.strokeStyle = c; g.lineWidth = 9; g.beginPath(); g.ellipse(4, -448, 62 + i * 9, 30 + i * 8, 0, 0.1, Math.PI - 0.1); g.stroke(); }); }
function faldellin(g) {
  g.fillStyle = EG.lino; g.beginPath(); g.moveTo(-64, -305); g.lineTo(70, -305); g.lineTo(84, -150); g.lineTo(-70, -165); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.1)'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(-50 + i * 18, -300); g.lineTo(-56 + i * 21, -160); g.stroke(); }
  g.fillStyle = EG.oro[1]; g.fillRect(-66, -318, 138, 18);
  g.fillStyle = EG.oro[0]; g.beginPath(); g.moveTo(20, -300); g.lineTo(50, -300); g.lineTo(44, -170); g.lineTo(26, -170); g.fill(); // delantal ceremonial
}
function nemes(g, corona) {
  // tocado de rayas azul y oro
  g.save(); g.beginPath(); g.moveTo(-60, -540); g.quadraticCurveTo(-52, -604, 8, -610); g.quadraticCurveTo(58, -604, 62, -564);
  g.lineTo(16, -562); g.lineTo(8, -522); g.lineTo(2, -440); g.lineTo(-30, -436); g.lineTo(-62, -430); g.lineTo(-86, -440); g.closePath(); g.clip();
  for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? EG.lapis : EG.oro[0]; g.fillRect(-100, -620 + i * 13, 200, 13); }
  g.restore();
  g.fillStyle = EG.oro[1]; g.fillRect(-56, -570, 120, 10); // diadema
  g.fillStyle = EG.oro[0]; g.beginPath(); g.moveTo(58, -566); g.quadraticCurveTo(76, -600, 62, -616); g.quadraticCurveTo(54, -592, 50, -568); g.fill(); // ureo
  g.fillStyle = '#4a2a10'; g.beginPath(); g.moveTo(36, -478); g.lineTo(48, -478); g.lineTo(46, -420); g.lineTo(38, -418); g.closePath(); g.fill(); // barba postiza
  if (corona) { g.fillStyle = '#efe8d8'; g.beginPath(); g.moveTo(-20, -600); g.quadraticCurveTo(10, -700, 30, -600); g.fill(); g.fillStyle = '#b8282a'; g.fillRect(-40, -620, 90, 26); }
}
function faraon(ctx, o) {
  const op = Object.assign({ bajo: 250, barba: false, col: { piel: EG.piel, tunica: EG.piel, sombra: '#7a4a2e', pelo: EG.piel, cinto: EG.oro[1] } }, o);
  op.mano = o.mano || ((g, hx, hy) => { if (!o.cetros) return; g.save(); g.translate(hx, hy); g.rotate(-0.4); // cayado
    g.strokeStyle = EG.lapis; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 60); g.lineTo(0, -120); g.arc(-22, -120, 22, 0, Math.PI, true); g.stroke(); g.restore(); });
  op.manoT = o.manoT || ((g, hx, hy) => { if (!o.cetros) return; g.save(); g.translate(hx, hy); g.rotate(0.5); // mayal
    g.strokeStyle = EG.oro[1]; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 50); g.lineTo(0, -90); g.stroke();
    for (let i = -1; i <= 1; i++) { g.strokeStyle = EG.lapis; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -90); g.lineTo(i * 30, -20); g.stroke(); } g.restore(); });
  figura(ctx, op);
  sobre(ctx, op, (g) => { faldellin(g); collar(g); nemes(g, o.corona); });
}
function visir(ctx, o) {
  figura(ctx, Object.assign({ bajo: 40, barba: false, col: { piel: '#9a6a46', tunica: EG.lino, sombra: '#c8bea4', pelo: '#9a6a46', cinto: EG.oro[1] } }, o));
}
function palmera(g, x, y, h, t = 0) {
  g.strokeStyle = '#6a4a2a'; g.lineWidth = 14; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y - h / 2, x + 10, y - h); g.stroke();
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.sin(t + i) * 0.05; g.strokeStyle = '#3e6a2a'; g.lineWidth = 10; g.beginPath(); g.moveTo(x + 10, y - h);
    g.quadraticCurveTo(x + 10 + Math.cos(a) * 60, y - h - 40 + Math.sin(a) * 20, x + 10 + Math.cos(a) * 110, y - h + 30 + Math.abs(Math.sin(a)) * 20); g.stroke(); }
}
function nilo(ctx, y0, t, c1, c2, b) {
  ctx.fillStyle = grad(ctx, 0, y0, 0, H, [[0, c1], [1, c2]]); ctx.fillRect(0, y0, W, H - y0);
  ctx.strokeStyle = b; ctx.lineWidth = 3;
  for (let i = 0; i < 20; i++) { const y = y0 + 8 + i * i * 2; ctx.globalAlpha = 0.5 - i * 0.02; ctx.beginPath(); for (let x = -20; x <= W + 20; x += 30) ctx.lineTo(x, y + Math.sin(x / (70 + i * 5) + t + i) * (4 + i * 0.5)); ctx.stroke(); }
  ctx.globalAlpha = 1;
}
function templo(g, cx, base, w, h, col) { // pilono con puerta
  g.fillStyle = col; [-1, 1].forEach(d => { g.beginPath(); g.moveTo(cx + d * w * 0.08, base); g.lineTo(cx + d * w * 0.5, base); g.lineTo(cx + d * w * 0.44, base - h); g.lineTo(cx + d * w * 0.1, base - h); g.closePath(); g.fill(); });
  g.fillRect(cx - w * 0.1, base - h * 0.62, w * 0.2, h * 0.62); g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(cx - w * 0.05, base - h * 0.45, w * 0.1, h * 0.45);
  g.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 4; i++) { g.fillRect(cx - w * 0.42 + i * 12, base - h * 0.9, 5, h * 0.8); g.fillRect(cx + w * 0.36 + i * 12, base - h * 0.9, 5, h * 0.8); }
}
function etiqueta(ctx, txt, x, y, k, fondo = 'rgba(20,14,6,0.82)', color = '#ffe2a0') {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.font = '800 42px Montserrat'; ctx.textAlign = 'center'; const m = ctx.measureText(txt).width + 50;
  ctx.fillStyle = fondo; ctx.beginPath(); ctx.roundRect(x - m / 2, y - 40 - (1 - k) * 20, m, 62, 31); ctx.fill(); ctx.fillStyle = color; ctx.fillText(txt, x, y + 5 - (1 - k) * 20); ctx.restore();
}
const pal = (l, p) => (l.palabras.find(x => x.p.toLowerCase().startsWith(p)) || l.palabras[0]).ini;

// ===================================================================
// 1. TÍTULO — el Nilo al amanecer
// ===================================================================
ESCENAS.titulo = {
  init() {
    this.fondo = cacheado('e_titulo', W, H, (g) => {
      cielo(g, [[0, '#2a2a5a'], [0.35, '#a85a6a'], [0.52, '#f6a050'], [0.6, '#ffd68a'], [1, '#ffd68a']]);
      g.fillStyle = '#fff2c0'; elipse(g, 540, 1040, 90, 90); g.fill(); brillo(g, 540, 1040, 520, 'rgba(255,200,110,0.6)');
      g.fillStyle = '#c88a5a'; g.beginPath(); g.moveTo(0, 1100); g.lineTo(1080, 1080); g.lineTo(1080, 1140); g.lineTo(0, 1140); g.fill();
      templo(g, 300, 1120, 420, 260, '#b87a4a');
      for (let i = 0; i < 4; i++) palmera(g, 620 + i * 120, 1120, 170 + (i % 2) * 40);
    });
  },
  dibujar(ctx, u, dur, t) {
    ctx.save(); camara(ctx, 1 + u * 0.02, W / 2, 1100); ctx.drawImage(this.fondo, 0, 0);
    nilo(ctx, 1130, t, '#4a6a8a', '#1a2a3a', 'rgba(255,210,150,0.6)');
    // barca de papiro
    const bx = 200 + u * 25; ctx.fillStyle = '#c8a050'; ctx.beginPath(); ctx.moveTo(bx - 120, 1220); ctx.quadraticCurveTo(bx, 1260, bx + 120, 1220); ctx.quadraticCurveTo(bx + 140, 1190, bx + 150, 1170); ctx.lineTo(bx + 110, 1215); ctx.lineTo(bx - 110, 1215); ctx.lineTo(bx - 150, 1170); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.fillStyle = grad(ctx, 0, 1300, 0, H, [[0, 'rgba(14,10,6,0)'], [0.35, '#0e0a06'], [1, '#060403']]); ctx.fillRect(0, 1290, W, H);
    const a = smooth(rango(u, 0.3, 1.3)) * (1 - smooth(rango(u, dur - 0.9, dur - 0.2)));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 30;
    ctx.font = '700 52px Cinzel'; ctx.fillStyle = '#fbe8c6'; ctx.letterSpacing = '14px'; ctx.fillText('UN DÍA SIENDO', W / 2 + 7, 400 - (1 - a) * 20);
    ctx.font = '900 150px Cinzel'; ctx.letterSpacing = '6px'; ctx.fillStyle = grad(ctx, 0, 430, 0, 570, [[0, '#fff2b0'], [0.5, '#f0c050'], [1, '#a8701a']]); ctx.fillText('FARAÓN', W / 2 + 3, 560);
    ctx.font = '700 60px Cinzel'; ctx.letterSpacing = '10px'; ctx.fillStyle = '#ffe6c0'; ctx.fillText('EN EGIPTO', W / 2 + 5, 655);
    ctx.font = '700 40px Cinzel'; ctx.letterSpacing = '8px'; ctx.fillStyle = '#ffd59a'; ctx.fillText('— 1250 a. C. —', W / 2 + 4, 740);
    ctx.restore();
  }
};

// ===================================================================
// 2. PALACIO — despertar de un dios en la Tierra
// ===================================================================
ESCENAS.palacio = {
  init() {
    this.fondo = cacheado('e_palacio', W, H, (g) => {
      g.fillStyle = '#e8d2a8'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#c9a874'; g.fillRect(0, 1450, W, H);
      g.fillStyle = EG.lapis; g.fillRect(0, 230, W, 40); g.fillStyle = EG.oro[1]; g.fillRect(0, 270, W, 14);
      // columnas papiriformes
      for (let i = 0; i < 4; i++) { const x = 90 + i * 300; g.fillStyle = grad(g, x - 50, 0, x + 50, 0, [[0, '#b89060'], [0.5, '#f0dcb0'], [1, '#a88050']]); g.fillRect(x - 46, 380, 92, 1080);
        g.beginPath(); g.moveTo(x - 46, 380); g.quadraticCurveTo(x - 100, 330, x - 80, 284); g.lineTo(x + 80, 284); g.quadraticCurveTo(x + 100, 330, x + 46, 380); g.fill();
        [EG.lapis, '#b8282a', '#2a8a7a'].forEach((c, k) => { g.fillStyle = c; g.fillRect(x - 46, 420 + k * 22, 92, 12); }); }
      // ventana al Nilo
      g.fillStyle = grad(g, 0, 500, 0, 1100, [[0, '#ffcf8a'], [1, '#f6e2b0']]); g.fillRect(400, 500, 280, 600);
      g.fillStyle = '#4a7a9a'; g.fillRect(400, 950, 280, 150); palmera(g, 470, 960, 200); palmera(g, 600, 960, 160);
      // lecho real
      g.fillStyle = EG.oro[1]; g.fillRect(140, 1320, 760, 40); g.fillStyle = EG.lino; g.beginPath(); g.roundRect(140, 1250, 760, 80, 20); g.fill();
      g.fillStyle = EG.oro[2]; g.fillRect(150, 1360, 26, 120); g.fillRect(864, 1360, 26, 120);
    });
  },
  dibujar(ctx, u, dur, t) {
    ctx.save(); camara(ctx, 1.08 - smooth(rango(u, 0, dur)) * 0.08, 540, 1100); ctx.drawImage(this.fondo, 0, 0);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad(ctx, 540, 500, 540, 1700, [[0, 'rgba(255,200,120,0.3)'], [1, 'rgba(255,200,120,0)']]);
    ctx.beginPath(); ctx.moveTo(400, 500); ctx.lineTo(680, 500); ctx.lineTo(900, 1700); ctx.lineTo(200, 1700); ctx.fill(); ctx.restore();
    const k = easeInOut(rango(u, 0.6, 3.2));
    // sirviente con abanico
    visir(ctx, { x: 900, y: 1640, s: 1.05, dir: -1, fase: null, bD: [2.4 + Math.sin(t * 2) * 0.3, -0.3], bT: [0.3, 0.3],
      mano: (g, hx, hy) => { g.save(); g.translate(hx, hy); g.rotate(Math.sin(t * 2) * 0.3); g.strokeStyle = '#6a4a2a'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -200); g.stroke();
        g.fillStyle = '#f4f0e6'; g.beginPath(); g.ellipse(0, -260, 70, 60, 0, Math.PI, 0); g.fill(); g.restore(); } });
    faraon(ctx, { x: lerp(330, 420, k), y: lerp(1500, 1700, k), s: 1.45, dir: 1, fase: null, bD: [lerp(1.4, 0.3, k), 0.3], bT: [lerp(1.0, 0.2, k), 0.3] });
    ctx.restore();
  }
};

// ===================================================================
// 3. RITUAL — purificación al amanecer y la Maat
// ===================================================================
ESCENAS.ritual = {
  dibujar(ctx, u, dur, t, e) {
    const ls = TL.lineas.filter(l => l.escena === 'ritual');
    const sol = smooth(rango(u, 0, 4));
    cielo(ctx, [[0, mezcla('#2a2a5a', '#5a8ac0', sol)], [0.5, mezcla('#f6a050', '#ffe0a0', sol)], [1, '#ffd68a']]);
    const sy = lerp(1150, 700, sol); brillo(ctx, 540, sy, 600, 'rgba(255,210,120,0.7)'); ctx.fillStyle = '#fff4c8'; elipse(ctx, 540, sy, 110, 110); ctx.fill();
    ctx.save(); camara(ctx, 1.0 + u * 0.015, 540, 1200);
    // patio del templo
    ctx.fillStyle = '#c8945a'; ctx.fillRect(0, 1150, W, H);
    [80, 1000].forEach(x => { ctx.fillStyle = '#b07a48'; ctx.fillRect(x - 60, 600, 120, 560); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(x + 30, 600, 30, 560); });
    // estanque sagrado
    ctx.fillStyle = '#8a6a44'; elipse(ctx, 540, 1480, 400, 90); ctx.fill(); ctx.fillStyle = grad(ctx, 0, 1410, 0, 1550, [[0, '#7ab0c8'], [1, '#3a6a8a']]); elipse(ctx, 540, 1480, 370, 75); ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,200,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { const r = (t * 40 + i * 50) % 150; elipse(ctx, 540, 1480, r * 2.4, r * 0.5); ctx.stroke(); }
    // el faraón vierte agua sobre sus manos
    const vierte = 0.5 + 0.5 * Math.sin(u * 1.2);
    faraon(ctx, { x: 470, y: 1440, s: 1.25, dir: 1, fase: null, bD: [1.5 + vierte * 0.2, -0.6], bT: [1.2, -0.3],
      mano: (g, hx, hy) => { g.save(); g.translate(hx, hy); g.rotate(-0.6 - vierte * 0.4); g.fillStyle = EG.oro[1]; g.beginPath(); g.moveTo(-20, 30); g.quadraticCurveTo(-34, -40, 0, -50); g.quadraticCurveTo(34, -40, 20, 30); g.closePath(); g.fill(); g.restore();
        g.strokeStyle = 'rgba(180,220,255,0.85)'; g.lineWidth = 5; g.beginPath(); g.moveTo(hx + 30, hy - 10); g.quadraticCurveTo(hx + 50, hy + 50, hx + 40, hy + 120); g.stroke(); } });
    ctx.restore();
    // disco solar de Ra y pluma de la Maat
    const kr = smooth(rango(t, pal(ls[0], 'ra') - 0.1, pal(ls[0], 'ra') + 0.4)) * (1 - smooth(rango(t, ls[1].ini - 0.2, ls[1].ini + 0.3)));
    etiqueta(ctx, 'RA · DIOS DEL SOL', 540, sy + 190, kr);
    const km = smooth(rango(t, pal(ls[1], 'maat') - 0.2, pal(ls[1], 'maat') + 0.4));
    if (km > 0) { ctx.save(); ctx.globalAlpha = km; ctx.translate(540, 520); ctx.shadowColor = '#ffd27a'; ctx.shadowBlur = 30;
      ctx.fillStyle = '#fff6e0'; ctx.beginPath(); ctx.moveTo(0, 140); ctx.quadraticCurveTo(-60, 0, -10, -150); ctx.quadraticCurveTo(70, -60, 10, 140); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(160,120,60,0.6)'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(0, 120 - i * 28); ctx.lineTo(-30, 100 - i * 30); ctx.stroke(); }
      ctx.shadowBlur = 0; ctx.font = '900 64px Cinzel'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffe08a'; ctx.fillText('MAAT', 0, 230);
      ctx.font = '700 32px Montserrat'; ctx.fillStyle = '#fff2dc'; ctx.fillText('el orden del universo', 0, 280); ctx.restore(); }
  }
};

// ===================================================================
// 4. VISIR — informe del estado de las Dos Tierras
// ===================================================================
ESCENAS.visir = {
  init() {
    this.fondo = cacheado('e_trono', W, H, (g) => {
      g.fillStyle = '#3a2416'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#6a4426'; g.fillRect(0, 300, W, 1200);
      // relieves en la pared
      for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(255,220,160,0.12)'; g.fillRect(40 + i * 130, 380 + r * 230, 90, 160); g.fillStyle = 'rgba(0,0,0,0.15)'; elipse(g, 85 + i * 130, 420 + r * 230, 18, 18); g.fill(); }
      g.fillStyle = '#8a6a44'; g.fillRect(0, 1500, W, H);
      // estrado y trono
      g.fillStyle = '#5a3a20'; g.fillRect(150, 1380, 500, 130); g.fillStyle = EG.oro[1]; g.fillRect(150, 1380, 500, 16);
      g.fillStyle = EG.oro[1]; g.fillRect(250, 1050, 40, 340); g.fillRect(250, 1200, 300, 40); g.fillStyle = EG.lapis; g.fillRect(260, 1060, 20, 140);
    });
  },
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'visir');
    ctx.save(); camara(ctx, 1.0 + u * 0.012, 540, 1250); ctx.drawImage(this.fondo, 0, 0);
    // braseros
    [100, 980].forEach((x, i) => { ctx.fillStyle = EG.oro[2]; ctx.fillRect(x - 30, 1300, 60, 200); brillo(ctx, x, 1280, 300, 'rgba(255,150,60,0.45)', 0.8 + 0.2 * ruido1(t * 5 + i));
      ctx.fillStyle = '#ffb04a'; ctx.beginPath(); ctx.moveTo(x - 30, 1300); ctx.quadraticCurveTo(x, 1200 - ruido1(t * 7 + i) * 60, x + 30, 1300); ctx.fill(); });
    // el faraón en el trono con cayado y mayal (sentado: piernas ocultas tras el estrado)
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1380); ctx.clip();
    faraon(ctx, { x: 390, y: 1460, s: 1.15, dir: 1, fase: null, cetros: true, corona: true, bD: [1.2, -1.6], bT: [1.0, -1.4] });
    ctx.restore();
    // el visir se inclina y lee su papiro
    const inc = 0.15 + 0.05 * Math.sin(t * 1.5);
    ctx.save(); ctx.translate(800, 1660); ctx.rotate(-inc); ctx.translate(-800, -1660);
    visir(ctx, { x: 800, y: 1660, s: 1.15, dir: -1, fase: null, bD: [1.7, -0.3], bT: [1.5, -0.2],
      mano: (g, hx, hy) => { g.fillStyle = '#efe0b0'; g.fillRect(hx - 90, hy - 40, 100, 70); g.fillStyle = '#c8b080'; elipse(g, hx - 90, hy - 5, 10, 36); g.fill(); elipse(g, hx + 10, hy - 5, 10, 36); g.fill(); } });
    ctx.restore();
    ctx.restore();
    [['COSECHAS', 'cosechas', 270, '#3a6a2a'], ['IMPUESTOS', 'impuestos', 540, '#7a5212'], ['CRECIDA DEL NILO', 'crecida', 810, '#1e4a9a']].forEach(([txt, p, x, c], i) =>
      etiqueta(ctx, txt, x, 470 + (i % 2) * 90, smooth(rango(t, pal(l, p) - 0.1, pal(l, p) + 0.3)), c, '#fff4dc'));
  }
};

// ===================================================================
// 5. OBRAS — Abu Simbel
// ===================================================================
function coloso(g, x, base, s) {
  g.save(); g.translate(x, base); g.scale(s, s);
  const piedra = grad(g, -90, 0, 90, 0, [[0, '#a8743e'], [0.5, '#e6b878'], [1, '#9a6a36']]);
  g.fillStyle = '#b8824a'; g.fillRect(-110, -260, 220, 260); // trono
  g.fillStyle = piedra;
  g.fillRect(-80, -250, 60, 250); g.fillRect(20, -250, 60, 250); // piernas
  g.fillRect(-90, -300, 180, 60); // muslos
  g.beginPath(); g.moveTo(-80, -300); g.lineTo(80, -300); g.lineTo(70, -480); g.lineTo(-70, -480); g.closePath(); g.fill(); // torso
  g.fillRect(-110, -470, 40, 170); g.fillRect(70, -470, 40, 170); // brazos
  // cabeza con nemes y doble corona
  g.beginPath(); g.moveTo(-70, -470); g.lineTo(-90, -560); g.quadraticCurveTo(0, -620, 90, -560); g.lineTo(70, -470); g.closePath(); g.fill();
  g.fillStyle = '#d8a868'; elipse(g, 0, -540, 40, 50); g.fill();
  g.fillStyle = '#c89458'; g.beginPath(); g.moveTo(-40, -600); g.lineTo(-30, -700); g.quadraticCurveTo(0, -730, 30, -700); g.lineTo(40, -600); g.fill();
  g.fillStyle = 'rgba(80,40,10,0.35)'; for (let i = 0; i < 6; i++) g.fillRect(-70, -460 + i * 26, 140, 3);
  g.restore();
}
ESCENAS.obras = {
  init() {
    this.fondo = cacheado('e_abusimbel', W, H, (g) => {
      cielo(g, [[0, '#5a90c8'], [0.5, '#bcd8ec'], [1, '#f0dcb0']]);
      g.fillStyle = '#c08a50'; g.beginPath(); g.moveTo(-50, 1350); g.lineTo(-50, 520); g.quadraticCurveTo(540, 430, 1130, 520); g.lineTo(1130, 1350); g.fill(); // acantilado
      g.fillStyle = 'rgba(0,0,0,0.08)'; for (let i = 0; i < 40; i++) g.fillRect(Math.random() * W, 520 + Math.random() * 800, 60, 3);
      g.fillStyle = '#d8a868'; g.fillRect(60, 560, 960, 60); // cornisa
      g.fillStyle = 'rgba(80,40,10,0.4)'; for (let i = 0; i < 22; i++) { elipse(g, 90 + i * 43, 590, 14, 22); g.fill(); } // babuinos
      [170, 400, 680, 910].forEach(x => coloso(g, x, 1330, 1.12));
      g.fillStyle = '#2a1608'; g.fillRect(500, 1020, 80, 310); // puerta
      g.fillStyle = '#e6c890'; g.fillRect(0, 1330, W, H); // explanada
      g.fillStyle = '#4a7a9a'; g.fillRect(0, 1700, W, H); // río
    });
  },
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'obras');
    const k = rango(u, 0, dur);
    ctx.save(); camara(ctx, lerp(1.25, 1.0, easeInOut(k)), 540, lerp(1300, 1100, k)); ctx.drawImage(this.fondo, 0, 0);
    // personas diminutas para dar escala
    for (let i = 0; i < 5; i++) figura(ctx, { x: 300 + i * 140 + Math.sin(t + i) * 10, y: 1420, s: 0.16, dir: i % 2 ? 1 : -1, fase: t * 6 + i, col: { piel: '#9a6a46', tunica: EG.lino, sombra: '#c8bea4', pelo: '#2a1a10' }, bajo: 60, barba: false });
    ctx.restore();
    // escala: 20 metros
    const ti = pal(l, '20'), a = smooth(rango(t, ti - 0.1, ti + 0.4));
    if (a > 0) { ctx.save(); ctx.globalAlpha = a; const top = 560, bot = 1300; ctx.strokeStyle = '#fff4dc'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1040, top); ctx.lineTo(1040, bot); ctx.moveTo(1015, top); ctx.lineTo(1065, top); ctx.moveTo(1015, bot); ctx.lineTo(1065, bot); ctx.stroke();
      ctx.fillStyle = 'rgba(20,14,6,0.85)'; ctx.beginPath(); ctx.roundRect(860, 860, 170, 110, 24); ctx.fill(); ctx.textAlign = 'center'; ctx.font = '900 64px Cinzel'; ctx.fillStyle = '#ffe08a'; ctx.fillText('20 m', 945, 938); ctx.restore(); }
  }
};

// ===================================================================
// 6. FAMILIA — decenas de esposas y más de cien hijos
// ===================================================================
ESCENAS.familia = {
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'familia');
    ctx.drawImage(cache['e_palacio'], 0, 0); ctx.fillStyle = 'rgba(40,20,5,0.35)'; ctx.fillRect(0, 0, W, H);
    const ti = pal(l, '100'), n = Math.round(lerp(0, 100, easeOut(rango(t, ti - 0.3, ti + 1.6))));
    // filas de hijos e hijas apareciendo
    const R = rnd(7);
    for (let i = 0; i < n; i++) { const fila = Math.floor(i / 20), col = i % 20, x = 60 + col * 50 + (fila % 2) * 25, y = 1000 + fila * 120;
      const s = 0.13 + R() * 0.03; figura(ctx, { x, y, s, dir: R() < 0.5 ? 1 : -1, fase: null, barba: false, bajo: R() < 0.5 ? 18 : 140,
        col: { piel: '#9a6a46', tunica: EG.lino, sombra: '#c8bea4', pelo: '#1e140c' } }); }
    // el faraón y la gran esposa real
    faraon(ctx, { x: 360, y: 900, s: 0.9, dir: 1, fase: null, cetros: true, bD: [1.0, -1.3], bT: [0.8, -1.2] });
    figura(ctx, { x: 640, y: 900, s: 0.85, dir: -1, fase: null, barba: false, bajo: 18, bD: [0.4, 0.3], bT: [0.3, 0.3],
      col: { piel: '#b07a50', tunica: EG.lino, sombra: '#d8ccb0', pelo: '#140c06', manto: '#1a120a' } });
    const a = smooth(rango(t, ti - 0.2, ti + 0.3));
    if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(20,14,6,0.85)'; ctx.beginPath(); ctx.roundRect(240, 330, 600, 220, 40); ctx.fill();
      ctx.font = '900 130px Cinzel'; ctx.fillStyle = '#ffe08a'; ctx.fillText('+' + n, W / 2, 470); ctx.font = '800 42px Montserrat'; ctx.fillStyle = '#fff2dc'; ctx.fillText('HIJOS E HIJAS', W / 2, 525); ctx.restore(); }
  }
};

// ===================================================================
// 7. DATO — 66 años de reinado y 14 fiestas Sed
// ===================================================================
ESCENAS.dato = {
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'dato');
    ctx.fillStyle = radial(ctx, W / 2, 900, 100, 1300, [[0, '#4a3418'], [1, '#100a04']]); ctx.fillRect(0, 0, W, H);
    particulas(ctx, 40, 9, t, (g, i, r) => { g.fillStyle = `rgba(255,220,140,${0.08 + r() * 0.2})`; g.beginPath(); g.arc(r() * W, (r() * H - t * 10 + H) % H, 1.5 + r() * 2, 0, 7); g.fill(); });
    ctx.textAlign = 'center';
    const t1 = pal(l, '66'), a1 = smooth(rango(t, t1 - 0.1, t1 + 0.4));
    if (a1 > 0) { ctx.save(); ctx.globalAlpha = a1; const n = Math.round(66 * easeOut(rango(t, t1, t1 + 1.4)));
      ctx.font = '900 190px Cinzel'; ctx.fillStyle = '#ffe08a'; ctx.fillText(String(n), W / 2, 560); ctx.font = '800 48px Montserrat'; ctx.fillStyle = '#fff2dc'; ctx.fillText('AÑOS DE REINADO', W / 2, 640);
      ctx.font = '700 32px Montserrat'; ctx.fillStyle = '#d8c2a0'; ctx.fillText('uno de los reinados más largos de Egipto', W / 2, 695); ctx.restore(); }
    const t2 = pal(l, '14'), a2 = smooth(rango(t, t2 - 0.1, t2 + 0.4));
    if (a2 > 0) { ctx.save(); ctx.globalAlpha = a2;
      for (let i = 0; i < 14; i++) { const on = t > t2 + i * 0.12, x = 160 + (i % 7) * 127, y = 860 + Math.floor(i / 7) * 150;
        ctx.globalAlpha = a2 * (on ? 1 : 0.2); ctx.fillStyle = EG.oro[1]; ctx.beginPath(); ctx.arc(x, y, 46, 0, 7); ctx.fill(); ctx.fillStyle = '#fff4c8'; ctx.beginPath(); ctx.arc(x, y, 26, 0, 7); ctx.fill(); }
      ctx.globalAlpha = a2; ctx.font = '800 48px Montserrat'; ctx.fillStyle = '#fff2dc'; ctx.fillText('14 FIESTAS SED', W / 2, 1180);
      ctx.font = '700 32px Montserrat'; ctx.fillStyle = '#d8c2a0'; ctx.fillText('el jubileo del faraón: a los 30 años y luego cada 3', W / 2, 1235); ctx.restore(); }
  }
};

// ===================================================================
// 8. TUMBA — Valle de los Reyes al anochecer
// ===================================================================
ESCENAS.tumba = {
  dibujar(ctx, u, dur, t) {
    cielo(ctx, [[0, '#1a1438'], [0.45, '#6a2a3a'], [0.62, '#e0703a'], [1, '#3a1a10']]);
    ctx.save(); camara(ctx, 1 + smooth(rango(u, 0, dur)) * 0.2, 540, 1250);
    ctx.fillStyle = '#7a4a2a'; ctx.beginPath(); ctx.moveTo(0, 1300); ctx.lineTo(0, 700); ctx.lineTo(260, 560); ctx.lineTo(420, 640); ctx.lineTo(560, 520); ctx.lineTo(760, 620); ctx.lineTo(1080, 520); ctx.lineTo(1080, 1300); ctx.fill();
    ctx.fillStyle = '#5a3218'; ctx.beginPath(); ctx.moveTo(0, 1300); ctx.lineTo(0, 900); ctx.lineTo(300, 820); ctx.lineTo(540, 900); ctx.lineTo(800, 800); ctx.lineTo(1080, 880); ctx.lineTo(1080, 1300); ctx.fill();
    ctx.fillStyle = '#3a200c'; ctx.fillRect(0, 1290, W, H);
    // entrada de la tumba iluminada
    ctx.fillStyle = '#140a04'; ctx.fillRect(470, 1060, 140, 230); brillo(ctx, 540, 1200, 260, 'rgba(255,170,80,0.5)', 0.8 + 0.2 * ruido1(t * 4));
    ctx.fillStyle = '#c8945a'; ctx.fillRect(455, 1040, 170, 22);
    // antorchas de la procesión
    for (let i = 0; i < 6; i++) { const x = 140 + i * 70 + u * 20, y = 1500 - i * 30; brillo(ctx, x, y, 90, 'rgba(255,150,60,0.6)'); ctx.fillStyle = '#ffb04a'; elipse(ctx, x, y, 8, 14); ctx.fill(); ctx.fillStyle = '#0a0604'; ctx.fillRect(x - 10, y + 10, 20, 70); }
    ctx.restore();
    estrellas(ctx, t, 60, 600);
  }
};

// ===================================================================
// 9. PARÍS — 1976: honores militares para una momia
// ===================================================================
ESCENAS.paris = {
  dibujar(ctx, u, dur, t, e) {
    cielo(ctx, [[0, '#6a8aaa'], [0.55, '#c8d4dc'], [1, '#c8d4dc']]);
    ctx.save(); camara(ctx, 1.0 + u * 0.02, 540, 1200);
    // torre Eiffel a lo lejos
    ctx.fillStyle = '#5a6470'; ctx.beginPath(); ctx.moveTo(880, 1000); ctx.lineTo(905, 640); ctx.lineTo(915, 640); ctx.lineTo(940, 1000); ctx.lineTo(925, 1000); ctx.quadraticCurveTo(910, 960, 895, 1000); ctx.fill(); ctx.fillRect(895, 860, 30, 8);
    // pista del aeropuerto
    ctx.fillStyle = '#7a8088'; ctx.fillRect(0, 1000, W, H); ctx.fillStyle = '#f0f0f0'; for (let i = 0; i < 8; i++) ctx.fillRect(i * 160, 1260, 90, 10);
    // avión de los años setenta
    const ax = lerp(1300, 520, easeOut(rango(u, 0, 3))), ay = lerp(820, 1100, easeOut(rango(u, 0, 3)));
    ctx.save(); ctx.translate(ax, ay); ctx.fillStyle = '#e8ecef'; ctx.beginPath(); ctx.ellipse(0, 0, 330, 46, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#c8d0d6'; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(80, 0); ctx.lineTo(-40, 170); ctx.lineTo(-120, 170); ctx.fill();
    ctx.beginPath(); ctx.moveTo(220, -20); ctx.lineTo(310, -150); ctx.lineTo(340, -150); ctx.lineTo(320, -20); ctx.fill();
    ctx.fillStyle = '#2a3a6a'; ctx.fillRect(-320, -8, 640, 10); ctx.fillStyle = '#20262c'; for (let i = 0; i < 14; i++) elipse(ctx, -240 + i * 34, -14, 7, 8), ctx.fill();
    ctx.restore();
    // guardia de honor
    const l2 = TL.lineas.filter(x => x.escena === 'paris')[1];
    const g = smooth(rango(t, l2.ini - 0.5, l2.ini + 0.5));
    for (let i = 0; i < 12; i++) { const x = 90 + i * 80; ctx.globalAlpha = g;
      figura(ctx, { x, y: 1500, s: 0.32, dir: 1, fase: null, barba: false, bajo: 200, bD: [0.1, 0.1], bT: [0.05, 0.05], col: { piel: '#e2b48e', tunica: '#2a3a5a', sombra: '#1a2438', piernas: '#2a3a5a', pelo: '#1a1a1a', cinto: '#e8e8e8' },
        mano: (c, hx, hy) => { c.strokeStyle = '#3a3a3a'; c.lineWidth = 6; c.beginPath(); c.moveTo(hx, hy + 20); c.lineTo(hx + 10, hy - 140); c.stroke(); } }); }
    ctx.globalAlpha = 1;
    // sarcófago bajo una bandera
    ctx.fillStyle = '#c89a40'; ctx.beginPath(); ctx.roundRect(380, 1340, 320, 70, 30); ctx.fill(); ctx.fillStyle = EG.lapis; ctx.fillRect(400, 1355, 280, 12);
    ctx.restore();
    const a = smooth(rango(u, 0.4, 1.2));
    etiqueta(ctx, 'LE BOURGET · PARÍS · 1976', W / 2, 470, a, 'rgba(20,26,40,0.85)', '#e8f0ff');
  }
};

// ===================================================================
// 10. FINAL — tarjeta de cierre
// ===================================================================
ESCENAS.final = {
  dibujar(ctx, u, dur, t) {
    ctx.fillStyle = radial(ctx, W / 2, 900, 50, 1200, [[0, '#3a2810'], [1, '#080502']]); ctx.fillRect(0, 0, W, H);
    particulas(ctx, 50, 15, t, (g, i, r) => { const k = (t * (0.05 + r() * 0.08) + r()) % 1; g.fillStyle = `rgba(255,${200 + r() * 40},120,${(1 - k) * 0.6})`; g.beginPath(); g.arc(r() * W + Math.sin(k * 8 + i) * 30, H - k * H, 1.5 + r() * 2.5, 0, 7); g.fill(); });
    const a = smooth(rango(u, 0.2, 1.0));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center';
    ctx.save(); ctx.translate(W / 2, 560); ctx.shadowColor = '#ffcf6a'; ctx.shadowBlur = 30; ctx.strokeStyle = EG.oro[0]; ctx.lineWidth = 26; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(0, -70, 48, 66, 0, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-90, 10); ctx.lineTo(90, 10); ctx.moveTo(0, 0); ctx.lineTo(0, 170); ctx.stroke(); ctx.restore();
    ctx.font = '700 50px Cinzel'; ctx.letterSpacing = '14px'; ctx.fillStyle = '#fbe8c6'; ctx.fillText('UN DÍA SIENDO', W / 2 + 7, 800);
    ctx.font = '900 110px Cinzel'; ctx.letterSpacing = '4px'; ctx.fillStyle = grad(ctx, 0, 820, 0, 920, [[0, '#fff2b0'], [1, '#b47a1a']]); ctx.fillText('FARAÓN', W / 2, 915);
    ctx.font = '700 44px Cinzel'; ctx.letterSpacing = '6px'; ctx.fillStyle = '#d8b878'; ctx.fillText('RAMSÉS II · 1250 a. C.', W / 2, 990);
    const b = smooth(rango(u, 1.4, 2.2));
    ctx.globalAlpha = b; ctx.letterSpacing = '0px';
    ctx.font = '800 40px Montserrat'; ctx.fillStyle = '#f3e3c3'; ctx.fillText('PRÓXIMO EPISODIO', W / 2, 1180);
    ctx.font = '900 70px Cinzel'; ctx.fillStyle = '#a8d878'; ctx.fillText('CAMPESINO MEDIEVAL', W / 2, 1270);
    ctx.restore();
  }
};
