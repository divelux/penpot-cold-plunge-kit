// One-shot builder for the "Cold Plunge Sign & Log Kit" Penpot file. (c) DIVELUX Wellness, MIT.
const INK = '#14232b', PAPER = '#f5f7f7', ICE = '#2f7f93', MUTED = '#5b6b72', LINE = '#c9d4d8', WHITE = '#ffffff', AMBER = '#c9742a';
const log = (...a) => console.log('[DVW]', ...a);
const fill = c => [{ fillColor: c, fillOpacity: 1 }];
function board(name, x, y, w, h, c) { const b = penpot.createBoard(); b.name = name; b.resize(w, h); b.x = x; b.y = y; b.fills = fill(c || WHITE); return b; }
function txt(s, size, weight, color, x, y, p, w) {
  const t = penpot.createText(s); t.fontSize = String(size); t.fontWeight = String(weight); t.fills = fill(color); p.appendChild(t); t.bringToFront();
  if (w) { t.growType = 'auto-height'; t.resize(w, size * 1.4); }
  t.x = x; t.y = y; return t;
}
function rect(name, x, y, w, h, c, p, stroke) { const r = penpot.createRectangle(); p.appendChild(r); r.bringToFront(); r.name = name; r.resize(w, h); r.x = x; r.y = y; r.fills = c ? fill(c) : []; if (stroke) r.strokes = [{ strokeColor: stroke, strokeWidth: 1, strokeAlignment: 'inner' }]; return r; }
const A4 = [794, 1123], M = 56, GAP = 80;
const NOTE = 'For general education only, not medical advice. Talk to your doctor before cold exposure, especially if you have a heart condition, high blood pressure, are pregnant, or have Raynaud’s.';
const CREDIT = 'Template by DIVELUX Wellness · diveluxwellness.com · CC BY 4.0';
function foot(b, x) { txt(NOTE, 11, 400, MUTED, x + M, 1030, b, A4[0] - 2 * M); txt(CREDIT, 11, 400, MUTED, x + M, 1078, b); }
function table(b, x, y, cols, rows, rh) {
  const W = A4[0] - 2 * M, sum = cols.reduce((s, c) => s + c[1], 0);
  rect('Header', x + M, y, W, 34, INK, b);
  let cx = x + M;
  cols.forEach(([n, w], i) => { const cw = W * w / sum; txt(n, 12, 600, WHITE, cx + 8, y + 9, b);
    if (i) rect('Column line', cx, y + 34, 1, rows * rh, LINE, b); cx += cw; });
  for (let r = 1; r <= rows; r++) rect('Row line', x + M, y + 34 + r * rh - 1, W, 1, LINE, b);
}
try {
  try { penpot.currentPage.name = 'Cold Plunge Sign & Log Kit'; } catch (e) {}
  const lib = penpot.library.local;
  penpot.currentPage.findShapes({ type: 'board' }).forEach(o => o.remove());
  [['Ink', INK], ['Paper', PAPER], ['Ice', ICE], ['Muted', MUTED], ['Line', LINE], ['Amber', AMBER]].forEach(([n, c]) => { if (lib.colors.some(q => q.name === n)) return; const k = lib.createColor(); k.name = n; k.color = c; k.opacity = 1; k.path = 'Plunge kit'; });
  // 1. Wall sign
  let x = 0, b = board('Wall sign - A4', x, 0, A4[0], A4[1], PAPER);
  rect('Top bar', x, 0, A4[0], 18, ICE, b);
  txt('Before you get in', 56, 700, INK, x + M, 70, b);
  txt('Cold plunge house rules', 22, 400, MUTED, x + M, 146, b);
  const RULES = [['Check the thermometer', 'Read the water temperature first. Do not guess by hand.'], ['Not alone at first', 'Have someone nearby for your first sessions.'],
    ['Get in slowly', 'Feet first, breathe out, keep your head above water.'], ['Keep it short', 'Start with a short session and set a timer where you can see it.'],
    ['No alcohol', 'Not before and not during.'], ['Get out if it feels wrong', 'Dizzy, very numb or shaking hard: get out and warm up slowly. Chest pain, fainting or trouble breathing: call 911.'], ['Put the lid back on', 'Cover the tub when nobody is using it, and always when children or pets are around.']];
  RULES.forEach(([h, t], i) => { const y = 214 + i * 112; const e = penpot.createEllipse(); b.appendChild(e); e.bringToFront(); e.name = 'Number'; e.resize(48, 48); e.x = x + M; e.y = y; e.fills = fill(ICE);
    txt(String(i + 1), 22, 700, WHITE, x + M + 17, y + 11, b); txt(h, 24, 700, INK, x + M + 72, y - 2, b); txt(t, 16, 400, INK, x + M + 72, y + 34, b, 590); });
  foot(b, x); log('sign ok');
  // 2. Session log
  x += A4[0] + GAP; b = board('Session log - A4', x, 0, A4[0], A4[1]);
  txt('Cold plunge session log', 36, 700, INK, x + M, 60, b); txt('Name: ______________________     Month: ______________', 15, 400, MUTED, x + M, 118, b);
  table(b, x, 160, [['Date', 14], ['Water temp', 16], ['Time in', 14], ['How it felt', 34], ['Warm-up after', 22]], 20, 40); foot(b, x);
  // 3. Water care log
  x += A4[0] + GAP; b = board('Water care log - A4', x, 0, A4[0], A4[1]);
  txt('Tub water care log', 36, 700, INK, x + M, 60, b); txt('Test targets and doses: follow your tub maker and the product label.', 15, 400, MUTED, x + M, 118, b);
  table(b, x, 160, [['Date', 14], ['pH', 9], ['Sanitizer', 14], ['Filter rinsed', 16], ['Water changed', 18], ['Notes', 29]], 20, 40); foot(b, x);
  // 4. Temperature card
  x += A4[0] + GAP; b = board('Temperature card', x, 0, 420, 760);
  txt('°F to °C', 36, 700, INK, x + 40, 36, b); txt('Cold water quick reference', 15, 400, MUTED, x + 40, 88, b);
  const F = [39, 42, 45, 48, 50, 52, 55, 58, 60, 65, 70];
  F.forEach((f, i) => { const y = 130 + i * 50; if (i % 2 === 0) rect('Stripe', x + 24, y, 372, 50, PAPER, b); txt(f + ' °F', 20, 600, INK, x + 56, y + 12, b); txt(((f - 32) * 5 / 9).toFixed(1) + ' °C', 20, 400, ICE, x + 250, y + 12, b); });
  txt('diveluxwellness.com', 12, 400, MUTED, x + 40, 710, b);
  // 5. Cover
  b = board('Cover', 0, A4[1] + 120, 1390, 781, PAPER); const oy = A4[1] + 120;
  rect('Bar', 96, oy + 96, 96, 8, ICE, b);
  txt('Cold Plunge\nSign & Log Kit', 76, 700, INK, 96, oy + 130, b); txt('4 print-ready boards: wall sign, session log,\nwater care log and a °F / °C card', 26, 400, MUTED, 96, oy + 350, b);
  txt('by DIVELUX Wellness · CC BY 4.0', 20, 400, MUTED, 96, oy + 690, b);
  rect('Sheet back', 900, oy + 110, 340, 481, WHITE, b, LINE); rect('Sheet front', 840, oy + 190, 340, 481, WHITE, b, LINE); rect('Sheet head', 840, oy + 190, 340, 14, ICE, b);
  txt('Before you get in', 28, 700, INK, 868, oy + 224, b);
  for (let i = 0; i < 6; i++) { const e = penpot.createEllipse(); b.appendChild(e); e.bringToFront(); e.resize(26, 26); e.x = 868; e.y = oy + 284 + i * 60; e.fills = fill(ICE); rect('Line', 910, oy + 288 + i * 60, 190, 8, INK, b); rect('Line', 910, oy + 302 + i * 60, 240, 5, LINE, b); }
  log('ALL DONE');
} catch (e) { log('ERROR', String(e), e && e.stack); }
penpot.closePlugin && penpot.closePlugin();
