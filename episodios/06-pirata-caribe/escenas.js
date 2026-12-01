// ===== Episodio 06 — Un día siendo pirata en el Caribe (1715) =====
RELOJ.cubierta = '06:00 · Cambio de guardia';
RELOJ.comida = '12:00 · El rancho';
RELOJ.codigo = 'El código pirata';
RELOJ.reparto = 'El reparto del botín';
RELOJ.seguro = 'El código pirata';
RELOJ.flota = '31 de julio de 1715';
RELOJ.saqueo = 'Costa de Florida · 1716';
TRANSICION.final = 0.8;

const PIR = { piel: '#c8946a', pelo: '#2a1a10', tunica: '#e8dcc0', sombra: '#a89a7a', piernas: '#3a4a6a', cinto: '#6a2a1a', manto: '#a8282a' };
const PIR2 = { piel: '#8a5a3a', pelo: '#1a120a', tunica: '#6a7a8a', sombra: '#3a4a5a', piernas: '#5a4a3a', cinto: '#3a2a1a' };
const PIR3 = { piel: '#e0b090', pelo: '#a86a2a', tunica: '#8a3a2a', sombra: '#5a2216', piernas: '#4a4a3a', cinto: '#2a1c10', manto: '#2a3a6a' };

function mar(ctx, y0, t, c1, c2, b, amp = 1) {
  ctx.fillStyle = grad(ctx, 0, y0, 0, H, [[0, c1], [1, c2]]); ctx.fillRect(0, y0, W, H - y0);
  ctx.strokeStyle = b; ctx.lineWidth = 3;
  for (let i = 0; i < 26; i++) { const y = y0 + 8 + i * i * 1.6; ctx.globalAlpha = 0.5 - i * 0.012; ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 30) ctx.lineTo(x, y + Math.sin(x / (60 + i * 4) + t * 1.5 + i) * (6 + i * 0.6) * amp); ctx.stroke(); }
  ctx.globalAlpha = 1;
}
// barco de vela visto de lado (proa a la derecha). o.mastiles: 1 balandro, 3 galeón; o.bandera: 'pirata' | 'espana'
function barco(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.2 + (o.fase || 0)) * (o.balanceo ?? 0.03));
  const m = o.mastiles || 2, casco = o.casco || '#4a2e18';
  // casco
  ctx.fillStyle = grad(ctx, 0, -120, 0, 60, [[0, mezcla(casco, '#ffffff', 0.15)], [1, mezcla(casco, '#000000', 0.4)]]);
  ctx.beginPath(); ctx.moveTo(-420, -140); ctx.lineTo(-380, 40); ctx.quadraticCurveTo(0, 80, 360, 30); ctx.lineTo(470, -90); ctx.lineTo(330, -100); ctx.lineTo(-300, -100); ctx.lineTo(-300, -170); ctx.lineTo(-430, -170); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c8a050'; ctx.fillRect(-400, -60, 760, 10);
  ctx.fillStyle = '#1a120a'; for (let i = 0; i < 7; i++) ctx.fillRect(-300 + i * 90, -45, 24, 20); // portas de cañón
  // bauprés
  ctx.strokeStyle = '#3a2412'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(440, -100); ctx.lineTo(620, -180); ctx.stroke();
  // mástiles y velas
  const xs = m === 1 ? [40] : m === 2 ? [-150, 170] : [-260, 20, 260];
  xs.forEach((mx, i) => { const alto = 560 - Math.abs(i - (xs.length - 1) / 2) * 60;
    ctx.fillStyle = '#4a2e14'; ctx.fillRect(mx - 9, -100 - alto, 18, alto);
    if (o.rota && i === 1) return;
    const inf = 20 + Math.sin(t * 2 + i) * 6, col = o.velas || '#efe4cc';
    if (m === 1) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(mx + 6, -100 - alto + 30); ctx.quadraticCurveTo(mx - 120 - inf, -100 - alto / 2, mx - 300, -110); ctx.lineTo(mx + 6, -110); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(mx + 12, -100 - alto + 40); ctx.lineTo(600, -170); ctx.lineTo(mx + 12, -150); ctx.closePath(); ctx.fill(); return; }
    [0, 1, 2].forEach(k => { const top = -100 - alto + 30 + k * alto * 0.3, h = alto * 0.26, w = 210 - k * -20;
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(mx - w / 2, top); ctx.lineTo(mx + w / 2, top); ctx.quadraticCurveTo(mx + w / 2 + inf, top + h / 2, mx + w / 2, top + h); ctx.lineTo(mx - w / 2, top + h); ctx.quadraticCurveTo(mx - w / 2 + inf, top + h / 2, mx - w / 2, top); ctx.fill();
      ctx.strokeStyle = '#3a2412'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(mx - w / 2 - 10, top); ctx.lineTo(mx + w / 2 + 10, top); ctx.stroke(); }); });
  // bandera
  const fx = xs[xs.length - 1], ftop = -100 - (560 - Math.abs(xs.length - 1 - (xs.length - 1) / 2) * 60) - 10;
  if (o.bandera) { ctx.save(); ctx.translate(fx + 9, ftop); const ond = Math.sin(t * 5) * 8;
    ctx.fillStyle = o.bandera === 'pirata' ? '#111111' : '#efe4cc'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(60, ond, 120, 0); ctx.lineTo(120, 80); ctx.quadraticCurveTo(60, 80 + ond, 0, 80); ctx.closePath(); ctx.fill();
    if (o.bandera === 'pirata') { ctx.fillStyle = '#f2f2ea'; elipse(ctx, 60, 32, 18, 17); ctx.fill(); ctx.fillRect(52, 44, 16, 10); ctx.strokeStyle = '#f2f2ea'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(32, 50); ctx.lineTo(88, 72); ctx.moveTo(88, 50); ctx.lineTo(32, 72); ctx.stroke(); ctx.fillStyle = '#111'; elipse(ctx, 53, 30, 5, 5); ctx.fill(); elipse(ctx, 67, 30, 5, 5); ctx.fill(); }
    else { ctx.strokeStyle = '#b8282a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(10, 10); ctx.lineTo(110, 70); ctx.moveTo(110, 10); ctx.lineTo(10, 70); ctx.stroke(); }
    ctx.restore(); }
  ctx.restore();
}
function moneda(ctx, x, y, r, plata) {
  ctx.fillStyle = plata ? '#8e8f92' : '#9a6a20'; elipse(ctx, x, y + r * 0.18, r, r * 0.42); ctx.fill();
  ctx.fillStyle = plata ? radial(ctx, x - r * 0.3, y - r * 0.1, 2, r, [[0, '#f6f6f6'], [1, '#a8a9ac']]) : radial(ctx, x - r * 0.3, y - r * 0.1, 2, r, [[0, '#ffe08a'], [1, '#c8902a']]);
  elipse(ctx, x, y, r, r * 0.42); ctx.fill();
}
function etiqueta(ctx, txt, x, y, k, fondo = 'rgba(14,20,28,0.85)', color = '#ffe2a0') {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.font = '800 42px Montserrat'; ctx.textAlign = 'center'; const m = ctx.measureText(txt).width + 50;
  ctx.fillStyle = fondo; ctx.beginPath(); ctx.roundRect(x - m / 2, y - 40 - (1 - k) * 20, m, 62, 31); ctx.fill(); ctx.fillStyle = color; ctx.fillText(txt, x, y + 5 - (1 - k) * 20); ctx.restore();
}
const pal = (l, p) => (l.palabras.find(x => x.p.toLowerCase().startsWith(p)) || l.palabras[0]).ini;

