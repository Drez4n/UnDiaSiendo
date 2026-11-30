// ===== Episodio 05 — Un día siendo campesino medieval (Inglaterra, 1300) =====
RELOJ.casa = '05:30 · Amanecer';
RELOJ.senor = '07:00 · Las tierras del señor';
RELOJ.campos = 'Los tres campos';
RELOJ.comida = '12:00 · La comida';
RELOJ.diezmo = 'Después de la cosecha';
RELOJ.fiesta = 'Día de fiesta';
RELOJ.noche = '20:00 · A dormir';
TRANSICION.final = 0.8;

const CAMP = { piel: '#d8a882', pelo: '#5a3a22', tunica: '#7a6a4a', sombra: '#4a3e2a', piernas: '#5a4a36', cinto: '#3a2a1a' };
const CAMP2 = { piel: '#e0b490', pelo: '#3a2616', tunica: '#5a6a4a', sombra: '#36422a', piernas: '#4a3e30', cinto: '#2a1c10' };
const CAMPESINA = { piel: '#e6bc98', pelo: '#6a4024', tunica: '#8a5a3a', sombra: '#5a3a22', manto: '#e6dcc4', cinto: '#4a3020' };

// ---------- piezas ----------
function cabana(g, x, y, w, h) {
  g.fillStyle = '#e2d2a8'; g.fillRect(x, y - h * 0.5, w, h * 0.5);
  g.fillStyle = '#4a3220'; [0, 0.33, 0.66, 1].forEach(k => g.fillRect(x + k * w - (k === 1 ? 10 : 0), y - h * 0.5, 10, h * 0.5)); g.fillRect(x, y - h * 0.5, w, 8);
  g.beginPath(); g.moveTo(x, y - h * 0.5); g.lineTo(x + w * 0.33, y); g.moveTo(x + w * 0.66, y - h * 0.5); g.lineTo(x + w, y); g.strokeStyle = '#4a3220'; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#2a1a0e'; g.fillRect(x + w * 0.42, y - h * 0.3, w * 0.16, h * 0.3);
  g.fillStyle = grad(g, 0, y - h, 0, y - h * 0.45, [[0, '#c8a050'], [1, '#8a6a30']]); // techo de paja
  g.beginPath(); g.moveTo(x - 25, y - h * 0.45); g.lineTo(x + w * 0.2, y - h * 1.05); g.lineTo(x + w * 0.8, y - h * 1.05); g.lineTo(x + w + 25, y - h * 0.45); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(90,60,20,0.35)'; g.lineWidth = 2; for (let i = 0; i < 24; i++) { const xx = x - 20 + i * (w + 40) / 24; g.beginPath(); g.moveTo(xx, y - h * 0.46); g.lineTo(xx + (w / 2 - (xx - x)) * 0.25, y - h * 1.0); g.stroke(); }
}
function iglesia(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#a89a86'; g.fillRect(-140, -180, 280, 180); g.fillStyle = '#7a5a3a'; g.beginPath(); g.moveTo(-160, -180); g.lineTo(0, -270); g.lineTo(160, -180); g.fill();
  g.fillStyle = '#b8aa94'; g.fillRect(140, -380, 110, 380);
  g.fillStyle = '#b8aa94'; for (let i = 0; i < 4; i++) g.fillRect(140 + i * 30, -405, 20, 26);
  g.fillStyle = '#2a2420'; [[-90, -120], [-30, -120], [30, -120], [195, -300]].forEach(([wx, wy]) => { g.beginPath(); g.roundRect(wx - 12, wy, 24, 50, [12, 12, 0, 0]); g.fill(); });
  g.fillStyle = '#3a2a1a'; g.beginPath(); g.roundRect(180, -90, 40, 90, [20, 20, 0, 0]); g.fill();
  g.restore();
}
function castillo(g, x, y, s, col = '#8a8478') {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  g.fillRect(-160, -150, 320, 150); g.fillRect(-60, -300, 120, 300);
  [-180, 140].forEach(tx => g.fillRect(tx, -220, 40, 220));
  for (let i = 0; i < 4; i++) { g.fillRect(-60 + i * 34, -322, 18, 24); }
  [-180, 140].forEach(tx => { for (let i = 0; i < 2; i++) g.fillRect(tx + i * 24, -238, 14, 20); });
  for (let i = 0; i < 9; i++) g.fillRect(-160 + i * 38, -168, 20, 20);
  g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(-20, -60, 40, 60); g.fillRect(-10, -240, 20, 34);
  g.restore();
}
function buey(ctx, x, y, s, f, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * f, s);
  const p = Math.sin(t * 3) * 6, color = '#e2d4b4';
  ctx.fillStyle = '#b8a888'; [[-70, 1], [-45, -1], [50, 1], [75, -1]].forEach(([px, d]) => ctx.fillRect(px + d * p * 0.5, -80, 16, 80));
  ctx.fillStyle = color; elipse(ctx, 0, -110, 105, 50); ctx.fill();
  elipse(ctx, 115, -120, 38, 30, 0.4); ctx.fill(); ctx.fillStyle = '#c8a888'; elipse(ctx, 140, -104, 18, 14); ctx.fill();
  ctx.fillStyle = '#e8e0cc'; ctx.beginPath(); ctx.moveTo(100, -145); ctx.quadraticCurveTo(90, -180, 120, -185); ctx.lineTo(106, -146); ctx.fill();
  ctx.fillStyle = '#5a3a1e'; ctx.fillRect(70, -175, 18, 70); // yugo
  ctx.restore();
}
function etiqueta(ctx, txt, x, y, k, fondo = 'rgba(30,22,10,0.85)', color = '#ffe6b0') {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.font = '800 42px Montserrat'; ctx.textAlign = 'center'; const m = ctx.measureText(txt).width + 50;
  ctx.fillStyle = fondo; ctx.beginPath(); ctx.roundRect(x - m / 2, y - 40 - (1 - k) * 20, m, 62, 31); ctx.fill(); ctx.fillStyle = color; ctx.fillText(txt, x, y + 5 - (1 - k) * 20); ctx.restore();
}
const palabra = (l, p) => (l.palabras.find(x => x.p.toLowerCase().startsWith(p)) || l.palabras[0]).ini;
function aldea(g, y0, luzCielo) {
  cielo(g, luzCielo);
  g.fillStyle = '#7a9a6a'; g.beginPath(); g.moveTo(0, y0 - 120); g.quadraticCurveTo(300, y0 - 260, 640, y0 - 170); g.quadraticCurveTo(880, y0 - 110, W, y0 - 200); g.lineTo(W, y0 + 50); g.lineTo(0, y0 + 50); g.fill();
  castillo(g, 330, y0 - 205, 0.42, '#8a8a88');
  g.fillStyle = '#6a8a4a'; g.fillRect(0, y0 - 20, W, H);
  iglesia(g, 720, y0 + 20, 0.75);
  cabana(g, 60, y0 + 60, 190, 160); cabana(g, 300, y0 + 80, 160, 140); cabana(g, 880, y0 + 90, 170, 150);
  // franjas de cultivo
  for (let i = 0; i < 7; i++) { g.fillStyle = ['#8aa04a', '#c8a850', '#7a9040', '#a8883a'][i % 4]; g.beginPath(); g.moveTo(-200 + i * 220, H); g.lineTo(i * 160, y0 + 120); g.lineTo(i * 160 + 160, y0 + 120); g.lineTo(-200 + (i + 1) * 220, H); g.fill(); }
  g.strokeStyle = 'rgba(60,40,20,0.35)'; g.lineWidth = 3; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(-200 + i * 220, H); g.lineTo(i * 160, y0 + 120); g.stroke(); }
}

