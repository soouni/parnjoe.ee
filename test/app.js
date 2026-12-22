(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };

  /* Sisu failist sisu.js. Tühja välja kohta lehel ei näidata. */
  document.querySelectorAll('[data-sisu]').forEach(function (e) {
    var key = e.dataset.sisu, v = SISU[key];
    if (!v) { (e.closest('[data-peida]') || e).hidden = true; return; }
    e.textContent = v;
    if (key === 'telefon' || key === 'epost') {
      var a = el('a', '', v);
      a.href = key === 'epost' ? 'mailto:' + v : 'tel:' + v.replace(/[^\d+]/g, '');
      a.style.overflowWrap = 'anywhere';
      e.replaceChildren(a);
    }
  });

  /* Menüü */
  var menu = $('pj-menu'), menuBtn = $('pj-menubtn');
  var setMenu = function (open) {
    menu.classList.toggle('avatud', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('avatud')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('#pj-menu, #pj-menubtn')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('avatud')) { setMenu(false); menuBtn.focus(); }
  });

  /* Avalehe ringid. Kuupäevad tulevad failist kalender.js, siin on ainult lühimärkused. */
  var LIIGID = [
    Object.assign({ name: 'Põder', note: 'Septembris ainult pull. Ajujaht alates 1. oktoobrist.' }, JAHIAJAD.poder),
    Object.assign({ name: 'Punahirv', note: 'Pull 1. septembrist, lehm ja vasikas 31. jaanuarini. Ajujaht alates 1. oktoobrist.' }, JAHIAJAD.punahirv),
    Object.assign({ name: 'Metskits', note: 'Kits ja tall alates 1. septembrist. Ajujaht alates 1. oktoobrist.' }, JAHIAJAD.metskits),
    Object.assign({ name: 'Metssiga', note: 'Jahikoeraga üldjuhul 1. oktoobrist 31. märtsini.' }, JAHIAJAD.metssiga),
    Object.assign({ name: 'Hunt', note: 'Ainult Keskkonnaameti küttimismahu piires. Kontrolli vaba mahtu JAHISest.' }, JAHIAJAD.hunt),
    Object.assign({ name: 'Rebane', note: 'Ajujaht ja jaht koeraga 1. oktoobrist veebruari lõpuni.' }, JAHIAJAD.rebane)
  ];
  var KUUD = ['jaanuar', 'veebruar', 'märts', 'aprill', 'mai', 'juuni', 'juuli', 'august', 'september', 'oktoober', 'november', 'detsember'];
  var PAEVI = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  LIIGID.forEach(function (s) {
    JAHIKALENDER.ryhmad.forEach(function (r) {
      r.liigid.forEach(function (l) { if (l.id === s.id) s.seis = JAHIKALENDER.seis(l, JAHIKALENDER.tana); });
    });
    s.lahti = s.seis.liik === 'lahti';
  });
  // Kuupäev Eesti aja järgi, kujul AAAA-KK-PP.
  var isoToday = function () {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Tallinn', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  };
  var iso = isoToday().split('-'), now = +iso[1] - 1, day = +iso[2];
  // Avatud osa kuust [algus, lõpp] vahemikus 0–1 või null.
  var part = function (s, m) {
    var ranges = s.from <= s.to ? [[s.from, s.to]] : [[s.from, 1231], [101, s.to]], n = PAEVI[m], res = null;
    ranges.forEach(function (r) {
      var lo = Math.max(r[0], (m + 1) * 100 + 1), hi = Math.min(r[1], (m + 1) * 100 + n);
      if (lo <= hi) res = [(lo % 100 - 1) / n, (hi % 100) / n];
    });
    return res;
  };
  var CX = 320, CY = 16, RR = 236;
  var pt = function (deg, r) { var t = deg * Math.PI / 180; return [CX + r * Math.cos(t), CY + r * Math.sin(t)]; };
  var seg = function (m, a, b) {
    var start = 165 - 12.5 * m - 0.8, p = pt(start - 10.9 * a, RR), q = pt(start - 10.9 * b, RR);
    return 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ' A' + RR + ' ' + RR + ' 0 0 0 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ' ';
  };
  var buttons = Array.from(document.querySelectorAll('[data-liik]'));
  var pick = function (i) {
    var s = LIIGID[i], open = s.lahti, gOpen = '', gClosed = '';
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.liik === i)); });
    $('kuud').replaceChildren.apply($('kuud'), KUUD.map(function (k, m) {
      var o = part(s, m), A = (o ? o[0] * 100 : 0) + '%', B = (o ? o[1] * 100 : 0) + '%';
      gClosed += seg(m, 0, 1);
      if (o) gOpen += seg(m, o[0], o[1]);
      var col = el('span'), bar = el('span');
      col.style.cssText = 'flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;color:#3d3528;font:' + (m === now ? 600 : 400) + ' 14px Oswald,sans-serif';
      bar.style.cssText = 'width:100%;height:16px;box-sizing:border-box;border:2px solid ' + (m === now ? '#2a2318' : 'transparent') +
        ';background:linear-gradient(90deg,#cfc19f ' + A + ',#b8862f ' + A + ' ' + B + ',#cfc19f ' + B + ') border-box';
      col.append(bar, el('span', '', k[0].toUpperCase()));
      return col;
    }));
    $('kaar-kinni').setAttribute('d', gClosed);
    $('kaar-lahti').setAttribute('d', gOpen);
    $('valik-nimi').textContent = s.name;
    $('valik-aeg').textContent = s.label;
    $('valik-markus').textContent = s.note;
    $('valik-loom').href = '#loom-' + s.id;
    $('valik-loom').textContent = 'Loe lähemalt: ' + s.name.toLowerCase();
    $('valik-seis').textContent = open ? 'Täna ' + s.seis.tekst : 'Jahirahu, algab ' + (s.from % 100) + '. ' + KUUD[Math.floor(s.from / 100) - 1];
    $('valik-seis').classList.toggle('lahti', open);
    $('mootur').setAttribute('aria-label', s.name + ': ' + s.label + '. ' + 'Täna: ' + s.seis.tekst + '.');
  };
  buttons.forEach(function (b) {
    var i = +b.dataset.liik, tag = b.querySelector('.pj-tag'), s = LIIGID[i];
    tag.textContent = s.seis.tekst;
    tag.classList.toggle('lahti', s.lahti);
    b.addEventListener('click', function () { pick(i); });
  });
  $('tana').textContent = day + '. ' + KUUD[now];
  var mid = 165 - 12.5 * now - 0.8 - 10.9 * (day - 0.5) / PAEVI[now], dot = pt(mid, RR), lbl = pt(mid, RR - 40);
  $('tana-punkt').setAttribute('cx', dot[0]); $('tana-punkt').setAttribute('cy', dot[1]);
  $('tana-silt').setAttribute('x', lbl[0]); $('tana-silt').setAttribute('y', lbl[1] + 6);
  pick(Math.max(0, LIIGID.findIndex(function (s) { return s.lahti; })));

  /* Dialoogid: sulgeb rist, Esc või klõps taustal */
  document.querySelectorAll('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      var r = d.getBoundingClientRect();
      var outside = e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
      if (outside || e.target.closest('[data-sulge]')) d.close();
    });
  });

  /* Dokumendid */
  var dokumendid = SISU.dokumendid.filter(function (d) { return d.fail; });
  dokumendid.forEach(function (d) {
    var li = el('li'), a = el('a', '', d.nimi);
    a.href = d.fail;
    li.append(a);
    $('dok-loend').append(li);
  });
  $('ava-dokumendid').hidden = !dokumendid.length;
  $('ava-autorid').addEventListener('click', function () { $('dlg-autorid').showModal(); });
  $('kal-autorid').addEventListener('click', function () { $('dlg-autorid').showModal(); });
  $('ava-dokumendid').addEventListener('click', function () { $('dlg-dokumendid').showModal(); });

  /* Galerii. Näitab ainult fotoga kirjeid; kui ühtegi ei ole, kaovad jaotis ja selle menüülingid. */
  var G = SISU.galerii.filter(function (item) { return item.fail; }), n = G.length, g = Math.min(2, n - 1), rings = $('gal-ringid'), fotoDlg = $('dlg-foto');
  var RINGID = n > 4 ? [-2, -1, 0, 1, 2] : n > 2 ? [-1, 0, 1] : n > 1 ? [0, 1] : [0];
  var photo = function (item) { var img = el('img', 'pj-foto'); img.src = item.fail; img.alt = item.nimi; return img; };
  var drawGallery = function () {
    rings.replaceChildren.apply(rings, RINGID.map(function (k) {
      var i = (g + k + n * 2) % n, dist = Math.abs(k);
      var b = el('button', 'pj-ring ' + ['keskel', 'pj-gal-near', 'pj-gal-side'][dist]), ring = el('span', 'ring');
      b.type = 'button';
      b.style.setProperty('--d', [250, 170, 120][dist] + 'px');
      b.setAttribute('aria-label', G[i].nimi + (k ? '' : ', ava suurelt'));
      ring.append(photo(G[i]));
      b.append(ring, el('span', 'silt', G[i].nimi));
      b.addEventListener('click', function () {
        if (k) { show(i); rings.querySelector('.keskel').focus({ preventScroll: true }); }
        else fotoDlg.showModal();
      });
      return b;
    }));
    $('foto-pealkiri').textContent = G[g].nimi;
    $('suur-pilt').replaceChildren(photo(G[g]));
  };
  var show = function (i) { g = (i + n) % n; drawGallery(); };
  var prev = function () { show(g - 1); }, next = function () { show(g + 1); };
  ['gal-eelmine', 'foto-eelmine'].forEach(function (id) { $(id).addEventListener('click', prev); });
  ['gal-jargmine', 'foto-jargmine'].forEach(function (id) { $(id).addEventListener('click', next); });
  [$('galerii'), fotoDlg].forEach(function (area) {
    var x0 = null, swiped = false;
    area.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var inRings = rings.contains(document.activeElement);
      (e.key === 'ArrowLeft' ? prev : next)();
      if (inRings) rings.querySelector('.keskel').focus({ preventScroll: true });
    });
    area.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; swiped = false; }, { passive: true });
    area.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { swiped = true; (dx > 0 ? prev : next)(); }
    });
    area.addEventListener('click', function (e) { if (swiped) { e.stopPropagation(); swiped = false; } }, true);
  });
  $('galerii').hidden = !n;
  document.querySelectorAll('a[href="#galerii"]').forEach(function (a) { a.hidden = !n; });
  ['gal-eelmine', 'gal-jargmine', 'foto-eelmine', 'foto-jargmine'].forEach(function (id) { $(id).hidden = n < 2; });
  if (n) drawGallery();

  /* Ulukikahju teade: leht ei saada ise midagi, vaid koostab e-kirja */
  var form = $('kahju-vorm'), ready = $('kahju-valmis'), KEY = 'kahjuteade';
  var fields = Array.from(form.elements).filter(function (f) { return f.name && f.name !== 'veebileht'; });
  var store = function (fn) { try { return fn(window.sessionStorage); } catch (e) { return null; } };
  var draft = store(function (s) { return JSON.parse(s.getItem(KEY)); }) || {};
  form.elements.aeg.value = form.elements.aeg.max = isoToday();
  fields.forEach(function (f) { if (draft[f.name]) f.value = draft[f.name]; });
  form.addEventListener('input', function () {
    var d = {};
    fields.forEach(function (f) { d[f.name] = f.value; });
    store(function (s) { s.setItem(KEY, JSON.stringify(d)); });
  });
  /* Fotod: vähendatakse külastaja seadmes, lehelt ei laadita midagi üles */
  var MAX = 5, photos = [], addTile = $('k-lisa'), fileInput = $('k-fotod');
  var shrink = function (file) {
    return createImageBitmap(file, { imageOrientation: 'from-image' }).then(function (bmp) {
      var k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
      c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      bmp.close();
      return new Promise(function (done) { c.toBlob(done, 'image/jpeg', 0.85); });
    }).then(function (blob) {
      return blob ? new File([blob], file.name.replace(/\.[^.]*$/, '') + '.jpg', { type: 'image/jpeg' }) : file;
    }).catch(function () { return file; }); // nt HEIC, mida brauser avada ei oska: jääb originaal
  };
  var thumb = function (p) {
    var box = el('span', 'pj-pisi'), img = el('img');
    img.src = p.url; img.alt = p.file.name;
    img.addEventListener('error', function () { img.replaceWith(el('span', '', p.file.name)); });
    box.append(img);
    return box;
  };
  var drawPhotos = function () {
    $('k-eelvaated').replaceChildren.apply($('k-eelvaated'), photos.map(function (p) {
      var box = thumb(p), x = el('button', '', '×');
      x.type = 'button';
      x.setAttribute('aria-label', 'Eemalda foto ' + p.file.name);
      x.addEventListener('click', function () {
        URL.revokeObjectURL(p.url);
        photos.splice(photos.indexOf(p), 1);
        sendId = '';
        $('k-fotod-olek').textContent = '';
        drawPhotos();
        fileInput.focus();
      });
      box.append(x);
      return box;
    }).concat(photos.length < MAX ? [addTile] : []));
    fileInput.disabled = photos.length >= MAX;
  };
  var submitBtn = form.querySelector('[type=submit]'), SERVER = SISU.kahjuteateServer, sendId = '';
  if (SERVER) {
    $('kahju-sissejuhatus').textContent = 'Teade ja fotod lähevad otse seltsi e-postile. Kodulehele neid ei salvestata.';
  }
  // Sama teate kordussaatmine kannab sama tunnust, et see ei jõuaks seltsini kaks korda.
  form.addEventListener('input', function () { sendId = ''; });
  var send = function (v) {
    var data = new FormData(), abort = new AbortController(), timer = setTimeout(function () { abort.abort(); }, 60000);
    Object.keys(v).forEach(function (k) { data.append(k, v[k]); });
    data.append('veebileht', form.elements.veebileht.value);
    photos.forEach(function (p) { data.append('foto', p.file, p.file.name); });
    sendId = sendId || crypto.randomUUID();
    return fetch(SERVER, { method: 'POST', body: data, headers: { 'Idempotency-Key': sendId }, signal: abort.signal })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); })
      .finally(function () { clearTimeout(timer); });
  };
  fileInput.addEventListener('change', function () {
    var picked = Array.from(fileInput.files), images = picked.filter(function (f) { return /^image\//.test(f.type) || /\.hei[cf]$/i.test(f.name); });
    var take = images.slice(0, MAX - photos.length), msg = [];
    if (images.length < picked.length) msg.push('Lisada saab ainult pilte.');
    if (take.length < images.length) msg.push('Lisada saab kuni ' + MAX + ' fotot, ülejäänud jäid välja.');
    fileInput.value = '';
    $('k-fotod-olek').textContent = take.length ? 'Töötlen fotosid…' : msg.join(' ');
    submitBtn.disabled = fileInput.disabled = true;
    Promise.all(take.map(shrink)).then(function (files) {
      files.forEach(function (f) { photos.push({ file: f, url: URL.createObjectURL(f) }); });
      submitBtn.disabled = false;
      $('k-fotod-olek').textContent = msg.join(' ');
      drawPhotos();
    });
  });
  var shareData = function () {
    return { title: 'Ulukikahju teade', text: $('kahju-tekst').textContent, files: photos.map(function (p) { return p.file; }) };
  };
  var canSharePhotos = function () {
    try { return !!(photos.length && navigator.canShare && navigator.canShare(shareData())); } catch (e) { return false; }
  };
  $('kahju-jaga').addEventListener('click', function () {
    navigator.share(shareData()).then(function () {
      $('kahju-olek').textContent = 'Teade ja fotod on valitud rakenduses. Kontrolli, et need sealt ka ära läksid.';
    }, function (e) {
      if (e.name !== 'AbortError') $('kahju-olek').textContent = 'Siit ei saanud fotosid jagada. Kopeeri tekst ja lisa fotod kirjale ise.';
    });
  });

  var showSent = function () {
    photos.splice(0).forEach(function (p) { URL.revokeObjectURL(p.url); });
    form.reset();
    form.elements.aeg.value = isoToday();
    store(function (s) { s.removeItem(KEY); });
    sendId = '';
    drawPhotos();
    step(true);
    $('kahju-kasitsi').hidden = true;
    $('kahju-juhis').textContent = 'Aitäh! Teade on seltsile saadetud.';
    $('kahju-juhis').focus();
  };
  var step = function (done) { form.hidden = done; ready.hidden = !done; $('kahju-kasitsi').hidden = false; $('kahju-olek').textContent = ''; };
  var showInfo = function () {
    var kind = $('k-uluk').selectedOptions[0].dataset.kahju;
    document.querySelectorAll('[data-info]').forEach(function (p) { p.hidden = p.dataset.info.split(' ').indexOf(kind) < 0; });
    // Nende loomade kahju menetleb Keskkonnaamet: põhinupp on kõne, teade seltsile on lisavõimalus.
    var amet = kind === 'kiskjad' || kind === 'linnud';
    submitBtn.classList.toggle('pj-kuldne', !amet);
    submitBtn.textContent = (SERVER ? 'Saada teade' : 'Koosta teade') + (amet ? ' ka seltsile' : '');
  };
  $('k-uluk').addEventListener('change', showInfo);
  var openDamage = function () { showInfo(); step(false); $('dlg-kahju').showModal(); };
  $('ava-kahju').addEventListener('click', openDamage);
  document.querySelectorAll('[data-ava-kahju]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (menu.contains(a)) menuBtn.focus(); // menüü sulgub, seega läheb fookus pärast akna sulgemist nupule
      openDamage();
    });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var empty = fields.find(function (f) { return f.required && !f.value.trim(); });
    if (empty) { empty.value = ''; empty.reportValidity(); return; }
    var v = {};
    fields.forEach(function (f) { v[f.name] = f.value.trim(); });
    var text = 'Tere!\n\nTeatan ulukikahjust.\n\nKoht: ' + v.koht + '\nMärkasin: ' + v.aeg.split('-').reverse().join('.') +
      '\nUluk: ' + v.uluk + '\n\n' + v.kirjeldus + '\n\n' + v.nimi + '\nTelefon: ' + v.telefon + (photos.length ? '\n\nFotosid: ' + photos.length : '');
    $('kahju-tekst').textContent = text;
    $('kahju-saada').hidden = !SISU.epost;
    $('kahju-saada').href = 'mailto:' + SISU.epost + '?subject=' + encodeURIComponent('Ulukikahju: ' + v.koht) + '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n'));
    var manual = function (failed) {
      $('kahju-juhis').textContent = (failed ? 'Teate saatmine ei õnnestunud, aga sinu tekst on alles. ' : 'Teade on valmis, aga veel saatmata. ') + (SISU.epost
        ? 'Saada see aadressile ' + SISU.epost + '.'
        : 'Seltsi e-posti aadress on lehele veel lisamata.');
      var share = canSharePhotos();
      $('kahju-jaga').hidden = !share;
      $('kahju-saada').classList.toggle('pj-kuldne', !share);
      $('kahju-fotod').replaceChildren.apply($('kahju-fotod'), photos.map(thumb));
      if (share) $('kahju-juhis').textContent += ' Vali „Saada koos fotodega“ ja seejärel oma e-posti rakendus' + (SISU.epost ? '. Saaja aadress tuleb seal ise kirjutada.' : '.');
      else if (photos.length) $('kahju-juhis').textContent += ' See seade ei lisa fotosid ise: lisa need kirjale manusena.';
      step(true);
      $('kahju-juhis').focus();
    };
    if (!SERVER) return manual(false);
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saadan…';
    send(v).then(showSent, function () { manual(true); }).then(function () {
      submitBtn.disabled = false;
      showInfo();
    });
  });
  $('kahju-muuda').addEventListener('click', function () { step(false); });
  $('kahju-kopeeri').addEventListener('click', function () {
    var ok = function () { $('kahju-olek').textContent = 'Tekst on kopeeritud.'; };
    var fail = function () {
      window.getSelection().selectAllChildren($('kahju-tekst'));
      $('kahju-olek').textContent = 'Kopeerimine ei õnnestunud. Tekst on valitud, kopeeri see ise.';
    };
    if (navigator.clipboard) navigator.clipboard.writeText($('kahju-tekst').textContent).then(ok, fail); else fail();
  });
})();