// ===================================================================
// 1. TÍTULO — balandro pirata al atardecer
// ===================================================================
ESCENAS.titulo = {
  dibujar(ctx, u, dur, t) {
    cielo(ctx, [[0, '#1a2050'], [0.35, '#8a3a5a'], [0.5, '#f08040'], [0.58, '#ffc070'], [1, '#ffc070']]);
    ctx.fillStyle = '#fff0b0'; elipse(ctx, 700, 1060, 100, 100); ctx.fill(); brillo(ctx, 700, 1060, 500, 'rgba(255,180,90,0.6)');
    ctx.save(); camara(ctx, 1 + u * 0.02, W / 2, 1150);
    ctx.fillStyle = '#2a3a2a'; ctx.beginPath(); ctx.moveTo(0, 1100); ctx.quadraticCurveTo(150, 1040, 300, 1100); ctx.fill(); // isla
    [60, 140, 220].forEach(px => { ctx.strokeStyle = '#1a2a1a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(px, 1090); ctx.quadraticCurveTo(px + 10, 1020, px + 5, 980); ctx.stroke(); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(px + 5, 980); ctx.quadraticCurveTo(px + 5 + Math.cos(i) * 40, 960, px + 5 + Math.cos(i) * 70, 990); ctx.stroke(); } });
    mar(ctx, 1100, t, '#3a3a6a', '#0e1426', 'rgba(255,200,140,0.6)');
    barco(ctx, 560, 1230, 0.62, t, { mastiles: 1, bandera: 'pirata', velas: '#e8dcc4' });
    ctx.restore();
    ctx.fillStyle = grad(ctx, 0, 1320, 0, H, [[0, 'rgba(6,8,16,0)'], [0.4, '#06080e'], [1, '#030406']]); ctx.fillRect(0, 1300, W, H);
    const a = smooth(rango(u, 0.3, 1.3)) * (1 - smooth(rango(u, dur - 0.9, dur - 0.2)));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 30;
    ctx.font = '700 52px Cinzel'; ctx.fillStyle = '#fbe8d0'; ctx.letterSpacing = '14px'; ctx.fillText('UN DÍA SIENDO', W / 2 + 7, 380 - (1 - a) * 20);
    ctx.font = '900 150px Cinzel'; ctx.letterSpacing = '6px'; ctx.fillStyle = grad(ctx, 0, 410, 0, 560, [[0, '#fff2c0'], [0.5, '#f0c050'], [1, '#a8701a']]); ctx.fillText('PIRATA', W / 2 + 3, 545);
    ctx.font = '700 58px Cinzel'; ctx.letterSpacing = '10px'; ctx.fillStyle = '#ffe6c0'; ctx.fillText('EN EL CARIBE', W / 2 + 5, 640);
    ctx.font = '700 40px Cinzel'; ctx.letterSpacing = '8px'; ctx.fillStyle = '#ffd59a'; ctx.fillText('— AÑO 1715 —', W / 2 + 4, 725);
    ctx.restore();
  }
};

// ===================================================================
// 2. CUBIERTA — achicar, remendar, frotar
// ===================================================================
ESCENAS.cubierta = {
  dibujar(ctx, u, dur, t) {
    cielo(ctx, [[0, '#4a78b0'], [0.6, '#f0c8a0'], [1, '#f0c8a0']]);
    ctx.save(); camara(ctx, 1.0 + u * 0.012, 540, 1200, 0, Math.sin(t * 1.2) * 8);
    mar(ctx, 900, t, '#2a5a7a', '#14324a', 'rgba(255,230,200,0.5)');
    ctx.save(); ctx.translate(540, 1200); ctx.rotate(Math.sin(t * 1.2) * 0.02); ctx.translate(-540, -1200);
    // cubierta en perspectiva
    ctx.fillStyle = '#8a6440'; ctx.beginPath(); ctx.moveTo(-100, H); ctx.lineTo(160, 980); ctx.lineTo(920, 980); ctx.lineTo(1180, H); ctx.fill();
    ctx.strokeStyle = 'rgba(50,30,15,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(160 + i * 58, 980); ctx.lineTo(-100 + i * 98, H); ctx.stroke(); }
    ctx.fillStyle = '#5a3a1e'; ctx.fillRect(140, 940, 800, 40); // borda
    ctx.fillStyle = '#4a2e14'; ctx.fillRect(520, 100, 34, 880); // mástil
    ctx.fillStyle = '#efe4cc'; ctx.beginPath(); ctx.moveTo(554, 160); ctx.quadraticCurveTo(820 + Math.sin(t * 2) * 20, 420, 554, 800); ctx.closePath(); ctx.fill();
    // campana
    ctx.fillStyle = '#c8a040'; ctx.beginPath(); ctx.moveTo(700, 860); ctx.quadraticCurveTo(700, 810, 730, 800); ctx.quadraticCurveTo(760, 810, 760, 860); ctx.closePath(); ctx.fill();
    // tripulación: uno achica con la bomba, otro frota, otro remienda
    const b = Math.sin(t * 4);
    figura(ctx, { x: 290, y: 1460, s: 0.95, dir: 1, fase: null, col: PIR2, bD: [1.6 + b * 0.4, -0.8], bT: [1.5 + b * 0.4, -0.7] });
    ctx.fillStyle = '#5a3a1e'; ctx.fillRect(380, 1180 + b * 20, 14, 140); ctx.fillRect(360, 1320, 60, 120);
    figura(ctx, { x: 620, y: 1640, s: 1.0, dir: -1, fase: null, col: PIR, bajo: 120, bD: [2.3 + Math.sin(t * 6) * 0.2, -0.2], bT: [2.2, -0.2] });
    ctx.fillStyle = '#c8c0b0'; ctx.fillRect(520 + Math.sin(t * 6) * 30, 1560, 60, 26);
    figura(ctx, { x: 900, y: 1380, s: 0.8, dir: -1, fase: null, col: PIR3, bD: [1.4, -1.2], bT: [1.3, -1.0],
      mano: (g, hx, hy) => { g.fillStyle = '#efe4cc'; g.fillRect(hx - 120, hy - 20, 120, 90); } });
    ctx.restore(); ctx.restore();
  }
};

// ===================================================================
// 3. COMIDA — galleta, carne salada y ron
// ===================================================================
ESCENAS.comida = {
  init() {
    this.mesa = cacheado('p_mesa', W, H, (g) => {
      g.fillStyle = '#5a3e26'; g.fillRect(0, 0, W, H);
      const R = rnd(61);
      for (let i = 0; i < 12; i++) { const x = i * 95; g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(x, 0, 4, H);
        for (let j = 0; j < 20; j++) { g.strokeStyle = `rgba(${R() < .5 ? '35,20,10' : '130,95,60'},${0.15 + R() * 0.2})`; g.lineWidth = 1 + R() * 2; const xx = x + R() * 95; g.beginPath(); g.moveTo(xx, 0); for (let y = 0; y <= H; y += 80) g.lineTo(xx + Math.sin(y / 170 + j) * 4, y); g.stroke(); } }
      // galletas de barco
      for (let i = 0; i < 4; i++) { const x = 280 + (i % 2) * 190, y = 620 + Math.floor(i / 2) * 170; g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.roundRect(x - 70, y - 60, 160, 140, 20); g.fill();
        g.fillStyle = '#d8b880'; g.beginPath(); g.roundRect(x - 80, y - 70, 160, 140, 20); g.fill(); g.fillStyle = '#8a6a40'; for (let k = 0; k < 9; k++) { elipse(g, x - 45 + (k % 3) * 45, y - 35 + Math.floor(k / 3) * 35, 5, 5); g.fill(); } }
      // carne salada
      g.fillStyle = 'rgba(0,0,0,0.3)'; elipse(g, 790, 1060, 180, 120); g.fill(); g.fillStyle = '#8a6a4a'; elipse(g, 780, 1050, 175, 115); g.fill();
      g.fillStyle = '#9a3a2a'; g.beginPath(); g.ellipse(780, 1040, 130, 75, 0.2, 0, 7); g.fill(); g.strokeStyle = '#e8d0c0'; g.lineWidth = 6; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(690 + k * 40, 990); g.lineTo(720 + k * 40, 1090); g.stroke(); }
      for (let k = 0; k < 40; k++) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(670 + R() * 220, 980 + R() * 120, 3, 3); }
      // jarra de ron
      g.fillStyle = 'rgba(0,0,0,0.3)'; elipse(g, 330, 1300, 140, 140); g.fill();
      g.fillStyle = radial(g, 300, 1270, 10, 150, [[0, '#9a7a52'], [1, '#5a3e22']]); elipse(g, 320, 1290, 135, 135); g.fill();
      g.fillStyle = radial(g, 310, 1280, 5, 110, [[0, '#d88a3a'], [1, '#8a4a1a']]); elipse(g, 320, 1290, 105, 105); g.fill();
    });
  },
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'comida');
    ctx.save(); camara(ctx, 1.0 + u * 0.012, 540, 960, Math.sin(t * 1.2) * 6, 0); ctx.rotate(Math.sin(t * 1.2) * 0.008); ctx.drawImage(this.mesa, 0, 0);
    ctx.fillStyle = radial(ctx, 500, 800, 100, 1300, [[0, 'rgba(255,190,110,0.1)'], [1, 'rgba(0,0,0,0.55)']]); ctx.fillRect(0, 0, W, H);
    // el ron se balancea con el barco
    ctx.strokeStyle = 'rgba(255,220,160,0.4)'; ctx.lineWidth = 4; elipse(ctx, 320 + Math.sin(t * 1.2) * 20, 1290, 90, 85); ctx.stroke();
    etiqueta(ctx, 'GALLETA DE BARCO', 380, 470, smooth(rango(t, pal(l, 'galleta') - 0.1, pal(l, 'galleta') + 0.3)));
    etiqueta(ctx, 'CARNE SALADA', 780, 880, smooth(rango(t, pal(l, 'carne') - 0.1, pal(l, 'carne') + 0.3)));
    etiqueta(ctx, 'RON CON AGUA Y AZÚCAR', 540, 1120, smooth(rango(t, pal(l, 'ron') - 0.1, pal(l, 'ron') + 0.3)));
    ctx.restore();
  }
};

