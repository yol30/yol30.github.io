import { SIGNS as SIGNS_AZ, SIGN, signSvg } from './signs.js';
import * as AZ from './content.js';
import * as TR from './tr.js';
import { G } from './gizli.js';
import { forum, api } from './forum.js';
import { UI, LANGS } from './i18n.js';
import { generate, check, stopped, solve, shuffle, pick } from './engine.js';
import { art, junction, setup, drive } from './art.js';

// ---------- yaddaş ----------
const KEY = 'yol30';
const fresh = () => ({ lang: null, snd: true, day: 1, done: {}, q: {}, streak: { n: 0, last: 0, best: 0 }, km: 0, ex: [], sprint: 0, row: 0, remind: '20:00', lvl: 0, plate: 0, az: 0, alt: null, fk: null, fn: null });
let S = fresh();
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* korlanmış yaddaş: təzədən */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* gizli rejim: yaddaşsız işləyir */ } };
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const L = () => Math.max(0, LANGS.findIndex(l => l[0] === S.lang));
const t = (k, o) => Object.entries(o || {}).reduce((s, [a, b]) => s.replace(`{${a}}`, b), (S.lang === 'tr' && !tr && TR.UIAZ[k]) || UI[k][L()]);
const R = Math.random, sh = a => shuffle(R, a);

// Leitner: qutu 0-5, növbəti təkrar günü, səhv sayı
const GAP = [1, 1, 3, 6, 12, 25];
const touch = id => { S.q[id] ||= [0, today() + 1, 0]; };
function mark(id, ok) {
  touch(id); const c = S.q[id];
  if (ok) c[0] = Math.min(5, c[0] + 1); else { c[0] = 0; c[2]++; }
  c[1] = today() + GAP[c[0]];
  if (ok) S.km += 1 + S.lvl;
  save();
}
// Ölkə dildən asılıdır: türkcə Türkiyə (istəsə "kardeş rota": S.az), qalan dillərdə Azərbaycan
let tr, SIGNS, FACTS, FACT, DAYS, ALL;
function land() {
  tr = S.lang === 'tr' && !S.az; TR.names(tr); document.documentElement.dataset.land = tr ? 'tr' : 'az'; ({ FACTS, DAYS } = tr ? TR : AZ); SIGNS = tr ? TR.SIGNS_TR : SIGNS_AZ; FACT = Object.fromEntries(FACTS.map(f => [f.id, f]));
  ALL = [...SIGNS.map(s => 's:' + s.id), ...FACTS.map(f => 'f:' + f.id)]; document.documentElement.lang = S.lang || 'az';
}
land();
// Marşrut dəyişəndə hər ikisinin gedişi ayrıca qalır
function swap() { const { day, done, ex } = S; Object.assign(S, S.alt || { day: 1, done: {}, ex: [] }, { alt: { day, done, ex }, az: S.az ? 0 : 1 }); save(); land(); home(); }
const gen = (kind, n) => generate(kind, R, n, tr);
const due = () => ALL.filter(id => S.q[id] && S.q[id][1] <= today()).sort((a, b) => S.q[a][1] - S.q[b][1] || S.q[a][0] - S.q[b][0]);
const weak = () => ALL.filter(id => S.q[id] && S.q[id][2] > 0 && S.q[id][0] < 3);
function readiness() {
  const know = ALL.reduce((s, id) => s + Math.min(3, S.q[id]?.[0] || 0) / 3, 0) / ALL.length;
  const ex = S.ex.slice(-3), e = ex.length ? ex.reduce((s, x) => s + x[1] / (x[2] || 10), 0) / ex.length : 0;
  return Math.round((know * .65 + e * .35) * 100);
}
function tick() { // günün seriyası; bir buraxılmış gün bağışlanır
  const d = today(), k = S.streak;
  if (k.last === d) return;
  k.n = k.last && d - k.last <= 2 ? k.n + 1 : 1; k.last = d; k.best = Math.max(k.best, k.n); save();
}
const streakNow = () => today() - S.streak.last <= 2 ? S.streak.n : 0;

// ---------- səs ----------
let ac;
function beep(seq, type = 'sine', v = .08) {
  if (!S.snd) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    seq.forEach(([f, at, len]) => { const o = ac.createOscillator(), g = ac.createGain(), T = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, T); g.gain.exponentialRampToValueAtTime(.001, T + len); o.connect(g).connect(ac.destination); o.start(T); o.stop(T + len); });
  } catch { /* səs dəstəklənmir */ }
}
const snd = {
  ok: () => beep([[660, 0, .12], [990, .09, .18]]), no: () => beep([[200, 0, .22]], 'triangle', .12),
  horn: () => { beep([[392, 0, .28], [494, 0, .28]], 'square', .04); navigator.vibrate?.(60); },
  win: () => beep([[523, 0, .15], [659, .12, .15], [784, .24, .15], [1047, .36, .4]]),
};