// ===================================================================
// 1. TÍTULO — la aldea al amanecer
// ===================================================================
ESCENAS.titulo = {
  init() { this.fondo = cacheado('m_titulo', W, H, (g) => aldea(g, 1080, [[0, '#2a3a6a'], [0.35, '#8a7aa8'], [0.52, '#f2b48a'], [0.6, '#ffe0b0'], [1, '#ffe0b0']])); },
  dibujar(ctx, u, dur, t) {
    ctx.save(); camara(ctx, 1 + u * 0.02, W / 2, 1150); ctx.drawImage(this.fondo, 0, 0);
    humo(ctx, 150, 940, t, 7, 'rgba(230,225,220,A)', 0.7, 40); humo(ctx, 960, 960, t + 3, 7, 'rgba(230,225,220,A)', 0.6, 40);
    ctx.restore();
    ctx.fillStyle = grad(ctx, 0, 1300, 0, H, [[0, 'rgba(14,12,8,0)'], [0.4, '#0e0c08'], [1, '#060504']]); ctx.fillRect(0, 1280, W, H);
    const a = smooth(rango(u, 0.3, 1.3)) * (1 - smooth(rango(u, dur - 0.9, dur - 0.2)));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 30;
    ctx.font = '700 52px Cinzel'; ctx.fillStyle = '#fbeed6'; ctx.letterSpacing = '14px'; ctx.fillText('UN DÍA SIENDO', W / 2 + 7, 360 - (1 - a) * 20);
    ctx.font = '900 120px Cinzel'; ctx.letterSpacing = '4px'; ctx.fillStyle = grad(ctx, 0, 390, 0, 520, [[0, '#fff0c0'], [0.5, '#e8c060'], [1, '#9a7020']]); ctx.fillText('CAMPESINO', W / 2 + 2, 505);
    ctx.font = '700 64px Cinzel'; ctx.letterSpacing = '10px'; ctx.fillStyle = '#fff0d8'; ctx.fillText('MEDIEVAL', W / 2 + 5, 600);
    ctx.font = '700 38px Cinzel'; ctx.letterSpacing = '6px'; ctx.fillStyle = '#ffd59a'; ctx.fillText('— INGLATERRA · AÑO 1300 —', W / 2 + 3, 685);
    ctx.restore();
  }
};

