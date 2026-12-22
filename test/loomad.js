/* Loomade ja lindude lehed (#loom-<id>, näiteks #loom-poder). Id-d on samad mis failis kalender.js.
   aasta  – [silt, algus, lõpp] kujul KKPP, kuvatakse jahiaegade kohal
   jaljed – fotod kaustas img/jaljed, heli kaustas heli; suur foto on img/loomad/<id>.jpg
   allikad – võtmed tabelist ALLIKAD faili lõpus */
(function () {
  'use strict';
  var LOOMAD = {
    poder: {
      ladina: "Alces alces",
      lause: "Eesti metsade suurim loom. Pikkade jalgade ja suure ninaga rahulik jõmm, keda vanarahvas kutsus sarvikuks.",
      pikkus: "230–290 cm, õlg umbes 190 cm",
      kaal: "pull 300–500 kg, lehm 250–350 kg",
      eluiga: "15–25 aastat, enamik vähem",
      paaritumine: "augusti lõpp ja september",
      jarglased: "1–2 vasikat, harva rohkem",
      kes: "Pulli tunned ära sarvede järgi. Need langevad novembris või detsembris ja uued kasvavad järgmiseks sügiseks. Lehmal sarvi ei ole. Pikad jalad kannavad põtra nii läbi soo kui ka sügavas lumes.",
      elu: "Põder elab niiskes metsas, raiesmikel ja võsas, kus noort puud on palju. Ta ujub hästi ja võib veetaimi süües kuni kaks minutit vee all olla. Suuremat osa aastast liigub ta üksi või väikese rühmana.",
      toit: "Talvel paju, haava, pihlaka ja männi võrsed ning koor. Suvel lisanduvad rohttaimed ja veetaimed.",
      pere: "Jooksuajal võib pull paarituda mitme lehmaga. Tiinus kestab umbes kaheksa kuud ja mais sünnivad vasikad, kes kaaluvad 6–16 kilo. Vasikas püsib ema juures umbes aasta, kuni sünnib järgmine.",
      aasta: [["Jooksuaeg", 825, 930], ["Vasikad sünnivad", 501, 531]],
      jalg: "Sõrajälg on 12–16 cm pikk, terav ja kitsas. Samm on 1,5–2 meetrit. Peale jälgede reedavad põtra murtud ladvad ja kooritud tüved, millel on hambavaod püsti.",
      jaljed: [
        { fail: "07", allkiri: "Põdra jälg ja mõõduks king", autor: "Liubov Ilminska", litsents: "cc0", vaatlus: 156276049 },
        { fail: "08", allkiri: "Põdra kooritud tüvi", autor: "Сергей Неклюдов", litsents: "cc-by", vaatlus: 252749062 }
      ],
      heli: { fail: "poder", allkiri: "Põdralehma häälitsus", autor: "Linda Lötjönen", litsents: "cc-by", vaatlus: 228107348 },
      teada: "Põdra looduslikud vaenlased on hunt ja karu. Palju põtru hukkub ka maanteel, nii et hämaras metsateel tasub hoogu maha võtta.",
      foto: { autor: "Viktor N. Chekan", link: "https://www.inaturalist.org/photos/161083760", litsents: "CC BY 4.0", koht: "55% 50%" },
      allikad: ["bio", "jalg"]
    },
    punahirv: {
      ladina: "Cervus elaphus",
      lause: "Metsa kõige kuulsam häälitseja. Septembris kostab pulli möirgamine kilomeetrite taha.",
      pikkus: "165–230 cm, õlg 120–136 cm",
      kaal: "pull umbes 208 kg, lehm 123 kg",
      eluiga: "15–20 aastat",
      paaritumine: "september ja oktoober",
      jarglased: "tavaliselt 1 vasikas",
      kes: "Punahirv jääb suuruselt põdra ja metskitse vahele. Pullil on harulised sarved, lehmal neid ei ole. Suvel on karv punakaspruun.",
      elu: "Lehmad ja vasikad elavad karjana, pullid omaette. Kõige rohkem on punahirvi saartel. Saaremaale toodi nad 1968. aastal.",
      toit: "Suvel peamiselt rohttaimed, talvel võrsed, tammetõrud ja põllukultuurid. Suur loom võib päevas süüa kuni 40 kilo toitu.",
      pere: "Pullid võitlevad emaste pärast ja tugevam kogub haaremi, kus on 3–20 lehma. Tiinus kestab 230–258 päeva. Vasikas kaalub sündides 8–13 kilo, tõuseb peaaegu kohe jalule ja liitub kahe nädala pärast karjaga. Tähnid kasukal kaovad suve lõpuks.",
      aasta: [["Jooksuaeg", 901, 1031], ["Vasikad sünnivad", 501, 615]],
      jalg: "Esijala jälg on 8–9 cm pikk ja 6–7 cm lai, tagajala oma väiksem. Samm on 80–150 cm. Jälg on metskitse omast tublisti suurem, põdra omast väiksem ja ümaram.",
      jaljed: [
        { fail: "09", allkiri: "Punahirve jälg ja mõõduks euro münt", autor: "euqirneto", litsents: "cc-by", vaatlus: 96283678 }
      ],
      heli: { fail: "hirv", allkiri: "Pulli möirgamine jooksuajal", autor: "Andrew Skotnicki", litsents: "cc-by", vaatlus: 138361274 },
      teada: "Täiskasvanud hirvele on ohtlik ainult hunt. Vasikaid võib murda ka ilves.",
      foto: { autor: "Frank Sengpiel", link: "https://www.inaturalist.org/photos/582010792", litsents: "CC BY 4.0", koht: "40% 40%" },
      allikad: ["bio", "jalg"]
    },
    metskits: {
      ladina: "Capreolus capreolus",
      lause: "Meie kõige tavalisem sõraline, rahvakeeli kaber. Kui metsas haugub keegi, kes ei ole koer, on see tõenäoliselt tema.",
      pikkus: "100–120 cm, õlg 65–80 cm",
      kaal: "25–35 kg",
      eluiga: "7–8 aastat, kõige rohkem 15–20",
      paaritumine: "juuli ja august",
      jarglased: "1–3 talle",
      kes: "Isast nimetatakse sokuks ja tal on lühikesed, enamasti kolme haruga sarved. Kitsel sarvi ei ole. Suvel on karv punakas, talvel hallikaspruun ja taga paistab hele sabapeegel.",
      elu: "Metskits armastab metsaserva, kus põld ja varjupaik on kõrvuti. Suvel elab ta üksi või koos talledega, talvel kogunevad kitsed rühmadesse.",
      toit: "Suvel rohttaimed. Talvel puhmad ja kui lumi on paks, siis puude ja põõsaste võrsed. Käib ka teraviljapõllul.",
      pere: "Sokk ajab kitse taga vahel tunde ja rohtu jäävad ringikujulised rajad. Pärast paaritumist ootab loode umbes neli kuud, enne kui kasvama hakkab. Nii sünnivad talled alles mais või juunis, kui toitu on palju.",
      aasta: [["Jooksuaeg", 701, 831], ["Talled sünnivad", 501, 630]],
      jalg: "Väike ja kitsas sõrajälg, mille kaks teravat otsa on ees koos. Pehmes pinnases vajuvad sõrad laiali.",
      jaljed: [
        { fail: "06", allkiri: "Metskitse jälg ja mõõduks euro münt", autor: "euqirneto", litsents: "cc-by", vaatlus: 109749163 },
        { fail: "05", allkiri: "Jälg pehmes mudas", autor: "Lucie Partout", litsents: "cc-by", vaatlus: 175174790 }
      ],
      heli: { fail: "metskits", allkiri: "Metskitse haukumine", autor: "Christoph Moning", litsents: "cc-by", vaatlus: 129650772 },
      teada: "Üksi lebav tall ei ole hüljatud. Ema on lähedal ja käib teda toitmas, seepärast ära tõsta talle üles ega vii koju.",
      foto: { autor: "iNaturalisti kasutaja", link: "https://www.inaturalist.org/photos/517308169", litsents: "CC0", koht: "45% 50%" },
      allikad: ["bio"]
    },
    metssiga: {
      ladina: "Sus scrofa",
      lause: "Metsa kündja. Kus kari öösel söömas käis, on hommikul maa segi nagu pärast väikest traktorit.",
      pikkus: "umbes 118 cm",
      kaal: "kult 100–150 kg, emis 80–100 kg",
      eluiga: "4–5 aastat, kõige rohkem 10–14",
      paaritumine: "november ja detsember",
      jarglased: "3–9 põrsast",
      kes: "Isane on kult ja tal on kihvad, emane on emis. Põrsad on esimestel kuudel triibulised ja kaovad seetõttu metsaalusesse hästi ära.",
      elu: "Emised ja põrsad elavad karjas, vanad kuldid omaette. Söömas käiakse peamiselt öösel. Päeval puhatakse tihnikus. Porivann aitab putukate vastu ja jahutab.",
      toit: "Peaaegu kõik: juurikad, tõrud, viljad ja põllukultuurid, aga ka putukad, hiired, linnumunad ja raiped. Toitu otsides songib ta kärsaga maad.",
      pere: "Tiinus kestab 120–140 päeva. Enne poegimist lahkub emis karjast ja ehitab pesa. Põrsad sünnivad märtsis või aprillis, kaaluvad üle kilo ja hakkavad kahenädalaselt emaga ringi käima.",
      aasta: [["Jooksuaeg", 1101, 1231], ["Põrsad sünnivad", 301, 430]],
      jalg: "Sõrajälg on 5–7 cm pikk, lai ja ümar. Selle taga on peaaegu alati näha kaks kõrvalsõrga. Samm on 40–60 cm. Kindlad märgid on ka songitud maa ja mudased puutüved porivanni kõrval.",
      jaljed: [
        { fail: "04", allkiri: "Laiad sõrad ja nende taga kõrvalsõrad", autor: "Oisín", litsents: "cc-by", vaatlus: 268593513 },
        { fail: "03", allkiri: "Metssea jälg kõvemal pinnal", autor: "Quirijn V", litsents: "cc-by", vaatlus: 299789286 }
      ],
      teada: "Kui kohtad emist põrsastega, tagane rahulikult ja anna neile ruumi. Leitud surnud metsseast teata kohe, sest põhjus võib olla sigade katk.",
      foto: { autor: "Donald Davesne", link: "https://www.inaturalist.org/photos/605143851", litsents: "CC BY 4.0", koht: "45% 40%" },
      allikad: ["bio", "jalg"]
    },
    hunt: {
      ladina: "Canis lupus",
      lause: "Susi, kriimsilm, võsavillem. Nimesid on hundil palju, sest päris nime ei tahetud vanasti metsas valjusti öelda.",
      pikkus: "110–140 cm, õlg 80–85 cm",
      kaal: "30–45 kg",
      eluiga: "umbes 7 aastat, kõige rohkem 14",
      paaritumine: "veebruar",
      jarglased: "3–7 kutsikat",
      kes: "Hunt on suure koera mõõtu, aga kõrgematel jalgadel ja kitsama rinnaga. Saba hoiab ta allpool, mitte rõngas.",
      elu: "Hundid elavad perekonnana. Kari koosneb vanematest ja nende järglastest, enamasti on neid koos neli kuni viis. Kari liigub suurel alal ja annab endast ulgumisega teada.",
      toit: "Talvel peamiselt metskitsed, metssead ja teised sõralised. Sööb ka kobrast, jänest, kährikut, linde ja raipeid.",
      pere: "Kutsikaid saab ainult karja juhtpaar. Tiinus kestab kaks kuud ja kutsikad sünnivad mais. Vanemad toovad liha koju maos ja annavad selle poegadele. Kutsikad jäävad vanemate juurde vähemalt aastaks.",
      aasta: [["Jooksuaeg", 201, 229], ["Kutsikad sünnivad", 501, 531]],
      jalg: "Esikäpa jälg on 9–11 cm pikk, tagakäpp umbes sentimeetri võrra lühem. Näha on neli varvast ja küüned. Traavis on samm umbes meeter. Rada on sirge ja kari astub sageli üksteise jälgedesse, nii et kolm hunti võivad paista ühena.",
      jaljed: [
        { fail: "10", allkiri: "Hundi jälg joonlauaga", autor: "Edmundas Greimas", litsents: "cc-by", vaatlus: 67156805 }
      ],
      heli: { fail: "hunt", allkiri: "Hundikarja ulgumine", autor: "Matteo Bellucci", litsents: "cc-by", vaatlus: 384171548 },
      teada: "Suure koera jälg võib olla hundi omaga väga sarnane. Koer kõnnib siia-sinna, hunt hoiab kindlat suunda.",
      foto: { autor: "Andrew Simon", link: "https://www.inaturalist.org/photos/163256576", litsents: "CC BY 4.0", koht: "50% 50%" },
      allikad: ["bio", "wiki", "jalg"]
    },
    ilves: {
      ladina: "Lynx lynx",
      lause: "Eesti ainus metsik kaslane. Tutid kõrvas, saba lühike ja kohtumine temaga suur haruldus.",
      pikkus: "90–155 cm",
      kaal: "isane umbes 22 kg, emane 17 kg",
      eluiga: "kuni 17 aastat, enamasti palju vähem",
      paaritumine: "veebruari lõpp ja märts",
      jarglased: "2–3 poega, kõige rohkem 5",
      kes: "Pikad jalad, laiad karvased käpad, põskhabe ja musta otsaga lühike saba. Käpad kannavad teda lumel nagu räätsad.",
      elu: "Ilves elab üksi suures metsas ja liigub peamiselt hämaras ja öösel. 2025. aastal elas Eestis hinnanguliselt 650–800 ilvest.",
      toit: "Kõige tähtsam saak on metskits. Kui kitsi on vähe, püüab ta jäneseid, kopraid, rebaseid ja linde. Päevas sööb ilves umbes poolteist kilo liha ja peidab ülejäägi lume või risu alla.",
      pere: "Jooksuajal kostab kile hüüdmine. Tiinus kestab 63–74 päeva ja pojad sünnivad mais pimedana. Neid kasvatab ainult ema. Pojad jäävad tema juurde umbes aastaks.",
      aasta: [["Jooksuaeg", 220, 331], ["Pojad sünnivad", 501, 531]],
      jalg: "Jälg on ümar, 7–10 cm lai ja ilma küünejälgedeta, sest küüned on käies sees. Selle järgi eristad ta hundist ja koerast.",
      jaljed: [
        { fail: "11", allkiri: "Ilvese jälg, küüsi ei ole näha", autor: "Mikael Nyman", litsents: "cc-by", vaatlus: 255059748 }
      ],
      heli: { fail: "ilves", allkiri: "Ilvese hüüd jooksuajal", autor: "Aurelijus Narbutas", litsents: "cc-by", vaatlus: 343477386 },
      teada: "Enamik inimesi näeb ilvesest ainult jälgi. Kui sul veab ja näed teda ennast, pildista ja jäta loom rahule.",
      foto: { autor: "Nils", link: "https://www.inaturalist.org/photos/182958656", litsents: "CC BY 4.0", koht: "50% 14%" },
      allikad: ["bio", "jalg"]
    },
    karu: {
      ladina: "Ursus arctos",
      lause: "Mesikäpp ehk ott. Suurim kiskja meie metsades ja samas suur marjasõber.",
      pikkus: "150–280 cm",
      kaal: "isane 100–315 kg, emane 60–200 kg",
      eluiga: "umbes 25 aastat, vahel üle 35",
      paaritumine: "mai kuni juuli",
      jarglased: "2–3 poega",
      kes: "Tugev, ümara pea ja lühikese sabaga loom. Vaatamata suurusele jookseb ta väga kiiresti ja noored karud ronivad hästi.",
      elu: "Karu elab üksi. Novembrist märtsi või aprillini on ta taliuinakus. 2025. aastal elas Eestis vähemalt 1100 karu.",
      toit: "Kevadel rohttaimed, suvel sipelgad ja väikesed loomad, sügisel vili, marjad ja õunad. Meest ei ütle ta ära. Sügisel kogub karu talveks rasva.",
      pere: "Pojad sünnivad jaanuaris keset taliuinakut ja kaaluvad ainult 350–400 grammi. Koos emaga ollakse pesas neli kuud ja järgmine talv magatakse veel ühes. Laiali minnakse teisel kevadel.",
      aasta: [["Jooksuaeg", 501, 731], ["Pojad sünnivad", 101, 131], ["Taliuinak", 1115, 331]],
      jalg: "Viis varvast, lai tald ja pikad küüned. Tagakäpa jälg on 18–25 cm pikk ja meenutab paljast inimjalga. Täiskasvanud karu esikäpp on vähemalt 12 cm lai.",
      jaljed: [
        { fail: "12", allkiri: "Karu jälg ja mõõduks saabas", autor: "Karsten Rohweder", litsents: "cc-by", vaatlus: 38341337 },
        { fail: "13", allkiri: "Karu jälg ja mõõduks kinnas", autor: "Antti Latikka", litsents: "cc-by", vaatlus: 356515636 }
      ],
      teada: "Kui kohtad karu, ära jookse. Räägi rahulikult ja tagane samm-sammult. Kui näed karupoegi, mine ära sama teed, kust tulid, sest ema on lähedal.",
      foto: { autor: "iNaturalisti kasutaja", link: "https://www.inaturalist.org/photos/335139328", litsents: "CC0", koht: "45% 42%" },
      allikad: ["bio", "jalg"]
    },
    hallhyljes: {
      ladina: "Halichoerus grypus",
      lause: "Mere suur kalamees. Pika koonuga hüljes, kes puhkab laidudel ja vaatab möödasõitjaid uudishimulikult.",
      pikkus: "isane 195–230 cm, emane 160–195 cm",
      kaal: "isane 170–310 kg, emane 100–190 kg",
      eluiga: "15–25 aastat",
      paaritumine: "märts",
      jarglased: "1 poeg",
      kes: "Hallhülge koon on pikk ja sirge, viigerhülge oma lühike nagu kassil. Isane on emasest palju suurem ja tumedam.",
      elu: "Elab rannikumeres ja puhkab seltskonnaga kividel, laidudel ja jääl. Läänemeres on hallhülgeid umbes 23 000.",
      toit: "Peamiselt kala, vahel ka mere põhjas elavad selgrootud.",
      pere: "Loode hakkab arenema alles kolm ja pool kuud pärast paaritumist. Veebruaris või märtsis sünnib valge karvaga poeg, kes kaalub 10–12 kilo. Kolm nädalat imetamist annab talle juurde 30–40 kilo, siis peab ta ise hakkama saama.",
      aasta: [["Paaritumine", 301, 331], ["Pojad sünnivad", 201, 331]],
      jalg: "Liival või lumel jääb hülgest lai lohisemisjälg, mille servades on loibade vaod. Jälg algab ja lõpeb alati vee ääres.",
      jaljed: [
        { fail: "l-hallhyljes", allkiri: "Hüljes ja tema jälg rannaliival", autor: "olmagon", litsents: "cc-by", vaatlus: 416127616 }
      ],
      teada: "Üksi rannal lebav hülgepoeg enamasti puhkab. Ära mine lähedale, ära aja teda vette ja hoia koer rihmas.",
      foto: { autor: "Lars Willighagen", link: "https://www.inaturalist.org/photos/346978996", litsents: "CC BY 4.0", koht: "63% 50%" },
      allikad: ["bio"]
    },
    rebane: {
      ladina: "Vulpes vulpes",
      lause: "Repsu, reinuvader, metsa kõige kavalama kuulsusega elanik. Kuuleb lume alt hiire krabinat.",
      pikkus: "50–90 cm, saba 30–55 cm",
      kaal: "4–10 kg",
      eluiga: "2–4 aastat",
      paaritumine: "jaanuar ja veebruar",
      jarglased: "4–5 poega",
      kes: "Punane kasukas, valge kurgualune, mustad jalad ja kohev saba, mille ots on enamasti valge.",
      elu: "Elab metsas, põldude vahel ja üha sagedamini ka linnas. Urgu kasutab peamiselt poegade kasvatamiseks. Jahti peab üksi.",
      toit: "Sügisel ja talvel põhiliselt hiired, lisaks raiped, vili ja õunad. Kevadel ja suvel ka linnud, konnad, putukad ja jänesepojad.",
      pere: "Talveöödel kostab kähedat karjumist, see on jooksuaeg. Kahe kuu pärast sünnivad pimedad ja kurdid pojad. Silmad avanevad kahe nädalaga. Ohu korral kannab ema pojad teise urgu.",
      aasta: [["Jooksuaeg", 101, 229], ["Pojad sünnivad", 301, 430]],
      jalg: "Esikäpa jälg on 5,5–7 cm pikk ja kitsas, nelja varba ja küüntega. Traavis on samm umbes 60 cm ja jäljed jooksevad ühes sirges reas nagu helmed nööril.",
      jaljed: [
        { fail: "01", allkiri: "Rebase sirge rada lumel", autor: "Георгий Виноградов (Georgy Vinogradov)", litsents: "cc-by", vaatlus: 264133396 },
        { fail: "02", allkiri: "Rebase käpajälg", autor: "Alister Harman", litsents: "cc-by", vaatlus: 193298310 }
      ],
      heli: { fail: "rebane", allkiri: "Rebase karjatused", autor: "Tommy Andriollo", litsents: "cc-by", vaatlus: 374451863 },
      teada: "Rebane võib kanda kärntõbe ja marutaudi. Kui rebane inimest ei karda, hoia eemale ja hoia ka koer eemal.",
      foto: { autor: "Pål A. Olsvik", link: "https://www.inaturalist.org/photos/208721083", litsents: "CC BY 4.0", koht: "50% 55%" },
      allikad: ["bio", "jalg"]
    },
    kahrik: {
      ladina: "Nyctereutes procyonoides",
      lause: "Maskiga tegelane, keda aetakse pesukaruga segi. Tegelikult on ta koera sugulane ja ainus neist, kes talve maha magab.",
      pikkus: "50–90 cm",
      kaal: "3–10 kg",
      eluiga: "2–4 aastat",
      paaritumine: "veebruar ja märts",
      jarglased: "5–6 poega, rekord 18",
      kes: "Kohev hallikaspruun kasukas, lühikesed jalad ja tume mask silmade ümber. Pesukarust eristab teda triipudeta saba.",
      elu: "Pärit on kährik Ida-Aasiast ja Eestisse jõudis ta 1950. aasta paiku. Paar püsib koos. Külmal ajal on ta taliuinakus, sulaga käib väljas.",
      toit: "Kõik, mis ette juhtub: vili, õunad, putukad, hiired, raiped, maas pesitsevate lindude munad ja pojad.",
      pere: "Tiinus kestab kaks kuud ja pojad sünnivad aprillis või mais. Nende eest hoolitsevad mõlemad vanemad. Suve teises pooles läheb pere laiali.",
      aasta: [["Jooksuaeg", 201, 331], ["Pojad sünnivad", 401, 531]],
      jalg: "Väike ümar jälg, umbes 5 cm pikk ja 4,5 cm lai. Neli varvast on laiali nagu lilleõis. Samm on umbes pool meetrit ja rada läheb siksakis, mitte sirgelt nagu rebasel.",
      jaljed: [
        { fail: "17", allkiri: "Kähriku käpajälg", autor: "Полина Полежанкина", litsents: "cc-by", vaatlus: 381899155 },
        { fail: "18", allkiri: "Kähriku rada", autor: "Егор Смирнов", litsents: "cc-by", vaatlus: 318686730 }
      ],
      teada: "Kährik on Euroopas võõrliik. Ta levitab kärntõbe ja marutaudi ning teeb kahju maas pesitsevatele lindudele.",
      foto: { autor: "Марина Садыкова", link: "https://www.inaturalist.org/photos/379771229", litsents: "CC BY 4.0", koht: "55% 50%" },
      allikad: ["bio", "jalg"]
    },
    saakal: {
      ladina: "Canis aureus",
      lause: "Uus tulija lõunast. Eestis avastati ta alles 2013. aastal, kõigepealt Läänemaal.",
      pikkus: "71–85 cm, õlg 45–50 cm",
      kaal: "7–13 kg",
      eluiga: "kuni 12–14 aastat",
      paaritumine: "jaanuari lõpp kuni märts",
      jarglased: "4–6 kutsikat",
      kes: "Rebasest suurem ja hundist palju väiksem. Karv on liivakarva ja ruuge, saba lühike ja musta otsaga.",
      elu: "Eelistab tihedat põõsastikku ja roostikku vee lähedal, sageli inimese naabruses. Paar püsib koos kogu elu. 2025. aasta sügisel oli Eestis hinnanguliselt kuni 185 šaakalit.",
      toit: "Kõigesööja: hiired, linnud, konnad, putukad, raiped, puuviljad ja marjad.",
      pere: "Tiinus kestab 60–63 päeva. Kutsikad sünnivad kevadel ja ka isa aitab neid kasvatada. Sügiseks on noored iseseisvad.",
      aasta: [["Jooksuaeg", 125, 315], ["Kutsikad sünnivad", 325, 531]],
      jalg: "Jälg sarnaneb rebase ja väikese koera omaga: neli varvast ja küüned. Kindlam tundemärk on kaks keskmist varvast, mille padjandid on tagant kokku kasvanud.",
      jaljed: [
        { fail: "l-saakal", allkiri: "Šaakali jälg", autor: "SteveM4560", litsents: "cc-by", vaatlus: 142361246 }
      ],
      teada: "Šaakalid ulguvad kooris, kõrgelt ja kiunuvalt. Vahel vastavad nad ka sireenile või kirikukellale.",
      foto: { autor: "Andrew Bazdyrev", link: "https://www.inaturalist.org/photos/763116870", litsents: "CC BY 4.0", koht: "50% 50%" },
      allikad: ["wiki"]
    },
    mager: {
      ladina: "Meles meles",
      lause: "Mustavalge näoga ehitusmeister. Tema linnak võib teenida mitut põlvkonda.",
      pikkus: "60–90 cm",
      kaal: "kevadel 7–13 kg, sügisel 15–17 kg",
      eluiga: "3–6 aastat",
      paaritumine: "aprill kuni juuni",
      jarglased: "3–4 poega",
      kes: "Madal ja jässakas, valge pea kahe musta triibuga. Esikäppadel on pikad kaevamisküünised.",
      elu: "Elab perega urulinnakus, kus on keskmiselt 12 suuet. Mäger on puhas loom ja teeb uru lähedale eraldi käimlaaugud. Talve veedab taliuinakus. Hiiumaal mäkra ei ole.",
      toit: "Vihmaussid on lemmikud. Lisaks putukad, konnad, hiired, marjad, vili, juurikad ja herilasepesad.",
      pere: "Pärast paaritumist ootab loode järgmise aastani. Pojad sünnivad märtsis või aprillis pimedana ja kaaluvad umbes 100 grammi. Urust tulevad nad välja kahekuuselt.",
      aasta: [["Paaritumine", 401, 630], ["Pojad sünnivad", 301, 430], ["Taliuinak", 1201, 229]],
      jalg: "Viis varvast peaaegu ühes reas ja nende ees pikad küünisejäljed. Esikäpa jälg on 5–7 cm pikk. Samm on 40–60 cm.",
      jaljed: [
        { fail: "16", allkiri: "Mägra jälg pikkade küünistega", autor: "fbalboa", litsents: "cc-by", vaatlus: 282020509 }
      ],
      teada: "Mägralinnaku ümber raiet tehes jäta urud puutumata. Vanas linnakus võivad elada ka rebane ja kährik.",
      foto: { autor: "mark.wilkinson1", link: "https://www.inaturalist.org/photos/11100", litsents: "CC BY 4.0", koht: "42% 40%" },
      allikad: ["bio", "jalg"]
    },
    nugis: {
      ladina: "Martes martes ja Martes foina",
      lause: "Kaks väga sarnast akrobaati. Metsnugis elab puude otsas, kivinugis sinu pööningul.",
      pikkus: "metsnugis 36–56 cm, kivinugis 45–54 cm",
      kaal: "0,5–2,3 kg",
      eluiga: "3–4 aastat, rekord 11",
      paaritumine: "juuni kuni august",
      jarglased: "metsnugisel 3–4, kivinugisel 1–4 poega",
      kes: "Vaata kurgualust. Metsnugisel on see kollakas ja ühes tükis, kivinugisel valge ja hargneb esijalgadele.",
      elu: "Metsnugis hoiab vana metsa ja puuõõnsusi. Kivinugis eelistab kultuurmaastikku, taluhooneid ja linna. Mõlemad liiguvad peamiselt öösel ja üksi.",
      toit: "Hiired, oravad, linnud ja munad, sügisel ka marjad ja puuviljad. Metsnugis rüüstab mee pärast kimalasepesi.",
      pere: "Paaritutakse suvel, aga loode hakkab kasvama alles kevade eel. Metsnugisel kestab tegelik tiinus ainult 28–30 päeva. Pojad on sündides pimedad ja kaaluvad umbes 30 grammi.",
      aasta: [["Paaritumine", 601, 831], ["Metsnugise pojad", 401, 430]],
      jalg: "Nugis liigub hüpetega ja jäljed on paarikaupa, veidi viltu. Metsnugise esikäpa jälg on kõval pinnal umbes 4 cm, lumel 5–7 cm. Talvel on tema tallad karvased ja jäljed udused, kivinugisel on tallapadjad selgelt näha.",
      jaljed: [
        { fail: "19", allkiri: "Metsnugise paarisjäljed lumel", autor: "Evgenij Samarin", litsents: "cc-by", vaatlus: 69806672 },
        { fail: "l-kivinugis", allkiri: "Kivinugise jälg, tallapadjad on teravad", autor: "euqirneto", litsents: "cc-by", vaatlus: 146714935 }
      ],
      teada: "Auto kapoti all juhtmeid närinud loom on sageli kivinugis.",
      foto: { autor: "Christoph Moning", link: "https://www.inaturalist.org/photos/60067274", litsents: "CC BY 4.0", koht: "38% 50%" },
      allikad: ["bio", "wiki", "jalg"]
    },
    tuhkur: {
      ladina: "Mustela putorius",
      lause: "Maskiga kärplane, kelle kõige tuntum relv on lõhn.",
      pikkus: "isane 36–43 cm, emane 29–36 cm",
      kaal: "isane 600–1300 g, emane 310–600 g",
      eluiga: "kuni 4 aastat",
      paaritumine: "märts ja aprill",
      jarglased: "4–6 poega",
      kes: "Tumepruun kasukas, mille alt kumab kollakas aluskarv. Hele näomask eristab teda mingist. Ohu korral laseb välja vänge lõhna.",
      elu: "Elab metsaservas, veekogude ääres ja talude lähedal. Liigub öösel ja üksi.",
      toit: "Konnad, hiired, roomajad, linnud ja putukad. Kui toitu on palju, teeb ta tagavara.",
      pere: "Jooksuajal isased võitlevad. Tiinus kestab umbes poolteist kuud ja mais sünnivad pojad, kes kaaluvad ainult 9–10 grammi. Sügiseks saavad nad iseseisvaks.",
      aasta: [["Jooksuaeg", 301, 430], ["Pojad sünnivad", 501, 531]],
      jalg: "Esikäpa jälg on kõval pinnal 3–3,5 cm, lumel 4–5 cm. Viis varvast teravate küüntega. Hüpe on 50–60 cm, sügavas lumes lühem.",
      jaljed: [
        { fail: "l-tuhkur", allkiri: "Tuhkru jäljed mõõdulindiga", autor: "Bartosz Sarnowski", litsents: "cc-by", vaatlus: 267493799 }
      ],
      teada: "Lemmikloomana peetav valgetuhkur ehk fretk on kodustatud tuhkur.",
      foto: { autor: "Manuel Schwarz", link: "https://www.inaturalist.org/photos/87401526", litsents: "CC BY 4.0", koht: "55% 50%" },
      allikad: ["bio", "jalg"]
    },
    mink: {
      ladina: "Neogale vison",
      lause: "Põhja-Ameerikast pärit osav ujuja, kes jõudis loodusse karusloomafarmidest.",
      pikkus: "isane 35–45 cm, emane 31–37 cm",
      kaal: "isane 500–1580 g, emane 400–780 g",
      eluiga: "3–4 aastat, kõige rohkem 12",
      paaritumine: "veebruari lõpp kuni aprill",
      jarglased: "4–9 poega",
      kes: "Ühtlaselt tumepruun ja läikiv. Valge on ainult alahuul. Euroopa naaritsal on valged mõlemad mokad.",
      elu: "Elab jõgede, ojade ja järvede kaldal. Uru suue avaneb sageli vee alla. Tegutseb üksi ja peamiselt öösel.",
      toit: "Kalad, konnad, vähid ja hiired, lisaks veelinnud ja nende munad.",
      pere: "Pärast paaritumist ootab loode kaks kuni viis nädalat. Pojad sünnivad mais ja kaaluvad umbes 6 grammi. Kahekuuselt hakkavad nad ise saaki püüdma.",
      aasta: [["Jooksuaeg", 220, 430], ["Pojad sünnivad", 501, 531]],
      jalg: "Esikäpa jälg on kõval pinnal 3–3,5 cm, lumel 4–6 cm. Viis varvast laiali. Jäljed kulgevad veepiiri mööda ja kaovad sageli vette.",
      jaljed: [
        { fail: "l-mink", allkiri: "Mingi jäljed lumel", autor: "mrdace", litsents: "cc-by", vaatlus: 149732792 }
      ],
      teada: "Mink on võõrliik, kelle pärast kadus mandri-Eestist meie oma euroopa naarits. Seepärast tohib teda küttida aasta ringi.",
      foto: { autor: "Diego González Dopico", link: "https://www.inaturalist.org/photos/429343025", litsents: "CC BY 4.0", koht: "50% 50%" },
      allikad: ["bio", "wiki", "jalg"]
    },
    janes: {
      ladina: "Lepus europaeus ja Lepus timidus",
      lause: "Haavikuemand ja tema sugulane. Üks jääb talvel halliks, teine läheb üleni valgeks.",
      pikkus: "halljänes 48–70 cm",
      kaal: "halljänes 2,5–5,5 kg",
      eluiga: "umbes 2 aastat, rekord 13",
      paaritumine: "veebruar kuni oktoober",
      jarglased: "2–3 pesakonda aastas",
      kes: "Valgejänes on talvel valge, ainult kõrvatipud on mustad. Halljänes on suurem, pikemate kõrvadega ja saba on pealt must.",
      elu: "Halljänes hoiab põldu ja heinamaad, valgejänes metsa ja sood. Mõlemad lähevad liikvele hämaras. Päeval lebavad nad liikumatult ja loodavad, et keegi neid ei märka.",
      toit: "Suvel rohttaimed, talvel oras, puukoor, pungad ja oksad. Osa toidust söövad nad kaks korda, et sellest rohkem kätte saada.",
      pere: "Halljänese tiinus kestab 40–44, valgejänesel 50 päeva. Pojad sünnivad karvase ja nägijana ning kaaluvad umbes 100 grammi. Ema käib neid imetamas ainult kord või kaks päevas.",
      aasta: [["Halljänes sigib", 201, 1031], ["Valgejänes sigib", 301, 831]],
      jalg: "Kaks suurt tagajälge kõrvuti ees ja kaks väikest esijälge üksteise taga. Suured jäljed näitavad suunda. Halljänese tagajälg on 7–9 cm, valgejänesel 7–10 cm pikk ja laiem.",
      jaljed: [
        { fail: "14", allkiri: "Halljänese jäljerühm", autor: "Francesco Cecere", litsents: "cc0", vaatlus: 256647154 },
        { fail: "15", allkiri: "Valgejänese jäljed lumel", autor: "Martin Scheuch", litsents: "cc-by", vaatlus: 104539099 }
      ],
      teada: "Üle poole noortest jänestest hukkub esimesel aastal. Üksi rohus istuvat jänesepoega ära puuduta, ema tuleb õhtul tagasi.",
      foto: { autor: "Patrick Hacker", link: "https://www.inaturalist.org/photos/118417722", litsents: "CC BY 4.0", koht: "45% 8%" },
      allikad: ["bio", "wiki", "jalg"]
    },
    ondatra: {
      ladina: "Ondatra zibethicus",
      lause: "Suure hiire ja väikese kopra vahepealne. Meil on teda järele jäänud väga vähe.",
      pikkus: "24–40 cm, saba 19–28 cm",
      kaal: "0,6–1,8 kg",
      eluiga: "2–3 aastat, harva 5",
      paaritumine: "alates aprilli lõpust",
      jarglased: "6–8 poega, 2–3 pesakonda aastas",
      kes: "Pruun veeloom, kelle saba on külgedelt lapik nagu mõla serv. Kopral on saba lai ja lame.",
      elu: "Pärit Põhja-Ameerikast, Eestisse toodi 1947. aastal. Praegu on teada üksikuid asurkondi Peipsi vesikonnas. Vee all võib ta olla kuni 20 minutit.",
      toit: "Pilliroog, vesikupp ja teised veetaimed. Talvel ka karbid, teod, konnad ja kalad.",
      pere: "Tiinus kestab 28–30 päeva. Pojad on sündides pimedad ja kaaluvad 22 grammi. Uue pesakonna võib ema saada juba paar nädalat pärast eelmist.",
      aasta: [["Sigimisaeg", 415, 831]],
      jalg: "Tagakäpa jälg on 5–7 cm, esikäpp 3–4 cm. Jälgede vahele jääb saba kitsas vagu. Teine märk on taimedest kuhil madalas vees või jääl.",
      jaljed: [
        { fail: "l-ondatra", allkiri: "Ondatra kuhil jääl", autor: "Cole Wolf", litsents: "cc-by", vaatlus: 338038567 },
        { fail: "l-ondatra2", allkiri: "Ondatra jälg mudas", autor: "Wendy G", litsents: "cc-by", vaatlus: 408373749 }
      ],
      teada: "Kunagi tavalise karuslooma arvukus on Eestis väga palju langenud.",
      foto: { autor: "Константин Селивёрстов", link: "https://www.inaturalist.org/photos/57698034", litsents: "CC BY 4.0", koht: "60% 50%" },
      allikad: ["bio", "wiki", "jalg"]
    },
    kobras: {
      ladina: "Castor fiber",
      lause: "Metsa insener. Ehitab tammi, uputab metsa ja teeb sellega elupaiga kümnetele teistele.",
      pikkus: "80–100 cm, saba 25–50 cm",
      kaal: "11–30 kg, vahel kuni 40",
      eluiga: "7–8 aastat, kõige rohkem 25",
      paaritumine: "veebruari lõpp ja märts",
      jarglased: "1–4 poega",
      kes: "Suur pruun näriline, kelle saba on lai, lame ja soomuseline. Esihambad on oranžid ja kasvavad kogu elu.",
      elu: "Elab perena jõe, oja või kraavi ääres. Paar on koos aastaid. Vee all võib kobras olla kuni 20 minutit. Ohu korral lööb ta sabaga vastu vett.",
      toit: "Haab, paju ja kask, suvel ka rohttaimed ja veetaimed. Puu langetab ta selleks, et peenemate okste juurde pääseda. Talveks kogub oksad vette.",
      pere: "Tiinus kestab umbes 3,5 kuud ja aastas on üks pesakond. Pojad jäävad perega kaheks aastaks ja aitavad nooremaid kasvatada. Siis peavad nad otsima oma koha.",
      aasta: [["Jooksuaeg", 220, 331], ["Pojad sünnivad", 601, 715]],
      jalg: "Langetatud ja liivakella kujuliseks näritud puud, tammid ning kuhilpesad, mis võivad olla kuni kaks meetrit kõrged. Käpajälge näed harvem: tagakäpp on 15–18 cm ujunahaga, selle üle veab saba.",
      jaljed: [
        { fail: "22", allkiri: "Kopra näritud tüvi", autor: "Kieran", litsents: "cc0", vaatlus: 154788432 },
        { fail: "23", allkiri: "Koprapais", autor: "Christian Pietzsch", litsents: "cc0", vaatlus: 256540588 }
      ],
      teada: "Viimane põline kobras kütiti Eestis 1841. aastal. Tagasi toodi kobras 1957. aastal ja täna on ta jälle tavaline.",
      foto: { autor: "iNaturalisti kasutaja", link: "https://www.inaturalist.org/photos/120665558", litsents: "CC0", koht: "45% 50%" },
      allikad: ["bio", "jalg"]
    },
    kaelustuvi: {
      ladina: "Columba palumbus",
      lause: "Suurim meie tuvidest. Valge laik kaelal ja lennul valge riba tiival.",
      pikkus: "37–42 cm, tiivad 68–75 cm",
      kaal: "400–600 g",
      eluiga: "umbes 3 aastat, rekord 19",
      paaritumine: "aprill kuni juuli",
      jarglased: "2 muna, kaks korda suve jooksul",
      kes: "Kodutuvist suurem, sinakashall, roosaka rinnaga. Noorel linnul valget kaelalaiku veel ei ole.",
      elu: "Pesitseb metsas, pargis ja linnas, toitub põllul. Eestis pesitseb 50 000–70 000 paari. Saabub märtsis või aprillis ja lahkub oktoobris.",
      toit: "Viljaterad, puuseemned, marjad ja noored rohttaimed.",
      pere: "Hõre raagudest pesa on enamasti kuusel. Munad on valged ja hauvad mõlemad vanemad. Pojad lendavad kolme nädala vanuselt.",
      aasta: [["Pesitsemine", 501, 731], ["Eestis kohal", 315, 1031]],
      jalg: "Maas näed tuvi kõndimisjälgi: kolm varvast ette, üks taha ja samm lühike. Metsas otsi hoopis sulgi ja kuuse all munakoori.",
      jaljed: [
        { fail: "l-kaelustuvi", allkiri: "Kaelustuvi sabasulg", autor: "Albert Rainbow", litsents: "cc-by", vaatlus: 283469773 }
      ],
      teada: "Kaelustuvi õhku tõustes plaksuvad tiivad nii valjult, et ehmatavad rohkem jahimeest kui koera.",
      foto: { autor: "Codrin Bucur", link: "https://www.inaturalist.org/photos/215729749", litsents: "CC BY 4.0", koht: "38% 55%" },
      allikad: ["bio", "bto", "wiki"]
    },
    part: {
      ladina: "Anas platyrhynchos ja teised partlased",
      lause: "Kõige tuntum on sinikael-part, keda siin tutvustame. Küttida tohib ka viuparti, rääksparti, piilparti, luitsnokk-parti, mustvaerast ja sõtkast.",
      pikkus: "50–60 cm, tiivad 81–95 cm",
      kaal: "0,9–1,3 kg",
      eluiga: "umbes 3 aastat, rekord 20",
      paaritumine: "märts kuni mai",
      jarglased: "8–11 muna",
      kes: "Isasel on roheline pea ja valge kaelarõngas, emane on pruunikirju. Mõlema tiival on sinine laik. Suve lõpul näeb ka isane välja nagu emane.",
      elu: "Elab peaaegu igal veekogul, ka linnatiigil. Eestis pesitseb 40 000–60 000 paari. Osa linde talvitub seal, kus vesi ei jäätu.",
      toit: "Veetaimed, seemned, putukad ja teod. Toitu otsides seisab part vees püsti pea alaspidi.",
      pere: "Emane haub üksi 22–30 päeva. Pojad ujuvad peaaegu kohe pärast koorumist ja lendavad 50–60 päeva vanuselt.",
      aasta: [["Pesitsemine", 401, 731]],
      jalg: "Kolmnurkne jälg, kolm varvast ette ja nende vahel ujunahk. Varbad on suunatud veidi sissepoole, sest part paarutab käies.",
      jaljed: [
        { fail: "l-part", allkiri: "Sinikael-pardi jäljed liival", autor: "Garth Harwood", litsents: "cc-by", vaatlus: 30001215 }
      ],
      teada: "Enne lasku pead liigi ära tundma. Osa parte on kaitse all, näiteks kirjuhahk.",
      foto: { autor: "euqirneto", link: "https://www.inaturalist.org/photos/105367306", litsents: "CC BY 4.0", koht: "45% 50%" },
      allikad: ["bio", "bto"]
    },
    kajakas: {
      ladina: "Larus argentatus ja teised kajakalised",
      lause: "Siin tutvustame hõbekajakat. Küttida tohib ka naeru-, kala- ja merikajakat.",
      pikkus: "54–60 cm, tiivad 123–148 cm",
      kaal: "640–1700 g",
      eluiga: "umbes 12 aastat, rekord 49",
      paaritumine: "aprill ja mai",
      jarglased: "1–4 muna",
      kes: "Suur hall ja valge kajakas, kollasel nokal punane täpp. Kalakajakas on väiksem ja punast täppi tal ei ole. Noor lind on pruunikirju.",
      elu: "Pesitseb kolooniana meresaartel, aga ka rabalaugastel ja linna katustel. Eestis on 10 000–15 000 paari.",
      toit: "Kala, teiste lindude munad ja pojad ning inimese toidujäägid.",
      pere: "Munad on pesas aprilli keskel ja neid hautakse 26–29 päeva. Pesa ei jäeta hetkekski üksi. Lendama hakkavad pojad poolteisekuuselt.",
      aasta: [["Pesitsemine", 410, 715]],
      jalg: "Kolm varvast ujunahaga, jälg pardi omast suurem ja sirgem. Rannal leiab ka sulgi ja kalaluid.",
      jaljed: [
        { fail: "l-kajakas", allkiri: "Kajaka jälg liival", autor: "Garth Harwood", litsents: "cc-by", vaatlus: 31122836 }
      ],
      teada: "Punane täpp nokal on nupp. Poeg koputab sellele ja vanalind annab süüa.",
      foto: { autor: "iNaturalisti kasutaja", link: "https://www.inaturalist.org/photos/176166764", litsents: "CC0", koht: "57% 40%" },
      allikad: ["bio", "bto"]
    },
    hani: {
      ladina: "Anser anser ja teised haned",
      lause: "Siin tutvustame hallhane, kes pesitseb ka Eestis. Teised haned ja lagled on meil peamiselt läbirändel.",
      pikkus: "74–84 cm, tiivad 149–168 cm",
      kaal: "3–4,5 kg",
      eluiga: "umbes 8 aastat, rekord 19",
      paaritumine: "märts ja aprill",
      jarglased: "3–9 muna",
      kes: "Hall, jämeda oranži või roosaka nokaga. Kodune hani on tema järeltulija. Lagledel on must kael ja väiksem nokk.",
      elu: "Hallhani pesitseb roostikes ja meresaartel, 500–700 paari. Sügisel koguneb rannikule ja põldudele tuhandeid hanesid.",
      toit: "Ainult taimed: rohi, oras, veetaimed ja koristatud põllult terad.",
      pere: "Pesa on roostikus või selle servas. Haub ainult emane. Pojad kooruvad mais ja järgnevad kohe emale. Juuli lõpuks nad lendavad, aga pere hoiab kokku järgmise kevadeni.",
      aasta: [["Pesitsemine", 410, 731], ["Läbiränne", 901, 1115]],
      jalg: "Suur kolme varba ja ujunahaga jälg. Põllul ja rannal on neid korraga palju, vahel vorstikujulised rohused väljaheited.",
      jaljed: [
        { fail: "l-hani", allkiri: "Kanada lagle jälg lumel joonlauaga", autor: "iNaturalisti kasutaja", litsents: "cc0", vaatlus: 326404190 }
      ],
      teada: "Suvel vahetavad haned hoosuled korraga ja mõne nädala ei saa nad üldse lennata.",
      foto: { autor: "Rhys", link: "https://www.inaturalist.org/photos/618535654", litsents: "CC BY 4.0", koht: "50% 45%" },
      allikad: ["bio", "bto", "wiki"]
    },
    kurvits: {
      ladina: "Scolopax rusticola",
      lause: "Pika nokaga metsalind, keda päeval ei näe ja kelle kevadist mängulendu ei unusta.",
      pikkus: "33–38 cm, tiivad 55–65 cm",
      kaal: "225–370 g",
      eluiga: "umbes 4 aastat, rekord 15",
      paaritumine: "kevad ja suve algus",
      jarglased: "umbes 4 muna",
      kes: "Lehekarva pruun lind, keda maas on võimatu märgata. Silmad on nii taga, et ta näeb ka selja taha. Rahvasuus lihtsalt nepp.",
      elu: "Elab niiskes metsas. Päeval lebab, hämaras läheb toitu otsima. Eestis pesitseb 20 000–40 000 paari.",
      toit: "Vihmaussid ja putukad, keda ta torkab pika nokaga pehmest mullast.",
      pere: "Isane lendab õhtuhämaras madalalt üle metsa ja teeb krooksuvat häält. Pesa on lohk maas. Haudumine kestab 20–24 päeva ja kolmenädalased pojad juba lendavad.",
      aasta: [["Mängulend ja pesitsemine", 401, 715]],
      jalg: "Kolm peenikest pikka varvast ja tagavarvas vaevu näha. Mudas on jälgede ümber noka torkeaugud.",
      jaljed: [
        { fail: "l-kurvits", allkiri: "Metskurvitsa jäljed mudas", autor: "Полина Полежанкина", litsents: "cc-by", vaatlus: 304244802 }
      ],
      teada: "Lihtsaim viis kurvitsat näha: mine aprillis või mais päikeseloojangu ajal metsalagendiku serva ja kuula.",
      foto: { autor: "iNaturalisti kasutaja", link: "https://www.inaturalist.org/photos/702584472", litsents: "CC0", koht: "50% 45%" },
      allikad: ["bio", "bto"]
    },
    kormoran: {
      ladina: "Phalacrocorax carbo",
      lause: "Must kalapüüdja, kes istub kividel, tiivad laiali, nagu kuivataks mantlit.",
      pikkus: "77–94 cm, tiivad 121–149 cm",
      kaal: "2,2–3,6 kg",
      eluiga: "10–15 aastat",
      paaritumine: "aprill kuni juuni",
      jarglased: "3–5 muna",
      kes: "Suur must veelind, konksus nokk ja hele kurgualune. Lendab kaelaga ette sirutatult, vahel reas nagu haned.",
      elu: "Pesitseb kolooniana rannikul ja saartel, 15 000–25 000 paari. Saabub märtsis või aprillis.",
      toit: "Kala, umbes pool kilo päevas. Püüab sukeldudes.",
      pere: "Kuni meetri kõrgune pesa on maas, põõsas või puu otsas. Hauvad mõlemad vanemad 28–31 päeva ja hoiavad mune jalgade peal. Pojad lendavad umbes 50-päevaselt.",
      aasta: [["Pesitsemine", 401, 731], ["Eestis kohal", 315, 1031]],
      jalg: "Kormorani reedab koloonia. Pesapuud on väljaheidetest valged ja kuivavad mõne aastaga ära. Jalal on kõik neli varvast ujunahaga ühendatud.",
      jaljed: [
        { fail: "l-kormoran", allkiri: "Kormorani pesa", autor: "s_schizik", litsents: "cc-by", vaatlus: 368037450 }
      ],
      teada: "Kormorani suled lasevad vee sisse. See aitab sukelduda, aga pärast peab lind end kuivatama.",
      foto: { autor: "rowan_m", link: "https://www.inaturalist.org/photos/114168983", litsents: "CC BY 4.0", koht: "50% 50%" },
      allikad: ["bio", "wiki"]
    },
    nurmkana: {
      ladina: "Perdix perdix",
      lause: "Põldpüü. Väike ümar põllulind, keda jääb iga aastaga vähemaks.",
      pikkus: "28–32 cm, tiivad 45–48 cm",
      kaal: "220–475 g",
      eluiga: "umbes 3 aastat, rekord 5",
      paaritumine: "aprilli lõpp ja mai",
      jarglased: "10–26 muna",
      kes: "Hallikaspruun, oranži näo ja kõhul tumeda laiguga. Õhku tõuseb järsult, tiivad vurisevad.",
      elu: "Elab põldude, heinamaade ja kraaviservade vahel. Talvel hoiab pere salka ja kaevub külmaga lume alla. Eestis on 2000–4000 paari.",
      toit: "Umbrohuseemned, terad ja rohelised taimeosad. Pojad söövad alguses ainult putukaid ja tigusid.",
      pere: "Paarid moodustuvad märtsis. Pesa on lohk rohu sees. Haudumine kestab 24–25 päeva ja pojad lahkuvad pesast kohe. Lühikesi maid lendavad nad juba kahenädalaselt.",
      aasta: [["Pesitsemine", 420, 731]],
      jalg: "Väikesed kolmevarbalised jäljed, mitu rada kõrvuti, sest salk liigub koos. Lumel leiab ka öömajaauke.",
      jaljed: [
        { fail: "l-nurmkana", allkiri: "Nurmkanade jäljed lumel", autor: "allan5519", litsents: "cc-by", vaatlus: 418119749 }
      ],
      teada: "Kraaviservad ja niitmata põlluribad on nurmkanale parim abi, sest pojad vajavad putukaid.",
      foto: { autor: "Вячеслав Юсупов", link: "https://www.inaturalist.org/photos/171956671", litsents: "CC BY 4.0", koht: "55% 50%" },
      allikad: ["bio", "bto"]
    },
    faasan: {
      ladina: "Phasianus colchicus",
      lause: "Pärit Aasiast ja nii uhke, et paistab kohati nagu põgenenud loomaaiast. Eestis kasvatatakse teda farmides.",
      pikkus: "kukk 60–89 cm, kana 50–63 cm",
      kaal: "umbes 1,2 kg",
      eluiga: "umbes 2 aastat",
      paaritumine: "kevad",
      jarglased: "8–15 muna",
      kes: "Kukel on läikiv vaskne sulestik, punane nägu ja pikk triibuline saba. Kana on pruunikirju ja lühema sabaga.",
      elu: "Hoiab põlluservi, võsa ja roostikku. Päeval jalutab maas, ööseks lendab puu otsa.",
      toit: "Seemned, terad, marjad ja lehed, lisaks putukad, ussid ja teod.",
      pere: "Kukk peab haaremit. Kana kraabib maasse lohu ja haub üksi umbes 23–28 päeva. Pojad lahkuvad pesast mõne tunni vanuselt.",
      aasta: [["Pesitsemine", 415, 715]],
      jalg: "Kana jälje moodi: kolm varvast ette ja lühike tagavarvas. Rada on sirge, sest faasan pigem jookseb kui lendab.",
      jaljed: [
        { fail: "l-faasan", allkiri: "Faasani jäljed ja mõõduks kinnas", autor: "Ryan Donnelly", litsents: "cc-by", vaatlus: 21284802 }
      ],
      teada: "Kuke sabasuled moodustavad üle poole linnu pikkusest.",
      foto: { autor: "Darren Obbard", link: "https://www.inaturalist.org/photos/344676652", litsents: "CC BY 4.0", koht: "45% 45%" },
      allikad: ["wiki", "bto"]
    },
    vares: {
      ladina: "Corvus cornix ja Columba livia",
      lause: "Kaks linnast tuttavat lindu. Üks on kõige taibukam, teine kõige harjunum inimesega.",
      pikkus: "vares 44–51 cm, tiivad 84–100 cm",
      kaal: "vares 410–675 g",
      eluiga: "vanim vares kuni 16 aastat",
      paaritumine: "aprill",
      jarglased: "varesel 4–6, tuvil 2 muna",
      kes: "Hallvares on hall, pea, tiivad ja saba mustad. Kodutuvi põlvneb kaljutuvist ja tema värvus on väga erinev.",
      elu: "Vareseid pesitseb Eestis 40 000–70 000 paari, nii metsas kui ka linnas. Kodutuvi elab seal, kus elab inimene.",
      toit: "Vares sööb kõike: mune, hiiri, raipeid, vilja, prügi. Tuvi eelistab teri ja puru.",
      pere: "Varese pesa on kõrgel puu otsas, emane haub 17–19 päeva ja isane toob talle süüa. Pojad lendavad umbes viienädalaselt. Kodutuvi haub 16–19 päeva.",
      aasta: [["Varese pesitsemine", 401, 630]],
      jalg: "Kolm varvast ette ja pikk tagavarvas, küüned selgelt näha. Vares kõnnib ja hüppab vaheldumisi. Lumel jäävad kõrvale tiivalöökide jäljed.",
      jaljed: [
        { fail: "l-vares", allkiri: "Hallvarese jäljed lumel", autor: "Kate Senatskaya", litsents: "cc-by", vaatlus: 328216108 }
      ],
      teada: "Vares jätab inimese näo meelde. Teda petta õnnestub tavaliselt üks kord.",
      foto: { autor: "Олеся", link: "https://www.inaturalist.org/photos/689916301", litsents: "CC BY 4.0", koht: "60% 50%" },
      allikad: ["bio", "wiki"]
    },
    hallrastas: {
      ladina: "Corvus frugilegus ja Turdus pilaris",
      lause: "Üks pesitseb kärarikka kolooniana pargis, teine kaitseb pesa viisil, mida mäletab iga mantel.",
      pikkus: "künnivares 41–49 cm, hallrästas 22–27 cm",
      kaal: "künnivares 370–545 g, hallrästas 82–138 g",
      eluiga: "künnivares umbes 6, hallrästas 2 aastat",
      paaritumine: "aprill ja mai",
      jarglased: "künnivares 4–5, hallrästas 4–7 muna",
      kes: "Künnivares on üleni must, nokatüvi paljas ja hele. Hallrästal on hall pea, pruun selg ja täpiline kõht.",
      elu: "Mõlemad pesitsevad kolooniana. Künnivareseid on Eestis 8000–12 000 paari, hallrästaid 80 000–150 000. Osa linde jääb talveks siia.",
      toit: "Künnivares sööb putukaid, vastseid, hiiri ja vilja. Hallrästas sööb suvel putukaid ja usse, sügisel marju.",
      pere: "Künnivares haub 16–20 päeva ja kasutab sama pesa aastaid. Hallrästas haub 12 päeva ja pojad on pesas veel sama kaua.",
      aasta: [["Pesitsemine", 401, 630]],
      jalg: "Künnivarese koloonia paistab kevadel kaugelt: ühes puuvõras võib olla mitukümmend pesa. Hallrästa pesa on väiksem, rohust ja savist, tihti tüve ja oksa vahel.",
      jaljed: [
        { fail: "l-kunnivares", allkiri: "Künnivareste koloonia", autor: "Полина Полежанкина", litsents: "cc-by", vaatlus: 260252453 },
        { fail: "l-hallrastas", allkiri: "Hallrästas pesal", autor: "Patrick Lam", litsents: "cc-by", vaatlus: 282495629 }
      ],
      teada: "Hallrästad ründavad röövlit üheskoos ja sihivad teda väljaheidetega. Tabavad hästi.",
      foto: { autor: "iNaturalisti kasutaja", link: "https://www.inaturalist.org/photos/189425099", litsents: "CC0", koht: "50% 50%" },
      allikad: ["bio", "bto", "wiki"]
    }
  };
  var ALLIKAD = {
    bio: ['Eesti selgroogsed (Tartu Ülikool)', 'https://bio.edu.ee/loomad/'],
    jalg: ['Jäljeaabits 2022', 'https://www.kiilivald.ee/documents/1704870/4853102/J%C3%A4ljeaabits-2022.pdf/0635a53d-3bad-4340-8fae-9f34952c66c0'],
    bto: ['BTO BirdFacts (lindude eluiga)', 'https://www.bto.org/learn/about-birds/birdfacts'],
    wiki: ['Vikipeedia', 'https://et.wikipedia.org/']
  };
  var K = window.JAHIKALENDER, el = K.el, leht = document.getElementById('loom-sisu'), heli = new Audio();
  var KOIK = [];
  K.ryhmad.forEach(function (r) { r.liigid.forEach(function (l) { KOIK.push({ l: l, linnud: r.nimi === 'Linnud' }); }); });

  var lisa = function (kuhu, tag, cls, text) { var e = el(tag, cls, text); kuhu.append(e); return e; };
  var link = function (text, href, cls) { var a = el('a', cls, text); a.href = href; return a; };
  var pilt = function (src, alt) { var p = el('img'); p.src = src; p.alt = alt; return p; };
  var litsents = function (x) { return x.litsents === 'cc0' ? 'CC0' : x.litsents === 'cc-by' ? 'CC BY 4.0' : x.litsents; };
  var autor = function (eel, x) {
    var s = el('span', 'loom-autor', eel);
    s.append(link(x.autor, x.link || 'https://www.inaturalist.org/observations/' + x.vaatlus), ', ' + litsents(x));
    return s;
  };
  var osa = function (kuhu, pealkiri, text) { var s = lisa(kuhu, 'section'); lisa(s, 'h2', '', pealkiri); lisa(s, 'p', '', text); return s; };
  var ajarida = function (kuhu, nimi, ajad, aeg, cls) {
    var r = lisa(kuhu, 'div', 'loom-aeg ' + (cls || ''));
    r.append(nimi, K.riba(ajad), el('span', '', aeg));
  };

  var naita = function (id) {
    var i = KOIK.findIndex(function (x) { return x.l.id === id; }), l = KOIK[i].l, linnud = KOIK[i].linnud, a = LOOMAD[id], seis = K.seis(l, K.tana);
    heli.pause();
    leht.replaceChildren();

    var hero = lisa(leht, 'section', 'loom-hero'), sees = lisa(hero, 'div'), tekst = lisa(sees, 'div', 'loom-nimi');
    var tagasi = link('Jahikalender', '#jahikalender', 'loom-tagasi');
    tagasi.dataset.tagasi = '';
    tekst.append(tagasi);
    lisa(tekst, 'h1', '', l.nimi).tabIndex = -1;
    lisa(tekst, 'p', 'loom-ladina', a.ladina).lang = 'la';
    lisa(tekst, 'p', 'loom-lause', a.lause);
    var tana = lisa(tekst, 'p', 'loom-tana', 'Täna, ' + K.tapne(K.tana) + ': ');
    lisa(tana, 'strong', 'kal-seis ' + seis.klass, seis.tekst);
    var kuju = lisa(sees, 'figure'), suur = pilt('img/loomad/' + id + '.jpg', l.nimi);
    suur.style.objectPosition = a.foto.koht;
    kuju.append(suur);
    lisa(kuju, 'figcaption').append(autor('Foto: ', a.foto));

    var keha = lisa(leht, 'div', 'loom'), faktid = lisa(keha, 'dl', 'loom-faktid');
    [['Pikkus', a.pikkus], ['Kaal', a.kaal], ['Eluiga looduses', a.eluiga], [linnud ? 'Pesitsemise algus' : 'Paaritumine', a.paaritumine], [linnud ? 'Kurn' : 'Järglased', a.jarglased]].forEach(function (f) {
      var d = lisa(faktid, 'div');
      lisa(d, 'dt', '', f[0]);
      lisa(d, 'dd', '', f[1]);
    });

    var aasta = lisa(keha, 'section', 'loom-aasta');
    lisa(aasta, 'h2', '', 'Looma aasta ja jahiajad'.replace('Looma', linnud ? 'Linnu' : 'Looma'));
    var kuud = lisa(aasta, 'div', 'loom-aeg loom-kuud'), kd = el('div');
    kuud.setAttribute('aria-hidden', 'true');
    'JVMAMJJASOND'.split('').forEach(function (k) { lisa(kd, 'span', '', k); });
    kuud.append(el('span'), kd, el('span'));
    var kuu = function (d) { return K.kuud[Math.floor(d / 100) - 1]; };
    a.aasta.forEach(function (x) { ajarida(aasta, el('span', '', x[0]), [[x[1], x[2]]], kuu(x[1]) === kuu(x[2]) ? kuu(x[1]) : kuu(x[1]) + ' – ' + kuu(x[2]), 'loodus'); });
    l.read.forEach(function (x) { ajarida(aasta, K.viis(x), [[x[2], x[3], x[4]]], l.silt ? '' : K.silt([x[2], x[3]])); });
    if (l.markus) lisa(aasta, 'p', '', l.markus);
    lisa(aasta, 'p', 'loom-vaike', 'Roheline on looma enda aasta ja selle ajad on ligikaudsed. Kuldne on jahiaeg, viirutatud osa ainult erandina või loaga. Allikas: ').append(link('jahieeskiri', 'https://www.riigiteataja.ee/akt/129052013051?leiaKehtiv'), ', redaktsioon 05.04.2026. Enne jahti kontrolli kehtivat teksti.');

    var osad = lisa(keha, 'div', 'loom-osad');
    osa(osad, 'Kuidas ära tunda', a.kes);
    osa(osad, 'Kuidas elab', a.elu);
    osa(osad, 'Mida sööb', a.toit);
    osa(osad, linnud ? 'Pesa ja pojad' : 'Paaritumine ja pojad', a.pere);

    var jalg = lisa(keha, 'section', 'loom-jalg'), jt = lisa(jalg, 'div');
    lisa(jt, 'h2', '', 'Jäljed');
    lisa(jt, 'p', '', a.jalg);
    if (a.heli) {
      var b = lisa(jt, 'button', 'pj-nupp', 'Kuula häält'), h = lisa(jt, 'p', 'loom-heli', a.heli.allkiri + '. ');
      b.type = 'button';
      h.append(autor('Salvestus: ', a.heli));
      h.setAttribute('role', 'status');
      heli.src = 'heli/' + a.heli.fail + '.mp3';
      heli.onplay = function () { b.textContent = 'Peata'; };
      heli.onpause = function () { b.textContent = 'Kuula häält'; };
      b.addEventListener('click', function () {
        if (!heli.paused) return heli.pause();
        heli.currentTime = 0;
        heli.play().catch(function () { h.textContent = 'Heli ei hakanud mängima. Proovi uuesti.'; });
      });
    }
    var fotod = lisa(jalg, 'div', 'loom-fotod');
    a.jaljed.forEach(function (x) {
      var f = lisa(fotod, 'figure'), c;
      f.append(pilt('img/jaljed/' + x.fail + '.jpg', x.allkiri));
      c = lisa(f, 'figcaption', '', x.allkiri);
      c.append(autor('Foto: ', x));
    });

    var teada = lisa(keha, 'aside', 'loom-teada');
    lisa(teada, 'h2', '', 'Tasub teada');
    lisa(teada, 'p', '', a.teada);

    var nav = lisa(keha, 'nav', 'loom-nav');
    nav.setAttribute('aria-label', 'Teised loomad');
    [[KOIK[(i + KOIK.length - 1) % KOIK.length].l, 'Eelmine'], [KOIK[(i + 1) % KOIK.length].l, 'Järgmine']].forEach(function (x) {
      var n = link('', '#loom-' + x[0].id), t = el('span', '', x[1]);
      lisa(t, 'strong', '', x[0].nimi);
      n.append(pilt('img/liigid/' + x[0].id + '.jpg', ''), t);
      nav.append(n);
    });
    var rida = lisa(keha, 'div', 'pj-rida');
    rida.append(link('Mängi: kelle jälg?', '#jaljemang', 'pj-nupp'));
    var allikad = lisa(keha, 'p', 'loom-vaike', 'Allikad: ');
    a.allikad.forEach(function (k, n) { allikad.append(n ? ', ' : '', link(ALLIKAD[k][0], k === 'wiki' ? 'https://et.wikipedia.org/wiki/' + encodeURIComponent({ part: 'Sinikael-part', hani: 'Hallhani' }[id] || l.nimi.split(' ja ')[0]) : ALLIKAD[k][1])); });
    allikad.append('. Mõõdud ja eluiga on tavapärased väärtused, üksik loom võib neist erineda.');
    return l.nimi;
  };
  window.LOOMALEHT = { on: function (id) { return Object.prototype.hasOwnProperty.call(LOOMAD, id); }, naita: naita, peata: function () { heli.pause(); } };
})();