// ---------- DOM ----------
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const ic = {
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4ZM8 9h8M8 12h5"/>',
  home: '<path d="M4 11 12 4l8 7v9h-5.500v-6h-5v6H4Z"/>', share: '<path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/>', dots: '<path d="M12 5v.1M12 12v.1M12 19v.1"/>', plus: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>', phone: '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>',
  road: '<path d="M8 3 4 21M16 3l4 18M12 4v3M12 11v3M12 18v3"/>', play: '<path d="M3 9h6V3M21 9h-6V3M3 15h6v6M21 15h-6v6"/>',
  signs: '<path d="M12 3 21 18H3ZM12 9v4M12 15.500v.1M12 18v4"/>', me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  x: '<path d="M5 5 19 19M19 5 5 19"/>', check: '<path d="M4 12.500 10 18 20 6"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>', again: '<path d="M4 12a8 8 0 1 0 3-6.200M4 4v5h5"/>', flag: '<path d="M5 22V3h13l-3 5 3 5H5"/>',
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ic[n]}</svg>`;
const btn = (act, label, cls = '', x = '') => `<button class="btn ${cls}" data-a="${act}" ${x}>${label}</button>`;
const plate = (code, name, cls = '') => `<span class="city tr ${cls}"><i>TR</i>${code} ${name}</span>`;
const cityPlate = (d, cls = '') => tr ? plate(DAYS[d - 1].code, DAYS[d - 1].city, cls) : `<span class="city ${cls}">${DAYS[d - 1].city}</span>`;
let tab = 'home', actions = {}, onKey = null;
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) actions[b.dataset.a]?.(b.dataset.v, b); });
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.closest?.('.veh')) { e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); return; }
  onKey?.(e);
});
function screen(html, acts = {}, cls = '') { app.className = cls; app.innerHTML = html; actions = acts; onKey = null; window.scrollTo(0, 0); }
function ask(text, yes, no) {
  return new Promise(res => {
    const d = document.createElement('dialog');
    d.innerHTML = `<p>${text}</p><div class="row"><button class="btn ghost" value="0">${no}</button><button class="btn" value="1">${yes}</button></div>`;
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (b) d.close(b.value); });
    d.addEventListener('close', () => { d.remove(); res(d.returnValue === '1'); });
    document.body.append(d); d.showModal();
  });
}

// ---------- suallar ----------
// {id, art, text, opts:[{h, ok, img}], why, m}
// Rus dilində ölçü vahidləri kirillə
const unit = x => S.lang !== 'ru' ? x : x.replace(/(\d) (mm|m|s|t)(?=$|\|)/, (_, n, u) => `${n} ${{ mm: 'мм', m: 'м', s: 'с', t: 'т' }[u]}`);
function qOf(id) {
  const l = L();
  if (id[0] === 'f') { const f = FACT[id.slice(2)]; return { id, art: art(f.art, true), full: art(unit(f.art)), text: f.q[l], opts: sh(f.o.map((o, i) => ({ h: unit(o[l]), ok: !i }))), why: f.r[l], m: f.m }; }
  const s = SIGN[id.slice(2)], at = SIGNS.indexOf(s), same = sh(SIGNS.filter(x => x.g === s.g && x !== s));
  // Peşəkar: siyahıda qonşu, yəni oxşar nişanlar
  const wrong = (S.lvl === 2 ? same.sort((a, b) => Math.abs(SIGNS.indexOf(a) - at) - Math.abs(SIGNS.indexOf(b) - at)) : same).slice(0, 3);
  const plain = s.g !== 'x' && R() < .4;
  return plain
    ? { id, art: '', text: t('find', { n: s.n[l] }), opts: sh([s, ...wrong].map(x => ({ h: signSvg(x.id), ok: x === s, img: x.n[l] }))), why: s.n[l] }
    : { id, art: signSvg(s.id), text: t('which'), opts: sh([s, ...wrong.slice(0, S.lvl ? 3 : 2)].map(x => ({ h: x.n[l], ok: x === s }))), why: s.n[l] };
}
const reason = (v, sc) => { const c = check(v, sc.vs, sc); return c.ok ? '' : t('w_' + c.why, { a: v.id, b: c.by }); };
function qScene(kind) {
  const sc = gen(kind, 3), first = solve(sc)[0][0];
  return { scene: sc, art: junction(sc), text: t('who'), opts: sc.vs.map(v => ({ h: v.id, ok: v.id === first, veh: 1 })), why: sc.vs.map(v => reason(v, sc)).filter(Boolean).join(' ') };
}
const lawTag = m => !m ? '' : tr ? `<small class="law">${m}</small>` : `<small class="law">${/^\d/.test(m) ? t('law', { n: m }) : t('annex')}</small>`;
const optHtml = (o, i, extra = '') => `<button class="opt ${o.img ? 'img' : ''} ${o.veh ? 'vehopt' : ''}" data-a="pick" data-v="${i}" ${o.img ? `aria-label="${o.img}"` : ''} ${extra}>${o.h}</button>`;
const qBody = (q, sel) => `<div class="stage ${q.scene ? 'scene' : ''}">${q.art}</div><h1 class="q">${q.text}</h1><div class="opts ${q.opts[0].img ? 'grid' : q.opts[0].veh ? 'trio' : ''}">${q.opts.map((o, i) => optHtml(o, i, sel === i ? 'aria-pressed="true"' : '')).join('')}</div>`;

// ---------- sessiya (dərs, təkrar, səhvlər) ----------
// addım: {k:'learn', ids} | {k:'guess'|'ask', id} | {k:'play', kind}
function session(steps, { onDone, title }) {
  let i = 0, right = 0, total = 0, row = 0; const km0 = S.km, retried = {};
  const head = () => `<header class="bar"><button class="x" data-a="quit" aria-label="${t('quit')}">${icon('x')}</button><div class="lane" role="progressbar" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${i}"><i style="--p:${i / steps.length}"></i></div><output class="tmr" hidden></output></header>`;
  const quit = async () => { if (i === 0 || await ask(t('quitQ'), t('quit'), t('stay'))) home(); };
  const next = () => { i++; i < steps.length ? show() : onDone({ right, total, km: S.km - km0 }); };
  const foot = (ok, titleText, why, m, soft) => `<div class="fb ${ok ? 'good' : soft ? 'hint' : 'bad'}" role="status"><div class="fbin"><strong>${icon(ok ? 'check' : soft ? 'flag' : 'x')}${titleText}</strong><p>${why}</p>${lawTag(m)}${api ? `<button class="fbq" data-a="report">${t('fbQ')}</button>` : ''}${btn('next', t('next'), ok ? 'green' : soft ? '' : 'red')}</div></div>`;
  function show() {
    const s = steps[i];
    if (s.k === 'learn') {
      s.ids.forEach(touch); save();
      screen(head() + `<main class="les"><h1>${t('learn')}</h1><p class="sub">${t('learnSub')}</p><div class="cards n${s.ids.length}">${s.ids.map(id => { const x = SIGN[id.slice(2)]; return `<figure>${signSvg(x.id)}<figcaption>${x.n[L()]}</figcaption></figure>`; }).join('')}</div></main><footer class="foot">${btn('next', t('next'))}</footer>`, { next, quit }, 'full');
      onKey = e => e.key === 'Enter' && e.target.tagName !== 'BUTTON' && next(); return;
    }
    if (s.k === 'play') return playStep(s);
    const guess = s.k === 'guess', q = qOf(s.id); touch(s.id);
    const tag = guess ? t('guess') : s.recall ? t('recall') : s.rev ? t('review') : '';
    let locked = false;
    const choose = v => {
      const o = v < 0 ? { ok: false } : q.opts[v]; if (locked || !o) return; locked = true; total++; $('.tmr').hidden = true;
      $$('.opt').forEach((b, k) => { b.disabled = true; b.classList.toggle('yes', q.opts[k].ok); b.classList.toggle('no', k == v && !o.ok); });
      if (q.full) $('.stage').innerHTML = q.full;
      if (!guess) mark(s.id, o.ok);
      if (o.ok) { right++; row++; snd.ok(); if (guess) { S.km++; save(); } }
      else { row = 0; snd.no(); if (!guess && (retried[s.id] = (retried[s.id] || 0) + 1) <= 2) steps.push({ ...s }); }
      app.insertAdjacentHTML('beforeend', foot(o.ok, o.ok ? t(row >= 5 ? 'ok2' : pick(R, ['ok1', 'ok3'])) : t(guess ? 'noGuess' : v < 0 ? 'slow' : 'no1'), q.why, q.m, guess));
      $('.fb .btn').focus({ preventScroll: true });
    };
    screen(head() + `<main class="les">${tag ? `<p class="tag">${tag}</p>` : ''}${qBody(q)}</main>`, { pick: choose, next, quit, report: () => F.report(q.text, s.id) }, 'full');
    onKey = e => { if (/^[1-4]$/.test(e.key)) choose(e.key - 1); };
    if (S.lvl === 2 && !guess) countdown(s.id[0] === 's' ? 12 : 25, () => locked, () => choose(-1));
  }
  function playStep(s) {
    total++;
    screen(head() + `<main class="les play"><h1 class="q">${t('who')}</h1><p class="sub">${t('tap')}</p><div class="stage scene"></div><p class="say" role="status"></p></main><footer class="foot" hidden>${btn('next', t('next'), 'green')}</footer>`, { next, quit }, 'full');
    junctionGame($('.stage'), $('.say'), gen(s.kind, S.lvl === 2 ? 4 : 3), bad => { if (!bad) { right++; S.km += 2; save(); } $('.foot').hidden = false; $('.foot .btn').focus({ preventScroll: true }); });
  }
  show();
}
// Peşəkar səviyyə: sual üçün geri sayım. Dialoq açıqdırsa, dayanır
function countdown(sec, stop, out) {
  const el = $('.tmr'); let n = sec; el.hidden = false; el.textContent = n; el.classList.remove('low');
  const id = setInterval(() => { if (!el.isConnected || stop()) return clearInterval(id); if ($('dialog[open]') || document.hidden) return; el.textContent = --n; el.classList.toggle('low', n <= 5); if (n <= 0) { clearInterval(id); out(); } }, 1000);
}
// Toxunma ilə yolayrıcı oyunu. done(səhvSayı)
function junctionGame(stage, say, sc, done) {
  stage.innerHTML = junction(sc, true); setup(stage, sc); stage.classList.toggle('noarrows', S.lvl === 2);
  let left = sc.vs.filter(v => !stopped(v, sc)), bad = 0, busy = false;
  say.textContent = '';
  $$('.veh', stage).forEach(g => g.addEventListener('click', async () => {
    if (busy) return;
    const v = sc.vs.find(x => x.id === g.dataset.v), c = check(v, left, sc);
    if (!c.ok) {
      bad++; snd.horn(); say.className = 'say bad'; say.textContent = t('w_' + c.why, { a: v.id, b: c.by });
      g.classList.remove('shake'); void g.getBoundingClientRect(); g.classList.add('shake');
      const b = c.by && $(`[data-v="${c.by}"]`, stage); if (b) { b.classList.add('hot'); setTimeout(() => b.classList.remove('hot'), 1600); }
      return;
    }
    busy = true; left = left.filter(x => x !== v); say.textContent = ''; say.className = 'say';
    await drive(stage, v); busy = false;
    if (!left.length && stage.isConnected) { snd.ok(); say.className = 'say good'; say.textContent = t(bad ? 'cleared' : 'clean'); done(bad); }
  }));
}