// ===================================================================
// 2. CASA — una sola sala, el humo sale por la paja
// ===================================================================
ESCENAS.casa = {
  init() {
    this.fondo = cacheado('m_casa', W, H, (g) => {
      g.fillStyle = '#2a1e14'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#5a4630'; g.fillRect(0, 380, W, 1100); // paredes de adobe
      const R = rnd(3); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${R() < .5 ? '0,0,0' : '255,240,210'},${R() * 0.06})`; g.fillRect(R() * W, 380 + R() * 1100, 6, 6); }
      g.fillStyle = '#3a2814'; g.beginPath(); g.moveTo(0, 420); g.lineTo(540, 60); g.lineTo(W, 420); g.lineTo(W, 380); g.lineTo(540, 20); g.lineTo(0, 380); g.fill();
      g.fillStyle = '#7a6030'; g.beginPath(); g.moveTo(0, 380); g.lineTo(540, 20); g.lineTo(W, 380); g.lineTo(W, 300); g.lineTo(540, -40); g.lineTo(0, 300); g.fill(); // paja
      g.strokeStyle = '#2a1a0c'; g.lineWidth = 22; [[0, 420, 540, 60], [W, 420, 540, 60]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
      g.fillRect ? (g.fillStyle = '#2a1a0c', g.fillRect(200, 300, 30, 1200), g.fillRect(850, 300, 30, 1200)) : 0;
      // puerta abierta con luz
      g.fillStyle = '#f6d8a0'; g.fillRect(820, 900, 180, 560); g.fillStyle = '#8aa060'; g.fillRect(820, 1300, 180, 160);
      g.fillStyle = grad(g, 0, 1450, 0, H, [[0, '#3a2a1a'], [1, '#1a120a']]); g.fillRect(0, 1450, W, H);
      // hogar en el suelo
      g.fillStyle = '#5a5048'; elipse(g, 480, 1520, 170, 50); g.fill(); g.fillStyle = '#1a120a'; elipse(g, 480, 1515, 135, 36); g.fill();
      // olla, banco, herramientas
      g.fillStyle = '#4a3a2a'; g.fillRect(40, 1380, 220, 30); g.fillRect(60, 1410, 20, 70); g.fillRect(220, 1410, 20, 70);
      g.strokeStyle = '#6a4a2a'; g.lineWidth = 10; g.beginPath(); g.moveTo(1040, 700); g.lineTo(1000, 1400); g.stroke();
    });
  },
  dibujar(ctx, u, dur, t) {
    ctx.save(); camara(ctx, 1.1 - smooth(rango(u, 0, dur)) * 0.08, 540, 1200); ctx.drawImage(this.fondo, 0, 0);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad(ctx, 900, 900, 400, 1700, [[0, 'rgba(255,210,150,0.25)'], [1, 'rgba(255,210,150,0)']]);
    ctx.beginPath(); ctx.moveTo(820, 900); ctx.lineTo(1000, 900); ctx.lineTo(700, 1800); ctx.lineTo(300, 1800); ctx.fill(); ctx.restore();
    // fuego y humo que sube hasta la paja
    for (let i = 0; i < 5; i++) { const x = 440 + i * 20, h = 90 + ruido1(t * 4 + i) * 70; ctx.fillStyle = grad(ctx, 0, 1510 - h, 0, 1510, [[0, 'rgba(255,120,30,0)'], [0.4, 'rgba(255,150,40,0.9)'], [1, 'rgba(255,230,160,0.95)']]);
      ctx.beginPath(); ctx.moveTo(x - 30, 1510); ctx.quadraticCurveTo(x - 20 + Math.sin(t * 6 + i) * 8, 1510 - h * 0.5, x, 1510 - h); ctx.quadraticCurveTo(x + 20, 1510 - h * 0.5, x + 30, 1510); ctx.fill(); }
    brillo(ctx, 480, 1450, 420, 'rgba(255,140,50,0.4)');
    humo(ctx, 480, 1380, t, 16, 'rgba(170,160,150,A)', 2.2, 0);
    // la campesina remueve la olla; el campesino se levanta
    iluminado(ctx, (g) => figura(g, { x: 660, y: 1640, s: 1.05, dir: -1, fase: null, col: CAMPESINA, bajo: 18, barba: false, bD: [1.5 + Math.sin(t * 2) * 0.2, -0.5], bT: [0.6, 0.6] }), { osc: 0.35, rim: '#ffaa55', dx: -6 });
    const k = easeInOut(rango(u, 0.8, 3.4));
    iluminado(ctx, (g) => figura(g, { x: lerp(200, 280, k), y: lerp(1700, 1760, k), s: 1.2, dir: 1, fase: null, col: CAMP, bD: [lerp(1.4, 0.3, k), 0.5], bT: [lerp(1.1, 0.1, k), 0.4] }), { osc: 0.3, rim: '#ffb35c', dx: 6 });
    ctx.restore();
  }
};

// ===================================================================
// 3. SEÑOR — arar las tierras del señor (2-3 días por semana)
// ===================================================================
ESCENAS.senor = {
  init() {
    this.fondo = cacheado('m_senor', W, H, (g) => {
      cielo(g, [[0, '#6a9ac8'], [0.5, '#cfe0ec'], [1, '#cfe0ec']]);
      g.fillStyle = '#6a8a5a'; g.beginPath(); g.moveTo(0, 900); g.quadraticCurveTo(540, 520, W, 860); g.lineTo(W, 1100); g.lineTo(0, 1100); g.fill();
      castillo(g, 560, 690, 0.9, '#9a948a');
      g.fillStyle = '#7a5a36'; g.fillRect(0, 1050, W, H); // tierra arada
      for (let i = 0; i < 16; i++) { g.strokeStyle = i % 2 ? '#5a4024' : '#8a6a40'; g.lineWidth = 14 + i * 2; g.beginPath(); g.moveTo(0, 1080 + i * i * 3.4); g.lineTo(W, 1060 + i * i * 3.4); g.stroke(); }
    });
  },
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'senor');
    ctx.save(); camara(ctx, 1.0 + u * 0.012, 540, 1250); ctx.drawImage(this.fondo, 0, 0);
    // bandera del señor en el castillo
    ctx.fillStyle = '#5a4a40'; ctx.fillRect(556, 340, 6, 90); ctx.fillStyle = '#a8282a'; ctx.beginPath(); ctx.moveTo(562, 344); ctx.quadraticCurveTo(600, 350 + Math.sin(t * 4) * 6, 630, 344); ctx.lineTo(630, 380); ctx.quadraticCurveTo(600, 386 + Math.sin(t * 4) * 6, 562, 380); ctx.fill();
    // bueyes tirando del arado y el campesino detrás
    const x = 120 + u * 28;
    buey(ctx, x + 430, 1330, 1.0, 1, t); buey(ctx, x + 330, 1280, 0.9, 1, t + 0.5);
    ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x + 480, 1250); ctx.lineTo(x + 140, 1290); ctx.stroke();
    ctx.fillStyle = '#4a3020'; ctx.beginPath(); ctx.moveTo(x + 140, 1280); ctx.lineTo(x + 180, 1350); ctx.lineTo(x + 90, 1355); ctx.closePath(); ctx.fill();
    figura(ctx, { x: x + 60, y: 1370, s: 1.0, dir: 1, fase: u * 4, col: CAMP, bD: [1.2, -0.6], bT: [1.0, -0.5] });
    // capataz del señor vigilando
    figura(ctx, { x: 1010, y: 1180, s: 0.6, dir: -1, fase: null, col: { piel: '#e0b490', tunica: '#2a4a7a', sombra: '#1a2e4a', piernas: '#3a2a1a', pelo: '#2a1a10', cinto: '#c8a040' }, bD: [0.4, 0.3], bT: [0.3, 0.3],
      mano: (g, hx, hy) => { g.strokeStyle = '#5a3a1a'; g.lineWidth = 10; g.beginPath(); g.moveTo(hx, hy + 120); g.lineTo(hx + 8, hy - 180); g.stroke(); } });
    ctx.restore();
    // calendario: 2-3 días de 7 para el señor
    const ti = palabra(l, '2'), a = smooth(rango(t, ti - 0.1, ti + 0.4));
    if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(30,22,10,0.85)'; ctx.beginPath(); ctx.roundRect(110, 330, 860, 240, 36); ctx.fill();
      const dias = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
      dias.forEach((d, i) => { const señor = i < 3, on = t > ti + i * 0.15; ctx.fillStyle = señor ? (i === 2 ? 'rgba(200,60,40,0.55)' : '#c83c28') : 'rgba(255,240,210,0.18)'; if (!on) ctx.globalAlpha = a * 0.3;
        ctx.beginPath(); ctx.roundRect(150 + i * 115, 370, 95, 95, 16); ctx.fill(); ctx.globalAlpha = a; ctx.font = '900 44px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff2dc'; ctx.fillText(d, 197 + i * 115, 434); });
      ctx.font = '800 38px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd88a'; ctx.fillText('2–3 DÍAS GRATIS PARA EL SEÑOR', W / 2, 530); ctx.restore(); }
  }
};

// ===================================================================
// 4. CAMPOS — rotación en tres hojas
// ===================================================================
ESCENAS.campos = {
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'campos');
    ctx.fillStyle = '#5a7a3a'; ctx.fillRect(0, 0, W, H);
    ctx.save(); camara(ctx, 1.0 + u * 0.01, 540, 1000);
    const campos = [
      { x: 80, y: 300, w: 920, h: 380, col: '#d8b04a', txt: 'OTOÑO · TRIGO', p: 'otoño', tipo: 'trigo' },
      { x: 80, y: 720, w: 920, h: 380, col: '#7aa848', txt: 'PRIMAVERA · CEBADA Y AVENA', p: 'primavera', tipo: 'brote' },
      { x: 80, y: 1140, w: 920, h: 380, col: '#8a6a44', txt: 'DESCANSA · BARBECHO', p: 'descansa', tipo: 'barbecho' }];
    campos.forEach((c, i) => {
      const ti = palabra(l, c.p), on = smooth(rango(t, ti - 0.2, ti + 0.3));
      ctx.fillStyle = mezcla('#5e6a48', c.col, 0.25 + 0.75 * on); ctx.fillRect(c.x, c.y, c.w, c.h);
      ctx.strokeStyle = 'rgba(0,0,0,0.15)'; ctx.lineWidth = 4; for (let k = 0; k < 10; k++) { ctx.beginPath(); ctx.moveTo(c.x, c.y + 20 + k * 36); ctx.lineTo(c.x + c.w, c.y + 20 + k * 36); ctx.stroke(); }
      if (on > 0.5 && c.tipo === 'trigo') particulas(ctx, 60, 3, t, (g, j, r) => { const x = c.x + r() * c.w, y = c.y + 30 + r() * (c.h - 40); g.strokeStyle = '#a8801e'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y + 20); g.lineTo(x + Math.sin(t * 2 + j) * 4, y - 16); g.stroke(); });
      if (on > 0.5 && c.tipo === 'brote') particulas(ctx, 80, 4, t, (g, j, r) => { g.fillStyle = '#4a8a2a'; elipse(g, c.x + r() * c.w, c.y + 20 + r() * (c.h - 30), 6, 10); g.fill(); });
      if (on > 0.5 && c.tipo === 'barbecho') for (let k = 0; k < 5; k++) { const ox = c.x + 120 + k * 170 + Math.sin(t * 0.5 + k) * 20, oy = c.y + 220 + (k % 2) * 60;
        ctx.fillStyle = '#ece6d8'; for (let q = 0; q < 5; q++) { elipse(ctx, ox - 20 + q * 10, oy - 30, 18, 16); ctx.fill(); } ctx.fillStyle = '#2a221c'; elipse(ctx, ox + 34, oy - 34, 12, 9); ctx.fill(); }
      etiqueta(ctx, c.txt, W / 2, c.y + 70, on, 'rgba(30,22,10,0.85)');
    });
    ctx.restore();
  }
};

// ===================================================================
// 5. COMIDA — potaje, pan oscuro y cerveza
// ===================================================================
ESCENAS.comida = {
  init() {
    this.mesa = cacheado('m_mesa', W, H, (g) => {
      g.fillStyle = '#5a4028'; g.fillRect(0, 0, W, H);
      const R = rnd(55);
      for (let i = 0; i < 16; i++) { const y = i * 125; g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(0, y, W, 4);
        for (let j = 0; j < 20; j++) { g.strokeStyle = `rgba(${R() < .5 ? '35,20,10' : '130,95,60'},${0.15 + R() * 0.2})`; g.lineWidth = 1 + R() * 2; const yy = y + R() * 125; g.beginPath(); g.moveTo(0, yy); for (let x = 0; x <= W; x += 60) g.lineTo(x, yy + Math.sin(x / 150 + j) * 4); g.stroke(); } }
      // escudilla de potaje de guisantes
      g.fillStyle = 'rgba(0,0,0,0.35)'; elipse(g, 400, 780, 250, 250); g.fill();
      g.fillStyle = radial(g, 360, 720, 20, 260, [[0, '#8a6a46'], [1, '#4a3420']]); elipse(g, 385, 760, 240, 240); g.fill();
      g.fillStyle = radial(g, 360, 730, 10, 200, [[0, '#a8b45a'], [1, '#6a7a30']]); elipse(g, 385, 760, 195, 195); g.fill();
      for (let i = 0; i < 160; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 180; g.fillStyle = `rgba(${120 + R() * 40},${150 + R() * 40},${60 + R() * 30},0.95)`; elipse(g, 385 + Math.cos(a) * d, 760 + Math.sin(a) * d, 9, 9); g.fill(); }
      // pan oscuro (centeno)
      g.fillStyle = 'rgba(0,0,0,0.35)'; elipse(g, 820, 1190, 190, 150); g.fill();
      g.fillStyle = radial(g, 780, 1140, 20, 200, [[0, '#8a5a30'], [1, '#4a2a14']]); elipse(g, 810, 1170, 180, 140); g.fill();
      g.strokeStyle = 'rgba(30,15,5,0.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(700, 1130); g.quadraticCurveTo(810, 1100, 920, 1140); g.stroke();
      // jarra y taza de cerveza
      g.fillStyle = 'rgba(0,0,0,0.35)'; elipse(g, 330, 1350, 140, 140); g.fill();
      g.fillStyle = radial(g, 300, 1320, 10, 150, [[0, '#9a7a52'], [1, '#5a3e22']]); elipse(g, 320, 1340, 135, 135); g.fill();
      g.fillStyle = radial(g, 310, 1330, 5, 110, [[0, '#e8c878'], [1, '#b8862a']]); elipse(g, 320, 1340, 105, 105); g.fill();
      g.fillStyle = 'rgba(255,250,235,0.85)'; for (let i = 0; i < 40; i++) { const a = R() * 6.28, d = 70 + R() * 30; elipse(g, 320 + Math.cos(a) * d, 1340 + Math.sin(a) * d, 10, 8); g.fill(); }
    });
  },
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'comida');
    ctx.save(); camara(ctx, 1.0 + u * 0.012, 540, 960); ctx.drawImage(this.mesa, 0, 0);
    ctx.fillStyle = radial(ctx, 500, 800, 100, 1300, [[0, 'rgba(255,190,110,0.12)'], [1, 'rgba(0,0,0,0.55)']]); ctx.fillRect(0, 0, W, H);
    humo(ctx, 385, 660, t, 10, 'rgba(255,245,230,A)', 0.8, 10);
    etiqueta(ctx, 'POTAJE DE GUISANTES', 400, 470, smooth(rango(t, palabra(l, 'potaje') - 0.1, palabra(l, 'potaje') + 0.3)));
    etiqueta(ctx, 'PAN OSCURO', 820, 960, smooth(rango(t, palabra(l, 'pan') - 0.1, palabra(l, 'pan') + 0.3)));
    etiqueta(ctx, 'CERVEZA', 620, 1340, smooth(rango(t, palabra(l, 'cerveza') - 0.1, palabra(l, 'cerveza') + 0.3)));
    ctx.restore();
  }
};

// ===================================================================
// 6. DIEZMO — la décima parte para la Iglesia
// ===================================================================
function saco(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#c8a874'; ctx.beginPath(); ctx.moveTo(-40, -110); ctx.quadraticCurveTo(-75, -60, -60, 0); ctx.quadraticCurveTo(0, 18, 60, 0); ctx.quadraticCurveTo(75, -60, 40, -110); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a8885a'; ctx.beginPath(); ctx.moveTo(-40, -110); ctx.lineTo(-30, -140); ctx.lineTo(30, -140); ctx.lineTo(40, -110); ctx.fill();
  ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-38, -112); ctx.lineTo(38, -112); ctx.stroke();
  ctx.restore();
}
ESCENAS.diezmo = {
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'diezmo');
    ctx.drawImage(cache['m_titulo'], 0, 0); ctx.fillStyle = 'rgba(20,14,6,0.55)'; ctx.fillRect(0, 0, W, H);
    // 10 sacos de la cosecha; el último se va a la iglesia
    const ti = palabra(l, 'décima'), mov = easeInOut(rango(t, ti, ti + 1.6));
    for (let i = 0; i < 10; i++) { const x = 120 + (i % 5) * 210, y = 1150 + Math.floor(i / 5) * 190;
      if (i === 9) { const tx = lerp(x, 760, mov), ty = lerp(y, 900, mov) - Math.sin(Math.PI * mov) * 160; saco(ctx, tx, ty, 1.1); if (mov > 0) brillo(ctx, tx, ty - 60, 120, 'rgba(255,210,120,0.5)', mov); }
      else saco(ctx, x, y, 1.1); }
    const a = smooth(rango(t, ti + 0.6, ti + 1.2));
    if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(30,22,10,0.88)'; ctx.beginPath(); ctx.roundRect(240, 300, 600, 250, 40); ctx.fill();
      ctx.font = '900 140px Cinzel'; ctx.fillStyle = '#ffd88a'; ctx.fillText('1/10', W / 2, 450); ctx.font = '800 42px Montserrat'; ctx.fillStyle = '#fff2dc'; ctx.fillText('EL DIEZMO', W / 2, 515); ctx.restore(); }
  }
};

// ===================================================================
// 7. FIESTA — misa, mercado y baile en la plaza
// ===================================================================
ESCENAS.fiesta = {
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'fiesta');
    ctx.save(); camara(ctx, 1.05 + u * 0.01, 540, 1150);
    cielo(ctx, [[0, '#5a90c8'], [0.5, '#cfe2ee'], [1, '#cfe2ee']]);
    ctx.fillStyle = '#6a8a4a'; ctx.fillRect(0, 1000, W, H);
    iglesia(ctx, 250, 1060, 1.1);
    // puestos de mercado con toldos
    [[700, '#a8282a'], [900, '#2a5a8a']].forEach(([x, c]) => { ctx.fillStyle = '#6a4a2a'; ctx.fillRect(x - 80, 1020, 10, 140); ctx.fillRect(x + 70, 1020, 10, 140); ctx.fillStyle = '#8a6a44'; ctx.fillRect(x - 85, 1100, 170, 40);
      for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? c : '#efe4cc'; ctx.fillRect(x - 90 + i * 30, 990, 30, 40); } });
    // corro de baile
    const n = 8;
    const gente = [...Array(n).keys()].map(i => { const a = i / n * Math.PI * 2 + t * 0.9; return { x: 540 + Math.cos(a) * 280, y: 1430 + Math.sin(a) * 90, d: Math.sin(a), i }; }).sort((a, b) => a.y - b.y);
    gente.forEach(p => figura(ctx, { x: p.x, y: p.y, s: 0.7 + (p.y - 1340) / 1200, dir: p.d > 0 ? -1 : 1, fase: t * 6 + p.i, barba: p.i % 2 === 0, bajo: p.i % 2 ? 18 : 120,
      col: p.i % 2 ? { ...CAMPESINA, tunica: ['#8a3a2a', '#3a5a7a', '#7a6a2a', '#5a3a5a'][p.i % 4] } : [CAMP, CAMP2][p.i % 4 === 0 ? 0 : 1], bD: [2.2, -0.3], bT: [2.0, -0.2] }));
    // músico con flauta y tambor
    figura(ctx, { x: 940, y: 1560, s: 0.95, dir: -1, fase: null, col: CAMP2, bD: [1.6 + Math.sin(t * 8) * 0.15, -1.4], bT: [1.3, -1.2] });
    ctx.restore();
    etiqueta(ctx, 'MISA', 250, 420, smooth(rango(t, palabra(l, 'misa') - 0.1, palabra(l, 'misa') + 0.3)));
    etiqueta(ctx, 'MERCADO', 540, 420, smooth(rango(t, palabra(l, 'mercado') - 0.1, palabra(l, 'mercado') + 0.3)));
    etiqueta(ctx, 'BAILE', 830, 420, smooth(rango(t, palabra(l, 'baile') - 0.1, palabra(l, 'baile') + 0.3)));
  }
};

// ===================================================================
// 8. NOCHE — jergón de paja junto a las brasas
// ===================================================================
ESCENAS.noche = {
  dibujar(ctx, u, dur, t) {
    ctx.drawImage(cache['m_casa'], 0, 0); ctx.fillStyle = 'rgba(4,4,10,0.6)'; ctx.fillRect(0, 0, W, H);
    ctx.save(); camara(ctx, 1.15 + u * 0.02, 540, 1350);
    brillo(ctx, 480, 1500, 380, 'rgba(255,100,30,0.35)', 0.8 + 0.2 * ruido1(t * 3));
    particulas(ctx, 18, 3, t, (g, i, r) => { g.fillStyle = `rgba(255,${80 + r() * 80},20,${0.5 + 0.5 * Math.sin(t * 3 + i)})`; elipse(g, 400 + r() * 160, 1505 + r() * 20, 6, 4); g.fill(); });
    // jergón y familia durmiendo (respiran)
    ctx.fillStyle = '#a8884a'; ctx.beginPath(); ctx.roundRect(120, 1560, 760, 90, 30); ctx.fill();
    [[230, CAMP], [420, CAMPESINA], [600, { ...CAMP2, piel: '#e8c0a0' }]].forEach(([x, c], i) => { const r = Math.sin(t * 1.5 + i) * 3;
      ctx.fillStyle = mezcla(c.tunica, '#000000', 0.3); elipse(ctx, x, 1560 - r, 95, 34); ctx.fill(); ctx.fillStyle = mezcla(c.piel, '#000000', 0.35); elipse(ctx, x - 100, 1545, 30, 26); ctx.fill(); });
    ctx.fillStyle = '#6a5a4a'; ctx.beginPath(); ctx.roundRect(120, 1600, 760, 50, 20); ctx.fill(); // manta
    // el gato junto al fuego
    ctx.fillStyle = '#1a1410'; elipse(ctx, 700, 1500, 44, 26); ctx.fill(); elipse(ctx, 740, 1478, 20, 18); ctx.fill();
    ctx.beginPath(); ctx.moveTo(728, 1466); ctx.lineTo(734, 1448); ctx.lineTo(742, 1462); ctx.moveTo(744, 1462); ctx.lineTo(752, 1446); ctx.lineTo(756, 1466); ctx.fill();
    ctx.restore();
    // rendija de luna en la puerta
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(120,150,255,0.12)'; ctx.beginPath(); ctx.moveTo(900, 900); ctx.lineTo(930, 900); ctx.lineTo(700, 1900); ctx.lineTo(560, 1900); ctx.fill(); ctx.restore();
  }
};

// ===================================================================
// 9. REFLEXIÓN — el mundo lo movían sus manos
// ===================================================================
ESCENAS.reflexion = {
  dibujar(ctx, u, dur, t, e) {
    const ls = TL.lineas.filter(x => x.escena === 'reflexion');
    const k = rango(u, 0, dur);
    cielo(ctx, [[0, '#3a2a5a'], [0.4, '#c8603a'], [0.55, '#ffb060'], [1, '#ffd08a']]);
    ctx.fillStyle = '#fff0c0'; elipse(ctx, 540, 1000, 120, 120); ctx.fill(); brillo(ctx, 540, 1000, 600, 'rgba(255,180,90,0.6)');
    // corona y yelmo en el cielo que se desvanecen
    const r = smooth(rango(t, ls[0].palabras[ls[0].palabras.length - 4]?.ini ?? ls[0].ini, ls[1].ini)) * (1 - smooth(rango(t, ls[1].ini, ls[1].ini + 1.2)));
    if (r > 0) { ctx.save(); ctx.globalAlpha = r * 0.55; ctx.fillStyle = '#ffe6a0';
      ctx.beginPath(); ctx.moveTo(250, 520); ctx.lineTo(270, 420); ctx.lineTo(310, 480); ctx.lineTo(350, 400); ctx.lineTo(390, 480); ctx.lineTo(430, 420); ctx.lineTo(450, 520); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(800, 500, 90, Math.PI, 0); ctx.lineTo(890, 560); ctx.lineTo(710, 560); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#c8603a'; ctx.fillRect(730, 490, 140, 14); ctx.restore(); }
    ctx.save(); camara(ctx, lerp(1.2, 1.0, easeInOut(k)), 540, 1300);
    ctx.fillStyle = '#3a2a14'; ctx.fillRect(0, 1060, W, H);
    for (let i = 0; i < 14; i++) { ctx.strokeStyle = i % 2 ? '#2a1e0e' : '#5a3e1e'; ctx.lineWidth = 8 + i * 2; ctx.beginPath(); ctx.moveTo(0, 1080 + i * i * 4.5); ctx.lineTo(W, 1070 + i * i * 4.5); ctx.stroke(); }
    // decenas de campesinos trabajando a contraluz
    const R = rnd(9);
    for (let i = 0; i < 22; i++) { const z = 0.3 + R() * 0.9, x = R() * W, y = 1080 + z * 520, ph = R() * 6, seg = Math.max(0, Math.sin(t * 2.4 + ph));
      ctx.save(); ctx.globalAlpha = 0.95; figura(ctx, { x, y, s: 0.35 * z + 0.12, dir: R() < 0.5 ? 1 : -1, fase: null, col: { piel: '#1a1008', tunica: '#1a1008', sombra: '#1a1008', pelo: '#1a1008', piernas: '#1a1008', cinto: '#1a1008' },
        bD: [1.0 + seg * 1.2, -0.6], bT: [0.8 + seg, -0.4], mano: (g, hx, hy) => { g.strokeStyle = '#1a1008'; g.lineWidth = 10; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx + 40, hy + 160); g.stroke(); } }); ctx.restore(); }
    ctx.restore();
  }
};

// ===================================================================
// 10. FINAL — tarjeta de cierre
// ===================================================================
ESCENAS.final = {
  dibujar(ctx, u, dur, t) {
    ctx.fillStyle = radial(ctx, W / 2, 900, 50, 1200, [[0, '#2e2414'], [1, '#080604']]); ctx.fillRect(0, 0, W, H);
    particulas(ctx, 50, 15, t, (g, i, r) => { const k = (t * (0.05 + r() * 0.08) + r()) % 1; g.fillStyle = `rgba(255,${210 + r() * 40},140,${(1 - k) * 0.5})`; g.beginPath(); g.arc(r() * W + Math.sin(k * 8 + i) * 30, H - k * H, 1.5 + r() * 2.5, 0, 7); g.fill(); });
    const a = smooth(rango(u, 0.2, 1.0));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center';
    // gavilla de trigo
    ctx.save(); ctx.translate(W / 2, 640); for (let i = -6; i <= 6; i++) { ctx.save(); ctx.rotate(i * 0.07); ctx.strokeStyle = '#e8c060'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(0, -150); ctx.stroke();
      for (let j = 0; j < 6; j++) { ctx.fillStyle = '#f0cc6a'; elipse(ctx, -7, -150 + j * 14, 7, 4, -0.5); ctx.fill(); elipse(ctx, 7, -150 + j * 14, 7, 4, 0.5); ctx.fill(); } ctx.restore(); }
    ctx.fillStyle = '#a8282a'; ctx.fillRect(-60, 0, 120, 18); ctx.restore();
    ctx.font = '700 50px Cinzel'; ctx.letterSpacing = '14px'; ctx.fillStyle = '#fbeed6'; ctx.fillText('UN DÍA SIENDO', W / 2 + 7, 800);
    ctx.font = '900 96px Cinzel'; ctx.letterSpacing = '3px'; ctx.fillStyle = grad(ctx, 0, 820, 0, 920, [[0, '#fff0c0'], [1, '#a8801e']]); ctx.fillText('CAMPESINO', W / 2, 905);
    ctx.font = '700 44px Cinzel'; ctx.letterSpacing = '6px'; ctx.fillStyle = '#d8c090'; ctx.fillText('INGLATERRA · 1300', W / 2, 980);
    const b = smooth(rango(u, 1.4, 2.2));
    ctx.globalAlpha = b; ctx.letterSpacing = '0px';
    ctx.font = '800 40px Montserrat'; ctx.fillStyle = '#f3e3c3'; ctx.fillText('PRÓXIMO EPISODIO', W / 2, 1180);
    ctx.font = '900 76px Cinzel'; ctx.fillStyle = '#7ad0e0'; ctx.fillText('PIRATA', W / 2, 1275);
    ctx.restore();
  }
};
