/* Алтайна · Подарочные наборы — отдельная страница, 3 варианта (window.GIFT_MODE = 'a' | 'b' | 'c').
   Данные — в начале файла: средства (P), наборы (SETS), коробки (BOXES), открытки (CARDS).
   Новый набор = одна строка в SETS. Составы и цены наборов — ЧЕРНОВИК, их предложит бренд. */
(function () {
'use strict';
const M = window.GIFT_MODE || 'a';
const SITE = 'https://reffed.github.io/altayna-7-1/';
const NB = '\u00a0';

/* ---------- данные ---------- */
const LINES = {
  norm: { short: 'Баланс', face: true, color: '#5CA9D9', tint: '#E3F0F8' },
  dry: { short: 'Комфорт', face: true, color: '#4FA894', tint: '#E3F8F5' },
  lift: { short: 'Упругость', face: true, color: '#D34C59', tint: '#F7E7E4' },
  body: { short: 'Уход для тела', color: '#9485BC', tint: '#E9E4F7' },
  hydro: { short: 'Гидролаты', color: '#3F8F80', tint: '#E2F3EF' },
  candle: { short: 'Свечи', color: '#A8743F', tint: '#F6ECE2' },
};
const CATS = { face: 'Для лица', body: 'Для рук и ног', home: 'Для дома' };
// у всех средств фото с фоном; sq (8-е поле = 1) — квадратное фото (свечи, гидролаты), иначе вертикальное 3:4
const P = [
  ['penka-norm', 'norm', 'face', 'Пенка для умывания', '150 мл', 690, 'penka_face'],
  ['syv-norm', 'norm', 'face', 'Сыворотка для лица', '50 мл', 990, 'syvorotka_face'],
  ['krem-norm', 'norm', 'face', 'Крем для лица', '50 мл', 890, 'krem_face'],
  ['penka-dry', 'dry', 'face', 'Пенка для умывания', '150 мл', 690, 'penka_face_suh'],
  ['syv-dry', 'dry', 'face', 'Сыворотка для лица', '50 мл', 990, 'syvorotka_face_suh'],
  ['krem-dry', 'dry', 'face', 'Крем для лица', '50 мл', 890, 'krem_face_suh'],
  ['penka-lift', 'lift', 'face', 'Пенка для умывания', '150 мл', 690, 'penka_face_lif'],
  ['syv-lift', 'lift', 'face', 'Сыворотка для лица', '50 мл', 1090, 'syvorotka_face_lif'],
  ['krem-lift', 'lift', 'face', 'Крем для лица', '50 мл', 950, 'krem_face_lif'],
  ['eye-lift', 'lift', 'face', 'Крем для кожи вокруг глаз', '15 мл', 790, 'krem_vokrug_glaz_lif'],
  ['ruki-light', 'body', 'body', 'Крем для рук лёгкий увлажняющий', '50 мл', 390, 'krem_dlya_ruk_l_uvl'],
  ['ruki-uvl', 'body', 'body', 'Крем для рук увлажняющий', '50 мл', 390, 'krem_dlya_ruk_uvl'],
  ['ruki-pit', 'body', 'body', 'Крем для рук питательный', '50 мл', 420, 'krem_dlya_ruk_pit'],
  ['nogi-uvl', 'body', 'body', 'Крем для ног увлажняющий', '100 мл', 490, 'krem_dlya_nog_uvl'],
  ['nogi-vos', 'body', 'body', 'Крем для ног восстанавливающий', '100 мл', 520, 'krem_dlya_nog_vos'],
  ['nogi-pit', 'body', 'body', 'Крем для ног питательный', '100 мл', 520, 'krem_dlya_nog_pit'],
  ['hydro-pihta', 'hydro', 'home', 'Гидролат из хвои алтайской пихты', '95 мл', 450, 'gp-hydro-pihta-1', 1],
  ['hydro-yablonya', 'hydro', 'home', 'Гидролат из цветов дикой алтайской яблони', '95 мл', 450, 'gp-hydro-yablonya-1', 1],
  ['hydro-zizifora', 'hydro', 'home', 'Гидролат из цветов алтайской зизифоры', '95 мл', 450, 'gp-hydro-zizifora-1', 1],
  ['hydro-cheryomuha', 'hydro', 'home', 'Гидролат из цветов алтайской черёмухи', '95 мл', 450, 'gp-hydro-cheryomuha-1', 1],
  ['svecha-katun', 'candle', 'home', 'Свеча ароматическая «Дым над Катунью»', '100 мл', 450, 'gp-svecha-katun-1', 1],
  ['svecha-uymon', 'candle', 'home', 'Свеча ароматическая «Цветущий Уймон»', '100 мл', 450, 'gp-svecha-uymon-1', 1],
  ['svecha-charysh', 'candle', 'home', 'Свеча ароматическая «Чарышский лес»', '100 мл', 450, 'gp-svecha-charysh-1', 1],
  ['svecha-babyrgan', 'candle', 'home', 'Свеча ароматическая «Осенний Бабырган»', '100 мл', 450, 'gp-svecha-babyrgan-1', 1],
].map(r => ({ id: r[0], line: r[1], cat: r[2], name: r[3], vol: r[4], price: r[5], img: 'img/' + r[6] + '.webp', photo: true, sq: !!r[7] }));
const PM = Object.fromEntries(P.map(p => [p.id, p]));

// for — кому подходит (для подбора в варианте В): mom, friend, man, colleague, self
// focus — что дарим: face / body / home; skin — тип кожи для наборов ухода за лицом
const SETS = [
  { id: 'set-norm', name: 'Ритуал «Баланс»', sub: 'Утро и вечер для нормальной и комбинированной кожи: очищение, сыворотка и крем.', items: ['penka-norm', 'syv-norm', 'krem-norm'], pct: 10, focus: ['face'], skin: 'norm', for: ['mom', 'friend', 'self'] },
  { id: 'set-dry', name: 'Ритуал «Комфорт»', sub: 'Для сухой и чувствительной кожи: мягкое очищение и плотное увлажнение.', items: ['penka-dry', 'syv-dry', 'krem-dry'], pct: 10, focus: ['face'], skin: 'dry', for: ['mom', 'friend', 'self'] },
  { id: 'set-lift', name: 'Ритуал «Упругость»', sub: 'Полный уход с лифтинг-эффектом — и крем для кожи вокруг глаз.', items: ['penka-lift', 'syv-lift', 'krem-lift', 'eye-lift'], pct: 10, focus: ['face'], skin: 'lift', for: ['mom', 'self', 'friend'], hit: true },
  { id: 'set-warm', name: 'Тепло рук и ног', sub: 'Питательный крем для рук и восстанавливающий для ног — для зимы самое то.', items: ['ruki-pit', 'nogi-vos'], pct: 10, focus: ['body'], for: ['mom', 'colleague', 'man', 'self'] },
  { id: 'set-evening', name: 'Вечер на Алтае', sub: 'Свеча с запахом костра над Катунью, хвойная вода для лица и крем для рук.', items: ['svecha-katun', 'hydro-pihta', 'ruki-uvl'], pct: 10, focus: ['home', 'body'], for: ['friend', 'colleague', 'self', 'mom'], hit: true },
  { id: 'set-taiga', name: 'Хвойная тайга', sub: 'Для того, кто любит лес: пихтовая вода, свеча «Чарышский лес» и кремы для рук и ног.', items: ['hydro-pihta', 'svecha-charysh', 'ruki-pit', 'nogi-pit'], pct: 10, focus: ['home', 'body'], for: ['man', 'colleague', 'self'] },
  { id: 'set-small', name: 'Маленькая радость', sub: 'Свеча «Цветущий Уймон» и лёгкий крем для рук — приятный знак внимания.', items: ['svecha-uymon', 'ruki-light'], pct: 10, focus: ['home', 'body'], for: ['colleague', 'friend'] },
].map(s => ({ ...s, items: s.items.filter(id => PM[id]) })).filter(s => s.items.length >= 2);
const SM = Object.fromEntries(SETS.map(s => [s.id, s]));

// Вариант Б: коробки «собери сам». Новая коробка — строка здесь.
const BOXES = [
  { n: 3, pct: 10, name: 'Малая коробка' },
  { n: 5, pct: 15, name: 'Большая коробка' },
];
const CARDS = [
  { id: 'mount', name: 'Белуха' },
  { id: 'stars', name: 'Звёздная ночь' },
  { id: 'berry', name: 'Алтайские ягоды' },
];
const WRAP = 150;     // подарочная упаковка, ₽ — временная цена
const TRAIL = { q: 3, pct: 5 }; // «Тропа к скидке» с сайта — только на средства НЕ в наборах
const BONUS = 5;      // % бонусами (уровень «Росток»)

/* ---------- помощники ---------- */
const rub = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB) + NB + '₽';
const pl = (n, f) => { n = Math.abs(n) % 100; const a = n % 10; return f[(n > 10 && n < 20) ? 2 : a === 1 ? 0 : (a > 1 && a < 5) ? 1 : 2]; };
const SR = ['средство', 'средства', 'средств'];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const r10 = n => Math.round(n / 10) * 10;
const full = p => LINES[p.line] && LINES[p.line].face ? `${p.name} «${LINES[p.line].short}»` : p.name;
const sumOf = ids => ids.reduce((a, id) => a + (PM[id] ? PM[id].price : 0), 0);
const priceOf = (ids, pct) => r10(sumOf(ids) * (100 - pct) / 100);
const tintOf = ids => { const p = PM[ids[0]]; return p ? LINES[p.line].tint : '#F3EBDD'; };
const IC = {
  l: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  r: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  bag: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  x: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  ok: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  gift: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="1"/><path d="M3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0"/></svg>',
};
const BOW = '<svg class="g-bow" viewBox="0 0 120 70" aria-hidden="true"><path d="M60 34C44 6 14 4 12 22c-2 16 22 20 48 12zM60 34C76 6 106 4 108 22c2 16-22 20-48 12z"/><path d="M60 34l-16 34M60 34l16 34"/><circle cx="60" cy="34" r="8"/></svg>';

function collage(ids, cls = '') {
  const ps = ids.map(id => PM[id]).filter(Boolean);
  const its = ps.map((p, i) => `<span class="g-ph${p.sq ? ' sq' : ''}" style="--i:${i};--r:${(i - (ps.length - 1) / 2) * 5}deg"><img src="${p.img}" alt="" loading="lazy" onerror="this.parentNode.classList.add('nf')"></span>`).join('');
  return `<div class="g-box ${cls}" style="--t:${tintOf(ids)};--n:${Math.max(ps.length, 1)}"><i class="g-rib v"></i><i class="g-rib h"></i>${BOW}<div class="g-items">${its}</div></div>`;
}
function thumb(p) {
  return `<span class="g-th${p.photo ? ' ph' : ''}" style="--t:${LINES[p.line].tint}"><img src="${p.img}" alt="" loading="lazy" onerror="this.parentNode.classList.add('nf')"></span>`;
}
function inside(ids) {
  return `<ul class="g-in">${ids.map(id => PM[id]).filter(Boolean).map(p => `<li>${thumb(p)}<span><b>${esc(full(p))}</b><small>${p.vol} · ${rub(p.price)}</small></span></li>`).join('')}</ul>`;
}
function cardArt(id) {
  if (id === 'stars') return '<div class="pc-art"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><b>☾</b></div>';
  if (id === 'berry') return '<div class="pc-art"><img src="img/pb-kalina.webp" alt=""><img src="img/pb-brusnika.webp" alt=""><img src="img/pb-chernika.webp" alt=""></div>';
  return '<div class="pc-art"><svg viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90L60 38l30 22 50-52 40 40 28-20 52 62z"/><path class="sn" d="M122 26l18-18 18 18-10 6-8-6-8 6z"/></svg></div>';
}
function postcard(id, text, from) {
  return `<div class="pc pc-${id}">${cardArt(id)}<div class="pc-txt"><p>${text ? esc(text) : '<span class="ph">Здесь будут ваши слова</span>'}</p>${from ? `<span>— ${esc(from)}</span>` : ''}</div></div>`;
}

/* ---------- корзина ---------- */
const KEY = 'alt_gift_' + M;
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.lines = (S.lines || []).filter(l => l.type === 'item' ? PM[l.id] : l.type === 'set' ? SM[l.id] : (l.ids || []).some(id => PM[id]));
S.opt = Object.assign({ wrap: false, card: false, design: 'mount', text: '', from: '', nocheck: false, date: '' }, S.opt || {});
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

function info(l) {
  if (l.type === 'set') { const s = SM[l.id]; return { name: s.name, ids: s.items, sum: sumOf(s.items), price: priceOf(s.items, s.pct), pct: s.pct, set: true }; }
  if (l.type === 'box') { const ids = l.ids.filter(id => PM[id]); return { name: `Ваш набор · ${ids.length} ${pl(ids.length, SR)}`, ids, sum: sumOf(ids), price: priceOf(ids, l.pct), pct: l.pct, set: true, card: l.card }; }
  const p = PM[l.id]; return { name: full(p), ids: [p.id], sum: p.price, price: p.price, pct: 0, p };
}
function addLine(l) {
  const same = S.lines.find(x => x.type === l.type && (l.type === 'box' ? false : x.id === l.id));
  if (same) same.qty++; else S.lines.push(Object.assign({ qty: 1, key: Date.now() + '' + Math.random() }, l));
  save(); renderCart(); bump();
}
function totals() {
  let sets = 0, loose = 0, looseN = 0, save_ = 0;
  S.lines.forEach(l => { const i = info(l); if (i.set) { sets += i.price * l.qty; save_ += (i.sum - i.price) * l.qty; } else { loose += i.price * l.qty; looseN += l.qty; } });
  const trail = looseN >= TRAIL.q ? S.lines.filter(l => l.type === 'item').reduce((a, l) => a + Math.round(PM[l.id].price * TRAIL.pct / 100) * l.qty, 0) : 0;
  const wrap = S.opt.wrap && S.lines.length ? WRAP : 0;
  const total = sets + loose - trail + wrap;
  return { sets, loose, looseN, trail, wrap, total, save: save_, n: S.lines.reduce((a, l) => a + l.qty, 0), bonus: Math.floor((sets + loose - trail) * BONUS / 100) };
}

function shell() {
  document.body.insertAdjacentHTML('afterbegin', `
<header class="g-hdr"><div class="wrap">
  <a class="g-logo" href="${SITE}" aria-label="На сайт «Алтайны»"><img src="img/logo-blue.png" alt="Алтайна"></a>
  <a class="g-back" href="${SITE}">${IC.l}<span>На сайт</span></a>
  <button class="g-cartbtn" type="button" aria-label="Корзина">${IC.bag}<span>Корзина</span><b id="gCnt">0</b></button>
</div></header>`);
  document.body.insertAdjacentHTML('beforeend', `
<div class="g-ov" id="gOv"></div>
<aside class="g-cart" id="gCart" aria-label="Корзина"><div class="g-cart-h"><h2>Корзина</h2><button class="g-x" type="button" aria-label="Закрыть">${IC.x}</button></div><div class="g-cart-b" id="gCartB"></div></aside>
<div class="g-toast" id="gToast" role="status"></div>
<footer class="g-foot"><div class="wrap">
  <p>Демо-страница «Подарочные наборы» · вариант ${{ a: 'А «Подарочная полка»', b: 'Б «Собери свой набор»', c: 'В «Кому дарим?»' }[M]}</p>
  <p class="g-note">✎ Составы наборов, скидки и цена упаковки — черновик, их предложит бренд. Скидки не суммируются: на набор действует его собственная скидка, «Тропа к скидке» — только на средства вне наборов.</p>
  <a href="${SITE}">Вернуться на сайт «Алтайны» ${IC.r}</a>
</div></footer>`);
  $('.g-cartbtn').onclick = openCart;
  $('#gOv').onclick = closeCart; $('.g-x').onclick = closeCart;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
  const sn = $('.g-snow'); if (sn) sn.innerHTML = Array.from({ length: 34 }, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;--d:${(9 + Math.random() * 12).toFixed(1)}s;--s:${(2 + Math.random() * 4).toFixed(1)}px;animation-delay:-${(Math.random() * 20).toFixed(1)}s;--x:${(Math.random() * 60 - 30).toFixed(0)}px"></i>`).join('');
}
function openCart() { renderCart(); document.documentElement.classList.add('cart-open'); }
function closeCart() { document.documentElement.classList.remove('cart-open'); }
function bump() { const b = $('.g-cartbtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
let tt;
function toast(t) { const el = $('#gToast'); el.innerHTML = t; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 3200); }

function tog(k, title, sub) {
  return `<label class="g-tog"><input type="checkbox" data-o="${k}"${S.opt[k] ? ' checked' : ''}><i></i><span><b>${title}</b><small>${sub}</small></span></label>`;
}
function cardPicker(prefix, cur, text, from) {
  return `<div class="g-cp" data-cp="${prefix}">
    <div class="g-cp-d">${CARDS.map(c => `<button type="button" class="chip${c.id === cur ? ' on' : ''}" data-d="${c.id}">${c.name}</button>`).join('')}</div>
    <div class="g-cp-in"><label>Ваши слова<textarea maxlength="300" rows="3" data-t placeholder="С Новым годом! Пусть…">${esc(text)}</textarea></label>
    <label>От кого<input type="text" maxlength="60" data-f value="${esc(from)}" placeholder="Например, Маша"></label></div>
    <div class="g-cp-prev">${postcard(cur, text, from)}</div></div>`;
}
function bindCardPicker(root, get, set) {
  const re = () => { const v = get(); $('.g-cp-prev', root).innerHTML = postcard(v.design, v.text, v.from); };
  $$('[data-d]', root).forEach(b => b.onclick = () => { set({ design: b.dataset.d }); $$('[data-d]', root).forEach(x => x.classList.toggle('on', x === b)); re(); });
  $('[data-t]', root).oninput = e => { set({ text: e.target.value }); re(); };
  $('[data-f]', root).oninput = e => { set({ from: e.target.value }); re(); };
}

function renderCart() {
  const T = totals();
  $('#gCnt').textContent = T.n; $('#gCnt').classList.toggle('z', !T.n);
  const B = $('#gCartB'); if (!B) return;
  if (!S.lines.length) { B.innerHTML = `<div class="g-empty">${IC.gift}<p>Корзина пока пуста</p><small>Положите сюда набор — подарочные опции появятся здесь же.</small></div>`; return; }
  const d = new Date(Date.now() + 3 * 864e5); const min = d.toISOString().slice(0, 10);
  B.innerHTML = `
  <ul class="g-lines">${S.lines.map(l => { const i = info(l); return `<li data-k="${l.key}">
    <div class="g-l-pic">${i.set ? collage(i.ids, 'xs') : thumb(i.p)}</div>
    <div class="g-l-t"><b>${esc(i.name)}</b>${i.set ? `<small>${i.ids.map(id => esc(full(PM[id]))).join(' · ')}</small><span class="g-tag">набор −${i.pct}%</span>` : `<small>${i.p.vol}</small>`}
      ${i.card ? `<small class="g-l-card">Открытка «${esc((CARDS.find(c => c.id === i.card.design) || CARDS[0]).name)}»${i.card.text ? ': «' + esc(i.card.text) + '»' : ''}</small>` : ''}
      <div class="g-l-row"><span class="g-qty"><button type="button" data-q="-1" aria-label="Меньше">−</button><b>${l.qty}</b><button type="button" data-q="1" aria-label="Больше">+</button></span>
      <span class="g-l-p">${i.sum !== i.price ? `<s>${rub(i.sum * l.qty)}</s>` : ''}${rub(i.price * l.qty)}</span></div></div>
    <button type="button" class="g-del" aria-label="Убрать">${IC.x}</button></li>`; }).join('')}</ul>
  <section class="g-opts"><h3>${IC.gift} Это подарок</h3>
    ${tog('wrap', 'Подарочная упаковка · +' + rub(WRAP), 'Крафтовая коробка, лента и веточка пихты')}
    ${tog('card', 'Открытка с вашими словами · бесплатно', 'Напечатаем и вложим в коробку')}
    <div class="g-cardbox"${S.opt.card ? '' : ' hidden'}>${cardPicker('cart', S.opt.design, S.opt.text, S.opt.from)}</div>
    ${tog('nocheck', 'Не вкладывать чек и цены', 'Чек придёт вам на почту')}
    <label class="g-date"><span><b>Доставить к дате</b><small>Необязательно. Подарок приедет не позже этого дня — уточним при звонке.</small></span><input type="date" min="${min}" value="${esc(S.opt.date)}" data-date></label>
  </section>
  <section class="g-sum">
    ${T.sets ? `<div><span>Наборы</span><b>${rub(T.sets)}</b></div>` : ''}
    ${T.save ? `<div class="g-ok"><span>Экономия в наборах</span><b>−${rub(T.save)}</b></div>` : ''}
    ${T.loose ? `<div><span>Средства</span><b>${rub(T.loose)}</b></div>` : ''}
    ${T.trail ? `<div class="g-ok"><span>Тропа к скидке: ${TRAIL.pct}% за ${T.looseN} ${pl(T.looseN, SR)}</span><b>−${rub(T.trail)}</b></div>` : (T.looseN && T.looseN < TRAIL.q ? `<p class="g-hint">Ещё ${TRAIL.q - T.looseN} ${pl(TRAIL.q - T.looseN, SR)} вне наборов — и скидка ${TRAIL.pct}%</p>` : '')}
    ${T.wrap ? `<div><span>Упаковка</span><b>${rub(T.wrap)}</b></div>` : ''}
    <div class="g-total"><span>Итого</span><b>${rub(T.total)}</b></div>
    <p class="g-bon">+${T.bonus} ${pl(T.bonus, ['бонус', 'бонуса', 'бонусов'])} на счёт</p>
    <p class="g-rule">Скидки не суммируются: на набор — своя скидка, «Тропа к скидке» — на средства вне наборов.</p>
    <button type="button" class="btn g-go">Оформить заказ</button>
  </section>`;
  $$('.g-lines li', B).forEach(li => {
    const l = S.lines.find(x => x.key === li.dataset.k);
    $$('[data-q]', li).forEach(b => b.onclick = () => { l.qty = Math.max(1, Math.min(99, l.qty + +b.dataset.q)); save(); renderCart(); });
    $('.g-del', li).onclick = () => { S.lines = S.lines.filter(x => x !== l); save(); renderCart(); };
  });
  $$('[data-o]', B).forEach(c => c.onchange = () => { S.opt[c.dataset.o] = c.checked; save(); if (c.dataset.o === 'card') $('.g-cardbox', B).hidden = !c.checked; else renderCart(); });
  $('[data-date]', B).onchange = e => { S.opt.date = e.target.value; save(); };
  const cb = $('.g-cardbox', B); bindCardPicker(cb, () => S.opt, v => { Object.assign(S.opt, v); save(); });
  $('.g-go', B).onclick = () => toast('Это демо: заказ не оформляется. Здесь будет переход к оплате.');
}

/* ---------- общие части ---------- */
function setCard(s, cls = '') {
  const sum = sumOf(s.items), pr = priceOf(s.items, s.pct);
  return `<article class="g-set ${cls}" data-set="${s.id}">
    <div class="g-set-pic">${collage(s.items)}<span class="g-badge">−${s.pct}%</span>${s.hit ? '<span class="g-hit">Любимый</span>' : ''}</div>
    <div class="g-set-b"><h3>${esc(s.name)}</h3><p>${esc(s.sub)}</p>
      <details class="g-det"><summary>Что внутри · ${s.items.length} ${pl(s.items.length, SR)}</summary>${inside(s.items)}</details>
      <div class="g-price"><b>${rub(pr)}</b><s>${rub(sum)}</s><span>экономия ${rub(sum - pr)}</span></div>
      <button type="button" class="btn g-add" data-add="${s.id}">${IC.bag}<span>В корзину</span></button></div></article>`;
}
function bindAdd(root) {
  $$('[data-add]', root).forEach(b => b.onclick = () => {
    addLine({ type: 'set', id: b.dataset.add });
    b.classList.add('done'); b.querySelector('span').textContent = 'В корзине';
    toast(`${IC.ok} «${esc(SM[b.dataset.add].name)}» в корзине · <a href="#" data-oc>Открыть</a>`);
    const a = $('#gToast [data-oc]'); if (a) a.onclick = e => { e.preventDefault(); openCart(); };
  });
}
function carousel(root) {
  const tr = $('.g-track', root), pv = $('.g-prev', root), nx = $('.g-next', root);
  if (!tr) return;
  const upd = () => { const many = tr.scrollWidth > tr.clientWidth + 4; root.classList.toggle('one', !many); pv.disabled = tr.scrollLeft < 4; nx.disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4; };
  const step = d => { const c = tr.firstElementChild; tr.scrollBy({ left: d * ((c ? c.offsetWidth : 300) + 22), behavior: 'smooth' }); };
  pv.onclick = () => step(-1); nx.onclick = () => step(1);
  tr.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd(); setTimeout(upd, 400);
}

/* ---------- вариант А «Подарочная полка» ---------- */
function A(app) {
  const cats = Object.keys(CATS).filter(c => SETS.some(s => s.focus.includes(c)));
  let cur = 'all';
  app.innerHTML = `<section class="block a-shelf"><div class="wrap">
    <div class="a-head"><div><div class="eyebrow">Готовые наборы</div><h2>Собрали за вас</h2></div>
      <div class="chips">${[['all', 'Все'], ...cats.map(c => [c, CATS[c]])].map(([k, t]) => `<button type="button" class="chip${k === cur ? ' on' : ''}" data-c="${k}">${t} <small>${k === 'all' ? SETS.length : SETS.filter(s => s.focus.includes(k)).length}</small></button>`).join('')}</div></div>
    <div class="g-car"><button type="button" class="g-arr g-prev" aria-label="Назад">${IC.l}</button><div class="g-track"></div><button type="button" class="g-arr g-next" aria-label="Дальше">${IC.r}</button></div>
  </div></section>
  <section class="block a-how"><div class="wrap"><div class="eyebrow">Как мы упакуем</div><h2>Остаётся только вручить</h2>
    <div class="a-steps">
      <div><b>1</b><h3>Коробка с лентой</h3><p>Крафтовая коробка, лента и веточка пихты. Можно добавить в корзине.</p></div>
      <div><b>2</b><h3>Открытка с вашими словами</h3><p>Напишите пожелание — напечатаем и вложим. Бесплатно.</p></div>
      <div><b>3</b><h3>Без чека и цен</h3><p>Чек придёт вам на почту, в коробке — только подарок.</p></div>
      <div><b>4</b><h3>К нужной дате</h3><p>Укажите день — привезём не позже.</p></div>
    </div></div></section>`;
  const tr = $('.g-track', app), car = $('.g-car', app);
  const draw = () => { const list = SETS.filter(s => cur === 'all' || s.focus.includes(cur)); tr.innerHTML = list.map(s => setCard(s)).join(''); tr.scrollLeft = 0; bindAdd(tr); car.dispatchEvent(new Event('scroll')); setTimeout(() => tr.dispatchEvent(new Event('scroll')), 50); };
  $$('[data-c]', app).forEach(b => b.onclick = () => { cur = b.dataset.c; $$('[data-c]', app).forEach(x => x.classList.toggle('on', x === b)); draw(); });
  draw(); carousel(car);
  if (!SETS.length) $('.a-shelf', app).hidden = true;
}

/* ---------- вариант Б «Собери свой набор» ---------- */
function B(app) {
  let box = BOXES[0], picks = [], cat = 'all', card = { design: CARDS[0].id, text: '', from: '' }, step = 1;
  const cats = Object.keys(CATS).filter(c => P.some(p => p.cat === c));
  app.innerHTML = `<section class="block b-build"><div class="wrap b-wrap">
    <div class="b-left">
      <div class="b-stepT"><b>1</b><h2>Выберите коробку</h2></div>
      <div class="b-boxes">${BOXES.map((b, i) => `<button type="button" class="b-boxopt${i ? '' : ' on'}" data-b="${i}"><span class="b-mini" style="--n:${b.n}">${'<i></i>'.repeat(b.n)}</span><b>${esc(b.name)}</b><small>${b.n} ${pl(b.n, SR)} · скидка ${b.pct}%</small></button>`).join('')}</div>
      <div class="b-stepT"><b>2</b><h2>Положите средства</h2></div>
      <div class="chips b-cats">${[['all', 'Все'], ...cats.map(c => [c, CATS[c]])].map(([k, t]) => `<button type="button" class="chip${k === cat ? ' on' : ''}" data-c="${k}">${t}</button>`).join('')}</div>
      <div class="b-grid"></div>
    </div>
    <aside class="b-right" id="bBox"><div class="b-panel"></div></aside>
  </div></section>
  <div class="b-bar"><span class="b-bar-t"></span><button type="button" class="btn sm" data-tobox>Моя коробка ${IC.r}</button></div>`;
  const grid = $('.b-grid', app), panel = $('.b-panel', app);
  const cnt = id => picks.filter(x => x === id).length;
  function drawGrid() {
    grid.innerHTML = P.filter(p => cat === 'all' || p.cat === cat).map(p => { const c = cnt(p.id); return `<div class="b-item${c ? ' in' : ''}" data-p="${p.id}">
      <div class="b-pic${p.photo ? ' ph' : ''}" style="--t:${LINES[p.line].tint}"><img src="${p.img}" alt="" loading="lazy" onerror="this.parentNode.classList.add('nf')">${c ? `<span class="b-c">×${c}</span>` : ''}</div>
      <b>${esc(full(p))}</b><small>${p.vol} · ${rub(p.price)}</small>
      <div class="b-act">${c ? `<button type="button" class="b-min" data-rm="${p.id}" aria-label="Убрать одно">−</button>` : ''}<button type="button" class="btn sm ghost b-plus" data-pk="${p.id}">+ В коробку</button></div></div>`; }).join('');
    $$('[data-pk]', grid).forEach(b => b.onclick = () => add(b.dataset.pk, b.closest('.b-item')));
    $$('[data-rm]', grid).forEach(b => b.onclick = () => { const i = picks.lastIndexOf(b.dataset.rm); if (i > -1) picks.splice(i, 1); step = 1; draw(); });
  }
  function add(id, el) {
    if (picks.length >= box.n) {
      const big = BOXES.find(b => b.n > picks.length);
      toast(big ? `Коробка заполнена. Уберите средство или возьмите «${esc(big.name)}» — на ${big.n}` : 'Коробка заполнена — уберите средство, чтобы положить другое');
      panel.classList.remove('shake'); void panel.offsetWidth; panel.classList.add('shake'); return;
    }
    picks.push(id); step = 1;
    if (el && innerWidth > 900) fly(el);
    draw();
  }
  function fly(el) {
    const img = $('img', el), slot = $$('.b-slot', panel)[picks.length - 1]; if (!img || !slot) return;
    const a = img.getBoundingClientRect(), b = slot.getBoundingClientRect();
    const f = img.cloneNode(); f.className = 'b-fly'; Object.assign(f.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
    document.body.appendChild(f);
    requestAnimationFrame(() => { f.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${Math.min(.5, b.height / a.height)})`; f.style.opacity = '.2'; });
    setTimeout(() => f.remove(), 650);
  }
  function drawPanel() {
    const n = picks.length, fullBox = n === box.n, sum = sumOf(picks), pr = fullBox ? priceOf(picks, box.pct) : sum;
    panel.innerHTML = `<div class="eyebrow">Ваша коробка</div><h3>${esc(box.name)} · ${n} из ${box.n}</h3>
      <div class="b-box" style="--t:${n ? tintOf(picks) : '#F3EBDD'};--n:${box.n}"><i class="g-rib v"></i>${BOW}
        <div class="b-slots">${Array.from({ length: box.n }, (_, i) => { const p = PM[picks[i]]; return p ? `<button type="button" class="b-slot f${p.photo ? ' ph' : ''}" data-i="${i}" aria-label="Убрать: ${esc(full(p))}"><img src="${p.img}" alt=""><span>${IC.x}</span></button>` : `<span class="b-slot e">${i + 1}</span>`; }).join('')}</div></div>
      ${n ? `<ul class="b-list">${picks.map(id => `<li>${esc(full(PM[id]))}<span>${rub(PM[id].price)}</span></li>`).join('')}</ul>` : '<p class="b-tip">Нажмите «+ В коробку» у средства. Одно и то же можно положить дважды.</p>'}
      <div class="b-sum">${fullBox ? `<div><span>По отдельности</span><s>${rub(sum)}</s></div><div class="g-ok"><span>Скидка коробки ${box.pct}%</span><b>−${rub(sum - pr)}</b></div>` : (n ? `<p class="g-hint">Ещё ${box.n - n} ${pl(box.n - n, SR)} — и скидка ${box.pct}%</p>` : '')}
        <div class="g-total"><span>Итого</span><b>${rub(pr)}</b></div></div>
      ${step === 1 ? `<button type="button" class="btn b-next"${fullBox ? '' : ' disabled'}>Дальше: открытка ${IC.r}</button>` : `
      <div class="b-stepT sm"><b>3</b><h2>Открытка</h2></div>
      ${cardPicker('box', card.design, card.text, card.from)}
      <div class="b-fin"><button type="button" class="btn b-put">${IC.bag}<span>Положить коробку в корзину</span></button><button type="button" class="b-skip">Без открытки</button></div>`}`;
    $$('.b-slot.f', panel).forEach(s => s.onclick = () => { picks.splice(+s.dataset.i, 1); step = 1; draw(); });
    const nx = $('.b-next', panel); if (nx) nx.onclick = () => { step = 2; drawPanel(); $('.b-stepT.sm', panel).scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    if (step === 2) {
      bindCardPicker($('.g-cp', panel), () => card, v => Object.assign(card, v));
      const put = withCard => { addLine({ type: 'box', ids: picks.slice(), pct: box.pct, card: withCard ? Object.assign({}, card) : null }); toast(`${IC.ok} Коробка в корзине · <a href="#" data-oc>Открыть</a>`); const a = $('#gToast [data-oc]'); if (a) a.onclick = e => { e.preventDefault(); openCart(); }; picks = []; step = 1; card = { design: CARDS[0].id, text: '', from: '' }; draw(); };
      $('.b-put', panel).onclick = () => put(true); $('.b-skip', panel).onclick = () => put(false);
    }
    const bt = $('.b-bar-t', app); bt.innerHTML = `<b>${n} из ${box.n}</b> · ${rub(pr)}${fullBox ? ' · собрана' : ''}`;
  }
  function draw() { drawGrid(); drawPanel(); }
  $$('[data-b]', app).forEach(b => b.onclick = () => {
    box = BOXES[+b.dataset.b]; $$('[data-b]', app).forEach(x => x.classList.toggle('on', x === b));
    if (picks.length > box.n) { picks = picks.slice(0, box.n); toast('Лишние средства убрали из коробки'); }
    step = 1; draw();
  });
  $$('.b-cats [data-c]', app).forEach(b => b.onclick = () => { cat = b.dataset.c; $$('.b-cats [data-c]', app).forEach(x => x.classList.toggle('on', x === b)); drawGrid(); });
  $('[data-tobox]', app).onclick = () => $('#bBox').scrollIntoView({ behavior: 'smooth', block: 'start' });
  const io = new IntersectionObserver(es => es.forEach(e => app.querySelector('.b-bar').classList.toggle('hide', e.isIntersecting)), { threshold: .15 });
  io.observe($('#bBox'));
  draw();
}

/* ---------- вариант В «Кому дарим?» ---------- */
function C(app) {
  const Q = [
    { id: 'who', q: 'Кому дарим?', o: [['mom', 'Маме или бабушке'], ['friend', 'Подруге или сестре'], ['man', 'Мужчине'], ['colleague', 'Коллеге'], ['self', 'Себе — тоже можно']] },
    { id: 'focus', q: 'Что порадует больше?', o: [['face', 'Уход за лицом'], ['body', 'Кремы для рук и ног'], ['home', 'Уют и ароматы дома'], ['any', 'Не знаю — посоветуйте']] },
    { id: 'skin', q: 'Какая кожа у того, кому дарим?', when: a => a.focus === 'face', o: [['norm', 'Нормальная или комбинированная'], ['dry', 'Сухая, чувствительная'], ['lift', 'Хочется упругости и свежести'], ['any', 'Не знаю']] },
    { id: 'budget', q: 'Какой бюджет?', o: [[1000, 'До 1 000 ₽'], [2000, 'До 2 000 ₽'], [3500, 'До 3 500 ₽'], [0, 'Не важно']] },
  ];
  const WHY = {
    who: { mom: 'подходит маме и бабушке', friend: 'подходит подруге', man: 'понравится мужчине', colleague: 'удобно подарить коллеге', self: 'хороший подарок себе' },
    focus: { face: 'полный уход за лицом', body: 'для рук и ног', home: 'уют и ароматы Алтая дома' },
    skin: { norm: 'для нормальной и комбинированной кожи', dry: 'для сухой и чувствительной кожи', lift: 'для упругости кожи' },
  };
  let a = {}, i = 0;
  app.innerHTML = `<section class="block c-q"><div class="wrap"><div class="c-panel" aria-live="polite"></div></div></section>`;
  const pn = $('.c-panel', app);
  const steps = () => Q.filter(q => !q.when || q.when(a));
  function score(s) {
    let v = 0; const why = [];
    if (s.for.includes(a.who)) { v += 3; why.push(WHY.who[a.who]); }
    if (a.focus !== 'any') { if (s.focus.includes(a.focus)) { v += s.focus[0] === a.focus ? 5 : 3; why.push(WHY.focus[a.focus]); } }
    else if (s.hit) { v += 1; why.push('этот набор чаще всего берут в подарок'); }
    if (a.focus === 'face' && a.skin && a.skin !== 'any') { if (s.skin === a.skin) { v += 6; why.push(WHY.skin[a.skin]); } else if (s.skin) v -= 2; }
    const pr = priceOf(s.items, s.pct);
    if (a.budget) { if (pr <= a.budget) { v += 2; why.push('укладывается в бюджет'); } else v -= 2 + 6 * (pr - a.budget) / a.budget; }
    return { s, v, why };
  }
  function ask() {
    const st = steps(), q = st[i];
    pn.innerHTML = `<div class="c-prog">${st.map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'c' : ''}"></i>`).join('')}<span>Вопрос ${i + 1} из ${st.length}</span></div>
      <h2>${q.q}</h2><div class="c-opts">${q.o.map(([v, t]) => `<button type="button" class="c-opt${a[q.id] === v ? ' on' : ''}" data-v="${v}">${t}</button>`).join('')}</div>
      ${i ? `<button type="button" class="c-back">${IC.l} Назад</button>` : ''}`;
    pn.classList.remove('in'); void pn.offsetWidth; pn.classList.add('in');
    $$('.c-opt', pn).forEach(b => b.onclick = () => { const raw = b.dataset.v; a[q.id] = q.id === 'budget' ? +raw : raw; if (q.id === 'focus' && raw !== 'face') delete a.skin; i++; i < steps().length ? ask() : result(); });
    const bk = $('.c-back', pn); if (bk) bk.onclick = () => { i--; ask(); };
  }
  function result() {
    const r = SETS.map(score).sort((x, y) => y.v - x.v || priceOf(x.s.items, x.s.pct) - priceOf(y.s.items, y.s.pct));
    if (!r.length) { pn.innerHTML = '<h2>Наборы скоро появятся</h2>'; return; }
    const top = r[0], alt = r.slice(1, 3);
    const over = a.budget && priceOf(top.s.items, top.s.pct) > a.budget;
    pn.innerHTML = `<div class="c-res"><div class="eyebrow">Наш совет</div><h2>${esc(top.s.name)}</h2>
      ${top.why.length ? `<ul class="c-why">${top.why.map(w => `<li>${IC.ok}${esc(w)}</li>`).join('')}</ul>` : ''}
      ${over ? `<p class="g-hint">Немного выше бюджета — ближе к нему ничего не нашлось.</p>` : ''}
      ${setCard(top.s, 'big')}
      ${alt.length ? `<h3 class="c-alt-h">Ещё подойдут</h3><div class="c-alt">${alt.map(x => setCard(x.s, 'mini')).join('')}</div>` : ''}
      <div class="c-again"><button type="button" class="btn ghost" data-again>Пройти заново</button><span>В корзине можно добавить открытку и упаковку</span></div></div>`;
    pn.classList.remove('in'); void pn.offsetWidth; pn.classList.add('in');
    bindAdd(pn);
    $('[data-again]', pn).onclick = () => { a = {}; i = 0; ask(); pn.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    pn.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  ask();
}

/* ---------- запуск ---------- */
shell();
const app = $('#app');
({ a: A, b: B, c: C })[M](app);
renderCart();
window.GIFT = { P, SETS, BOXES, CARDS };
})();