// ---------- dərs planı ----------
function lesson(d) {
  const day = DAYS[d - 1];
  if (day.exam) return examIntro(d);
  const signs = sh(SIGNS.filter(s => s.d === d)).map(s => 's:' + s.id), facts = FACTS.filter(f => f.d === d).map(f => 'f:' + f.id);
  const groups = []; for (let i = 0; i < signs.length; i += 4) groups.push(signs.slice(i, i + 4));
  const steps = [], fq = [...facts], per = Math.max(1, Math.ceil(fq.length / Math.max(1, groups.length)));
  const plays = Array.from({ length: day.play ? day.rounds || 1 : 0 }, () => ({ k: 'play', kind: day.play }));
  if (S.lvl) { // bilənlər: izah və təxmin yox, birbaşa sual
    const q = sh([...signs.slice(0, S.lvl === 2 ? 14 : 10), ...facts]).map(id => ({ k: 'ask', id })); if (plays.length && S.lvl === 2) plays.push({ ...plays[0] });
    q.splice(Math.ceil(q.length / 2), 0, ...plays); steps.push(...q);
  } else { if (!groups.length) fq.forEach((id, i) => { steps.push({ k: 'guess', id }); if (i % 2) { const p = plays.pop(); p && steps.push(p); } });
  groups.forEach(g => { steps.push({ k: 'learn', ids: g }, ...sh(g).slice(0, 2).map(id => ({ k: 'ask', id })), ...fq.splice(0, per).map(id => ({ k: 'guess', id }))); });
  steps.push(...plays, ...sh(facts).map(id => ({ k: 'ask', id, recall: 1 }))); }
  steps.push(...due().filter(id => !signs.includes(id) && !facts.includes(id)).slice(0, 4).map(id => ({ k: 'ask', id, rev: 1 })));
  session(steps, { onDone: r => arrive(d, r) });
}
function arrive(d, r) {
  tick(); S.done[d] = today(); S.day = Math.max(S.day, Math.min(30, d + 1)); S.km += 10; save(); snd.win();
  const D = DAYS[d - 1], n = d < 30 ? d + 1 : 0;
  screen(`<main class="arrive"><p class="lead">${t('arrived')}</p>${cityPlate(d, 'huge')}<p class="fact">${D.f[L()]}</p>
    <dl class="stats"><div><dt>${t('km')}</dt><dd>+${r.km + 10}</dd></div><div><dt>${t('streak')}</dt><dd>${streakNow()}</dd></div><div><dt>${t('day')}</dt><dd>${Object.keys(S.done).length}/30</dd></div></dl>
    <div class="dashes" aria-hidden="true">${Array.from({ length: 7 }, (_, i) => `<i class="${i < Math.min(7, streakNow()) ? 'on' : ''}"></i>`).join('')}</div>
    <p class="sub">${t('streakHint')} ${t('restHint')}</p>
    ${n ? `<p class="nextstop">${t('tomorrow', { n: DAYS[n - 1].city })}</p>` : ''}
    <div class="row">${btn('map', t('toMap'))}${n ? btn('more', t('more'), 'ghost') : ''}</div></main>`, { map: road, more: () => lesson(n) }, 'full arrivebg');
}
const reviewSession = ids => session(sh(ids.slice(0, 12)).map(id => ({ k: 'ask', id, rev: 1 })), { onDone: () => { tick(); snd.win(); home(); } });

// ---------- imtahan ----------
// Türkiyə: e-sınav formatı 50 sual, 45 dəqiqə, 35 düzgün; dayanacaq yoxlamaları qısadır (10 sual, 7 düzgün)
const mini = d => tr && d && DAYS[d - 1].exam === 'seen';
function examIntro(d) {
  const D = d && DAYS[d - 1];
  screen(`<header class="bar"><button class="x" data-a="home" aria-label="${t('back')}">${icon('x')}</button></header><main class="arrive">${d ? cityPlate(d, 'huge') : ''}<h1>${D ? D.t[L()] : t('exam')}</h1><p class="fact">${t(mini(d) ? 'examMini' : 'examSub')}</p>${btn('start', t('examStart'))}</main>`, { home, start: () => exam(d) }, 'full');
}
function exam(d) {
  const mode = d ? DAYS[d - 1].exam : 'all', seen = x => mode !== 'seen' || x.d < d;
  const kinds = mode === 'seen' ? (d < 10 ? ['main'] : d < 18 ? ['main', 'equal', 'light'] : ['main', 'equal', 'light', 'bend']) : ['mix'];
  const N = tr && !mini(d) ? 50 : 10, need = N === 50 ? 35 : tr ? 7 : 9, mins = N === 50 ? 45 : tr ? 10 : 15;
  const part = (p, n) => sh(FACTS.filter(f => p ? f.id.startsWith(p) : !/^(iy|at|ad)\./.test(f.id))).slice(0, n).map(f => qOf('f:' + f.id));
  const Q = N === 50 ? sh([...part('iy.', 12), ...part('at.', 9), ...part('ad.', 6), ...part('', 13), ...sh(SIGNS).slice(0, 8).map(s => qOf('s:' + s.id)), qScene('mix'), qScene('mix')])
    : sh([...sh(FACTS.filter(seen)).slice(0, 5).map(f => qOf('f:' + f.id)), ...sh(SIGNS.filter(seen)).slice(0, 3).map(s => qOf('s:' + s.id)), qScene(pick(R, kinds)), qScene(pick(R, kinds))]);
  const A = Array(N).fill(null), end = Date.now() + mins * 6e4; let i = 0, over = false;
  const left = () => Math.max(0, Math.ceil((end - Date.now()) / 1000)), mm = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const timer = setInterval(() => { const e = $('#clock'); if (!e || over) return clearInterval(timer); e.textContent = mm(left()); e.classList.toggle('low', left() < 60); if (!left()) result(); }, 500);
  const quit = async () => { if (await ask(t('quitQ'), t('quit'), t('stay'))) { over = true; clearInterval(timer); home(); } };
  const finish = async () => { const n = A.filter(a => a === null).length; if (!n || await ask(t('finishQ', { n }), t('finish'), t('back'))) result(); };
  function show() {
    const q = Q[i];
    screen(`<header class="bar exam"><button class="x" data-a="quit" aria-label="${t('quit')}">${icon('x')}</button><nav class="nums ${N > 10 ? 'many' : ''}">${Q.map((_, k) => `<button data-a="to" data-v="${k}" class="${k === i ? 'cur' : ''} ${A[k] !== null ? 'has' : ''}" ${k === i ? 'aria-current="true"' : ''}>${k + 1}</button>`).join('')}</nav><output id="clock">${mm(left())}</output></header><main class="les">${qBody(q, A[i])}</main><footer class="foot">${i < N - 1 ? btn('fwd', t('next')) : btn('finish', t('finish'), 'green')}</footer>`,
      { quit, finish, to: v => { i = +v; show(); }, fwd: () => { i++; show(); }, pick: v => { A[i] = +v; $$('.opt').forEach((b, k) => b.setAttribute('aria-pressed', k === +v)); $$('.nums button')[i].classList.add('has'); } }, 'full');
    if (q.scene) setup($('.stage'), q.scene);
    if (N > 10) { const c = $('.nums .cur'); c.parentNode.scrollLeft = c.offsetLeft - c.parentNode.clientWidth / 2; }
    onKey = e => { if (/^[1-4]$/.test(e.key) && Q[i].opts[e.key - 1]) actions.pick(e.key - 1); if (e.key === 'ArrowRight' && i < N - 1) { i++; show(); } if (e.key === 'ArrowLeft' && i) { i--; show(); } };
  }
  function result() {
    if (over) return; over = true; clearInterval(timer); $('dialog')?.close();
    const ok = Q.map((q, k) => A[k] !== null && q.opts[A[k]].ok), n = ok.filter(Boolean).length, pass = n >= need;
    Q.forEach((q, k) => q.id && mark(q.id, ok[k]));
    S.ex = [...S.ex, tr ? [today(), n, N] : [today(), n]].slice(-20); tick(); save();
    const clear = d && (mode !== 'final' || pass);
    if (clear) { S.done[d] = today(); S.day = Math.max(S.day, Math.min(30, d + 1)); S.km += 10; save(); }
    if (d === 30 && pass) return certificate(n, N);
    pass ? snd.win() : snd.no();
    screen(`<main class="res"><p class="lead">${t(pass ? 'pass' : 'fail')}</p><p class="big ${pass ? 'g' : 'r'}">${n}<small>/${N}</small></p><p class="sub">${pass ? '' : t('failSub')} ${d === 30 ? t('needFinal') : ''}</p>
      <div class="row">${btn('map', t('toMap'))}${btn('retry', t('retry'), 'ghost')}</div>
      ${Q.map((q, k) => ok[k] ? '' : `<article class="miss"><div class="stage ${q.scene ? 'scene' : ''}" data-q="${k}">${q.full || q.art || q.opts.find(o => o.ok).h}</div><div><h2>${q.text}</h2><p><b>${t('answer')}:</b> ${q.opts.find(o => o.ok).img || q.opts.find(o => o.ok).h}</p><p class="mine"><b>${t('yours')}:</b> ${A[k] === null ? t('none') : q.opts[A[k]].img || q.opts[A[k]].h}</p>${q.id?.[0] === 's' ? '' : `<p>${q.why}</p>`}${lawTag(q.m)}</div></article>`).join('')}</main>`,
      { map: road, retry: () => exam(d) }, 'full');
    $$('[data-q]').forEach(e => Q[e.dataset.q].scene && setup(e, Q[e.dataset.q].scene));
  }
  show();
}
function certificate(n, m) {
  snd.win();
  const txt = t('shareText', { n, m });
  screen(`<main class="arrive"><div class="cert">${logo}<h1>${t('cert')}</h1><p class="big g">${n}<small>/${m}</small></p><p>${t('certSub')}</p><dl class="stats"><div><dt>${t('km')}</dt><dd>${S.km}</dd></div><div><dt>${t('streak')}</dt><dd>${S.streak.best}</dd></div></dl></div><div class="row">${btn('share', t('share'))}${btn('home', t('home'), 'ghost')}</div></main>`,
    { home, share: async (_, b) => { try { if (navigator.share) await navigator.share({ text: txt, url: location.href }); else { await navigator.clipboard.writeText(txt + ' ' + location.href); b.textContent = t('done'); } } catch { /* istifadəçi bağladı */ } } }, 'full arrivebg');
}