// ===================================================================
// 4. CÓDIGO — firman los artículos y votan al capitán
// ===================================================================
ESCENAS.codigo = {
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'codigo');
    ctx.fillStyle = radial(ctx, W / 2, 800, 50, 1300, [[0, '#4a3420'], [1, '#100a06']]); ctx.fillRect(0, 0, W, H);
    brillo(ctx, 540, 600, 700, 'rgba(255,170,80,0.25)');
    // pergamino de los artículos
    ctx.save(); ctx.translate(540, 700); ctx.rotate(-0.03);
    ctx.fillStyle = grad(ctx, -330, 0, 330, 0, [[0, '#d8c090'], [0.5, '#f0e0b8'], [1, '#d0b480']]); ctx.beginPath(); ctx.roundRect(-330, -420, 660, 760, 16); ctx.fill();
    ctx.fillStyle = '#3a2412'; ctx.font = '900 48px Cinzel'; ctx.textAlign = 'center'; ctx.fillText('ARTÍCULOS', 0, -340);
    ctx.font = '600 26px Cinzel'; const arts = ['I. Cada hombre tiene voto', 'II. Partes justas del botín', 'III. Capitán elegido por todos', 'IV. Indemnización por heridas'];
    arts.forEach((a, i) => { const k = smooth(rango(u, 0.4 + i * 0.5, 0.9 + i * 0.5)); ctx.globalAlpha = k; ctx.fillText(a, 0, -250 + i * 60); }); ctx.globalAlpha = 1;
    // firmas y cruces de quien no sabe escribir
    const firmas = Math.floor(clamp((u - 2) / 3) * 10);
    ctx.strokeStyle = '#2a1a0c'; ctx.lineWidth = 4;
    for (let i = 0; i < firmas; i++) { const x = -240 + (i % 5) * 120, y = 60 + Math.floor(i / 5) * 90;
      if (i % 3 === 1) { ctx.beginPath(); ctx.moveTo(x - 18, y - 18); ctx.lineTo(x + 18, y + 18); ctx.moveTo(x + 18, y - 18); ctx.lineTo(x - 18, y + 18); ctx.stroke(); }
      else { ctx.beginPath(); ctx.moveTo(x - 40, y); for (let k = 0; k < 6; k++) ctx.quadraticCurveTo(x - 35 + k * 14, y - 25 + (k % 2) * 40, x - 28 + k * 14, y); ctx.stroke(); } }
    ctx.restore();
    // manos alzadas votando
    const v = smooth(rango(t, pal(l, 'votáis') - 0.2, pal(l, 'votáis') + 0.4));
    if (v > 0) for (let i = 0; i < 9; i++) { const x = 80 + i * 115, y = lerp(1900, 1250 + (i % 3) * 50, v);
      ctx.fillStyle = [PIR.piel, PIR2.piel, PIR3.piel][i % 3]; ctx.fillRect(x - 22, y, 44, 500); ctx.beginPath(); ctx.roundRect(x - 34, y - 70, 68, 90, 24); ctx.fill();
      ctx.fillStyle = [PIR.tunica, PIR2.tunica, PIR3.tunica][i % 3]; ctx.fillRect(x - 30, y + 160, 60, 400); }
    const d = smooth(rango(t, pal(l, 'destituirlo') - 0.1, pal(l, 'destituirlo') + 0.3));
    etiqueta(ctx, 'EL CAPITÁN PUEDE SER DESTITUIDO', W / 2, 1130, d, 'rgba(150,30,20,0.9)', '#fff2dc');
  }
};

