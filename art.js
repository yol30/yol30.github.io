// Səhnə rəsmləri: svetofor, nizamlayıcı, yolayrıcı, kiçik yol sxemləri.
import { signSvg, SIGN } from './signs.js';
import { pathOf } from './engine.js';
const Rr = '#C8102E', Bb = '#0B57A4', Yy = '#FFC20E', Kk = '#15181C', As = '#3A3F45';
export const COL = ['#E23B3B', '#2F7FE0', '#F5B301', '#19A36B'];

// Üstdən görünən NV-lər, burnu yuxarı, mərkəz 0,0
export const topCar = (c, turn = '') => `<rect x="-12" y="-22" width="24" height="44" rx="7" fill="${c}" stroke="#0004"/><path d="M-9 -9Q0 -13 9 -9L8 -2H-8Z" fill="#17212B"/><path d="M-8 11H8L9 16Q0 18 -9 16Z" fill="#17212B"/><rect x="-10" y="-22" width="6" height="3" rx="1.5" fill="#FFF6C9"/><rect x="4" y="-22" width="6" height="3" rx="1.5" fill="#FFF6C9"/><rect x="-10" y="19.500" width="6" height="2.500" fill="#8E0B1E"/><rect x="4" y="19.500" width="6" height="2.500" fill="#8E0B1E"/>`
  + (turn === 'L' || turn === 'R' ? `<g class="blink" fill="#FF9D00"><circle cx="${turn === 'L' ? -12 : 12}" cy="-19" r="3.4"/><circle cx="${turn === 'L' ? -12 : 12}" cy="19" r="3.4"/></g>` : '');
export const topAmb = turn => topCar('#fff', turn) + `<path d="M-11 -4V17M11 -4V17" stroke="${Rr}" stroke-width="3"/><path d="M-2 12H2V15H5V19H2V22H-2V19H-5V15H-2Z" fill="${Rr}"/><rect x="-15" y="-13" width="30" height="8" rx="3" fill="#15181C"/><rect class="blink" x="-14" y="-12" width="13" height="6" rx="2" fill="#3B8BFF"/><rect class="blink alt" x="1" y="-12" width="13" height="6" rx="2" fill="#FF3347"/>`;
export const topTram = () => `<rect x="-13" y="-34" width="26" height="68" rx="6" fill="#fff" stroke="#0004"/><rect x="-13" y="-34" width="26" height="14" rx="6" fill="${Rr}"/><rect x="-13" y="20" width="26" height="14" rx="6" fill="${Rr}"/><rect x="-9" y="-30" width="18" height="6" rx="2" fill="#17212B"/><path d="M-7 -8 0 -14 7 -8 0 -2Z" fill="none" stroke="#6B747C" stroke-width="2"/>`;

const place = (x, y, c, a = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${c}</g>`;
const sign = (id, x, y, s) => `<g transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 100})">${SIGN[id].svg}</g>`;
const svg = (w, h, c, cls = 'art') => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${c}</svg>`;
const arrow = (d, c = '#fff', w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="1 11" marker-end="url(#ah)"/>`;
const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#fff"/></marker></defs>`;
const road = (inner, lanes = 2) => {
  const h = lanes * 46, y = 90 - h / 2;
  let l = '';
  for (let i = 1; i < lanes; i++) l += `<path d="M0 ${y + i * 46}H320" stroke="#fff" stroke-width="3" stroke-dasharray="22 18"/>`;
  return svg(320, 180, defs + `<rect width="320" height="180" rx="14" fill="var(--grass)"/><rect y="${y}" width="320" height="${h}" fill="${As}"/><path d="M0 ${y + 3}H320M0 ${y + h - 3}H320" stroke="#fff" stroke-width="2"/>${l}${inner}`);
};