// ---------- nişan yarışı ----------
function sprint() {
  let score = 0, end = Date.now() + 6e4, over = false, q, busy;
  const pool = SIGNS.filter(s => S.day > 12 || s.d <= Math.max(3, S.day)); let bag = [];
  screen(`<header class="bar"><button class="x" data-a="home2" aria-label="${t('quit')}">${icon('x')}</button><div class="lane"><i id="time"></i></div><output id="sc">0</output></header><main class="les" id="sp"></main>`, { home2: () => { over = true; play(); }, pick: v => choose(+v) }, 'full');
  const ask1 = () => { bag.length || (bag = sh(pool)); q = qOf('s:' + bag.pop().id); busy = false; $('#sp').innerHTML = qBody(q); };
  const choose = v => {
    if (busy || over || !q.opts[v]) return; busy = true; const ok = q.opts[v].ok; mark(q.id, ok);
    ok ? (score++, snd.ok()) : (end -= 3000, snd.no()); $('#sc').textContent = score;
    $$('.opt').forEach((b, k) => { b.classList.toggle('yes', q.opts[k].ok); b.classList.toggle('no', k === v && !ok); });
    setTimeout(() => !over && ask1(), ok ? 260 : 1100);
  };
  const loop = () => { if (over || !$('#time')) return; const p = (end - Date.now()) / 6e4; if (p <= 0) return fin(); $('#time').style.setProperty('--p', p); setTimeout(loop, 200); };
  const fin = () => { over = true; const best = score > S.sprint; S.sprint = Math.max(S.sprint, score); tick(); save(); best ? snd.win() : snd.ok(); screen(`<main class="arrive"><p class="lead">${t('timeUp')}</p><p class="big g">${score}</p><p class="fact">${t('best', { n: S.sprint })}</p><div class="row">${btn('re', t('retry'))}${btn('pl', t('back'), 'ghost')}</div></main>`, { re: sprint, pl: play }, 'full'); };
  onKey = e => /^[1-4]$/.test(e.key) && choose(e.key - 1);
  ask1(); loop();
}
// ---------- plaka yarışı (Türkiyə) ----------
function plates() {
  let score = 0, end = Date.now() + 6e4, over = false, ok, busy, bag = [];
  const P = TR.PLATES, num = i => String(i + 1).padStart(2, '0');
  screen(`<header class="bar"><button class="x" data-a="home2" aria-label="${t('quit')}">${icon('x')}</button><div class="lane"><i id="time"></i></div><output id="sc">0</output></header><main class="les" id="sp"></main>`, { home2: () => { over = true; play(); }, pick: v => choose(+v) }, 'full');
  const ask1 = () => {
    bag.length || (bag = sh(P.map((_, i) => i))); const i = bag.pop(), byNum = R() < .6;
    // yaxın kodlar və ya oxşar baş hərflər: təxmin asan olmasın
    const o = sh([i, ...sh(P.map((_, k) => k).filter(k => k !== i)).sort((a, b) => Math.abs(a - i) - Math.abs(b - i)).slice(0, 8).sort(() => R() - .5).slice(0, 3)]);
    ok = o.indexOf(i); busy = false;
    $('#sp').innerHTML = `<div class="stage">${byNum ? plate(num(i), '???', 'huge') : ''}</div><h1 class="q">${byNum ? t('plateQ') : t('plateN', { n: P[i] })}</h1><div class="opts">${o.map((k, j) => optHtml({ h: byNum ? P[k] : num(k) }, j)).join('')}</div>`;
  };
  const choose = v => {
    if (busy || over || !$$('.opt')[v]) return; busy = true; const good = v === ok; good ? (score++, S.km++, snd.ok()) : (end -= 3000, snd.no()); $('#sc').textContent = score;
    $$('.opt').forEach((b, k) => { b.classList.toggle('yes', k === ok); b.classList.toggle('no', k === v && !good); }); setTimeout(() => !over && ask1(), good ? 260 : 1100);
  };
  const loop = () => { if (over || !$('#time')) return; const p = (end - Date.now()) / 6e4; if (p <= 0) return fin(); $('#time').style.setProperty('--p', p); setTimeout(loop, 200); };
  const fin = () => { over = true; const best = score > S.plate; S.plate = Math.max(S.plate, score); tick(); save(); best ? snd.win() : snd.ok(); screen(`<main class="arrive"><p class="lead">${t('timeUp')}</p><p class="big g">${score}</p><p class="fact">${t('best', { n: S.plate })}</p><div class="row">${btn('re', t('retry'))}${btn('pl', t('back'), 'ghost')}</div></main>`, { re: plates, pl: play }, 'full'); };
  onKey = e => /^[1-4]$/.test(e.key) && choose(e.key - 1);
  ask1(); loop();
}
// ---------- sonsuz yolayrıcı ----------
function endless(kind = 'mix') {
  let row = 0;
  const round = () => {
    screen(`<header class="bar"><button class="x" data-a="pl" aria-label="${t('quit')}">${icon('x')}</button><output class="rowcount">${t('row', { n: row })}</output></header><main class="les play"><div class="chips">${['mix', 'equal', 'main', 'bend', 'light', 'tram', 'amb'].map(k => `<button data-a="kind" data-v="${k}" aria-pressed="${k === kind}">${t('k_' + k)}</button>`).join('')}</div><h1 class="q">${t('who')}</h1><p class="sub">${t('tap')}</p><div class="stage scene"></div><p class="say" role="status"></p></main><footer class="foot" hidden>${btn('go', t('next'), 'green')}</footer>`,
      { pl: play, go: round, kind: k => { kind = k; row = 0; round(); } }, 'full');
    junctionGame($('.stage'), $('.say'), gen(kind, S.lvl === 2 || R() < (S.lvl ? .6 : .25) ? 4 : 3), bad => {
      row = bad ? 0 : row + 1; S.row = Math.max(S.row, row); if (!bad) S.km += 2; tick(); save();
      $('.rowcount').textContent = t('row', { n: row }); $('.foot').hidden = false; $('.foot .btn').focus({ preventScroll: true });
    });
  };
  round();
}

