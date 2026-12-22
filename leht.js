(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rahulik = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Pilt: kaheksa peidetud lugu */
const LOOD = {
  jogi: ['Sauga jõgi', '78,4 km pikk ja suubub Pärnu linnas Pärnu jõkke. Küla sai oma nime just jõe järgi.'],
  parn: ['Pärn või mitte?', 'Pärnapuu on üks kolmest võimalikust nime lähtekohast. Kindlalt ei tea keegi.'],
  karu: ['Karu nimes', 'Nime taga võib olla vana germaani sõna, mis tähendas karu. Keri alla ja vali ise.'],
  lehm: ['Muuu!', '2002. aastal oli Pärnjõel umbes 300 lüpsilehma. Inimesi oli külas ainult 250.'],
  rong: ['Viimane rong', 'Umbes 3 km kaugusel Viluveres peatus rong. 8. detsembril 2018 lõppes Lelle ja Pärnu vahel reisirongiliiklus.'],
  kool: ['Üle saja aasta vana', 'Pärnjõe kool alustas 1920. aastal, sest lapsevanemad palusid kooli kodu lähedale. Praegune maja valmis 1995.'],
  kivi: ['Kivi mäletab', 'Vana koolimaja juures on kivi kirjaga „Siin asus 1920–1995 Pärnjõe kool“.'],
  raamat: ['Rändav raamatukogu', 'Raamatukogu on elanud isegi talus, sovhoosi kontoris ja kortermajas. Nüüd on see koolimajas.']
};
const VIHJE = matchMedia('(max-width:820px)').matches ? 'Lohista pilti ja vajuta asjadele. Igaühe taga on lugu.' : 'Vajuta pildil asjadele. Igaühe taga on lugu.';
$('#vihje').textContent = VIHJE;
const fakt = $('#fakt'), leitud = new Set();
let viimane;
function ava(g) {
  const k = g.dataset.k;
  $('h2', fakt).textContent = LOOD[k][0];
  $('p', fakt).textContent = LOOD[k][1];
  fakt.hidden = true; void fakt.offsetWidth; fakt.hidden = false;
  g.classList.remove('sees'); void g.getBoundingClientRect(); g.classList.add('sees', 'leitud');
  leitud.add(k); viimane = g;
  $('#leitud').textContent = leitud.size + '/8';
  $('#vihje').textContent = leitud.size === 8 ? 'Kõik leitud! Oled valmis viktoriiniks.' : VIHJE;
}
function sulge(tagasi) { fakt.hidden = true; if (tagasi && viimane) viimane.focus({ preventScroll: true }); }
$$('.hot').forEach(g => {
  g.addEventListener('click', () => ava(g));
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ava(g); } });
});
$('.x').addEventListener('click', () => sulge(true));
addEventListener('keydown', e => { if (e.key === 'Escape' && !fakt.hidden) sulge(true); });
new IntersectionObserver(([e]) => { if (!e.isIntersecting) sulge(false); }).observe($('.hero'));
const pan = $('.pan'); pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) * .3;

/* Päev ja öö */
$('.sun').addEventListener('click', e => {
  const oo = $('.hero').classList.toggle('oo');
  e.currentTarget.setAttribute('aria-pressed', oo);
});