// ===================================================================
// 5. REPARTO — capitán e intendente 2 partes, tú 1
// ===================================================================
ESCENAS.reparto = {
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'reparto');
    ctx.fillStyle = radial(ctx, W / 2, 900, 50, 1300, [[0, '#3a2a14'], [1, '#0e0a06']]); ctx.fillRect(0, 0, W, H);
    // cofre abierto
    ctx.fillStyle = '#5a3a1e'; ctx.fillRect(330, 560, 420, 220); ctx.fillStyle = '#c8a040'; ctx.fillRect(330, 560, 420, 14); ctx.fillRect(330, 770, 420, 14); ctx.fillRect(530, 560, 20, 220);
    ctx.fillStyle = '#4a2e16'; ctx.beginPath(); ctx.moveTo(330, 560); ctx.lineTo(360, 430); ctx.lineTo(720, 430); ctx.lineTo(750, 560); ctx.fill();
    brillo(ctx, 540, 560, 300, 'rgba(255,210,100,0.45)');
    const R = rnd(4); for (let i = 0; i < 30; i++) moneda(ctx, 360 + R() * 360, 560 - R() * 40, 18, R() < 0.3);
    // tres pilas: capitán, intendente, tú
    const ti = pal(l, 'capitán'), tu = pal(l, 'tú');
    const pilas = [['CAPITÁN', 190, 2, ti], ['INTENDENTE', 540, 2, ti + 0.4], ['TÚ', 890, 1, tu]];
    pilas.forEach(([n, x, partes, t0]) => { const k = smooth(rango(t, t0, t0 + 0.6)); if (k <= 0) return;
      for (let p = 0; p < partes; p++) for (let c = 0; c < 10; c++) { const caida = clamp((t - t0 - c * 0.04 - p * 0.3) / 0.25); if (caida <= 0) continue;
        moneda(ctx, x + (p - (partes - 1) / 2) * 100, 1180 - c * 16 - (1 - easeOut(caida)) * 200, 42, false); }
      ctx.save(); ctx.globalAlpha = k; ctx.textAlign = 'center'; ctx.font = '800 36px Montserrat'; ctx.fillStyle = '#fff2dc'; ctx.fillText(n, x, 960);
      ctx.font = '900 50px Cinzel'; ctx.fillStyle = '#ffd88a'; ctx.fillText(partes + (partes > 1 ? ' PARTES' : ' PARTE'), x, 900); ctx.restore(); });
  }
};