const F = forum({ S: new Proxy({}, { get: (_, k) => S[k], set: (_, k, v) => { S[k] = v; return true; } }), save, t, screen, btn, icon, ask, home: () => home(), $ });
// ---------- səhifələr ----------
const logo = `<svg class="logo" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#C8102E"/><circle cx="50" cy="50" r="36" fill="#fff"/><text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-size="40" font-weight="700" fill="#15181C">30</text></svg>`;
const nav = () => `<nav class="tabs"><span class="brand">${logo}<b>Yol 30</b></span>${['home', 'road', 'play', 'signs', 'me'].map(k => `<button data-a="t_${k}" ${tab === k ? 'aria-current="page"' : ''}>${icon(k)}<span>${t(k)}</span></button>`).join('')}</nav>`;
const tabActs = { t_home: () => home(), t_road: () => road(), t_play: () => play(), t_signs: () => atlas(), t_me: () => me() };
const page = (name, html, acts) => { tab = name; screen(nav() + html, { ...tabActs, ...acts }, 'page ' + name); };

const STEP = 112, TOP = 96;
const px = i => 180 + Math.round(74 * Math.sin(i * 1.15 + .6)), py = i => TOP + i * STEP;
const SPR = {
  tower: '<path d="M-16 34V-24Q-16 -32 -6 -32H6Q16 -32 16 -24V34Z" fill="#C9A877"/><path d="M16 34V-8H26V34Z" fill="#B08F60"/><path d="M-16 -14H16M-16 0H16M-16 14H16" stroke="#A8875A" stroke-width="2"/>',
  sea: '<path d="M-40 -14q10 -8 20 0t20 0 20 0 20 0V24H-40Z" fill="#5BA7C9"/><path d="M-32 2q8 -6 16 0t16 0M-10 13q8 -6 16 0t16 0" stroke="#fff" stroke-width="2.500" fill="none" opacity=".8"/>',
  candy: '<path d="M-40 26Q-22 -26 -6 -12T14 -22 42 26Z" fill="#EADCCB"/><path d="M-37 19Q-10 8 39 19L42 26H-40ZM-32 6Q-8 -4 32 6L35 12Q-8 2 -35 12ZM-25 -7Q-8 -14 24 -9L28 -3Q-6 -9 -28 -1Z" fill="#C4574A"/>',
  mount: '<path d="M-42 28 -10 -30 8 2 20 -14 44 28Z" fill="#71838C"/><path d="M-10 -30 -20 -12 -12 -16 -6 -9 1 -11ZM20 -14 13 -4 20 -7 27 -3Z" fill="#fff"/>',
  fir: '<path d="M-14 -30 0 8H-28ZM-14 -14 4 22H-32Z" fill="#2F6B4C"/><rect x="-17" y="22" width="6" height="9" fill="#6B4B33"/><path d="M18 -14 30 14H6ZM18 0 33 26H3Z" fill="#3B7D5A"/><rect x="15" y="26" width="6" height="7" fill="#6B4B33"/>',
  apple: '<circle cy="-8" r="21" fill="#4F9A56"/><rect x="-3.500" y="10" width="7" height="20" fill="#6B4B33"/><circle cx="-9" cy="-12" r="3.600" fill="#D93A3A"/><circle cx="7" cy="-17" r="3.600" fill="#D93A3A"/><circle cx="9" cy="-1" r="3.600" fill="#D93A3A"/><circle cx="-5" cy="1" r="3.600" fill="#D93A3A"/>',
  dome: '<path d="M-26 30V4H26V30Z" fill="#D9C39B"/><path d="M-18 4Q-18 -20 0 -26Q18 -20 18 4Z" fill="#3F9AA0"/><path d="M0 -26V-34" stroke="#A8875A" stroke-width="3"/><path d="M-6 30V16Q0 8 6 16V30Z" fill="#7B6442"/><rect x="28" y="-18" width="8" height="48" fill="#CDB588"/><path d="M27 -18 32 -28 37 -18Z" fill="#3F9AA0"/>',
  tea: '<path d="M-38 24q9 -16 18 0q9 -16 18 0q9 -16 18 0q9 -16 18 0Z" fill="#3E8A57"/><path d="M-30 8q8 -14 16 0q8 -14 16 0q8 -14 16 0Z" fill="#57A56E"/><path d="M-20 -6q7 -12 14 0q7 -12 14 0Z" fill="#74BB87"/>',
  rock: '<path d="M-36 28 -28 -8 -8 -22 12 -14 34 4 38 28Z" fill="#B99B72"/><path d="M-14 14v-12m-5 4 5 -4 5 4m-9 13 4 -7 4 7M8 6h14m-12 0v7m10 -7v7m2 -7 3 -5" stroke="#6E5433" stroke-width="2.600" fill="none"/>',
  water: '<path d="M-44 6q22 -22 44 0t44 0V20q-22 18 -44 0t-44 0Z" fill="#67AECB"/>',
};
const SCN = ['tower', 'sea', 'candy', 'mount', 'apple', 'mount', 'sea', 'mount', 'fir', 'mount', 'dome', 'fir', 'fir', 'mount', 'water', 'dome', 'mount', 'apple', 'dome', 'dome', 'mount', 'apple', 'rock', 'water', 'fir', 'mount', 'tea', 'fir', 'rock', 'tower'];
// ---------- quraşdırma göstərişi (telefona görə) ----------
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
function installCard() {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), inapp = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Bytedance|Line\/|Snapchat/i.test(ua);
  if (installed() || (S.noInst && !inapp)) return '';
  const steps = (a, ta, b, tb) => `<ol class="steps"><li>${icon(a)}<span>${t(ta)}</span></li><li>${icon(b)}<span>${t(tb)}</span></li></ol>`;
  const card = (title, sub, body, x = true) => `<section class="inst">${icon('phone')}<div><h2>${title}</h2><p>${sub}</p>${body}</div>${x ? `<button class="x" data-a="noinst" aria-label="${t('close')}">${icon('x')}</button>` : ''}</section>`;
  if (inapp) return card(t('inappT'), t('inappS'), '', false);
  if (deferred) return card(t(/Android|Mobile/.test(ua) ? 'instT' : 'install'), t('instS'), btn('inst', t('instBtn'), 'small'));
  if (ios) return card(t('instT'), t('instS'), steps('share', 'ios1', 'plus', 'ios2') + (Object.keys(S.done).length ? '' : `<p class="warn">${t('iosWarn')}</p>`));
  if (/Android/.test(ua)) return card(t('instT'), t('instS'), steps('dots', 'and1', 'plus', 'and2'));
  return '';
}
async function doInstall() { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; tab === 'me' ? me() : home(); }

// ---------- səviyyə ----------
const levels = () => `<div class="lvls" role="group" aria-label="${t('level')}">${[0, 1, 2].map(k => `<button data-a="lvl" data-v="${k}" aria-pressed="${S.lvl === k}"><i aria-hidden="true">${'<b></b>'.repeat(k + 1)}</i>${t('lv' + k)}</button>`).join('')}</div><p class="sub lvd">${t(`lv${S.lvl}d`)}</p>`;
const setLvl = (v, draw) => { const y = scrollY; S.lvl = +v; save(); draw(); scrollTo(0, y); $(`.lvls [data-v="${v}"]`)?.focus({ preventScroll: true }); };