/* Eraldi vaated: hea tava, jäljemäng, jahikalender ja loomade lehed (#loom-<id>) */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var home = $('vaade-avaleht'), homeTitle = document.title, homeY = 0, clicked = false, current = home;
  var pages = [{ el: $('vaade-tava'), title: 'Jahinduse hea tava', hash: '#hea-tava' }, { el: $('vaade-mang'), title: 'Kelle jälg?', hash: '#jaljemang' }, { el: $('vaade-kalender'), title: 'Jahikalender', hash: '#jahikalender' }];
  // Loomalehtedel on üks vaade, mille sisu sõltub aadressist. Kohad jätavad meelde, kus vaade enne linki oli.
  var loomaleht = { el: $('vaade-loom'), title: '', hash: '' }, kohad = {};

  // Millisele vaatele aadress kuulub; avalehe puhul undefined.
  var leia = function (hash) {
    if (hash.slice(0, 6) === '#loom-' && LOOMALEHT.on(hash.slice(6))) return loomaleht;
    var target = document.getElementById(hash.slice(1));
    return pages.find(function (p) { return target && p.el.contains(target); });
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    kohad[location.hash] = window.scrollY;
    if (current === home) homeY = window.scrollY;
    clicked = !('tagasi' in a.dataset && a.hash in kohad);
    // Sama aadress ei tekita hashchange'i, aga vaade peab ikkagi kohale kerima.
    if (a.hash === location.hash) route();
  });
  var route = function () {
    var target = document.getElementById(location.hash.slice(1)), page = leia(location.hash), loom = page === loomaleht;
    if (loom) {
      page.hash = location.hash;
      page.title = LOOMALEHT.naita(location.hash.slice(6));
    } else LOOMALEHT.peata();
    var view = page ? page.el : home;
    if (view !== current || loom) {
      current.hidden = true;
      view.hidden = false;
      current = view;
      document.body.classList.toggle('vaade-tume', !!page);
      document.title = page ? page.title + ' – ' + homeTitle : homeTitle;
      if (!page && !clicked) window.scrollTo({ top: homeY, behavior: 'instant' });
      else if (page && !clicked && location.hash in kohad) window.scrollTo({ top: kohad[location.hash], behavior: 'instant' });
      else if (target) target.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      if (page && location.hash === page.hash) view.querySelector('h1').focus({ preventScroll: true });
    } else if (clicked && target) {
      // Brauser jätab ankru vahele, kui eelmine sujuv kerimine veel käib.
      target.scrollIntoView();
    }
    clicked = false;
  };
  window.addEventListener('hashchange', route);
  route();

  /* Peatükkide riba ja jäljed */
  var links = Array.from(document.querySelectorAll('.tava-rada a'));
  var chapters = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('nahtav');
      links.forEach(function (a) {
        if (a.hash === '#' + en.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('.tava-ptk').forEach(function (s) { chapters.observe(s); });

  /* Halja oksa suund */
  var oksButtons = Array.from(document.querySelectorAll('[data-oks]'));
  oksButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      var female = b.dataset.oks === 'emane';
      oksButtons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $('oks').classList.toggle('emane', female);
      $('oks-tekst').textContent = female ? 'Emasloomal on oksa latv pea poole.' : 'Isasloomal on oksa tüvi pea poole.';
    });
  });

  /* Mida teeksid sina? right = õige valiku järjekorranumber */
  var Q = [
    { q: 'Lasid põtra. Loom kadus kuuskede vahele ja verd sa ei näe.', a: ['Läks mööda, ootan järgmist', 'Lähen jälgi otsima, võimalusel koeraga', 'Küsin teistelt, kas keegi nägi'], right: 1, why: 'Iga lask loetakse tabamuseks, kuni on tõestatud vastupidine.' },
    { q: 'Ilus sokk seisab hetkeks, aga naaberküti laskesektoris.', a: ['Jätan ta naabrile', 'Lasen, sest naaber ei pruugi teda näha'], right: 0, why: 'Naabri sektoris olevat looma ei lasta, ükskõik kui hea võimalus see on.' },
    { q: 'Haavatud metssea jälg läheb üle naaberpiirkonna piiri.', a: ['Pööran otsa ringi', 'Lähen vaikselt edasi, asi on kiire', 'Teavitan sealse jahipiirkonna kasutajat'], right: 2, why: 'Haavatud looma ei jäeta maha, aga naaber peab sellest teadma.' },
    { q: 'Terve part ujub sinust paarikümne meetri kaugusel.', a: ['Lasen, nii on kindlam tabada', 'Ei lase'], right: 1, why: 'Ujuvat veelindu ega magavat ulukit ei lasta. Erand on haavatud loom.' },
    { q: 'Metssiga on ideaalses kohas, aga sa ei näe, mis on tema taga.', a: ['Loobun lasust', 'Lasen kiiresti, enne kui ta liigub'], right: 0, why: 'Kui kuuli lennutee ei ole kindlalt ohutu, jääb lask tegemata.' },
    { q: 'Jaht on läbi ja saak on reas. Sinu termos on teisel pool rida.', a: ['Astun ettevaatlikult üle', 'Palun kellelgi visata', 'Kõnnin ümber rea'], right: 2, why: 'Üle saagi ei astuta. Paar lisasammu on lugupidamise märk.' }
  ];
  var at = 0, score = 0, more = $('kys-edasi');
  var ask = function (focus) {
    var item = Q[at];
    $('kys-jrk').textContent = 'Olukord ' + (at + 1) + ' / ' + Q.length;
    $('kys-tekst').textContent = item.q;
    $('kys-vastus').textContent = '';
    more.hidden = true;
    $('kys-valikud').replaceChildren.apply($('kys-valikud'), item.a.map(function (text, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.addEventListener('click', function () {
        var ok = i === item.right, all = Array.from($('kys-valikud').children);
        if (ok) score++;
        all.forEach(function (x) { x.disabled = true; });
        all[item.right].classList.add('oige');
        if (!ok) b.classList.add('vale');
        $('kys-vastus').textContent = (ok ? 'Õige. ' : 'Hea tava ütleb teisiti. ') + item.why;
        more.textContent = at < Q.length - 1 ? 'Järgmine' : 'Vaata tulemust';
        more.hidden = false;
        more.focus({ preventScroll: true });
      });
      return b;
    }));
    if (focus) $('kys-tekst').focus({ preventScroll: true });
  };
  more.addEventListener('click', function () {
    at++;
    if (at < Q.length) return ask(true);
    if (at > Q.length) { at = 0; score = 0; return ask(true); }
    $('kys-jrk').textContent = 'Tulemus';
    $('kys-tekst').textContent = score + ' / ' + Q.length;
    $('kys-valikud').replaceChildren();
    $('kys-vastus').textContent = score === Q.length ? 'Sinuga läheks igaüks samasse liini.' : score >= 4 ? 'Tubli. Paar kohta tasub enne järgmist jahti üle lugeda.' : 'Loe peatükid veel kord läbi ja proovi uuesti.';
    more.textContent = 'Proovi uuesti';
    $('kys-tekst').focus({ preventScroll: true });
  });
  ask(false);
})();

