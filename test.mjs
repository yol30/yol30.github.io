// node test.mjs
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { yields, solve, generate, conflict, stopped, check } from './engine.js';
import { SIGNS, SIGN } from './signs.js';

const v = (id, from, turn, type = 'car') => ({ id, from, turn, type });
const eq = { main: null, green: null };
// sağ əl qaydası
assert.equal(yields(v('A', 0, 'S'), v('B', 1, 'S'), eq), 'right');
assert.equal(yields(v('B', 1, 'S'), v('A', 0, 'S'), eq), null);
// sola dönən qarşıdan düz və sağa gedənə yol verir
assert.equal(yields(v('A', 0, 'L'), v('B', 2, 'S'), eq), 'left');
assert.equal(yields(v('A', 0, 'L'), v('B', 2, 'R'), eq), 'left');
assert.equal(yields(v('A', 0, 'L'), v('B', 2, 'L'), eq), null);
// kəsişməyən trayektoriyalar
assert.equal(conflict(v('A', 0, 'S'), v('B', 2, 'S')), false);
assert.equal(conflict(v('A', 0, 'R'), v('B', 1, 'S')), false);
assert.equal(conflict(v('A', 0, 'R'), v('B', 3, 'S')), true);
for (let k = 0; k < 4; k++) assert.equal(conflict(v('A', k, 'R'), v('B', (k + 2) % 4, 'S')), false);
// baş yol sağ əl qaydasından üstündür; tramvay eyni yolda üstündür; svetofor nişanları ləğv edir
assert.equal(yields(v('A', 0, 'S'), v('B', 1, 'S'), { main: [0, 2], green: null }), null);
assert.equal(yields(v('B', 1, 'S'), v('A', 0, 'S'), { main: [0, 2], green: null }), 'main');
assert.equal(yields(v('A', 1, 'S'), v('T', 0, 'S', 'tram'), eq), 'tram');
assert.equal(yields(v('T', 0, 'S', 'tram'), v('A', 1, 'S'), { main: [1, 3], green: null }), 'main');
assert.equal(yields(v('A', 1, 'S'), v('M', 0, 'S', 'amb'), { main: [1, 3], green: null }), 'amb');
assert.equal(check(v('A', 0, 'S'), [], { main: [0, 2], green: 1 }).why, 'red');
// dörd tərəfdən düz: dalan
assert.equal(solve({ ...eq, vs: [0, 1, 2, 3].map(f => v('ABCD'[f], f, 'S')) }), null);
// generator hər növ üçün həll olunan ssenari verir
for (const k of ['equal', 'main', 'bend', 'tram', 'amb', 'light', 'mix']) for (let i = 0; i < 60; i++) {
  const s = generate(k, Math.random, i % 3 ? 3 : 4, i % 2 === 1), o = solve(s);
  assert.ok(o && o[0].length === 1, k);
  assert.equal(o.flat().length, s.vs.filter(x => !stopped(x, s)).length);
}