/* Nimi */
const NIMI = {
  puu: 'Pärn on kõige lihtsam seletus. Aga nimi on nii vana (1260. aastal kirjutati „Perona“), et puu võib olla ka juhus.',
  mees: 'Pern või Pernu oli germaani mehenimi. Võib-olla oli jõgi kunagi lihtsalt kellegi jõgi.',
  karu: 'Germaani mehenime taga arvatakse olevat sõna, mis tähendas karu. Siis elaksid pärnjõelased karujõe ääres.'
};
$$('.picks button').forEach(b => b.addEventListener('click', () => {
  $$('.picks button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('#nimevastus').textContent = NIMI[b.dataset.n] + ' Õiget vastust ei tea keegi.';
}));

/* Ajariba */
const AEG = [
  [1260, 'Perona', 'Nii on jõe nimi kirja pandud. Hiljem sai selle järgi nime ka küla.'],
  [1795, 'Pern Joe Jürri', 'Nii kirjutati üles talupoeg Jüri, kes elas Vändra mõisa all. Pärnjõe nimi on paberil.'],
  [1920, 'Kool saab alguse', 'Vanemad ei tahtnud väikseid lapsi kaugele kooli saata ja palusid oma kooli. Alguses oli kaks klassi.'],
  [1927, 'Rong tuleb', 'Viluvere jaam ja raudtee said valmis. Viluverest läks haruraudtee Vändrasse.'],
  [1948, 'Kolhoos nimega Leek', 'Jaanuaris loodi Pärnjõel kolhoos. Hiljem sai külast Pärnjõe sovhoosi keskus.'],
  [1970, 'Sügislilled hakkavad laulma', 'Pärnjõel sündis naisansambel, mis tegutses veel ka 45 aastat hiljem.'],
  [1977, 'Küla kasvab', 'Pärnjõega liideti Laane küla ja osa Kärneri külast.'],
  [1985, '270 töötajat', 'Nii palju inimesi oli sovhoosil palgal. 2002. aastaks oli selle asemel tegutsevas ettevõttes alles 32.'],
  [1995, 'Uus koolimaja', 'Kool kolis uude majja. Vana maja jäi tee äärde seisma.'],
  [2018, 'Viimane rong', '8. detsembril lõppes reisirongiliiklus Lelle ja Pärnu vahel.'],
  [2023, 'Võitlus kooli pärast', 'Vald kaotas koolist 7.–9. klassi. Kooli toetuseks koguti üle 400 allkirja ja vanemad läksid kohtusse, aga otsus jäi kehtima.'],
  [2024, '201 inimest', 'Nii palju elas Pärnjõel aprillis. Märtsis otsustas vald rahvamaja sulgeda.'],
  [2026, 'Kool on 106', 'Veebruaris tähistas kool sünnipäeva. Lugu jätkub.']
];
const riba = $('#aegriba'), aasta = $('#aasta');
let naidatud = 1260, raf;
function aeg() {
  const i = +riba.value, [a, p, t] = AEG[i];
  $('#aeg-p').textContent = p; $('#aeg-t').textContent = t;
  riba.setAttribute('aria-valuetext', a + ': ' + p);
  $('#tagasi').disabled = i === 0; $('#edasi').disabled = i === AEG.length - 1;
  cancelAnimationFrame(raf);
  loe(naidatud, a, v => { naidatud = v; aasta.textContent = v; }, r => raf = r);
}
function loe(a, b, f, hoia) {
  if (rahulik) return f(b);
  const t0 = performance.now();
  const s = t => { const k = Math.min(1, Math.max(0, (t - t0) / 450)), e = 1 - (1 - k) ** 3; f(Math.round(a + (b - a) * e)); if (k < 1) hoia(requestAnimationFrame(s)); };
  hoia(requestAnimationFrame(s));
}
riba.max = AEG.length - 1;
riba.addEventListener('input', aeg);
$('#tagasi').addEventListener('click', () => { riba.value--; aeg(); });
$('#edasi').addEventListener('click', () => { riba.value++; aeg(); });
aeg();

/* Rahvaarv: 350 täppi */
const tapid = $('#tapid');
tapid.innerHTML = '<i></i>'.repeat(350);
const jrk = sega(tapid.children);
const RAHVAS = {
  350: 'Ligi 350 inimest. Sovhoosi aeg oli just läbi saanud.',
  250: 'Umbes 250 inimest. Kuuest kortermajast kolm seisid tühjana.',
  212: '212 inimest rahvaloenduse järgi.',
  201: '201 inimest. Küla on väiksem, aga kool ja raamatukogu tegutsevad edasi.'
};
let arv = 350, raf2;
$$('.years button').forEach(b => b.addEventListener('click', () => {
  const n = +b.dataset.p;
  $$('.years button').forEach(x => x.setAttribute('aria-pressed', x === b));
  jrk.forEach((e, i) => { e.style.transitionDelay = rahulik ? '0s' : (i % 40) * 12 + 'ms'; e.classList.toggle('ara', i >= n); });
  setTimeout(() => jrk.forEach(e => e.style.transitionDelay = '0s'), 1300);
  $('#arv-t').textContent = RAHVAS[n];
  cancelAnimationFrame(raf2);
  loe(arv, n, v => { arv = v; $('#arv').textContent = v; }, r => raf2 = r);
}));

/* Kaardid */
$$('.card').forEach(c => {
  const f = $('.f', c), t = $('.b', c); t.setAttribute('aria-hidden', 'true');
  c.addEventListener('click', () => {
    const lahti = c.getAttribute('aria-expanded') !== 'true';
    c.setAttribute('aria-expanded', lahti); f.setAttribute('aria-hidden', lahti); t.setAttribute('aria-hidden', !lahti);
  });
});

/* Viktoriin: õige vastus on esimene, järjekord segatakse */
const KYS = [
  ['Mis jõe ääres Pärnjõe on?', ['Sauga', 'Navesti', 'Halliste'], 'Sauga jõgi voolab kohe küla kõrval.'],
  ['Kui palju inimesi elas Pärnjõel 2024. aasta aprillis?', ['201', '101', '501'], 'Rahvastikuregistri järgi 201.'],
  ['Mis aastal Pärnjõe kool alustas?', ['1920', '1950', '1995'], 'Praegune maja on 1995. aastast, kool ise 75 aastat vanem.'],
  ['Mis loom võib Pärnjõe nimes peidus olla?', ['Karu', 'Põder', 'Hunt'], 'Vana germaani sõna tähendas karu.'],
  ['Mis oli 1948. aastal loodud kolhoosi nimi?', ['Leek', 'Koit', 'Sõprus'], 'Kolhoos Leek loodi jaanuaris 1948.'],
  ['Mis juhtus 8. detsembril 2018?', ['Reisirongid lõpetasid sõitmise', 'Avati uus koolimaja', 'Loodi ansambel Sügislilled'], 'Lelle ja Pärnu vahel reisironge enam ei käi.']
];
const mang = $('#mang');
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === 'button') e.type = 'button'; return e; };
let nr, oigeid;
function sega(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }
function algus() { nr = 0; oigeid = 0; kysi(); }
function kysi() {
  const [k, v, s] = KYS[nr];
  mang.replaceChildren(el('p', 'nr', `${nr + 1} / ${KYS.length}`));
  const q = el('h3', 'q', k); q.tabIndex = -1; mang.append(q);
  const o = el('div', 'opts'), fb = el('p', 'fb'); fb.setAttribute('aria-live', 'polite');
  sega(v).forEach(x => {
    const b = el('button', '', x);
    b.addEventListener('click', () => {
      const ok = x === v[0]; if (ok) oigeid++;
      [...o.children].forEach(y => { y.disabled = true; if (y.textContent === v[0]) y.classList.add('oige'); });
      if (!ok) b.classList.add('vale');
      fb.textContent = (ok ? 'Õige! ' : `Seekord mitte, õige on ${v[0]}. `) + s;
      const e = el('button', 'go', nr < KYS.length - 1 ? 'Edasi' : 'Vaata tulemust');
      e.addEventListener('click', () => ++nr < KYS.length ? kysi() : lopp());
      mang.append(e); e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'nearest' });
    });
    o.append(b);
  });
  mang.append(o, fb); q.focus({ preventScroll: true });
}
function lopp() {
  const n = KYS.length;
  const t = oigeid === n ? 'Põline pärnjõelane! Sulle võiks külas juba tänava anda.' : oigeid >= 4 ? 'Peaaegu oma inimene. Veel üks tiir lehel ja oled kohalik.' : oigeid >= 2 ? 'Sõitsid vist kunagi läbi. Järgmine kord tee peatus.' : 'Tere tulemast! Keri üles ja alusta jõest.';
  const r = el('p', 'res', `${oigeid}/${n}`), p = el('p', 'lead', t), d = el('div', 'btns');
  r.tabIndex = -1;
  const j = el('button', 'go', 'Jaga tulemust'), u = el('button', 'go alt', 'Proovi uuesti');
  j.addEventListener('click', async () => {
    const text = `Sain Pärnjõe viktoriinis ${oigeid}/${n}. Kui pärnjõelane sina oled?`, url = 'https://www.parnjoe.ee/#viktoriin';
    try { if (navigator.share) await navigator.share({ text, url }); else { await navigator.clipboard.writeText(text + ' ' + url); j.textContent = 'Kopeeritud!'; } }
    catch (e) { if (e.name !== 'AbortError') j.textContent = 'Jagamine ei õnnestunud'; }
  });
  u.addEventListener('click', algus);
  d.append(j, u); mang.replaceChildren(r, p, d); r.focus({ preventScroll: true });
  if (oigeid >= 4 && !rahulik) konfetid();
}
function konfetid() {
  const s = $('#viktoriin'), h = s.offsetHeight + 60;
  for (let i = 0; i < 70; i++) {
    const c = el('i', 'conf'); c.style.left = Math.random() * 100 + '%'; c.style.background = ['#ffdd33', '#2447f9', '#fff', '#7bd148', '#ff8fc4'][i % 5]; s.append(c);
    c.animate([{ transform: 'none' }, { transform: `translate(${Math.random() * 160 - 80}px,${h}px) rotate(${Math.random() * 1400 - 700}deg)` }], { duration: 1800 + Math.random() * 1800, delay: Math.random() * 500, easing: 'cubic-bezier(.3,.2,.7,1)', fill: 'backwards' }).onfinish = () => c.remove();
  }
}
$('#alusta').addEventListener('click', algus);
})();