// ===================================================================
// 6. SEGURO — 800 piezas de a ocho por un brazo o una pierna
// ===================================================================
ESCENAS.seguro = {
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'seguro');
    ctx.fillStyle = radial(ctx, W / 2, 900, 50, 1300, [[0, '#1e2a3a'], [1, '#06080c']]); ctx.fillRect(0, 0, W, H);
    // pirata con pata de palo
    figura(ctx, { x: 540, y: 1250, s: 1.1, dir: 1, fase: null, col: PIR3, bD: [0.3, 0.2], bT: [0.2, 0.2] });
    ctx.fillStyle = '#7a5a34'; ctx.fillRect(548, 1060, 22, 190); // pata de palo sobre la pierna delantera
    ctx.fillStyle = '#4a3a2a'; ctx.fillRect(536, 1020, 46, 50);
    const ti = pal(l, '800'), k = smooth(rango(t, ti - 0.1, ti + 0.4));
    if (k > 0) { const n = Math.round(800 * easeOut(rango(t, ti, ti + 1.3)));
      ctx.save(); ctx.globalAlpha = k; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(14,20,28,0.88)'; ctx.beginPath(); ctx.roundRect(160, 300, 760, 280, 40); ctx.fill();
      ctx.font = '900 150px Cinzel'; ctx.fillStyle = '#e8ecef'; ctx.fillText(String(n), W / 2, 460); ctx.font = '800 42px Montserrat'; ctx.fillStyle = '#ffd88a'; ctx.fillText('PIEZAS DE A OCHO', W / 2, 530);
      ctx.restore();
      particulas(ctx, 24, 5, t, (g, i, r) => { const c = clamp((t - ti - r() * 1.2) / 1.2); if (c <= 0) return; moneda(g, 140 + r() * 800, lerp(-50, 700 + r() * 500, easeOut(c)), 26, true); }); }
    etiqueta(ctx, 'artículos de Bartholomew Roberts', W / 2, 640, k * 0.9, 'rgba(14,20,28,0.6)', '#c8d4e2');
  }
};