/* Jäljemäng. Ühes ringis on kümme küsimust, neist kaks häält, ja iga loom kõige rohkem korra. */
(function () {
  'use strict';
  var J = [
    { foto: "01", oige: "Rebane", valed: ["Kährik", "Halljänes", "Metskits"], vihje: "Vaata, kui sirge on rada.", miks: "Rebane astub tagakäpaga esikäpa jälge. Nii tekib sirge rida, nagu oleks keegi helmeid lükkinud.", autor: "Георгий Виноградов (Georgy Vinogradov)", litsents: "cc-by", vaatlus: 264133396 },
    { foto: "02", oige: "Rebane", valed: ["Ilves", "Mäger", "Nugis"], vihje: "Kas küüned on näha? Mitu varvast on?", miks: "Neli varvast, teravad küünejäljed ja kitsas piklik kuju. Ilvesel küüsi näha ei oleks, mägral oleks varbaid viis.", autor: "Alister Harman", litsents: "cc-by", vaatlus: 193298310 },
    { foto: "03", oige: "Metssiga", valed: ["Metskits", "Kährik", "Mäger"], vihje: "Vaata kahte väikest lohku suure jälje taga.", miks: "Suurte sõrgade taga on kaks kõrvalsõra jälge. Metsseal jäävad need maha peaaegu alati, ka kõval pinnal.", autor: "Quirijn V", litsents: "cc-by", vaatlus: 299789286 },
    { foto: "04", oige: "Metssiga", valed: ["Metskits", "Rebane", "Kobras"], vihje: "Jälg on lühike, lai ja ümar.", miks: "Laiad ümarad sõrad ja nende taga kõrvalsõrgade jäljed. Metskitse jälg oleks kitsam ja teravam.", autor: "Oisín", litsents: "cc-by", vaatlus: 268593513 },
    { foto: "05", oige: "Metskits", valed: ["Kährik", "Karu", "Halljänes"], vihje: "See loom käib kahel varbal.", miks: "Kaks kitsast teravat sõrga. Pehmes mudas vajuvad need laiali ja taha võivad jääda ka kõrvalsõrad.", autor: "Lucie Partout", litsents: "cc-by", vaatlus: 175174790 },
    { foto: "06", oige: "Metskits", valed: ["Põder", "Punahirv", "Karu"], vihje: "Võrdle jälge ühe euro mündiga.", miks: "Münt on veidi üle kahe sentimeetri lai. Nii väike ja kitsas sõrajälg sobib metskitsele, põdra oma oleks mitu korda suurem.", autor: "euqirneto", litsents: "cc-by", vaatlus: 109749163 },
    { foto: "07", oige: "Põder", valed: ["Metskits", "Metssiga", "Halljänes"], vihje: "Võrdle jälge kingaga.", miks: "Pikad teravad sõrad ja king jääb kõrval tagasihoidlikuks. Nii suurt sõrajälge Eestis teist ei ole.", autor: "Liubov Ilminska", litsents: "cc0", vaatlus: 156276049 },
    { foto: "08", oige: "Põder", valed: ["Kobras", "Orav", "Mäger"], vihje: "Kahjustus on kõrgel ja püstiste triipudena.", miks: "Põder kraabib koort alumiste lõikehammastega alt üles. Kobras näriks tüve maapinna lähedalt.", autor: "Сергей Неклюдов", litsents: "cc-by", vaatlus: 252749062 },
    { foto: "09", oige: "Punahirv", valed: ["Metskits", "Rebane", "Kährik"], vihje: "Võrdle jälge ühe euro mündiga.", miks: "Münt mahuks sellesse jälge mitu korda. Punahirve sõrg on metskitse omast tublisti suurem ja laiem.", autor: "euqirneto", litsents: "cc-by", vaatlus: 96283678 },
    { foto: "10", oige: "Hunt", valed: ["Ilves", "Nugis", "Metssiga"], vihje: "Joonlaud ei valeta. Ja küüned on näha.", miks: "Suur piklik käpajälg, neli varvast ja küünte jäljed. Koera jälg võib olla väga sarnane, seepärast vaatab jäljekütt alati ka rada.", autor: "Edmundas Greimas", litsents: "cc-by", vaatlus: 67156805 },
    { foto: "11", oige: "Ilves", valed: ["Hunt", "Rebane", "Mäger"], vihje: "Otsi küünejälgi.", miks: "Neid ei ole. Kaslane hoiab küüned käies sees ja jälg jääb ümar.", autor: "Mikael Nyman", litsents: "cc-by", vaatlus: 255059748 },
    { foto: "12", oige: "Karu", valed: ["Mäger", "Hunt", "Ilves"], vihje: "Võrdle jälge saapaga ja loe varbad üle.", miks: "Viis varvast ja lai tald, saapaga võrreldav. Mägral on ka viis varvast, aga käpp palju väiksem.", autor: "Karsten Rohweder", litsents: "cc-by", vaatlus: 38341337 },
    { foto: "13", oige: "Karu", valed: ["Ilves", "Hunt", "Kobras"], vihje: "Kinnas pandi kõrvale mõõdu pärast.", miks: "Viis varvast, pikad küüned ja kindast laiem käpp. Siin on hea aeg vaikselt teist teed minna.", autor: "Antti Latikka", litsents: "cc-by", vaatlus: 356515636 },
    { foto: "14", oige: "Halljänes", valed: ["Rebane", "Orav", "Nugis"], vihje: "Kaks jälge kõrvuti, kaks üksteise taga.", miks: "Jänes hüppab tagajalad esijalgadest ette. Kaks suurt kõrvuti jälge on tagajalad ja näitavad, kuhu ta läks.", autor: "Francesco Cecere", litsents: "cc0", vaatlus: 256647154 },
    { foto: "15", oige: "Valgejänes", valed: ["Rebane", "Metskits", "Ilves"], vihje: "See loom ei kõnni, vaid hüppab.", miks: "Jäljed on neljakaupa rühmades ja rühmade vahel on hüpe. Valgejänese lai karvane käpp kannab teda lumel hästi.", autor: "Martin Scheuch", litsents: "cc-by", vaatlus: 104539099 },
    { foto: "16", oige: "Mäger", valed: ["Rebane", "Kährik", "Ilves"], vihje: "Vaata küüniseid.", miks: "Pikad kaevajaküünised jätavad varvastest kaugele ette eraldi augud. Varbad on peaaegu ühes reas.", autor: "fbalboa", litsents: "cc-by", vaatlus: 282020509 },
    { foto: "17", oige: "Kährik", valed: ["Mäger", "Metskits", "Karu"], vihje: "Neli varvast laiali nagu lill.", miks: "Ümar jälg, neli laiali varvast ja küünte otsad. Rebase jälg oleks kitsam ja piklikum.", autor: "Полина Полежанкина", litsents: "cc-by", vaatlus: 381899155 },
    { foto: "18", oige: "Kährik", valed: ["Halljänes", "Ilves", "Metssiga"], vihje: "Väikesed ümarad jäljed, mis lähevad siksakis.", miks: "Ümarad laiali varvastega jäljed kahes reas. Rebane käiks sirgemalt.", autor: "Егор Смирнов", litsents: "cc-by", vaatlus: 318686730 },
    { foto: "19", oige: "Nugis", valed: ["Halljänes", "Metskits", "Rebane"], vihje: "Jäljed on paarikaupa ja veidi viltu.", miks: "Metsnugis liigub lumel paarishüpetega. Käpad on talvel karvased, seepärast on jälje servad pehmed.", autor: "Evgenij Samarin", litsents: "cc-by", vaatlus: 69806672 },
    { foto: "20", oige: "Saarmas", valed: ["Kobras", "Rebane", "Mäger"], vihje: "Keegi lasi siin kõhuli liugu.", miks: "Saarmas võtab paar hüpet hoogu ja libiseb kõhul edasi. Lumisel jääl on see kiirem kui kõndida ja paistab ka lõbusam.", autor: "Mikael Nyman", litsents: "cc-by", vaatlus: 65078006 },
    { foto: "21", oige: "Orav", valed: ["Halljänes", "Nugis", "Kährik"], vihje: "Suuremad jäljed ees ja väiksemad taga.", miks: "Tagakäpad maanduvad esikäppade ette ja laiemalt. Kõik neli kokku teevad trapetsi.", autor: "Роман D.", litsents: "cc-by", vaatlus: 254422525 },
    { foto: "22", oige: "Kobras", valed: ["Põder", "Karu", "Metssiga"], vihje: "Vaata, mis kujuga tüvi on.", miks: "Liivakella kuju ja hammaste vaod. Kobras närib ringi ümber tüve, kuni puu enam vastu ei pea.", autor: "Kieran", litsents: "cc0", vaatlus: 154788432 },
    { foto: "23", oige: "Kobras", valed: ["Saarmas", "Karu", "Mäger"], vihje: "Keegi on siin ehitanud.", miks: "See on koprapais. Paisutatud vees on kopra pesa sissepääs ujumiskaugusel ja vaenlasest eemal.", autor: "Christian Pietzsch", litsents: "cc0", vaatlus: 256540588 }
  ].concat([
    { heli: "hirv", oige: "Punahirv", valed: ["Põder", "Karu", "Hunt"], vihje: "Seda häält kuuleb kõige rohkem septembris.", miks: "Punahirve pull möirgab jooksuajal, et rivaalid teaksid eemale hoida ja emased lähemale tulla.", autor: "Andrew Skotnicki", litsents: "cc-by", vaatlus: 138361274 },
    { heli: "hunt", oige: "Hunt", valed: ["Ilves", "Rebane", "Metskits"], vihje: "Hääli on mitu ja need on pikad.", miks: "See on karja ulgumine. Hääled libisevad üles ja alla eri kõrgusel, seepärast tundub kari suurem, kui ta on.", autor: "Matteo Bellucci", litsents: "cc-by", vaatlus: 384171548 },
    { heli: "ilves", oige: "Ilves", valed: ["Rebane", "Hunt", "Metskits"], vihje: "Üks loom kordab sama hüüdu ikka ja jälle.", miks: "Ilves hüüab nii peamiselt jooksuajal talve lõpus ja kevade hakul. Muul ajal on ta väga vaikne.", autor: "Aurelijus Narbutas", litsents: "cc-by", vaatlus: 343477386 },
    { heli: "metskits", oige: "Metskits", valed: ["Rebane", "Hunt", "Ilves"], vihje: "Kõlab nagu koer, aga koera ei ole.", miks: "Metskits haugub, kui miski teda häirib. Paljud on kindlad, et metsas on lahtine koer.", autor: "Christoph Moning", litsents: "cc-by", vaatlus: 129650772 },
    { heli: "rebane", oige: "Rebane", valed: ["Metskits", "Hunt", "Punahirv"], vihje: "Üksikud kähedad karjatused, vahel pikk paus.", miks: "Rebase karjatus on kähe ja kile. Kõige sagedamini kuuleb seda talvel jooksuajal.", autor: "Tommy Andriollo", litsents: "cc-by", vaatlus: 374451863 },
    { heli: "poder", oige: "Põder", valed: ["Punahirv", "Karu", "Metskits"], vihje: "Madal ja lühike, tuleb suurest rinnast.", miks: "Põdralehma lühike madal häälitsus. Punahirve möirge oleks pikem ja valjem.", autor: "Linda Lötjönen", litsents: "cc-by", vaatlus: 228107348 }
  ]);
  var ROUND = 10, SOUNDS = 2, BEST = 'jaljemang-parim';
  var $ = function (id) { return document.getElementById(id); };
  var photo = $('mang-foto'), more = $('mang-edasi'), hint = $('mang-vihje'), options = $('mang-valikud'), answer = $('mang-vastus');
  var play = $('mang-kuula'), sound = new Audio();
  var round = [], at = 0, points = 0, found = 0, hinted = false;
  var PAW = '<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="6" cy="9" rx="2.2" ry="3"/><ellipse cx="10" cy="5" rx="2.2" ry="3"/><ellipse cx="14.5" cy="5" rx="2.2" ry="3"/><ellipse cx="18.5" cy="9" rx="2.2" ry="3"/><path d="M12.2 11c3 0 6 4 6 7 0 2-1.7 3-3.200 3-1.200 0-1.800-.6-2.800-.6s-1.600.6-2.800.6c-1.500 0-3.200-1-3.200-3 0-3 3-7 6-7z"/></svg>';
  var shuffle = function (list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[k]; a[k] = t; }
    return a;
  };
  var src = function (item) { return 'img/jaljed/' + item.foto + '.jpg'; };
  var best = function (value) {
    try {
      if (value !== undefined) localStorage.setItem(BEST, value);
      return Number(localStorage.getItem(BEST)) || 0;
    } catch (e) { return 0; }
  };
  var ask = function (focus) {
    var item = round[at];
    hinted = false;
    sound.pause();
    photo.hidden = !item.foto;
    play.hidden = !item.heli;
    if (item.foto) {
      photo.src = src(item);
      photo.alt = 'Foto jäljest number ' + (at + 1);
    } else sound.src = 'heli/' + item.heli + '.mp3';
    if (round[at + 1] && round[at + 1].foto) new Image().src = src(round[at + 1]);
    $('mang-rada').children[at].className = 'praegu';
    $('mang-jrk').textContent = (at + 1) + ' / ' + ROUND + ' · ' + points + ' punkti';
    $('mang-kysimus').textContent = item.heli ? 'Kes nii häälitseb?' : 'Kes siin käis?';
    answer.textContent = '';
    hint.hidden = false;
    more.hidden = true;
    options.replaceChildren.apply(options, shuffle(item.valed.concat(item.oige)).map(function (name) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = name;
      b.addEventListener('click', function () { choose(b, name, item); });
      return b;
    }));
    if (focus) $('mang-kysimus').focus({ preventScroll: true });
  };
  var choose = function (button, name, item) {
    var ok = name === item.oige;
    if (ok) { found++; points += hinted ? 5 : 10; }
    Array.from(options.children).forEach(function (b) {
      b.disabled = true;
      if (b.textContent === item.oige) b.classList.add('oige');
    });
    if (!ok) button.classList.add('vale');
    $('mang-rada').children[at].className = ok ? 'leitud' : 'kadunud';
    $('mang-jrk').textContent = (at + 1) + ' / ' + ROUND + ' · ' + points + ' punkti';
    hint.hidden = true;
    answer.textContent = (ok ? 'Õige! ' : 'Seekord oli ' + item.oige.toLowerCase() + '. ') + item.miks;
    more.textContent = at < ROUND - 1 ? 'Järgmine' : 'Vaata tulemust';
    more.hidden = false;
    more.focus({ preventScroll: true });
    more.scrollIntoView({ block: 'nearest' });
  };
  var finish = function () {
    var before = best(), record = points > before;
    if (record) best(points);
    $('mang-jrk').textContent = 'Rada on läbi';
    $('mang-kysimus').textContent = points >= 90 ? 'Metsavana' : points >= 70 ? 'Terase silmaga jäljekütt' : points >= 40 ? 'Lootustandev jäljeotsija' : 'Mets jättis sulle veel saladusi';
    options.replaceChildren();
    hint.hidden = true;
    answer.textContent = 'Tundsid ära ' + found + ' looma kümnest ja said ' + points + ' punkti. ' + (record ? (before ? 'See on sinu uus rekord.' : '') : 'Sinu rekord on ' + before + '.');
    more.textContent = 'Uus rada';
    $('mang-kysimus').focus({ preventScroll: true });
  };
  var start = function (focus) {
    var seen = {}, isNew = function (x) { return seen[x.oige] ? false : (seen[x.oige] = true); };
    round = shuffle(J.filter(function (x) { return x.heli; })).slice(0, SOUNDS);
    round.forEach(isNew);
    round = shuffle(round.concat(shuffle(J.filter(function (x) { return x.foto; })).filter(isNew).slice(0, ROUND - SOUNDS)));
    at = points = found = 0;
    $('mang-rada').innerHTML = round.map(function () { return '<li>' + PAW + '</li>'; }).join('');
    ask(focus);
  };
  play.addEventListener('click', function () {
    if (!sound.paused) return sound.pause();
    sound.currentTime = 0;
    sound.play().catch(function () { answer.textContent = 'Heli ei hakanud mängima. Proovi uuesti või arva huupi.'; });
  });
  ['play', 'pause', 'ended'].forEach(function (e) {
    sound.addEventListener(e, function () {
      play.classList.toggle('mangib', !sound.paused && !sound.ended);
      play.lastChild.textContent = sound.paused || sound.ended ? 'Kuula' : 'Peata';
    });
  });
  hint.addEventListener('click', function () {
    hinted = true;
    hint.hidden = true;
    answer.textContent = 'Vihje: ' + round[at].vihje;
    options.firstChild.focus({ preventScroll: true });
  });
  more.addEventListener('click', function () {
    at++;
    if (at < ROUND) ask(true); else if (at === ROUND) finish(); else start(true);
    $('mang-kaart').scrollIntoView({ block: 'nearest' });
  });
  $('mang-autorid').replaceChildren.apply($('mang-autorid'), J.map(function (x) {
    var li = document.createElement('li'), a = document.createElement('a'), l = document.createElement('a'), free = x.litsents === 'cc0';
    a.href = 'https://www.inaturalist.org/observations/' + x.vaatlus;
    a.textContent = x.autor;
    l.href = free ? 'https://creativecommons.org/publicdomain/zero/1.0/' : 'https://creativecommons.org/licenses/by/4.0/';
    l.textContent = free ? 'CC0' : 'CC BY 4.0';
    li.append(x.oige + (x.heli ? ' (heli): ' : ': '), a, ', ', l);
    return li;
  }));
  // Fotosid laaditakse alles siis, kui mäng avatakse.
  var first = function () { if ($('vaade-mang').hidden) sound.pause(); if (!round.length && !$('vaade-mang').hidden) start(false); };
  new MutationObserver(first).observe($('vaade-mang'), { attributes: true, attributeFilter: ['hidden'] });
  first();
})();
