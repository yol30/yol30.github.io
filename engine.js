// Yolayrıcı üstünlük mühərriki. DOM-suz, təmiz funksiyalar (test.mjs yoxlayır).
// Qollar: 0=cənub, 1=şərq, 2=şimal, 3=qərb. Maşın öz qolundan mərkəzə gəlir.
// v = {id, from, turn:'L'|'S'|'R', type:'car'|'tram'|'amb'}
// scene = {vs, main:[a,b]|null, green:0|1|null}   green 0 = cənub-şimal yaşıl, 1 = şərq-qərb
export const dest = v => (v.from + { R: 1, S: 2, L: 3 }[v.turn]) % 4;

// Cənub qolu üçün yol; digər qollar mərkəz (160,160) ətrafında fırladılır.
const LANE = 24, C = 160, IN = 340, EDGE = 212;
const BASE = {
  S: [[C + LANE, IN], [C + LANE, -40]],
  R: [[C + LANE, IN], [C + LANE, EDGE + 8], [C + LANE, C + LANE], [EDGE + 8, C + LANE], [360, C + LANE]],
  L: [[C + LANE, IN], [C + LANE, EDGE - 10], [C + LANE, C - LANE], [C - 42, C - LANE], [-40, C - LANE]],
};
const rot = ([x, y], k) => { for (let i = 0; i < k; i++) [x, y] = [y, 320 - x]; return [x, y]; };
export const pathOf = v => {
  const p = BASE[v.turn].map(q => rot(q, v.from).map(n => Math.round(n)));
  return v.turn === 'S' ? `M${p[0]}L${p[1]}` : `M${p[0]}L${p[1]}Q${p[2]} ${p[3]}L${p[4]}`;
};
const samples = v => {
  const p = BASE[v.turn].map(q => rot(q, v.from)), out = [];
  const seg = (a, b) => { for (let i = 0; i <= 24; i++) out.push([a[0] + (b[0] - a[0]) * i / 24, a[1] + (b[1] - a[1]) * i / 24]); };
  if (v.turn === 'S') seg(p[0], p[1]);
  else {
    seg(p[0], p[1]);
    for (let i = 0; i <= 16; i++) { const t = i / 16, u = 1 - t; out.push([0, 1].map(k => u * u * p[1][k] + 2 * u * t * p[2][k] + t * t * p[3][k])); }
    seg(p[3], p[4]);
  }
  return out;
};
export function conflict(a, b) {
  if (a.from === b.from) return false;
  if ((a.from + 2) % 4 === b.from && a.turn === 'L' && b.turn === 'L') return false;
  const B = samples(b);
  return samples(a).some(p => B.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 26));
}

// a b-yə yol verməlidirsə, səbəbin açarını qaytarır, yoxsa null.
export function yields(a, b, sc) {
  if (!conflict(a, b)) return null;
  const sa = a.type === 'amb', sb = b.type === 'amb';
  if (sa !== sb) return sb ? 'amb' : null;
  const lit = sc.green != null, ta = a.type === 'tram', tb = b.type === 'tram';
  // Türkiyə: düz gedən tramvay ana yoldan da əvvəldir (KTK 57)
  if (sc.tr && ta !== tb && (ta ? a : b).turn === 'S') return tb ? 'tram' : null;
  if (!lit && sc.main) {
    const ma = sc.main.includes(a.from), mb = sc.main.includes(b.from);
    if (ma !== mb) return mb ? 'main' : null;
  }
  if (ta !== tb) return tb ? 'tram' : null;
  // Türkiyə: dönən düz gedənə yol verir, sağ əl qaydasından əvvəl (KTY 109/b-8)
  if (sc.tr && (a.turn === 'S') !== (b.turn === 'S')) return a.turn === 'S' ? null : (a.from + 2) % 4 === b.from ? 'left' : 'turn';
  if ((a.from + 1) % 4 === b.from) return 'right';
  if ((a.from + 2) % 4 === b.from && a.turn === 'L' && b.turn !== 'L') return 'left';
  return null;
}
export const stopped = (v, sc) => sc.green != null && v.type !== 'amb' && v.from % 2 !== sc.green;
// v indi keçə bilərmi? {ok} və ya {ok:false, why, by}
export function check(v, left, sc) {
  if (stopped(v, sc)) return { ok: false, why: 'red' };
  for (const b of left) if (b !== v && !stopped(b, sc)) { const why = yields(v, b, sc); if (why) return { ok: false, why, by: b.id }; }
  return { ok: true };
}
// Tam ardıcıllıq; dalan (hamı bir-birini gözləyir) olarsa null.
export function solve(sc) {
  let left = sc.vs.filter(v => !stopped(v, sc)); const order = [];
  while (left.length) {
    const free = left.filter(v => check(v, left, sc).ok);
    if (!free.length) return null;
    order.push(free.map(v => v.id)); left = left.filter(v => !free.includes(v));
  }
  return order;
}

const pick = (r, a) => a[Math.floor(r() * a.length)];
const shuffle = (r, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export { pick, shuffle };
// kind: equal | main | bend | tram | amb | light | mix. Birinci keçən həmişə təkdir (imtahan sualı üçün də yarayır).
export function generate(kind, r = Math.random, n = 3, tr = false) {
  if (kind === 'mix') kind = pick(r, ['equal', 'main', 'bend', 'tram', 'amb', 'light']);
  for (let i = 0; i < 4000; i++) {
    const arms = shuffle(r, [0, 1, 2, 3]).slice(0, n);
    const vs = shuffle(r, arms).map((from, k) => ({ id: 'ABCD'[k], from, turn: pick(r, 'LSR'), type: 'car' }));
    const sc = { kind, vs, main: null, green: null, tr };
    if (kind === 'main') sc.main = pick(r, [[0, 2], [1, 3]]);
    if (kind === 'bend') { const a = pick(r, [0, 1, 2, 3]); sc.main = [a, (a + 1) % 4]; }
    if (kind === 'light') { sc.green = pick(r, [0, 1]); sc.main = pick(r, [null, [0, 2], [1, 3]]); }
    if (kind === 'tram') { vs[0].type = 'tram'; vs[0].turn = 'S'; if (r() < .4) sc.main = pick(r, [[0, 2], [1, 3]]); }
    if (kind === 'amb') { vs[0].type = 'amb'; if (r() < .5) sc.main = pick(r, [[0, 2], [1, 3]]); }
    sc.vs = shuffle(r, vs).map((v, k) => ({ ...v, id: 'ABCD'[k] }));
    const o = solve(sc);
    if (!o || o[0].length !== 1) continue;
    if (kind === 'light' ? sc.vs.every(v => !stopped(v, sc)) || o.length < 2 : o.length < Math.min(n, 3)) continue;
    // Mövzunun qaydası həqiqətən işə düşsün
    const need = { main: 'main', bend: 'main', tram: 'tram', amb: 'amb', equal: 'right', light: 'left' }[kind];
    if (!sc.vs.some(a => sc.vs.some(b => a !== b && !stopped(a, sc) && !stopped(b, sc) && yields(a, b, sc) === need))) continue;
    return sc;
  }
  throw new Error('generate: ' + kind);
}