// ===================================================================
// 7. FLOTA — el huracán hunde la flota del tesoro (31 de julio de 1715)
// ===================================================================
ESCENAS.flota = {
  dibujar(ctx, u, dur, t, e) {
    const l = TL.lineas.find(x => x.escena === 'flota');
    cielo(ctx, [[0, '#0e1218'], [0.5, '#2a3440'], [1, '#2a3440']]);
    // relámpagos
    const rayo = (Math.floor(t * 1.3) % 3 === 0) && (t * 1.3 % 1) < 0.1;
    if (rayo) { ctx.fillStyle = 'rgba(220,230,255,0.35)'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = '#eef2ff'; ctx.lineWidth = 6; ctx.beginPath(); let x = 300 + (Math.floor(t * 1.3) * 197) % 500, y = 0; ctx.moveTo(x, y); while (y < 900) { x += (ruido1(y + t) - 0.5) * 120; y += 80; ctx.lineTo(x, y); } ctx.stroke(); }
    // lluvia
    ctx.strokeStyle = 'rgba(200,210,230,0.35)'; ctx.lineWidth = 2; particulas(ctx, 140, 8, t, (g, i, r) => { const x = (r() * W + t * 400) % W, y = (r() * H + t * 1400) % H; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 30, y + 70); g.stroke(); });
    ctx.save(); camara(ctx, 1.0 + u * 0.02, 540, 1200, (ruido1(t * 8) - 0.5) * 12, (ruido1(t * 7, 3) - 0.5) * 12);
    mar(ctx, 1000, t * 2.2, '#2a3a44', '#0a1218', 'rgba(220,230,240,0.6)', 3);
    barco(ctx, 300, 1120, 0.38, t * 2, { mastiles: 3, bandera: 'espana', balanceo: 0.12, fase: 1, casco: '#5a3a1e', rota: true });
    const hunde = easeInOut(rango(u, 1, dur));
    ctx.save(); ctx.translate(0, hunde * 160); barco(ctx, 760, 1180, 0.48, t * 2, { mastiles: 3, bandera: 'espana', balanceo: 0.15, casco: '#6a4220' }); ctx.restore();
    ctx.fillStyle = grad(ctx, 0, 1200, 0, H, [[0, 'rgba(20,30,38,0.4)'], [1, '#0a1218']]); ctx.fillRect(0, 1250, W, H);
    // espuma
    particulas(ctx, 50, 2, t, (g, i, r) => { const k = (t * 1.5 + r()) % 1; g.fillStyle = `rgba(230,240,250,${0.7 * (1 - k)})`; elipse(g, r() * W, 1150 + r() * 200 - k * 80, 20 + k * 30, 10); g.fill(); });
    ctx.restore();
    const ti = pal(l, 'once'), k = smooth(rango(t, ti - 0.1, ti + 0.4));
    if (k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(10,14,20,0.85)'; ctx.beginPath(); ctx.roundRect(190, 330, 700, 250, 40); ctx.fill();
      ctx.font = '900 140px Cinzel'; ctx.fillStyle = '#e8ecef'; ctx.fillText('11', W / 2, 480); ctx.font = '800 40px Montserrat'; ctx.fillStyle = '#ffd88a'; ctx.fillText('BARCOS CARGADOS DE PLATA', W / 2, 545); ctx.restore(); }
  }
};