// məzmun: 4 dil, unikal id, mövcud rəsmlər
assert.equal(new Set(SIGNS.map(s => s.id)).size, SIGNS.length);
for (const s of SIGNS) assert.ok(s.n.length === 4 && s.n.every(Boolean), s.id);
if (existsSync(new URL('./content.js', import.meta.url))) {
  const { FACTS, DAYS } = await import('./content.js');
  const { UI } = await import('./i18n.js');
  assert.equal(new Set(FACTS.map(f => f.id)).size, FACTS.length, 'təkrar id');
  for (const f of FACTS) {
    assert.ok(f.r.length === 4 && f.r.every(Boolean), f.id + ' qayda');
    assert.ok(f.q.length === 4 && f.q.every(Boolean), f.id + ' sual');
    assert.ok(f.o.length >= 2 && f.o.length <= 4, f.id + ' variant');
    for (const o of f.o) assert.ok(o.length === 4 && o.every(Boolean), f.id + ' variant dili');
    for (let l = 0; l < 4; l++) assert.equal(new Set(f.o.map(o => o[l])).size, f.o.length, f.id + ' eyni variant');
    for (const m of f.art.matchAll(/s:([\w.]+)/g)) assert.ok(SIGN[m[1]], f.id + ' nişan ' + m[1]);
    assert.ok(DAYS[f.d - 1], f.id);
  }
  assert.equal(DAYS.length, 30);
  for (const [i, d] of DAYS.entries()) {
    assert.ok(d.t.length === 4 && d.f.length === 4, 'gün ' + (i + 1));
    if (!d.exam) assert.ok(FACTS.some(f => f.d === i + 1) || SIGNS.some(s => s.d === i + 1), 'boş gün ' + (i + 1));
  }
  for (const [k, a] of Object.entries(UI)) assert.ok(a.length === 4 && a.every(Boolean), 'UI ' + k);
  // Türkiyə: eyni struktur, 81 il, e-sınav üçün kifayət qədər sual, Tekirdağ 11-ci
  const T = await import('./tr.js'), inTR = new Set(T.SIGNS_TR.map(s => s.id)), n = p => T.FACTS.filter(f => f.id.startsWith(p)).length;
  assert.equal(T.DAYS.length, 30); assert.equal(T.PLATES.length, 81); assert.equal(new Set(T.PLATES).size, 81); assert.equal(T.DAYS[10].city, 'TEKİRDAĞ'); assert.equal(T.code('Tekirdağ'), '59'); assert.ok(T.DAYS.every(d => d.code > '00'));
  assert.ok(n('iy.') >= 12 && n('at.') >= 9 && n('ad.') >= 6 && n('k.') >= 13); assert.equal(new Set(T.FACTS.map(f => f.id)).size, T.FACTS.length);
  for (const f of T.FACTS) { assert.ok(!T.DAYS[f.d - 1].exam, f.id); assert.equal(new Set(f.o.map(o => o[0])).size, f.o.length, f.id); for (const m of f.art.matchAll(/s:([\w.]+)/g)) assert.ok(inTR.has(m[1]), f.id + ' ' + m[1]); }
  for (const [i, d] of T.DAYS.entries()) if (!d.exam) assert.ok(T.FACTS.some(f => f.d === i + 1), 'boş TR gün ' + (i + 1));
  assert.ok(!/azerbaycan|dyp\b/i.test(Object.entries(UI).filter(([k]) => !/^(sis|diff)/.test(k)).map(a => a[1][1]).join(' ')), 'türkcə mətndə Azərbaycan');
  assert.ok(T.DIFFQ.every(id => FACTS.some(f => f.id === id))); assert.ok(Object.keys(T.UIAZ).every(k => UI[k])); assert.ok(T.DIFF.every(r => r.length === 3 && r[1] !== r[2]));
  assert.equal(yields(v('A', 1, 'S'), v('T', 0, 'S', 'tram'), { main: [1, 3], green: null, tr: true }), 'tram');
  assert.equal(yields(v('A', 0, 'L'), v('B', 3, 'S'), { ...eq, tr: true }), 'turn');
  assert.equal(yields(v('A', 0, 'S'), v('B', 1, 'L'), { ...eq, tr: true }), null);
  assert.equal(yields(v('A', 0, 'L'), v('B', 2, 'S'), { ...eq, tr: true }), 'left');
  console.log(`Türkiyə: levha ${T.SIGNS_TR.length}, kural ${T.FACTS.length}`);
  // oflayn siyahıdakı hər fayl var
  const list = readFileSync(new URL('./sw.js', import.meta.url), 'utf8').match(/\[([^\]]+)\]/)[1].match(/'([^']+)'/g).map(x => x.slice(1, -1));
  for (const f of list) assert.ok(f === './' || existsSync(new URL(f, import.meta.url)), 'sw: ' + f);
  console.log(`nişan ${SIGNS.length}, qayda ${FACTS.length}`);
}
console.log('OK');