const lamp = (cy, c, on, blink, ar) => `<circle cx="50" cy="${cy}" r="20" fill="${on ? c : '#2B3036'}" class="${on && blink ? 'blink' : ''}"/>` + (ar ? `<g transform="translate(50 ${cy}) rotate(${ar})"><path d="M0 -13 11 1H4V12H-4V1H-11Z" fill="#12161A"/></g>` : '');
function light(k) {
  if (k === 'rr') return svg(220, 180, `<rect x="30" y="50" width="160" height="80" rx="16" fill="#15181C"/><circle class="blink" cx="72" cy="90" r="25" fill="${Rr}"/><circle class="blink alt" cx="148" cy="90" r="25" fill="${Rr}"/>`);
  const r = /r/.test(k), y = /y/.test(k), g = /^g/.test(k), b = k === 'yb' || k === 'gb';
  const side = k === 'ra' ? 1 : k === 'la' ? -1 : 0;
  return svg(220, 180, `<g transform="translate(60 6) scale(1.0)"><rect x="24" y="0" width="52" height="150" rx="14" fill="#15181C"/>${lamp(27, '#E3172E', r || k === 'la', k === 'rb')}${lamp(75, Yy, y, b)}${lamp(123, '#22B45A', g, b)}`
    + (side ? `<rect x="${side > 0 ? 76 : -28}" y="98" width="52" height="52" rx="14" fill="#15181C"/><g transform="translate(${side * 52} 0)">${lamp(123, '#22B45A', 1, 0, side * 90)}</g>` : '') + `<rect x="46" y="150" width="8" height="26" fill="#6B747C"/></g>`);
}
function cop(k) {
  const V = '#D7F205', skin = '#E8B48C', nav = '#16233B';
  const legs = `<path d="M-9 34 -10 76M9 34 10 76" stroke="${nav}" stroke-width="15" stroke-linecap="round"/><path d="M-14 82H-4M4 82H14" stroke="#0B0E12" stroke-width="7" stroke-linecap="round"/>`;
  const body = `<path d="M-20 -14Q0 -22 20 -14L17 38H-17Z" fill="${V}"/><path d="M-18.500 8H18.500M-17.500 22H17.500" stroke="#C9D0D6" stroke-width="5"/>`;
  const face = k !== 'back';
  const headF = `<circle cy="-34" r="12" fill="${face ? skin : '#3B2A20'}"/><path d="M-14 -38Q0 -56 14 -38Z" fill="${nav}"/>` + (face ? `<path d="M-13 -38Q0 -32 13 -38" stroke="#0B0E12" stroke-width="3" fill="none"/><circle cx="-4" cy="-32" r="1.500" fill="#222"/><circle cx="4" cy="-32" r="1.500" fill="#222"/>` : '');
  const sl = (d) => `<path d="${d}" stroke="${nav}" stroke-width="10" stroke-linecap="round" fill="none"/>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="${skin}"/>`;
  const bat = d => `<path d="${d}" stroke="${Rr}" stroke-width="5" stroke-linecap="round"/>`;
  let c;
  if (k === 'side') c = `<path d="M0 34V76" stroke="${nav}" stroke-width="17" stroke-linecap="round"/><path d="M-4 82H10" stroke="#0B0E12" stroke-width="7" stroke-linecap="round"/><path d="M-11 -14Q0 -20 11 -14L10 38H-10Z" fill="${V}"/><path d="M-11 8H11M-10 22H10" stroke="#C9D0D6" stroke-width="5"/><circle cy="-34" r="12" fill="${skin}"/><path d="M-12 -38Q0 -56 12 -38L20 -36 12 -34H-12Z" fill="${nav}"/>${sl('M0 -8 V26')}${hand(0, 31)}`;
  else if (k === 'up') c = legs + sl('M17 -8 21 26') + hand(21, 31) + body + sl('M-17 -9 -21 -46') + hand(-21, -51) + bat('M-21 -54V-78') + headF;
  else if (k === 'left') c = legs + sl('M17 -8 21 26') + hand(21, 31) + body + headF + `<path d="M-16 -8 -14 6" stroke="${nav}" stroke-width="13" stroke-linecap="round"/><circle cx="-13" cy="10" r="8" fill="${skin}"/><circle cx="-13" cy="10" r="4.600" fill="${Rr}"/><circle cx="-13" cy="10" r="13" fill="none" stroke="${Rr}" stroke-width="2" stroke-dasharray="4 4"/>`;
  else c = legs + body + sl('M-17 -8H-52') + sl('M17 -8H52') + hand(-57, -8) + hand(57, -8) + bat('M-61 -8H-84') + headF;
  return svg(220, 200, `<ellipse cx="110" cy="188" rx="52" ry="7" fill="#0002"/><g transform="translate(110 101)">${c}</g>`);
}
const G = {
  lane: () => road(place(90, 67, topCar(COL[0]), 90) + place(90, 113, topCar(COL[1], 'L'), 90) + arrow('M125 113C170 113 180 67 235 67') + arrow('M125 67H165'), 2),
  yard: () => road(`<rect x="130" y="136" width="60" height="44" fill="${As}"/>` + place(60, 67 + 46, topCar(COL[1]), 90) + arrow('M95 113H290') + place(160, 158, topCar(COL[0], 'R'), 0), 2),
  right: () => road(place(110, 113, topCar(COL[1]), 90) + arrow('M145 113H280'), 2),
  three: () => road(place(70, 136, topCar(COL[2]), 90) + place(60, 90, '', 90) + place(250, 44, topCar(COL[0]), -90) + place(150, 136, topCar(COL[1], 'L'), 90) + arrow('M182 130C205 120 215 90 250 90'), 3),
  gap: () => road(place(60, 113, topCar(COL[1]), 90) + place(230, 113, topCar(COL[0]), 90) + `<path d="M88 140H202M88 134V146M202 134V146" stroke="${Yy}" stroke-width="4"/>` + place(60, 67, topCar(COL[2]), 90), 2),
  over: () => road(place(165, 113, topCar(COL[2]), 90) + place(60, 113, topCar(COL[1], 'L'), 90) + arrow('M94 106C120 67 130 67 160 67H200C235 67 235 113 285 113'), 2),
  double: () => road(place(230, 113, topCar(COL[2]), 90) + place(190, 67, topCar(COL[1], 'L'), 90) + place(60, 113, topCar(COL[0], 'L'), 90) + `<path d="M95 100 130 72" stroke="${Rr}" stroke-width="5" stroke-dasharray="1 10" stroke-linecap="round"/><path d="M130 58 146 74M146 58 130 74" stroke="${Rr}" stroke-width="6" stroke-linecap="round"/>`, 2),
  block: () => road(place(180, 113, topCar('#9AA3AB'), 90) + `<g class="blink" fill="#FF9D00"><circle cx="160" cy="102" r="4"/><circle cx="160" cy="124" r="4"/></g>` + place(60, 113, topCar(COL[0]), 90) + place(270, 67, topCar(COL[1]), -90) + arrow('M236 67H130'), 2),
  gate: () => svg(320, 180, `<rect width="320" height="180" rx="14" fill="#C9B79C"/><rect y="118" width="320" height="62" fill="${As}"/><rect y="108" width="320" height="10" fill="#A9AFB4"/><rect x="100" y="28" width="120" height="80" fill="#4C5B66"/><path d="M160 28V108M100 48H220M100 68H220M100 88H220" stroke="#2B363E" stroke-width="3"/>` + place(160, 146, topCar(COL[0]), 90)),
  signal: () => road(place(110, 113, topCar(COL[0], 'L'), 90, 1.5), 2),
  glare: () => svg(320, 180, `<rect width="320" height="180" rx="14" fill="#0B1016"/><path d="M130 180 156 84H164L190 180Z" fill="#20272E"/><g fill="#FFF3C4"><circle cx="128" cy="86" r="34" opacity=".18"/><circle cx="192" cy="86" r="34" opacity=".18"/><circle cx="128" cy="86" r="20" opacity=".45"/><circle cx="192" cy="86" r="20" opacity=".45"/><circle cx="128" cy="86" r="10" fill="#fff"/><circle cx="192" cy="86" r="10" fill="#fff"/></g>`),
  phone: () => svg(220, 180, `<rect x="72" y="18" width="76" height="144" rx="14" fill="${Kk}"/><rect x="79" y="32" width="62" height="112" rx="4" fill="#DDE7EE"/><path d="M50 40 170 140" stroke="${Rr}" stroke-width="14" stroke-linecap="round"/>`),
  belt: () => svg(220, 180, `<rect x="70" y="60" width="80" height="112" rx="22" fill="#4C5B66"/><rect x="84" y="18" width="52" height="38" rx="14" fill="#4C5B66"/><circle cx="110" cy="58" r="20" fill="#E8B48C"/><path d="M72 160Q72 86 110 86T148 160Z" fill="${Bb}"/><path d="M80 98 138 156" stroke="${Kk}" stroke-width="10"/><path d="M76 156H144" stroke="${Kk}" stroke-width="10"/><rect x="128" y="146" width="18" height="18" rx="4" fill="${Rr}"/>`),
  tourniquet: () => svg(320, 180, `<path d="M20 70H220Q240 70 262 78L300 84Q306 92 300 98L262 104Q240 112 220 112H20Z" fill="#E8B48C"/><path d="M185 82Q200 74 206 90T190 106Q178 98 185 82Z" fill="${Rr}"/><path d="M196 108Q202 128 196 134T190 126Z" fill="${Rr}"/><rect x="110" y="62" width="20" height="58" rx="5" fill="${Kk}"/><path d="M96 48H144" stroke="#6B747C" stroke-width="8" stroke-linecap="round"/><path d="M120 48V62" stroke="#6B747C" stroke-width="5"/><path d="M36 150H92" stroke="${Bb}" stroke-width="5"/><path d="M36 142V158L22 150Z" fill="${Bb}"/><path d="M112 144q6 -8 12 0q6 -8 12 0q0 9 -12 17q-12 -8 -12 -17z" transform="translate(-6 -2)" fill="${Rr}"/>`),
};
const dim = a => {
  const [t, id] = a.split('|');
  return svg(320, 180, `<rect width="320" height="180" rx="14" fill="var(--grass)"/><rect y="96" width="320" height="60" fill="${As}"/><path d="M0 126H320" stroke="#fff" stroke-width="3" stroke-dasharray="20 16"/>` + place(52, 141, topCar(COL[1]), 90, .62)
    + `<path d="M74 141H246M74 133V149M246 133V149" stroke="${Yy}" stroke-width="4"/><rect x="104" y="28" width="112" height="44" rx="8" fill="var(--paper)"/><text x="160" y="51" text-anchor="middle" dominant-baseline="central" font-size="${t.length > 6 ? 20 : 27}" font-weight="700" fill="var(--ink)">${t}</text><path d="M160 72V132" stroke="${Yy}" stroke-width="2" stroke-dasharray="4 4"/>`
    + (id ? `<path d="M262 60V100" stroke="#6B747C" stroke-width="5"/>` + sign(id, 262, 44, 62) : place(268, 141, topCar(COL[0]), 90, .62)));
};
const num = n => `<svg class="sign" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="${Rr}"/><circle cx="50" cy="50" r="37" fill="#fff"/><text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-size="${n.length > 2 ? 32 : 40}" font-weight="700" fill="${Kk}">${n}</text></svg>`;
// hide: sualda rəqəmi gizlət ki, şəkil cavabı deməsin
export function art(a, hide) {
  if (hide) a = a.replace(/^t:.*/, 't:?').replace(/^d:[^|]*/, 'd:?').replace(/n:\d+/, 'n:?');
  if (a.startsWith('t:')) return `<div class="plate-art">${a.slice(2)}</div>`;
  if (a.startsWith('d:')) return dim(a.slice(2));
  return a.split(' ').map(p => { const [k, v] = [p[0], p.slice(2)]; return k === 's' ? signSvg(v) : k === 'n' ? num(v) : k === 'l' ? light(v) : k === 'c' ? cop(v) : G[v](); }).join('');
}