// ===================================================================
// 8. SAQUEO — piratas sobre los campamentos de rescate españoles
// ===================================================================
ESCENAS.saqueo = {
  dibujar(ctx, u, dur, t, e) {
    const k = rango(u, 0, dur);
    cielo(ctx, [[0, '#4a88c8'], [0.55, '#d8ecf4'], [1, '#d8ecf4']]);
    ctx.save(); camara(ctx, lerp(1.0, 1.15, easeInOut(k)), 540, 1150);
    mar(ctx, 980, t, '#2a8aa8', '#0e4a6a', 'rgba(255,255,255,0.6)');
    // playa con el campamento español
    ctx.fillStyle = '#efd8a0'; ctx.beginPath(); ctx.moveTo(0, 1250); ctx.quadraticCurveTo(500, 1170, W, 1230); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    ctx.fillStyle = '#3a6a2a'; ctx.beginPath(); ctx.moveTo(0, 1500); ctx.quadraticCurveTo(540, 1420, W, 1480); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    [[200, 1260], [380, 1240], [820, 1250]].forEach(([x, y]) => { ctx.fillStyle = '#efe6d0'; ctx.beginPath(); ctx.moveTo(x - 70, y); ctx.lineTo(x, y - 110); ctx.lineTo(x + 70, y); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.moveTo(x, y - 110); ctx.lineTo(x + 70, y); ctx.lineTo(x + 10, y); ctx.fill(); });
    // cofres rescatados en la arena
    for (let i = 0; i < 4; i++) { ctx.fillStyle = '#5a3a1e'; ctx.fillRect(520 + i * 60, 1220, 50, 36); ctx.fillStyle = '#c8a040'; ctx.fillRect(520 + i * 60, 1220, 50, 6); }
    // balandros piratas llegando
    barco(ctx, lerp(1300, 760, easeOut(rango(u, 0, 5))), 1080, 0.34, t, { mastiles: 1, bandera: 'pirata', fase: 1 });
    barco(ctx, lerp(1500, 980, easeOut(rango(u, 0.6, 6))), 1060, 0.26, t, { mastiles: 1, bandera: 'pirata', fase: 2 });
    // buzos y botes de rescate españoles
    ctx.fillStyle = '#6a4a2a'; ctx.beginPath(); ctx.ellipse(360, 1110, 80, 18, 0, 0, Math.PI); ctx.fill();
    for (let i = 0; i < 3; i++) { const r = ((t * 30 + i * 40) % 120); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; elipse(ctx, 440, 1120, r * 0.8, r * 0.2); ctx.stroke(); }
    ctx.restore();
    // edad de oro
    const l2 = TL.lineas.filter(x => x.escena === 'saqueo')[1], a = smooth(rango(t, pal(l2, 'edad') - 0.1, pal(l2, 'edad') + 0.5));
    if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 24;
      ctx.font = '900 92px Cinzel'; ctx.fillStyle = grad(ctx, 0, 380, 0, 480, [[0, '#fff2b0'], [1, '#c8902a']]); ctx.fillText('LA EDAD DE ORO', W / 2, 460); ctx.font = '700 48px Cinzel'; ctx.fillStyle = '#fff4dc'; ctx.fillText('DE LA PIRATERÍA', W / 2, 530); ctx.restore(); }
  }
};

