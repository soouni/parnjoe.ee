/* Jahikalender (#jahikalender) ja jahiajad avalehe ringidele.
   Allikas: jahieeskiri § 3–5, redaktsioon 05.04.2026. Kontrolli igal kevadel.
   Aeg on [algus, lõpp] kujul KKPP (kuu * 100 + päev). Jahiaasta lõpeb veebruari viimasel päeval (229).
   aeg    – pearea tulbad; kolmas väärtus true tähendab eritingimust (viirutatud)
   read   – [kes, viis, algus, lõpp, eritingimus]; "kes" ainult siis, kui aeg sõltub loomast */
(function () {
  'use strict';
  var KA = 'Kaitsealal, hoiualal ja püsielupaigas Keskkonnaameti loal';
  var VHP = 'Varitsus-, hiilimis- ja peibutusjaht', AK = 'Ajujaht ja jaht koeraga';
  var MAHT = 'Küttimismahu kehtestab igal jahiaastal Keskkonnaamet. Kui maht on täis või jaht peatatud, küttida ei tohi.';
  var KOKKU = 'Küttimismaht lepitakse igal aastal kokku jahindusnõukogus.';
  var RYHMAD = [
    { nimi: 'Suurulukid', liigid: [
      { id: 'poder', nimi: 'Põder', aeg: [[915, 1215]], read: [['pull', VHP, 915, 1215], ['pull', AK, 1001, 1215], ['lehm ja vasikas', 'Kõik lubatud viisid', 1001, 1215]], markus: KOKKU },
      { id: 'punahirv', nimi: 'Punahirv', aeg: [[815, 215]], read: [['pull', VHP, 901, 215], ['pull', AK, 1001, 215], ['lehm ja vasikas', VHP, 815, 131], ['lehm ja vasikas', AK, 1001, 131]], markus: KOKKU },
      { id: 'metskits', nimi: 'Metskits', aeg: [[601, 131]], read: [['sokk', VHP, 601, 131], ['sokk', AK, 1001, 131], ['kits ja tall', 'Varitsus- ja hiilimisjaht', 901, 131], ['kits ja tall', AK, 1001, 131]], markus: 'Koertest on lubatud FCI 3. ja 4. rühm ning 6. rühma väikesed koerad. ' + KOKKU },
      { id: 'metssiga', nimi: 'Metssiga', aeg: [[101, 1231]], read: [['', 'Varitsus-, hiilimis- ja ajujaht', 101, 1231], ['', 'Jaht koeraga', 1001, 331], ['', 'Jaht koeraga haiguse tõkestamiseks, Keskkonnaameti määratud juhtudel', 401, 930, true]], markus: KOKKU },
      { id: 'hunt', nimi: 'Hunt', aeg: [[1101, 229]], read: [['', 'Peibutus-, varitsus-, hiilimis- ja ajujaht, piirdelipud ja koer', 1101, 229]], maht: true, markus: 'Hooajal 2026/2027 on Eestis lubatud küttida 110 hunti (Keskkonnaamet, 2. november 2026). Kontrolli enne jahti JAHISest vaba mahtu. ' + MAHT },
      // Kui Keskkonnaamet ilvesejahi taas lubab: aeg [[1201, 229]], sest jahieeskirjas on see aeg endiselt olemas (§ 5 lg 3).
      { id: 'ilves', nimi: 'Ilves', silt: 'Küttida ei tohi', keelatud: true, aeg: [], read: [], markus: 'Ilvesejahti ei ole Eestis lubatud alates 2016. aastast ja Keskkonnaamet ei anna luba ka hooajal 2026/2027. Erandina saab taotleda luba kahju tekitava ilvese küttimiseks. Jahieeskirjas on ilvese jahiaeg 1. detsembrist veebruari lõpuni, aga ilma küttimismahuta see ei kehti.' },
      { id: 'karu', nimi: 'Karu', silt: 'Ainult Keskkonnaameti loal', aeg: [[101, 1231, true]], read: [['', 'Varitsus- ja hiilimisjaht ning jaht koeraga. Aja ja ulatuse määrab luba', 101, 1231, true]], markus: 'Luba antakse kahjustuste vältimiseks või siis, kui karu ohustab inimest. Poegadega emakaru ei tohi küttida.' },
      { id: 'hallhyljes', nimi: 'Hallhüljes', aeg: [[415, 1231]], read: [['', 'Varitsus- ja hiilimisjaht', 415, 1231]], maht: true, markus: MAHT }
    ] },
    { nimi: 'Väikeulukid', liigid: [
      { id: 'rebane', nimi: 'Rebane', aeg: [[801, 331]], read: [['', 'Peibutus-, varitsus- ja hiilimisjaht, kastlõks', 801, 331], ['', 'Uru- ja ajujaht, koer, piirdelipud', 1001, 229], ['', KA, 301, 430, true]] },
      { id: 'kahrik', nimi: 'Kährik', aeg: [[101, 1231]], read: [['', 'Peibutus-, varitsus- ja hiilimisjaht, kastlõks', 101, 1231], ['', 'Uru- ja ajujaht, koer, piirdelipud', 1001, 229], ['', KA, 301, 430, true]] },
      { id: 'saakal', nimi: 'Šaakal', aeg: [[1001, 229]], read: [['', 'Peibutus-, varitsus-, hiilimis- ja ajujaht, koer, piirdelipud', 1001, 229], ['', KA, 301, 430, true]] },
      { id: 'mager', nimi: 'Mäger', aeg: [[901, 229]], read: [['', 'Varitsus- ja hiilimisjaht, kastlõks', 901, 229], ['', 'Uru- ja ajujaht, koer', 1001, 229], ['', KA, 301, 430, true]], markus: 'Urujaht on keelatud, kui urusüsteemil on üle 10 suudme.' },
      { id: 'nugis', nimi: 'Metsnugis ja kivinugis', aeg: [[1001, 331]], read: [['', 'Varitsus- ja hiilimisjaht, kastlõks, püünisraud puul või ehitises', 1001, 331], ['', 'Jaht koeraga', 1001, 229], ['', KA + ': jaht koeraga', 301, 430, true], ['', KA + ': varitsus, hiilimine, kastlõks', 401, 430, true]] },
      { id: 'tuhkur', nimi: 'Tuhkur', aeg: [[1001, 331]], read: [['', 'Varitsus- ja hiilimisjaht, kastlõks, püünisraud puul või ehitises', 1001, 331], ['', 'Jaht koeraga', 1001, 229]] },
      { id: 'mink', nimi: 'Mink', aeg: [[101, 1231]], read: [['', 'Varitsus- ja hiilimisjaht, kastlõks', 101, 1231], ['', 'Jaht koeraga', 1001, 229], ['', KA, 301, 430, true]] },
      { id: 'janes', nimi: 'Halljänes ja valgejänes', aeg: [[1001, 229]], read: [['', 'Aju-, otsi-, hiilimis- ja varitsusjaht ning jaht koeraga', 1001, 229]], markus: 'FCI 5. rühma koeraga ei tohi jänesejahti pidada.' },
      { id: 'ondatra', nimi: 'Ondatra', aeg: [[1001, 229]], read: [['', 'Mõrd, piirdevõrk, varitsus- ja hiilimisjaht', 1001, 229]] },
      { id: 'kobras', nimi: 'Kobras', aeg: [[801, 415]], read: [['', 'Varitsus- ja hiilimisjaht, urujaht FCI 3. ja 4. rühma koeraga', 801, 415], ['', 'Mõrd, piirdevõrk, püünisraud', 801, 315], ['', 'Jaht koeraga', 1001, 229]], markus: 'Pärnu jõel on koprajaht suudmest kuni Pärnu–Rakvere–Sõmeru maantee sillani aasta ringi keelatud, kui Keskkonnaamet pole luba andnud. Sama kehtib Võrtsjärvel, Emajõel ning Narva ja Kasari jõel.' }
    ] },
    { nimi: 'Linnud', liigid: [
      { id: 'kaelustuvi', nimi: 'Kaelustuvi', aeg: [[801, 1031]], read: [['', 'Peibutus-, varitsus- ja hiilimisjaht, FCI 7. ja 8. rühma koer', 801, 1031]] },
      { id: 'part', nimi: 'Partlased', aeg: [[820, 1031], [1101, 1130, true]], read: [['', 'Peibutus-, varitsus-, hiilimis- ja otsijaht, koer', 820, 1031], ['', 'Ainult merel, Võrtsjärvel, Peipsi ja Pihkva järvel ning Narva veehoidlal', 1101, 1130, true]], markus: 'Viupart, rääkspart, piilpart, sinikael-part, luitsnokk-part, mustvaeras ja sõtkas.' },
      { id: 'kajakas', nimi: 'Kajakalised', aeg: [[820, 1031], [1101, 1130, true]], read: [['', 'Peibutus-, varitsus-, hiilimis- ja otsijaht, koer', 820, 1031], ['', 'Ainult merel, Võrtsjärvel, Peipsi ja Pihkva järvel ning Narva veehoidlal', 1101, 1130, true]], markus: 'Naerukajakas, kalakajakas, hõbekajakas ja merikajakas. Arvukuse reguleerimiseks on lubatud ka kastlõks ja varesemõrd.' },
      { id: 'hani', nimi: 'Haned ja lagled', aeg: [[920, 1130], [315, 531, true]], read: [['', 'Hallhani, rabahani, suur-laukhani ja kanada lagle: varitsus-, hiilimis- ja peibutusjaht, koer', 920, 1130], ['', 'Valgepõsk-lagle: ainult seal, kus need linnud põldu kahjustavad', 920, 1130, true], ['', 'Suur-laukhani, kanada lagle ja valgepõsk-lagle: põllul kahjustuste vältimiseks Keskkonnaameti loal', 315, 531, true]] },
      { id: 'kurvits', nimi: 'Metskurvits', aeg: [[801, 1130]], read: [['', 'Otsi-, varitsus- ja hiilimisjaht, FCI 7. ja 8. rühma koer', 801, 1130]] },
      { id: 'kormoran', nimi: 'Kormoran', aeg: [[801, 1130]], read: [['', 'Otsi-, varitsus- ja hiilimisjaht, FCI 7. ja 8. rühma koer', 801, 1130]] },
      { id: 'nurmkana', nimi: 'Nurmkana', aeg: [[901, 1031]], read: [['', 'Otsijaht FCI 7. ja 8. rühma koeraga', 901, 1031]] },
      { id: 'faasan', nimi: 'Jahifaasan', aeg: [[1001, 229]], read: [['', 'Otsi-, varitsus- ja hiilimisjaht, koer', 1001, 229]] },
      { id: 'vares', nimi: 'Hallvares ja kodutuvi', aeg: [[701, 331]], read: [['', 'Peibutus-, hiilimis- ja varitsusjaht, varesemõrd', 701, 331]] },
      { id: 'hallrastas', nimi: 'Künnivares ja hallrästas', silt: 'Väljaspool pesitsusaega', aeg: [[801, 331, true]], read: [['', 'Varitsus- ja hiilimisjaht kahjustuste vältimiseks', 801, 331, true]], markus: 'Jahieeskiri kuupäevi ei anna, vaid lubab jahti väljaspool pesitsusaega. August kuni märts on märgitud EJSi jahikalendri järgi.' }
    ] }
  ];

  var KUUD = ['jaanuar', 'veebruar', 'märts', 'aprill', 'mai', 'juuni', 'juuli', 'august', 'september', 'oktoober', 'november', 'detsember'];
  var KUUL = ['jaanuaril', 'veebruaril', 'märtsil', 'aprillil', 'mail', 'juunil', 'juulil', 'augustil', 'septembril', 'oktoobril', 'novembril', 'detsembril'];
  var PAEVI = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var paev = function (d) { return d === 229 ? 'veebruari lõpp' : d % 100 + '. ' + KUUD[Math.floor(d / 100) - 1]; };
  var silt = function (a) { return a[0] === 101 && a[1] === 1231 ? 'Aasta ringi' : paev(a[0]) + ' – ' + paev(a[1]); };
  var sees = function (d, a) { return a[0] <= a[1] ? d >= a[0] && d <= a[1] : d >= a[0] || d <= a[1]; };

  window.JAHIAJAD = {};
  RYHMAD.forEach(function (r) { r.liigid.forEach(function (l) { if (l.aeg.length) window.JAHIAJAD[l.id] = { id: l.id, from: l.aeg[0][0], to: l.aeg[0][1], label: silt(l.aeg[0]) }; }); });

  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  // Koht aastaribal protsentides; iga kuu on sama lai, nagu päises.
  var koht = function (d, lopp) { var m = Math.floor(d / 100) - 1; return (m + (d % 100 - (lopp ? 0 : 1)) / PAEVI[m]) / 12 * 100; };
  var riba = function (ajad) {
    var b = el('span', 'kal-riba');
    b.setAttribute('aria-hidden', 'true');
    ajad.forEach(function (a) {
      (a[0] <= a[1] ? [[a[0], a[1]]] : [[a[0], 1231], [101, a[1]]]).forEach(function (o) {
        var s = el('span', a[2] ? 'eri' : ''), x = koht(o[0]);
        s.style.left = x + '%';
        s.style.width = koht(o[1], true) - x + '%';
        b.append(s);
      });
    });
    b.append(el('i'));
    return b;
  };

  // Jahiviis koos sellega, keda see puudutab ("Pull: varitsusjaht").
  var viis = function (x) {
    var v = el('span', 'kal-viis');
    if (x[0]) v.append(el('strong', '', x[0][0].toUpperCase() + x[0].slice(1) + ': '));
    v.append(x[0] ? x[1][0].toLowerCase() + x[1].slice(1) : x[1]);
    return v;
  };
  // Looma seis päeval d: liik on filtri jaoks, tekst ja klass sildi jaoks.
  var seisund = function (l, d) {
    var a = l.aeg.filter(function (x) { return sees(d, x); }), liik = a.some(function (x) { return !x[2]; }) ? 'lahti' : a.length ? 'eri' : 'kinni';
    var koik = [], praegu = [];
    l.read.forEach(function (x) {
      if (x[0] && koik.indexOf(x[0]) < 0) koik.push(x[0]);
      if (x[0] && sees(d, [x[2], x[3]]) && praegu.indexOf(x[0]) < 0) praegu.push(x[0]);
    });
    return { liik: liik, klass: l.keelatud ? 'keelatud' : liik, tekst: liik === 'eri' ? 'erandina' : liik === 'kinni' ? (l.keelatud ? 'keelatud' : 'jahirahu') :
      l.maht ? 'mahu piires' : praegu.length < koik.length ? 'ainult ' + praegu.join(', ') : 'jahiaeg' };
  };

  var read = [], tabel = $('kal-tabel');
  RYHMAD.forEach(function (r) {
    var osa = el('section');
    osa.append(el('h2', '', r.nimi));
    r.liigid.forEach(function (l) {
      var a = el('a', 'kal-loom'), pilt = el('img'), nimi = el('span', 'kal-nimi'), seis = el('span', 'kal-seis');
      a.href = '#loom-' + l.id;
      pilt.src = 'img/liigid/' + l.id + '.jpg'; pilt.alt = ''; pilt.width = pilt.height = 56; pilt.loading = 'lazy';
      nimi.append(el('strong', '', l.nimi), el('span', '', l.silt || silt(l.aeg[0])));
      a.append(pilt, nimi, riba(l.aeg), seis);
      osa.append(a);
      read.push({ l: l, a: a, seis: seis });
    });
    tabel.append(osa);
  });

  var tana = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Tallinn', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  var tapne = function (d) { return d % 100 + '. ' + KUUL[Math.floor(d / 100) - 1]; };
  // Sama kasutab loomad.js.
  window.JAHIKALENDER = { ryhmad: RYHMAD, kuud: KUUD, tana: +tana.slice(5, 7) * 100 + +tana.slice(8, 10), tapne: tapne, seis: seisund, silt: silt, riba: riba, viis: viis, el: el };
  var valik = $('kal-paev'), filter = '', nupud = Array.from(document.querySelectorAll('[data-naita]'));
  var naita = function () {
    var iso = valik.value || tana, d = +iso.slice(5, 7) * 100 + +iso.slice(8, 10), loomad = { lahti: [], eri: [], kinni: [] };
    tabel.style.setProperty('--paev', (koht(d) + koht(d, true)) / 2 + '%');
    $('kal-tapne').textContent = tapne(d);
    read.forEach(function (r) {
      var s = seisund(r.l, d);
      r.seis.textContent = s.tekst;
      r.seis.className = 'kal-seis ' + s.klass;
      r.a.hidden = !!filter && filter !== s.liik;
      loomad[s.liik].push(r.l);
    });
    nupud.forEach(function (n) {
      var k = n.dataset.naita, naod = n.querySelector('.kal-naod');
      n.setAttribute('aria-pressed', String(k === filter));
      n.querySelector('b').textContent = loomad[k].length;
      naod.replaceChildren.apply(naod, loomad[k].slice(0, 6).map(function (l) { var p = el('img'); p.src = 'img/liigid/' + l.id + '.jpg'; p.alt = ''; p.width = p.height = 40; return p; }));
    });
    document.querySelectorAll('#kal-tabel > section').forEach(function (o) { o.hidden = !o.querySelector('.kal-loom:not([hidden])'); });
    $('kal-naitan').textContent = { '': 'Näitan kõiki loomi ja linde.', lahti: 'Näitan neid, keda tohib küttida.', eri: 'Näitan neid, keda tohib küttida ainult erandina.', kinni: 'Näitan neid, keda küttida ei tohi.' }[filter];
    $('kal-koik').hidden = !filter;
    $('kal-tana').hidden = iso === tana;
  };
  var liigu = function (n) {
    var t = new Date((valik.value || tana) + 'T12:00:00Z');
    t.setUTCDate(t.getUTCDate() + n);
    valik.value = t.toISOString().slice(0, 10);
    naita();
  };
  valik.value = tana;
  valik.addEventListener('change', naita);
  $('kal-eelmine').addEventListener('click', function () { liigu(-1); });
  $('kal-jargmine').addEventListener('click', function () { liigu(1); });
  nupud.forEach(function (n) { n.addEventListener('click', function () { filter = filter === n.dataset.naita ? '' : n.dataset.naita; naita(); }); });
  $('kal-koik').addEventListener('click', function () { filter = ''; naita(); nupud[0].focus({ preventScroll: true }); });
  $('kal-tana').addEventListener('click', function () { valik.value = tana; naita(); valik.focus(); });
  naita();
})();
