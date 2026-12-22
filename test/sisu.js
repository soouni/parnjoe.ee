// Kodulehe muudetav sisu. Täida jutumärkide vahele; tühja välja, failita dokumenti ja fotota galeriikirjet lehel ei näidata.
var SISU = {
  tutvustuslause: 'Peame Pärnjõe metsades jahti hoolivalt, ohutult ja üheskoos.',
  lubadus: 'Peame jahti nii, et mets jääks ka meie lastele.',
  tutvustus: 'Pärnjõe Jahiselts tegutseb Põhja-Pärnumaal Pärnjõe jahipiirkonnas. Peame jahti, hoolitseme ulukite eest ja teeme maaomanikega koostööd, et metsloomad teeksid põldudel ja metsas vähem kahju.',
  liikmeid: '20',      // kinnitamata
  hektareid: '8676',   // kinnitamata
  asutatud: '',

  liitumine1: 'Võta ühendust esimehe Rain Raudsepaga.',
  liitumine2: 'Esita avaldus. Jahil osalemiseks on vaja jahitunnistust.',
  liitumine3: 'Selts vaatab avalduse läbi ja annab sulle vastuse.',

  esimees: 'Rain Raudsepp',
  telefon: '5191 4163',         // nt '+372 5xxx xxxx'
  epost: 'info@parnjoe.ee',           // siia lähevad ka ulukikahju teated
  // Serveri aadress, mis saadab kahjuteate seltsile. Tühjana saadab külastaja teate ise oma e-postist.
  kahjuteateServer: '',
  registrikood: '',

  // fail: dokumendi asukoht, nt 'dokumendid/pohikiri.pdf', või veebiaadress
  dokumendid: [
    { nimi: 'Seltsi põhikiri', fail: '' },
    { nimi: 'Liikmeks astumise avaldus', fail: '' },
    { nimi: 'Jahieeskiri (Riigi Teataja)', fail: 'https://www.riigiteataja.ee/akt/129052013051?leiaKehtiv' }
  ],

  // fail: foto asukoht, nt 'img/uhisjaht.jpg'
  galerii: [
    { nimi: 'Ühisjaht', fail: '' },
    { nimi: 'Jahionn', fail: '' },
    { nimi: 'Talgud', fail: '' },
    { nimi: 'Koosolek', fail: '' },
    { nimi: 'Noored jahimehed', fail: '' }
  ]
};