// ===================================================================
// 9. FINAL — tarjeta de cierre
// ===================================================================
ESCENAS.final = {
  dibujar(ctx, u, dur, t) {
    ctx.fillStyle = radial(ctx, W / 2, 900, 50, 1200, [[0, '#14202e'], [1, '#04060a']]); ctx.fillRect(0, 0, W, H);
    particulas(ctx, 50, 15, t, (g, i, r) => { const k = (t * (0.05 + r() * 0.08) + r()) % 1; g.fillStyle = `rgba(255,${200 + r() * 40},120,${(1 - k) * 0.5})`; g.beginPath(); g.arc(r() * W + Math.sin(k * 8 + i) * 30, H - k * H, 1.5 + r() * 2.5, 0, 7); g.fill(); });
    const a = smooth(rango(u, 0.2, 1.0));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center';
    // bandera pirata
    ctx.save(); ctx.translate(W / 2 - 110, 480); const ond = Math.sin(t * 3) * 10;
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(110, ond, 220, 0); ctx.lineTo(220, 150); ctx.quadraticCurveTo(110, 150 + ond, 0, 150); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f2f2ea'; elipse(ctx, 110, 60, 34, 32); ctx.fill(); ctx.fillRect(95, 82, 30, 18); ctx.strokeStyle = '#f2f2ea'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(60, 95); ctx.lineTo(160, 135); ctx.moveTo(160, 95); ctx.lineTo(60, 135); ctx.stroke();
    ctx.fillStyle = '#111'; elipse(ctx, 98, 56, 9, 9); ctx.fill(); elipse(ctx, 122, 56, 9, 9); ctx.fill(); ctx.restore();
    ctx.font = '700 50px Cinzel'; ctx.letterSpacing = '14px'; ctx.fillStyle = '#fbe8d0'; ctx.fillText('UN DÍA SIENDO', W / 2 + 7, 800);
    ctx.font = '900 110px Cinzel'; ctx.letterSpacing = '4px'; ctx.fillStyle = grad(ctx, 0, 820, 0, 920, [[0, '#fff2c0'], [1, '#b47a1a']]); ctx.fillText('PIRATA', W / 2, 915);
    ctx.font = '700 44px Cinzel'; ctx.letterSpacing = '6px'; ctx.fillStyle = '#c8d4e2'; ctx.fillText('CARIBE · 1715', W / 2, 990);
    const b = smooth(rango(u, 1.4, 2.2));
    ctx.globalAlpha = b; ctx.letterSpacing = '0px';
    ctx.font = '800 40px Montserrat'; ctx.fillStyle = '#f3e3c3'; ctx.fillText('PRÓXIMO EPISODIO', W / 2, 1180);
    ctx.font = '900 70px Cinzel'; ctx.fillStyle = '#d8d8e8'; ctx.fillText('CABALLERO MEDIEVAL', W / 2, 1270);
    ctx.restore();
  }
};