// ---------- ana ekran ----------
function home() {
  const l = L(), cur = S.day, D = DAYS[cur - 1], fin = S.done[30], nDone = Object.keys(S.done).length, n = Math.min(12, due().length), w = weak().length, sd = SIGNS[(today() * 37) % SIGNS.length];
  const tile = (act, sign, name, sub, off) => `<button class="tile" data-a="${act}" ${off ? 'disabled' : ''}>${signSvg(sign)}<strong>${name}</strong><span>${sub}</span></button>`;
  page('home', `<main class="wrap hm">
    <header class="top">${logo}<b>Yol 30</b><span class="days"><b>${streakNow()}</b> ${t('streak')}</span></header>
    <section class="hero"><p>${t('day')} ${cur} · ${D.city}</p><h1>${D.t[l]}</h1><p class="when">${Object.values(S.done).includes(today()) ? t('todayDone') : t('tenMin')}</p>${btn('go', fin ? t('again') : t('go'))}
      <div class="lane" role="progressbar" aria-valuemin="0" aria-valuemax="30" aria-valuenow="${nDone}" aria-label="${t('stops', { n: nDone })}"><i style="--p:${nDone / 30}"></i></div><p class="cap"><span>${t('stops', { n: nDone })}</span><span>${readiness()}% ${t('ready')}</span></p></section>
    ${S.lang === 'tr' && !tr ? `<section class="sis on">${FLAG}<div><strong>${t('sisOn')}</strong><div class="row">${btn('diff', t('diff'), 'small')}${btn('swap', t('sisBack'), 'ghost small')}</div></div></section>` : ''}
    <section class="lvbox"><h2>${t('level')}</h2>${levels()}</section>
    ${installCard()}
    <h2>${t('sections')}</h2>
    <div class="tiles">${tile('t_road', '5.5', t('lessons'), t('stops', { n: nDone }))}${tile('exam', '2.5', t('exam'), t('minutes'))}${tile('junc', '1.6.1', t('junctions'), t('endlessShort'))}${tile('spr', '4.7', t('sprint'), t('secs'))}${tr ? `<button class="tile" data-a="pls">${plate('59', '', 'mini')}<strong>${t('plates')}</strong><span>${t('secs')}</span></button>` : ''}${tile('t_signs', '2.1', t('signs'), t('count', { n: SIGNS.length }))}${tile('weak', '1.30', t('mistakes'), w ? t('topicsN', { n: w }) : t('empty0'), !w)}${tile('rev', '4.3', t('review'), n ? t('topicsN', { n }) : t('empty0'), !n)}${tr ? '' : tile('t_me', '5.16.2', t('me'), S.km + ' ' + t('km'))}</div>
    ${tr ? `<button class="sis" data-a="swap">${FLAG}<div><strong>${t('sis')}</strong><span>${t('sisSub')}</span></div></button>` : ''}
    ${api ? `<div class="fhome"><button class="sis" data-a="forum">${icon('chat')}<div><strong>${t('forum')}</strong><span>${t('forumSub')}</span></div></button><button class="sis" data-a="fb">${icon('flag')}<div><strong>${t('fb')}</strong><span>${t('n_sehv')}</span></div></button></div>` : ''}
    <h2>${t('signDay')}</h2><button class="sday" data-a="sg" data-v="${sd.id}">${signSvg(sd.id)}<strong>${sd.n[l]}</strong></button></main>`,
    { go: () => lesson(cur), forum: F.list, fb: F.feedback, swap, diff, pls: plates, exam: () => examIntro(0), junc: () => endless(), spr: sprint, weak: () => reviewSession(sh(weak())), rev: () => reviewSession(due()), sg: signCard, lvl: v => setLvl(v, home), inst: doInstall, noinst: () => { S.noInst = 1; save(); home(); } });
}
const FLAG = `<svg class="flag" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" rx="5" fill="#00B5E2"/><path d="M0 13.300H60V26.700H0Z" fill="#EF3340"/><path d="M0 26.700H60V35a5 5 0 0 1 -5 5H5a5 5 0 0 1 -5 -5Z" fill="#509E2F"/><circle cx="28.500" cy="20" r="5" fill="#fff"/><circle cx="30" cy="20" r="4.100" fill="#EF3340"/><path d="M35 16.600l.7 1.700 1.700-.7-.7 1.700 1.700.7-1.700.7.7 1.700-1.700-.7-.7 1.700-.7-1.700-1.700.7.7-1.700-1.700-.7 1.700-.7-.7-1.700 1.700.7Z" fill="#fff"/></svg>`;
// Türkiyə və Azərbaycan qaydalarının fərqi
function diff() {
  screen(`<header class="bar"><button class="x" data-a="home" aria-label="${t('back')}">${icon('x')}</button></header><main class="les diff"><h1>${t('diff')}</h1><p class="sub">${t('diffSub')}</p><dl>${TR.DIFF.map(([a, b, c]) => `<div><dt>${a}</dt><dd><small>Türkiye</small>${b}</dd><dd class="az"><small>Azerbaycan</small>${c}</dd></div>`).join('')}</dl></main><footer class="foot">${btn('quiz', t('diffGo'))}</footer>`,
    { home, quiz: () => reviewSession(TR.DIFFQ.map(id => 'f:' + id)) }, 'full');
}
// ---------- Tekirdağ: gizli rota. Yol özü çəkilir, dayanacaqlar papatya kimi açılır ----------
const daisy = (x, y, r = 1) => `<g transform="translate(${x} ${y}) scale(${r})">${Array.from({ length: 9 }, (_, i) => `<ellipse cy="-9.500" rx="4" ry="8" fill="#fff" stroke="#DDE3E6" stroke-width=".6" transform="rotate(${i * 40})"/>`).join('')}<circle r="5.600" fill="#FFC20E"/></g>`;
const daisies = `<svg class="dz" viewBox="0 0 64 40" aria-hidden="true"><path d="M14 40Q13 28 15 17M34 40Q36 30 34 24M51 40Q50 26 50 14" stroke="#4F9A56" stroke-width="2.600" fill="none"/>${daisy(15, 16, .82)}${daisy(34, 24, .64)}${daisy(50, 14, .78)}</svg>`;
// Kilid: üç çiçək. Cavab heç yerdə yazılmayıb, düzgün açar mətni deşifrə edir
const NIGHT = ['<circle r="11" fill="#8A5A00"/><path d="M0 -21V-16M0 21V16M-21 0H-16M21 0H16M-15 -15-11.500 -11.500M15 15 11.500 11.500M15 -15 11.500 -11.500M-15 15-11.500 11.500" stroke="#8A5A00" stroke-width="3" stroke-linecap="round"/>', '<path d="M7 -19A20 20 0 1 0 19 8A16 16 0 0 1 7 -19Z" fill="#8A5A00"/>', '<path d="M0 -21 6 -7 21 -6 9.500 4 13 19 0 11 -13 19 -9.500 4 -21 -6 -6 -7Z" fill="#8A5A00"/>'];
let misses = 0;
function gate() {
  const NP = [31, 12, 30], got = []; let v = 0, busy = false;
  const open = S.day >= 11 || S.lvl, stars = Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * i * 47 + i * 83) % 360}" cy="${(i * i * 29 + i * 211) % 640}" r="${.6 + i % 3 * .45}" style="--i:${i % 7}"/>`).join('');
  screen(`<svg class="gzs" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${stars}</svg><header class="bar"><button class="x" data-a="map" aria-label="${t('back')}">${icon('x')}</button></header>
    <main class="gz"><h1>${t('gzQ')}</h1><svg id="fl" viewBox="-150 -150 300 300" role="slider" tabindex="0" aria-label="${t('gzHow')}" aria-valuemin="0"></svg><div class="gzd" aria-hidden="true"><i></i><i></i><i></i></div><p class="say" role="status">${t('gzHow')}</p>${btn('seal', t('gzOk'), '', 'disabled')}${open ? btn('go', t('tkGo'), 'ghost small') : ''}</main>`, { map: road, go: () => lesson(11), seal }, 'full gzbg');
  const fl = $('#fl'), b = $('[data-a=seal]'), say = $('.gz .say');
  const paint = () => { $$('.pt', fl).forEach((p, i) => p.classList.toggle('on', i < v)); $('.ct', fl).innerHTML = v ? `<text text-anchor="middle" dominant-baseline="central" y="2" font-size="38" font-weight="700" fill="#5B3A00">${v}</text>` : NIGHT[got.length]; fl.setAttribute('aria-valuenow', v); b.disabled = !v; };
  function flower() { const n = NP[got.length], w = Math.min(19, 300 / n); v = 0; fl.setAttribute('aria-valuemax', n); fl.innerHTML = `<circle r="148" fill="transparent"/>${Array.from({ length: n }, (_, i) => `<g transform="rotate(${(i + .5) * 360 / n})"><ellipse class="pt" cy="-93" rx="${w}" ry="46"/></g>`).join('')}<circle r="40" fill="#FFC20E"/><g class="ct"></g>`; paint(); $$('.gzd i').forEach((e, i) => e.classList.toggle('on', i < got.length)); }
  async function seal() {
    if (busy || !v) return; got.push(v); snd.ok();
    if (got.length < 3) return flower();
    busy = true; b.disabled = true; $$('.gzd i').forEach(e => e.classList.add('on')); fl.classList.add('wait');
    const d = await unseal(got.join('.')); if (!fl.isConnected) return;
    if (d) { misses = 0; return tekirdag(d); }
    misses++; snd.no(); say.textContent = t('gzNo'); fl.classList.replace('wait', 'blow');
    setTimeout(() => { if (!fl.isConnected) return; fl.classList.remove('blow'); got.length = 0; busy = false; flower(); say.textContent = t('gzHow'); }, Math.min(30, 1.5 * 2 ** (misses - 1)) * 1000);
  }
  let down = false; const turn = e => { const r = fl.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; if (Math.hypot(x, y) < r.width * .12) return; const n = NP[got.length]; v = Math.floor(((Math.atan2(x, -y) * 180 / Math.PI + 360) % 360) / 360 * n) + 1; paint(); };
  fl.addEventListener('pointerdown', e => { if (busy) return; down = true; fl.setPointerCapture(e.pointerId); turn(e); });
  fl.addEventListener('pointermove', e => { if (down && !busy) turn(e); });
  ['pointerup', 'pointercancel'].forEach(k => fl.addEventListener(k, () => { down = false; }));
  fl.addEventListener('keydown', e => { const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (s && !busy) { e.preventDefault(); v = Math.max(0, Math.min(NP[got.length], v + s)); paint(); } });
  flower();
}
async function unseal(code) {
  try {
    const u = x => Uint8Array.from(atob(x), c => c.charCodeAt(0)), C = crypto.subtle, k = await C.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
    const key = await C.deriveKey({ name: 'PBKDF2', salt: u(G.s), iterations: G.n, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    return JSON.parse(new TextDecoder().decode(await C.decrypt({ name: 'AES-GCM', iv: u(G.v) }, key, u(G.d))));
  } catch { return null; }
}
function tekirdag(g) {
  const pts = [[262, 78], [214, 150], [150, 214], [196, 300], [140, 376], [84, 452]], open = S.day >= 11 || S.lvl;
  let d = `M${pts[0]}`; for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [x, y] = pts[i]; d += `C${a} ${b + 40} ${x} ${y - 40} ${x} ${y}`; }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  screen(`<header class="bar"><button class="x" data-a="map" aria-label="${t('back')}">${icon('x')}</button><span class="tktag">${g.tag}</span></header>
    <main class="tk">${cityPlate(11, 'huge')}<div class="tkmap"><svg viewBox="0 0 360 520" aria-hidden="true"><path d="M310 0C330 90 262 120 262 190S222 260 246 330 196 420 170 520H360V0Z" fill="#5BA7C9"/><path d="M322 150q8 -6 16 0t16 0M282 300q8 -6 16 0t16 0M250 440q8 -6 16 0t16 0" stroke="#fff" stroke-width="2.500" fill="none" opacity=".8"/>${[[40, 90, .9], [84, 60, .6], [60, 200, .75], [30, 300, 1], [92, 320, .6], [38, 500, .8]].map(a => daisy(...a)).join('')}<path d="${d}" class="tkw" pathLength="1"/><path d="${d}" class="tkr" pathLength="1"/>
      ${pts.map(([x, y], i) => `<g class="tkd" style="--i:${i}">${daisy(x, y, i === 5 ? 1.5 : 1.15)}</g>`).join('')}
      ${still ? '' : `<g><animateMotion dur="5s" fill="freeze" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines=".4 0 .5 1" path="${d}" rotate="auto"/><g transform="rotate(90) scale(.62)"><rect x="-13" y="-23" width="26" height="46" rx="8" fill="#C8102E" stroke="#fff" stroke-width="2"/><path d="M-9 -9Q0 -13 9 -9L8 -2H-8ZM-8 11H8L9 16Q0 18 -9 16Z" fill="#17212B"/></g></g>`}</svg>
      ${g.r.map(([n], i) => `<span class="tkl ${i % 5 === 0 || i === 1 ? 'a' : ''}" style="--i:${i};--x:${pts[i][0] / 3.6}%;--y:${pts[i][1] / 5.2}%">${n}</span>`).join('')}</div>
      <ol class="tko">${g.r.map(([n, x], i) => `<li style="--i:${i}"><b>${n}</b> ${x}</li>`).join('')}</ol>
      <p class="tkm">${daisies}<strong>${g.msg}</strong></p>
      <div class="row">${open ? btn('go', t('tkGo')) : ''}${btn('map', t('toMap'), open ? 'ghost' : '')}</div></main>`, { map: road, go: () => lesson(11) }, 'full tkbg');
  const m = $('.tk svg animateMotion'); m?.beginElement?.(); snd.win();
}
function road() {
  const H = py(29) + 110, cur = S.day, l = L();
  let d = `M${px(0)} ${py(0)}`; for (let i = 1; i < 30; i++) d += `C${px(i - 1)} ${py(i - 1) + 56} ${px(i)} ${py(i) - 56} ${px(i)} ${py(i)}`;
  const dd = d.split('C').slice(0, cur).join('C');
  const D = DAYS[cur - 1], n = Math.min(12, due().length), fin = S.done[30];
  const svgm = `<svg class="map" viewBox="0 0 360 ${H}" aria-hidden="true"><path d="${d}" class="edge"/><path d="${d}" class="asph"/><path d="${d}" class="mid"/><path d="${dd}" class="mid on"/>${DAYS.map((_, i) => { const left = px(i) >= 180, x = left ? 318 : 42; return `<g transform="translate(${x} ${py(i) + (i % 2 ? -6 : 8)}) scale(.82)">${SPR[DAYS[i].scn || SCN[i]]}</g>`; }).join('')}<g transform="translate(${px(cur - 1)} ${py(cur - 1) - 34}) rotate(180)" class="mycar"><rect x="-13" y="-23" width="26" height="46" rx="8" fill="#C8102E" stroke="#fff" stroke-width="2"/><path d="M-9 -9Q0 -13 9 -9L8 -2H-8ZM-8 11H8L9 16Q0 18 -9 16Z" fill="#17212B"/></g></svg>`;
  page('road', `<main class="roadwrap"><div class="mapbox" style="--h:${H}">${svgm}${DAYS.map((x, i) => {
    const k = i + 1, st = S.done[k] ? 'done' : k === cur ? 'cur' : k < cur || S.lvl ? 'open' : 'far', side = px(i) >= 180 ? 'l' : 'r';
    return `<button class="stop ${st} ${side} ${tr && k === 11 ? 'pap' : ''}" data-a="stop" data-v="${k}" style="--x:${px(i) / 3.6}%;--y:${py(i) / H * 100}%" aria-label="${t('day')} ${k}, ${x.city}: ${x.t[l]}"><span class="dot">${S.done[k] ? icon('check') : k}</span><span class="lbl">${cityPlate(k)}${tr && k === 11 ? daisies : ''}<small>${x.t[l]}</small></span></button>`;
  }).join('')}</div></main>
  <aside class="today"><div class="strip"><span><b>${streakNow()}</b> ${t('streak')}</span><span><b>${S.km}</b> ${t('km')}</span><span><b>${readiness()}%</b> ${t('ready')}</span></div>
    <div class="now"><div><p>${t('day')} ${cur} · ${D.city}</p><h1>${D.t[l]}</h1></div>${btn('go', fin ? t('again') : t('go'))}</div>
    ${n ? `<button class="rev" data-a="rev">${icon('again')}<span>${t('reviewSub', { n })}</span></button>` : ''}</aside>`,
    { go: () => lesson(cur), rev: () => reviewSession(due()), stop: (v, b) => { if (tr && v === '11') return gate(); if (+v <= cur || S.lvl) return lesson(+v); $('.toast')?.remove(); b.insertAdjacentHTML('beforeend', `<span class="toast" role="status">${t('locked', { n: cur })}</span>`); setTimeout(() => $('.toast')?.remove(), 1800); } });
  const c = $('.stop.cur') || $('.stop.done:last-of-type'); if (c && cur > 1) c.scrollIntoView({ block: 'center' });
}
function play() {
  const w = weak().length, n = Math.min(12, due().length), l = L();
  page('play', `<main class="wrap"><h1>${t('play')}</h1>
    <div class="modes"><button class="mode exam" data-a="exam"><span class="mi">${icon('clock')}</span><strong>${t('exam')}</strong><span>${t('examSub')}</span></button>
    <button class="mode junc" data-a="junc"><span class="mi">${icon('play')}</span><strong>${t('junctions')}</strong><span>${t('junctionsSub')}</span><em>${S.row ? t('best', { n: S.row }) : ''}</em></button>
    <button class="mode spr" data-a="spr"><span class="mi">${icon('signs')}</span><strong>${t('sprint')}</strong><span>${t('sprintSub')}</span><em>${S.sprint ? t('best', { n: S.sprint }) : ''}</em></button>${tr ? `<button class="mode pls" data-a="pls">${plate('34', '', 'mini')}<strong>${t('plates')}</strong><span>${t('platesSub')}</span><em>${S.plate ? t('best', { n: S.plate }) : ''}</em></button>` : ''}</div>
    <div class="lines"><button data-a="weak" ${w ? '' : 'disabled'}><strong>${t('mistakes')}</strong><span>${w ? t('mistakesSub', { n: w }) : t('mistakesNone')}</span></button>
    <button data-a="rev" ${n ? '' : 'disabled'}><strong>${t('review')}</strong><span>${n ? t('reviewSub', { n }) : t('reviewNone')}</span></button></div>
    <h2>${t('topics')}</h2><ol class="topics">${DAYS.map((d, i) => d.exam ? '' : `<li><button data-a="topic" data-v="${i + 1}"><span class="dot">${i + 1}</span>${d.t[l]}</button></li>`).join('')}</ol></main>`,
    { exam: () => examIntro(0), junc: () => endless(), spr: sprint, pls: plates, weak: () => reviewSession(sh(weak())), rev: () => reviewSession(due()),
      topic: v => reviewSession(sh([...SIGNS.filter(s => s.d == v).map(s => 's:' + s.id), ...FACTS.filter(f => f.d == v).map(f => 'f:' + f.id)])) });
}
function signCard(v) {
  const l = L(), code = s => tr || s.g === 't' ? '' : s.id.replace('x', ''); const s = SIGN[v], fs = FACTS.filter(f => f.art.split(' ').includes('s:' + v)), dg = document.createElement('dialog'); dg.className = 'sgd'; dg.innerHTML = `${signSvg(v)}<h2>${s.n[l]}</h2>${code(s) ? `<p class="code">${code(s)}</p>` : ''}${fs.map(f => `<p>${f.r[l]}</p>`).join('')}<button class="btn">${t('close')}</button>`; dg.addEventListener('click', e => (e.target === dg || e.target.closest('.btn')) && dg.close()); dg.addEventListener('close', () => dg.remove()); document.body.append(dg); dg.showModal();
}
function atlas() {
  const l = L(), gs = ['1', '2', '3', '4', '5', '6', '7', 'x', 't'], code = s => tr || s.g === 't' ? '' : s.id.replace('x', '');
  page('signs', `<main class="wrap"><h1>${t('signs')}</h1><input type="search" class="find" placeholder="${t('search')}" aria-label="${t('search')}"><p class="empty" hidden>${t('noSign')}</p>${gs.map(g => !SIGNS.some(s => s.g === g) ? '' : `<section><h2>${t('g' + g)}</h2><div class="atlas">${SIGNS.filter(s => s.g === g).map(s => `<button data-a="sg" data-v="${s.id}" data-n="${(code(s) + ' ' + s.n[l]).toLocaleLowerCase(S.lang).replace(/"/g, '')}">${signSvg(s.id)}<span>${s.n[l].replace(/(железно)(дорож)/i, '$1\u00AD$2')}</span></button>`).join('')}</div></section>`).join('')}${tr ? `<section><h2>${t('plateList')}</h2><div class="plates">${TR.PLATES.map((c, i) => `<span data-n="${String(i + 1).padStart(2, '0')} ${c.toLocaleLowerCase('tr')}"><b>${String(i + 1).padStart(2, '0')}</b>${c}</span>`).join('')}</div></section>` : ''}</main>`,
    { sg: signCard });
  $('.find').addEventListener('input', e => { const v = e.target.value.trim().toLocaleLowerCase(S.lang); let any = 0; $$('main [data-n]').forEach(b => { b.hidden = !b.dataset.n.includes(v); any += !b.hidden; }); $$('main section').forEach(s => s.hidden = !$$('[data-n]:not([hidden])', s).length); $('.empty').hidden = !!any; });
}
let deferred = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; if ($('.page.me')) me(); else if ($('.page.home')) home(); });
function me() {
  const inst = installed(), r = readiness();
  page('me', `<main class="wrap"><h1>${t('me')}</h1>
    <section class="gauge"><div class="lane big"><i style="--p:${r / 100}"></i></div><p><b>${r}%</b> ${t('ready')}</p></section>
    <dl class="stats"><div><dt>${t('streak')}</dt><dd>${streakNow()}</dd></div><div><dt>${t('km')}</dt><dd>${S.km}</dd></div><div><dt>${t('day')}</dt><dd>${Object.keys(S.done).length}/30</dd></div></dl>
    <h2>${t('exams')}</h2>${S.ex.length ? `<ul class="exs">${S.ex.slice(-10).map(x => `<li class="${x[1] / (x[2] || 10) >= (x[2] ? .7 : .9) ? 'g' : 'r'}">${x[1]}<small>/${x[2] || 10}</small></li>`).join('')}</ul>` : `<p class="sub">${t('examsNone')}</p>`}
    <h2>${t('level')}</h2>${levels()}
    <h2>${t('language')}</h2><div class="chips wrapc">${LANGS.map(([k, n]) => `<button data-a="lang" data-v="${k}" aria-pressed="${S.lang === k}">${n}</button>`).join('')}</div>
    <div class="set"><label for="snd">${t('sound')}</label><input id="snd" type="checkbox" class="sw" ${S.snd ? 'checked' : ''}></div>
    <div class="set"><label for="tm">${t('remind')}</label><span class="row"><input id="tm" type="time" value="${S.remind}">${btn('ics', t('remindBtn'), 'ghost small')}</span></div>
    ${inst ? '' : `<h2>${t('install')}</h2>${deferred ? btn('inst', t('install')) : `<p class="sub">${t('installIos')}</p><p class="sub">${t('installAny')}</p>`}`}
    <h2>${t('about')}</h2><p class="sub">${t('aboutText')}</p>${btn('reset', t('reset'), 'ghost danger small')}</main>`,
    { lang: v => { S.lang = v; save(); land(); me(); }, lvl: v => setLvl(v, me), ics: calendar,
      inst: doInstall,
      reset: async () => { if (await ask(t('resetQ'), t('reset'), t('back'))) { S = { ...fresh(), lang: S.lang, fk: S.fk, fn: S.fn }; save(); home(); } } });
  $('#snd').addEventListener('change', e => { S.snd = e.target.checked; save(); snd.ok(); });
  $('#tm').addEventListener('change', e => { if (e.target.value) { S.remind = e.target.value; save(); } });
}
// Serversiz xatırlatma: 30 günlük təqvim hadisəsi (telefonun öz təqvimi xəbər verir)
function calendar() {
  const now = new Date(), [h, m] = S.remind.split(':'), p = n => String(n).padStart(2, '0');
  const st = `${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}T${h}${m}00`;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Yol30//AZ', 'BEGIN:VEVENT', `UID:yol30-${Date.now()}@yol30`, `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART:${st}`, 'DURATION:PT10M', 'RRULE:FREQ=DAILY;COUNT=30', `SUMMARY:${t('remindText')}`, `DESCRIPTION:${location.href.split('#')[0]}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${t('remindText')}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'yol30.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function welcome() {
  const g = (navigator.languages || []).map(x => x.slice(0, 2)).find(x => LANGS.some(l => l[0] === x)) || 'az';
  const draw = () => {
    screen(`<main class="hello"><div class="sky">${['1.25', '2.1', '3.24', '5.16.2', '4.3'].map(id => signSvg(id)).join('')}</div>${logo}<h1>Yol 30</h1><p class="lead">${t('welcome')}</p><p class="sub">${t('welcome2')}</p><div class="chips wrapc" role="group" aria-label="${t('pickLang')}">${LANGS.map(([k, n]) => `<button data-a="lang" data-v="${k}" aria-pressed="${S.lang === k}">${n}</button>`).join('')}</div>${btn('go', t('go'))}</main>`,
      { lang: v => { S.lang = v; land(); draw(); }, go: () => { save(); navigator.storage?.persist?.(); home(); } }, 'full');
  };
  S.lang = g; land(); draw();
}
// Telefonun "geri" düyməsi tətbiqi bağlamasın: dərsdən çıxır, sonra ana ekrana qayıdır
history.pushState(null, '');
addEventListener('popstate', () => {
  const d = $('dialog[open]'), x = $('.bar .x');
  if (d) d.close(); else if (x) x.click(); else if (S.lang && !$('.page.home') && !$('.hello')) home(); else return history.back();
  history.pushState(null, '');
});
S.lang ? home() : welcome();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { /* oflayn rejim yoxdur, sayt işləyir */ });