// ---------- yolayrıcı ----------
const rotP = (x, y, k) => { for (let i = 0; i < k; i++) [x, y] = [y, 320 - x]; return [x, y]; };
export const START = v => v.type === 'tram' ? 88 : 98;
export function junction(sc, play = false) {
  let s = `<rect width="320" height="320" fill="var(--grass)"/>`;
  [[20, 24], [66, 26], [284, 30], [30, 290], [80, 296], [292, 286], [296, 236]].forEach(([x, y], i) => s += `<circle cx="${x}" cy="${y}" r="${11 + i % 3 * 2}" fill="var(--tree)"/><circle cx="${x - 3}" cy="${y - 3}" r="${5 + i % 2}" fill="#fff2"/>`);
  s += `<path d="M112 0V96Q112 112 96 112H0V208H96Q112 208 112 224V320H208V224Q208 208 224 208H320V112H224Q208 112 208 96V0Z" fill="${As}"/>`;
  for (let k = 0; k < 4; k++) s += `<g transform="rotate(${-90 * k} 160 160)"><path d="M160 320V216" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>${sc.green != null ? '<path d="M162 212H206" stroke="#fff" stroke-width="5"/>' : sc.main && !sc.main.includes(k) ? '<path d="M164 216l4 -8 4 8zM174 216l4 -8 4 8zM184 216l4 -8 4 8zM194 216l4 -8 4 8z" fill="#fff"/>' : ''}</g>`;
  for (const v of sc.vs) if (v.type === 'tram') s += `<g transform="rotate(${-90 * v.from} 160 160)" stroke="#AEB6BD" stroke-width="2.4"><path d="M177 -5V325M191 -5V325"/></g>`;
  for (let k = 0; k < 4; k++) {
    const [x, y] = rotP(230, 246, k), dy = y < 160 ? -27 : 27;
    if (sc.green != null) {
      const g = k % 2 === sc.green;
      s += `<g transform="translate(${x} ${y})"><rect x="-10" y="-25" width="20" height="50" rx="6" fill="#15181C"/><circle cy="-15" r="6.500" fill="${g ? '#3A2226' : '#FF2E44'}"/><circle r="6.500" fill="#39331F"/><circle cy="15" r="6.500" fill="${g ? '#2EE07A' : '#1D3326'}"/></g>`;
      if (sc.main) s += sign(sc.main.includes(k) ? '2.1' : '2.4', x + (x < 160 ? -28 : 28), y, 24);
    } else if (sc.main) {
      s += sign(sc.main.includes(k) ? '2.1' : '2.4', x, y, 32);
      if (sc.main[1] - sc.main[0] !== 2) { // baş yol dönür: 7.13 lövhəciyi, sürücünün baxışından
        const arm = m => { const r = (m - k + 4) % 4; return ['M50 50V86', 'M50 50H86', 'M50 50V14', 'M50 50H14'][r]; };
        s += `<g transform="translate(${x - 13} ${y + dy - 13}) scale(.26)"><rect x="3" y="3" width="94" height="94" rx="8" fill="#fff" stroke="${Kk}" stroke-width="6"/>${[0, 1, 2, 3].map(m => `<path d="${arm(m)}" stroke="${Kk}" stroke-width="${sc.main.includes(m) ? 20 : 6}"/>`).join('')}</g>`;
      }
    }
  }
  s += defs.replace('id="ah"', 'id="aj"');
  for (const v of sc.vs) s += `<path id="p${v.id}" class="way" d="${pathOf(v)}" pathLength="100" marker-end="none"/>`;
  sc.vs.forEach((v, i) => {
    const body = v.type === 'amb' ? topAmb(v.turn) : v.type === 'tram' ? topTram() : topCar(COL[i], v.turn);
    s += `<g class="veh" data-v="${v.id}" ${play ? `role="button" tabindex="0" aria-label="${v.id}"` : ''}><rect x="-26" y="-36" width="52" height="72" fill="transparent"/>${body}<g class="tag"><circle cy="4" r="9.500" fill="#fff" stroke="${Kk}" stroke-width="2"/><text y="5" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="700" fill="${Kk}">${v.id}</text></g></g>`;
  });
  return `<svg class="junction" viewBox="0 0 320 320" ${play ? '' : 'aria-hidden="true"'}>${s}</svg>`;
}
// Maşınları başlanğıc yerinə qoyur və gediş oxlarını çəkir (svg artıq DOM-dadır)
export function setup(root, sc) {
  for (const v of sc.vs) {
    const p = root.querySelector('#p' + v.id), g = root.querySelector(`[data-v="${v.id}"]`), L = p.getTotalLength();
    p.removeAttribute('pathLength');
    move(p, g, START(v));
    const a = START(v) + (v.type === 'tram' ? 40 : 28), b = v.turn === 'S' ? 232 : v.turn === 'R' ? 190 : 262, pts = [];
    for (let d = a; d <= Math.min(b, L); d += 5) { const q = p.getPointAtLength(d); pts.push(`${q.x.toFixed(1)} ${q.y.toFixed(1)}`); }
    const w = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    w.setAttribute('d', 'M' + pts.join('L')); w.setAttribute('class', 'intent'); w.setAttribute('marker-end', 'url(#aj)'); w.dataset.w = v.id;
    p.after(w);
  }
}
function move(p, g, d) {
  const a = p.getPointAtLength(Math.max(0, d - 2)), b = p.getPointAtLength(d + 2), c = p.getPointAtLength(d);
  if (a.x === b.x && a.y === b.y) return;
  g.setAttribute('transform', `translate(${c.x} ${c.y}) rotate(${Math.atan2(b.x - a.x, a.y - b.y) * 180 / Math.PI})`);
  const t = g.querySelector('.tag'); if (t) t.setAttribute('transform', `rotate(${-Math.atan2(b.x - a.x, a.y - b.y) * 180 / Math.PI})`);
}
export function drive(root, v) {
  const p = root.querySelector('#p' + v.id), g = root.querySelector(`[data-v="${v.id}"]`), L = p.getTotalLength(), d0 = START(v);
  root.querySelector(`[data-w="${v.id}"]`)?.remove();
  const ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1000;
  return new Promise(res => {
    const t0 = performance.now(); let done = false;
    const end = () => { if (!done) { done = true; g.remove(); res(); } };
    const f = t => { const k = Math.min(1, (t - t0) / ms), e = k * k * (1.6 - .6 * k); move(p, g, d0 + (L - d0 - 3) * Math.max(0, e)); k < 1 ? requestAnimationFrame(f) : end(); };
    requestAnimationFrame(f); setTimeout(end, ms + 400); // arxa fonda rAF dayansa da bitsin
  });
}
