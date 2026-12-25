// Rəylər və müzakirə. Server: Google Sheet + Apps Script (../server/Kod.gs).
const API = 'https://script.google.com/macros/s/AKfycbyEBGTinxmlRUWRNjOjJM7hyFxFqXaDjDXkFWVexA5FkieddY0zHGylhIGFrwGbhsN2/exec'; // Apps Script ünvanı. Boşdursa, bölmələr görünmür
export const api = (['127.0.0.1', 'localhost'].includes(location.hostname) && localStorage.api) || API;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
async function call(o) {
  let r; try { r = await (await fetch(api, { method: 'POST', body: JSON.stringify(o), signal: AbortSignal.timeout(25000) })).json(); } catch { throw 'net'; }
  if (r.e) throw r.e; return r;
}
// Şifrə telefondan çıxmır: serverə yalnız ondan hesablanan açar gedir
async function derive(nick, pass) {
  const C = crypto.subtle, E = new TextEncoder(), k = await C.importKey('raw', E.encode(pass.normalize('NFC')), 'PBKDF2', false, ['deriveBits']);
  return btoa(String.fromCharCode(...new Uint8Array(await C.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: 300000, salt: E.encode('yol30:' + nick.trim().normalize('NFC').toLocaleLowerCase('az')) }, k, 256))));
}
export function forum({ S, save, t, screen, btn, icon, ask, home, $ }) {
  const err = x => t(['net', 'giris', 'blok', 'cox', 'qisa', 'uzun', 'link', 'nomre', 'ad', 'tutulub', 'sifre', 'sifre8', 'yox'].includes(x) ? 'e_' + x : 'e_server');
  const ago = d => { const m = (d - Date.now()) / 6e4, [n, u] = m > -60 ? [m, 'minute'] : m > -1440 ? [m / 60, 'hour'] : [m / 1440, 'day']; try { return new Intl.RelativeTimeFormat(S.lang, { numeric: 'auto' }).format(Math.round(n), u); } catch { return new Date(d).toLocaleDateString(); } };
  const who = x => x.u ? `<button class="who" data-a="who" data-v="${esc(x.u)}">${esc(x.u)}${x.adm ? ` <i>${t('fAdm')}</i>` : ''}</button>` : `<span class="who">${t('fGone')}</span>`;
  const bar = (back, title) => `<header class="bar"><button class="x" data-a="${back}" aria-label="${t('back')}">${icon('x')}</button><span class="fbt">${title}</span></header>`;
  const say = (m, bad) => { const e = $('.fmsg'); if (e) { e.textContent = m; e.classList.toggle('bad', !!bad); } };
  const field = (id, label, x = '', area) => `<label class="fl" for="${id}">${label}${area ? `<textarea id="${id}" rows="5" ${x}></textarea>` : `<input id="${id}" ${x}>`}</label>`;
  const bot = '<input id="site" name="site" tabindex="-1" autocomplete="off" aria-hidden="true" class="hp">';
  // düymə: gözləmə, xəta, girişin bitməsi
  const run = async (b, f) => { if (b?.disabled) return; if (b) b.disabled = true; say(t('fWait')); try { await f(); } catch (x) { if (x === 'giris' && S.fk) { S.fk = S.fn = null; save(); } say(err(x), true); } if (b?.isConnected) b.disabled = false; };
  const load = async (f, back) => { const m = $('main'); try { await f(); } catch (x) { if (m.isConnected) m.innerHTML = `<p class="fmsg bad" role="status">${err(x)}</p>${btn(back, t('retry'), 'ghost')}`; } };

  // ---------- rəy ----------
  const NOV = ['sehv', 'fikir', 'tovsiye'];
  const fbForm = where => `<h1>${t('fb')}</h1><p class="sub">${t('fbSub')}</p><div class="chips wrapc" role="group">${NOV.map((n, i) => `<button type="button" data-n="${n}" aria-pressed="${i === 0}">${t('n_' + n)}</button>`).join('')}</div>${where ? `<p class="fwh">${esc(where)}</p>` : ''}${field('fm', t('fbText'), 'maxlength="1500"', true)}${field('fc', t('fbCon'), 'maxlength="100" autocomplete="off"')}${bot}<p class="fmsg" role="status"></p>`;
  function fbWire(root, where, done) {
    let nov = 'sehv'; root.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { nov = b.dataset.n; root.querySelectorAll('[data-n]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    root.querySelector('.fsend').onclick = e => run(e.currentTarget, async () => { await call({ a: 'rey', nov, metn: root.querySelector('#fm').value, elaqe: root.querySelector('#fc').value, yer: where || '', dil: S.lang, site: root.querySelector('#site').value }); done(); });
  }
  function feedback() {
    screen(`${bar('home', '')}<main class="les fo">${fbForm('')}<button class="btn fsend">${t('fSend')}</button></main>`, { home }, 'full');
    fbWire($('main'), '', () => { $('main').innerHTML = `<h1>${t('fbOk')}</h1><p class="sub">${t('fbOkSub')}</p>${btn('home', t('home'))}`; });
  }
  // dərsin içindən: ekran dəyişmir, dərs itmir
  function report(where, id) {
    const d = document.createElement('dialog'); d.className = 'fo fdlg'; d.innerHTML = `${fbForm(where)}<div class="row"><button class="btn ghost fx">${t('close')}</button><button class="btn fsend">${t('fSend')}</button></div>`;
    document.body.append(d); d.querySelector('.fx').onclick = () => d.close(); d.addEventListener('keydown', e => e.stopPropagation()); d.onclose = () => d.remove(); d.showModal();
    fbWire(d, `${id} | ${where}`.slice(0, 120), () => { d.innerHTML = `<h1>${t('fbOk')}</h1><p>${t('fbOkSub')}</p><button class="btn">${t('close')}</button>`; d.querySelector('button').onclick = () => d.close(); });
  }

  // ---------- hesab ----------
  function login(then = list, reg = true) {
    screen(`${bar('fl', '')}<main class="les fo"><h1>${t(reg ? 'fReg' : 'fLog')}</h1><p class="sub">${t(reg ? 'fRegSub' : 'fLogSub')}</p><form>${field('fa', t('fNick'), 'maxlength="20" autocomplete="username" autocapitalize="off" required')}${field('fp', t('fPass'), `type="password" minlength="8" maxlength="100" autocomplete="${reg ? 'new' : 'current'}-password" required`)}${bot}<p class="fmsg" role="status"></p><button class="btn">${t(reg ? 'fReg' : 'fLog')}</button></form>${btn('sw', t(reg ? 'fHave' : 'fNew'), 'ghost')}</main>`, { fl: list, sw: () => login(then, !reg) }, 'full');
    $('form').onsubmit = e => { e.preventDefault(); const ad = $('#fa').value.trim(), p = $('#fp').value; run($('form .btn'), async () => { if (p.length < 8) throw 'sifre8'; const r = await call({ a: reg ? 'qeyd' : 'gir', ad, s: await derive(ad, p), site: $('#site').value }); S.fk = r.k; S.fn = r.ad; save(); then(); }); };
  }
  const need = f => S.fk ? f() : login(f);

  // ---------- müzakirə ----------
  let only = false;
  function list(from = 0) {
    screen(`${bar('home', t('forum'))}<main class="les fo"><div class="row fhead">${btn('new', t('fNewT'))}${S.fk ? btn('who', esc(S.fn), 'ghost', `data-v="${esc(S.fn)}"`) : btn('log', t('fLog'), 'ghost')}</div><div class="chips"><button data-a="all" aria-pressed="${!only}">${t('fAll')}</button><button data-a="mine" aria-pressed="${only}">${t('fMine')}</button></div><div class="fls"><p class="sub">${t('fWait')}</p></div></main>`,
      { home, new: () => need(compose), log: () => login(list, false), who: v => profile(v), top: v => topic(v), all: () => { only = false; list(); }, mine: () => { only = true; list(); }, fl: () => list(), nx: () => list(from + 20), pv: () => list(Math.max(0, from - 20)) }, 'full');
    const box = $('.fls');
    load(async () => { const r = await call({ a: 'siyahi', s: from, dil: only ? S.lang : '' }); if (!box.isConnected) return;
      box.innerHTML = (r.m.map(m => `<article class="ft"><button class="ftt" data-a="top" data-v="${esc(m.id)}"><strong>${esc(m.b)}</strong></button><p>${who(m)} · ${ago(m.d)} · ${t('fRep', { n: m.c })} · ${esc(m.l.toUpperCase())}</p></article>`).join('') || `<p class="sub">${t('fEmpty')}</p>`) + `<div class="row">${from ? btn('pv', t('back'), 'ghost small') : ''}${r.cox ? btn('nx', t('fOld'), 'ghost small') : ''}</div>`; }, 'fl');
  }
  function compose() {
    screen(`${bar('fl', '')}<main class="les fo"><h1>${t('fNewT')}</h1><p class="sub">${t('fRules')}</p><form>${field('ft', t('fTitle'), 'maxlength="90" required')}${field('fm', t('fText'), 'maxlength="1500" required', true)}<p class="fmsg" role="status"></p><button class="btn">${t('fSend')}</button></form></main>`, { fl: list }, 'full');
    $('form').onsubmit = e => { e.preventDefault(); run($('form .btn'), async () => topic((await call({ a: 'yeni', k: S.fk, basliq: $('#ft').value, metn: $('#fm').value, dil: S.lang })).id)); };
  }
  const post = x => `<article class="fp"><p class="fph">${who(x)} · ${ago(x.d)}</p><p class="fpt">${esc(x.t)}</p><button class="fact" data-a="${x.u && x.u === S.fn ? 'del' : 'rep'}" data-v="${esc(x.id)}">${t(x.u && x.u === S.fn ? 'fDel' : 'fFlag')}</button></article>`;
  function topic(id) {
    const act = a => async v => { if (!S.fk) return login(() => topic(id)); if (!await ask(t(a === 'sil' ? 'fDelQ' : 'fFlagQ'), t(a === 'sil' ? 'fDel' : 'fFlag'), t('back'))) return; run(null, async () => { await call({ a, k: S.fk, id: v }); if (a === 'sil') return v === id ? list() : topic(id); say(t('fFlagOk')); }); };
    screen(`${bar('fl', t('forum'))}<main class="les fo"><p class="sub">${t('fWait')}</p></main>`, { fl: () => list(), again: () => topic(id), who: v => profile(v), del: act('sil'), rep: act('sikayet'), log: () => login(() => topic(id), false) }, 'full');
    const m = $('main');
    load(async () => { const r = await call({ a: 'movzu', id }); if (!m.isConnected) return;
      m.innerHTML = `<h1>${esc(r.m.b)}</h1>${post(r.m)}<h2>${t('fRep', { n: r.c.length })}</h2>${r.c.map(post).join('')}${S.fk ? `<form>${field('fm', t('fReply'), 'maxlength="1500" required', true)}<p class="fmsg" role="status"></p><button class="btn">${t('fSend')}</button></form>` : `<p class="fmsg" role="status"></p>${btn('log', t('fToRep'))}`}`;
      const f = $('form', m); if (f) f.onsubmit = e => { e.preventDefault(); run($('.btn', f), async () => { await call({ a: 'yazi', k: S.fk, id, metn: $('#fm').value }); topic(id); }); };
    }, 'again');
  }
  function profile(ad) {
    const mine = ad === S.fn && S.fk;
    screen(`${bar('fl', t('forum'))}<main class="les fo"><p class="sub">${t('fWait')}</p></main>`, { fl: () => list(), again: () => profile(ad), top: v => topic(v),
      out: () => { const k = S.fk; S.fk = S.fn = null; save(); call({ a: 'cix', k }).catch(() => {}); list(); },
      bye: async () => { if (await ask(t('fByeQ'), t('fBye'), t('back'))) run(null, async () => { await call({ a: 'hesabsil', k: S.fk }); S.fk = S.fn = null; save(); list(); }); } }, 'full');
    const m = $('main');
    load(async () => { const r = await call({ a: 'profil', ad }); if (!m.isConnected) return;
      m.innerHTML = `<div class="fpr"><span class="fav" aria-hidden="true">${esc([...r.u][0].toLocaleUpperCase(S.lang))}</span><div><h1>${esc(r.u)}</h1><p class="sub">${r.adm ? t('fAdm') + ' · ' : ''}${t('fSince', { n: new Date(r.d).toLocaleDateString(S.lang) })}</p></div></div>${r.h ? `<p class="fpt">${esc(r.h)}</p>` : ''}<dl class="stats"><div><dt>${t('fTops')}</dt><dd>${r.n}</dd></div><div><dt>${t('fReps')}</dt><dd>${r.c}</dd></div></dl>${r.m.map(x => `<article class="ft"><button class="ftt" data-a="top" data-v="${esc(x.id)}"><strong>${esc(x.b)}</strong></button><p>${ago(x.d)}</p></article>`).join('')}
        ${mine ? `<form>${field('fh', t('fBio'), 'maxlength="160"')}<p class="fmsg" role="status"></p><button class="btn small">${t('fSave')}</button></form><div class="row">${btn('out', t('fOut'), 'ghost small')}${btn('bye', t('fBye'), 'ghost danger small')}</div>` : ''}`;
      const f = $('form', m); if (f) { $('#fh').value = r.h; f.onsubmit = e => { e.preventDefault(); run($('.btn', f), async () => { await call({ a: 'haqqinda', k: S.fk, metn: $('#fh').value }); say(t('done')); }); }; }
    }, 'again');
  }
  return { feedback, report, list: () => list() };
}
