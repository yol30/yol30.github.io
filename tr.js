// Türkiyə (interfeys dili türkcə olanda): marşrut, plakalar, qaydalar, nişan adları.
// Mənbə: KTK = Karayolları Trafik Kanunu 2918, KTY = Karayolları Trafik Yönetmeliği, TİY = Trafik İşaretleri Hakkında Yönetmelik (mevzuat.gov.tr, 25.12.2026).
// Mətnlər öz sözlərimizlədir. Variantlarda BİRİNCİ həmişə düzgündür, ekranda qarışdırılır.
import { SIGN, SIGNS } from './signs.js';
const four = x => [x, x, x, x];
const F = [], f = (d, id, m, art, r, q, ...o) => F.push({ d, id, m, art, r: four(r), q: four(q), o: o.map(four) });
const E = 'Evet', H = 'Hayır';

// ---------- 81 il ----------
export const PLATES = 'Adana|Adıyaman|Afyonkarahisar|Ağrı|Amasya|Ankara|Antalya|Artvin|Aydın|Balıkesir|Bilecik|Bingöl|Bitlis|Bolu|Burdur|Bursa|Çanakkale|Çankırı|Çorum|Denizli|Diyarbakır|Edirne|Elazığ|Erzincan|Erzurum|Eskişehir|Gaziantep|Giresun|Gümüşhane|Hakkari|Hatay|Isparta|Mersin|İstanbul|İzmir|Kars|Kastamonu|Kayseri|Kırklareli|Kırşehir|Kocaeli|Konya|Kütahya|Malatya|Manisa|Kahramanmaraş|Mardin|Muğla|Muş|Nevşehir|Niğde|Ordu|Rize|Sakarya|Samsun|Siirt|Sinop|Sivas|Tekirdağ|Tokat|Trabzon|Tunceli|Şanlıurfa|Uşak|Van|Yozgat|Zonguldak|Aksaray|Bayburt|Karaman|Kırıkkale|Batman|Şırnak|Bartın|Ardahan|Iğdır|Yalova|Karabük|Kilis|Osmaniye|Düzce'.split('|');
export const code = city => String(PLATES.indexOf(city) + 1).padStart(2, '0');

// ---------- 30 durak ----------
const g = (name, t, fact, scn, x = {}) => ({ name, code: code(name), city: name.toLocaleUpperCase('tr'), t: four(t), f: four(fact), scn, ...x });
export const DAYS = [
  g('İstanbul', 'Yolun dili', 'İki kıtaya yayılan şehir: Avrupa ile Asya\'yı Boğaz ayırır.', 'dome', { play: 'main' }),
  g('Kocaeli', 'Tehlike uyarı levhaları 1', 'Osmangazi Köprüsü, İzmit Körfezi\'ni dolaşmak yerine üstünden geçirir.', 'water'),
  g('Bursa', 'Tehlike uyarı levhaları 2', 'Uludağ\'ın eteğinde, Osmanlı\'nın ilk başkentlerinden.', 'mount'),
  g('Eskişehir', 'Öncelik levhaları', 'Porsuk Çayı şehrin ortasından geçer. Lületaşı buradan çıkar.', 'water', { play: 'main' }),
  g('Kütahya', 'Yasak levhaları 1', 'Çinileriyle dünyaca tanınır.', 'rock'),
  g('Manisa', 'Yasak levhaları 2', 'Mesir Macunu Festivali UNESCO listesindedir.', 'apple'),
  g('İzmir', 'Kontrol noktası 1', 'Simgesi Konak Meydanı\'ndaki Saat Kulesi\'dir.', 'tower', { exam: 'seen' }),
  g('Balıkesir', 'Mecburi yön levhaları', 'Kaz Dağları\'nın temiz havası ve Ayvalık\'ın zeytini buradadır.', 'fir', { play: 'equal' }),
  g('Çanakkale', 'Bilgi levhaları 1', '1915 Çanakkale Köprüsü\'nün orta açıklığı 2023 metredir.', 'sea'),
  g('Edirne', 'Bilgi levhaları 2', 'Selimiye Camii, Mimar Sinan\'ın "ustalık eserim" dediği yapıdır.', 'dome', { play: 'main' }),
  g('Tekirdağ', 'Ek paneller', 'Vatan şairi Namık Kemal burada doğdu. Köftesi, kirazı ve Marmara kıyısıyla tanınır.', 'sea', { play: 'equal' }),
  g('Bolu', 'Yol çizgileri', 'Abant ve Yedigöller buradadır.', 'fir', { play: 'equal' }),
  g('Ankara', 'Işıklar ve trafik polisi', '13 Ekim 1923\'ten beri Türkiye\'nin başkenti.', 'tower', { play: 'light' }),
  g('Konya', 'Kontrol noktası 2', 'Yüzölçümü en büyük il ve Mevlana\'nın şehri.', 'dome', { exam: 'seen' }),
  g('Antalya', 'Dönüş ve şerit', 'Aspendos Tiyatrosu yaklaşık iki bin yıldır ayakta.', 'sea', { play: 'equal' }),
  g('Mersin', 'Hız ve takip mesafesi', 'Kızkalesi, denizin ortasında bir kale.', 'tower', { play: 'main' }),
  g('Adana', 'Geçme ve karşılaşma', 'Seyhan üzerindeki Taşköprü Roma döneminden kalmadır.', 'water', { play: 'bend' }),
  g('Hatay', 'Duraklama ve park', 'Arkeoloji Müzesi mozaikleriyle ünlüdür.', 'sea'),
  g('Gaziantep', 'Işıklı kavşak', 'Antep baklavası, Türkiye\'nin AB\'de tescillenen ilk ürünüdür.', 'tower', { play: 'light', rounds: 3 }),
  g('Şanlıurfa', 'Kontrolsüz kavşak', 'Göbeklitepe yaklaşık 11.500 yıl önce yapıldı.', 'rock', { play: 'bend', rounds: 3 }),
  g('Mardin', 'Kontrol noktası 3', 'Taş evleri Mezopotamya Ovası\'na bakar.', 'rock', { exam: 'seen' }),
  g('Diyarbakır', 'Yaya, okul ve ambulans', 'Surları 2015\'ten beri UNESCO listesinde.', 'tower', { play: 'amb', rounds: 3 }),
  g('Van', 'Demiryolu, otoyol, arıza', 'Van Gölü, Türkiye\'nin en büyük gölüdür.', 'water', { play: 'tram' }),
  g('Kars', 'Sürücü ve trafik adabı', 'Ani Harabeleri 2016\'dan beri UNESCO listesinde.', 'rock', { play: 'mix' }),
  g('Erzurum', 'Araç tekniği 1: motor', 'Palandöken, uzun kayak pistleriyle tanınır.', 'mount'),
  g('Rize', 'Araç tekniği 2 ve belgeler', 'Türkiye\'nin çay bahçesi.', 'tea'),
  g('Trabzon', 'İlk yardım 1', 'Sümela Manastırı sarp bir kayalığa yaslanır.', 'fir'),
  g('Samsun', 'İlk yardım 2', 'Millî Mücadele 19 Mayıs 1919\'da burada başladı.', 'sea', { play: 'mix' }),
  g('Sinop', 'Tam deneme sınavı', 'Türkiye\'nin en kuzey noktası İnceburun buradadır.', 'sea', { exam: 'all' }),
  g('İstanbul', 'Final sınavı: 35/50', 'Tur tamamlandı: 30 durak geride kaldı.', 'dome', { exam: 'final' }),
];

// ---------- levhalar: Türkiye'de olmayan veya farklı görünenler çıkarılır ----------
const OUT = new Set('3.29 3.30 4.4 5.6 5.9 5.11.1 5.14 5.22 5.23 5.24 5.33 5.35 5.40 5.51 5.53 7.1.2 7.5.1 7.5.2 7.7 7.14 7.15 x1.4 x1.9 x1.10 x1.14.3 x1.17 t.telim t.kar t.tecrubesiz t.usaq'.split(' '));
const NAME = { '1.1': 'Kontrollü (bariyerli) demiryolu geçidi', '1.2': 'Kontrolsüz (bariyersiz) demiryolu geçidi', '1.6.1': 'Kontrolsüz kavşak', '1.10': 'Deniz veya nehir kıyısında biten yol', '1.16.1': 'Kasisli yol', '1.20': 'Yaya geçidi yaklaşımı', '1.21': 'Okul geçidi', '4.5': 'Mecburi bisiklet yolu', '5.12': 'Durak', '5.18': 'Tavsiye edilen hız', 'x1.3': 'Çift düz çizgi: karşı yöne geçilmez' };
const NAME0 = Object.fromEntries(Object.keys(NAME).map(id => [id, SIGN[id].n[1]]));
export const names = on => { for (const id in NAME) SIGN[id].n[1] = (on ? NAME : NAME0)[id]; }; // Azərbaycan rotasında ilkin adlar
export const SIGNS_TR = SIGNS.filter(s => !OUT.has(s.id));

// 1 — Yolun dili
f(1, 'k.sekil', 'TİY', 's:1.21 s:3.24 s:4.1.1', 'Şekil anlamı söyler: kırmızı üçgen uyarır, kırmızı daire yasaklar, mavi daire mecburi kılar.', 'Mavi yuvarlak levha ne yapar?', 'Mecburi kılar', 'Yasaklar', 'Uyarır');
f(1, 'k.sira', 'KTK md. 47', 'c:up', 'Uyma sırası: önce trafik polisi, sonra ışık, sonra levha ve çizgiler, en son genel kurallar.', 'Işık yeşil ama trafik polisi "dur" diyor. Ne yaparsın?', 'Dururum', 'Yeşille geçerim', 'Korna çalıp geçerim');
f(1, 'k.durma', 'KTY md. 111', 'l:r', 'Kırmızı ışık, polis veya öndeki aracın durması gibi trafik zorunluluğuyla beklemek "durma"dır. Duraklama ve park senin tercihindir.', 'Kırmızı ışıkta beklemek nedir?', 'Durma', 'Duraklama', 'Park etme');
f(1, 'k.5dk', 'KTY md. 112', 't:5 dk', 'Bekleme amacıyla duraklama en çok 5 dakikadır. Bu süre geçerse park sayılır.', 'Bekleme amaçlı duraklama en çok kaç dakikadır?', '5', '10', '15');
f(1, 'k.canli', 'KTY md. 114', 't:P', 'Motorun çalışması veya araçta birinin oturması parkı duraklama yapmaz.', 'Motor çalışıyor, içinde arkadaşın oturuyor, yarım saattir bekliyor. Bu nedir?', 'Park etme', 'Duraklama', 'Durma');
f(1, 'k.sinav', '', 't:50', 'E-sınav: 50 soru, 45 dakika. Her soru 2 puan, geçmek için 70 puan gerekir. Yanlış, doğruyu götürmez.', 'E-sınavı geçmek için 50 sorudan en az kaçı doğru olmalı?', '35', '25', '45');

// 2-3 — Uyarı
f(2, 'k.kontrolsuz', 'KTK md. 76', 's:1.2', 'Işığı ve bariyeri olmayan demiryolu geçidinde önce dur, demiryolu aracı gelmediğinden emin ol, sonra geç.', 'Bariyersiz ve ışıksız demiryolu geçidine geldin. Ne yaparsın?', 'Durur, bakar, sonra geçerim', 'Yavaşlayıp geçerim', 'Hızla geçerim');
f(3, 'k.yavas', 'KTK md. 52', 's:1.23', 'Kavşağa, viraja, tepe üstüne, yaya geçidine, tünele ve yol çalışmasına yaklaşırken hızını azaltmak zorunludur.', 'Yol çalışması levhasını gördün, çalışan görünmüyor. Ne yaparsın?', 'Hızımı azaltırım', 'Aynı hızla giderim', 'Şerit değiştirip hızlanırım');
f(3, 'k.tunel', 'KTK md. 64', 's:1.29', 'Yeterince aydınlatılmamış tünele girerken uzağı gösteren ışıklar yakılır. Karşıdan araç gelince kısaya geçilir.', 'Aydınlatılmamış, boş bir tünele giriyorsun. Hangi ışık?', 'Uzağı gösteren ışıklar', 'Sadece park lambaları', 'Işık gerekmez');

// 4 — Öncelik
f(4, 'k.dur', 'KTK md. 47', 's:2.5', 'DUR levhasında tam durulur. Yol boş olsa bile önce dur, sonra kontrol edip geç.', 'DUR levhası var, yol bomboş. Ne yaparsın?', 'Tam durup sonra geçerim', 'Yavaşlayıp geçerim', 'Durmadan geçerim');
f(4, 'k.yolver', 'KTK md. 47', 's:2.4', '"Yol ver" levhası her zaman durmanı istemez ama ana yoldakini engelleyemezsin.', '"Yol ver" levhasında yol boşsa durmak zorunlu mu?', H, E);
f(4, 'k.dar', 'KTK md. 47', 's:2.6 s:2.7', 'Dar geçitte kırmızı ok bekleyeni gösterir. Yuvarlak levhada sen beklersin, mavi karede öncelik sendedir.', 'Dar köprüde mavi kare levha görüyorsun. Kim önce geçer?', 'Ben', 'Karşıdan gelen', 'Büyük araç');

// 5-6 — Yasak
f(5, 'k.giris', 'KTK md. 47', 's:3.1 s:3.2', 'Beyaz çizgili kırmızı daire: bu taraftan girilmez. İçi boş beyaz daire: yol taşıt trafiğine kapalı.', 'Hangi levha yolu her iki yönde kapatır?', 'İçi boş beyaz daire', 'Beyaz çizgili kırmızı daire', 'İkisi de aynı');
f(6, 'k.tekcizgi', 'KTK md. 60-61', 's:3.28 s:3.27', 'Tek çizgi: park yasak. Çarpı: duraklamak da yasak.', 'Tek çizgili mavi levhanın altında yolcu indirilir mi?', E, H);
f(6, 'k.geceyas', 'KTK md. 54', 's:3.20', 'Bu levhadan sonra öndeki taşıtı geçmek yasaktır.', 'Bu levhadan sonra öndeki yavaş otomobili geçebilir misin?', H, E);

// 8 — Mecburi
f(8, 'k.asgari', 'KTK md. 47', 's:4.7 s:5.18', 'Mavi dairedeki sayı asgari hızdır, mavi karedeki yalnızca tavsiyedir.', 'Mavi dairede "50" ne demektir?', '50\'nin altına düşme', '50\'yi aşma', '50 tavsiye edilir');
f(8, 'k.ada', 'KTK md. 57', 's:4.3', 'Dönel kavşağa gelen, içerideki araçlara yol verir.', 'Dönel kavşağa giriyorsun, içeride araç var. Kim önce geçer?', 'İçerideki araç', 'Ben, sağdayım', 'Hızlı olan');

// 9-10 — Bilgi
f(9, 'k.yesil', 'TİY', 's:5.1', 'Yön levhasında yeşil zemin otoyolu, mavi zemin devlet yolunu gösterir.', 'Yeşil zeminli yön levhası nereyi gösterir?', 'Otoyolu', 'Köy yolunu', 'Çıkmaz sokağı');
f(9, 'k.otogir', 'KTY md. 3', 's:5.1', 'Otoyola yaya, hayvan ve motorsuz araç giremez.', 'Hangisi otoyola giremez?', 'Bisiklet', 'Otomobil', 'Otobüs');
f(10, 'k.tavsiye', 'KTK md. 47', 's:5.18 s:3.24', 'Mavi kare tavsiyedir, kırmızı çerçeveli daire kesin sınırdır.', 'Hangisi aşılamayan hız sınırıdır?', 'Kırmızı çerçeveli daire', 'Mavi kare', 'İkisi de');

// 11 — Paneller
f(11, 'k.panel', 'TİY', 's:7.1.1 s:7.2.1', 'Oksuz "300 m": tehlikeye 300 m var. Yukarı oklu "100 m": levha 100 m boyunca geçerli.', 'Yanlarında yukarı ok olan "100 m" ne der?', 'Levha 100 m boyunca geçerli', 'Tehlikeye 100 m var', 'Hızını 100\'e çıkar');
f(11, 'k.engelli', 'KTK md. 61', 's:7.17', 'Engelli araçları için ayrılmış yere park etmek yasaktır, bir dakikalığına bile.', 'Engelli park yeri boş, "iki dakika" park edebilir misin?', H, E);

// 12 — Çizgiler
f(12, 'k.duz', 'KTK md. 47', 's:x1.1', 'Düz çizginin karşısına geçilmez, geçme için de.', 'Ortada düz çizgi var. Öndekini geçmek için karşı şeride çıkılır mı?', H, E);
f(12, 'k.yanyana', 'KTK md. 47', 's:x1.11', 'Yan yana düz ve kesik çizgide sana yakın olana bakarsın. Kesik senin tarafındaysa geçebilirsin.', 'Sana yakın çizgi düz, uzaktaki kesik. Karşı şeride çıkılır mı?', H, E);
f(12, 'k.izgara', 'KTK md. 57', 's:x1.25', 'Kavşağın ilerisi doluysa yeşil yansa bile girme: ortada kalır, herkesi kilitlersin.', 'Yeşil yanıyor ama kavşağın ilerisi dolu. Ne yaparsın?', 'Kavşaktan önce beklerim', 'Girip ortada beklerim', 'Korna çalıp girerim');

// 13 — Işıklar ve trafik polisi
f(13, 'k.sari', 'TİY md. 9', 'l:y', 'Yeşilden sonra yanan sarı, yolun kapanmak üzere olduğunu söyler. Güvenle durabiliyorsan dur.', 'Uzaktan sarı yandı, rahatça durabilirsin. Ne yaparsın?', 'Dururum', 'Hızlanıp geçerim', 'Aynı hızla geçerim');
f(13, 'k.kirsari', 'TİY md. 9', 'l:ry', 'Kırmızı ve sarı birlikte: yol açılmak üzere. Hazırlan ama yeşili bekle.', 'Kırmızı ile sarı birlikte yanıyor. Kalkılır mı?', H, E);
f(13, 'k.sarifl', 'TİY md. 9', 'l:yb', 'Yanıp sönen sarı "yol ver" gibidir: yavaşla ve dikkatle geç.', 'Yanıp sönen sarı ışık hangi levha gibidir?', 'Yol ver', 'Dur', 'Girilmez');
f(13, 'k.kirfl', 'TİY md. 9', 'l:rb', 'Yanıp sönen kırmızı "DUR" gibidir: dur, yolun açık olduğunu gör, sonra geç.', 'Yanıp sönen kırmızı ışıkta ne yaparsın?', 'Durur, yol açıksa geçerim', 'Yeşili beklerim', 'Yavaşlayıp geçerim');
f(13, 'k.polis1', 'KTK md. 47', 'c:front', 'Polisin önünü veya arkasını görüyorsan yol sana kapalıdır.', 'Polisin göğsü sana dönük, kolları yana açık. Ne yaparsın?', 'Dururum', 'Düz giderim', 'Hızla geçerim');
f(13, 'k.polis2', 'KTK md. 47', 'c:side', 'Polisin yanını görüyorsan yol sana açıktır.', 'Trafik polisi sana yan duruyor. Yol sana...', 'Açık', 'Kapalı', 'Sadece yayaya açık');
f(13, 'k.polis3', 'KTK md. 47', 'c:up', 'Polis kolunu yukarı kaldırdıysa bütün yönler durur.', 'Polis kolunu yukarı kaldırdı. Kim durur?', 'Bütün yönler', 'Yalnız arkasındakiler', 'Yalnız ağır taşıtlar');

// 15 — Dönüş ve şerit
f(15, 'k.solserit', 'KTK md. 46', 'g:right', 'En sol şerit sürekli kullanılmaz. Geçtikten sonra hızına uygun şeride dön.', 'Yol boş. En sol şeritte sürekli gidilir mi?', H, E);
f(15, 'k.serit30', 'KTK md. 56', 'd:30 m', 'Yerleşim yerinde kavşağa 30 m kala şerit değiştirmek yasaktır. Şehir dışında bu mesafe 150 m.', 'Yerleşim yerinde kavşağa kaç metre kala şerit değiştirilmez?', '30 m', '10 m', '5 m');
f(15, 'k.serit150', 'KTK md. 56', 'd:150 m', 'Yerleşim yeri dışında kavşağa 150 m kala şeridini seçmiş olmalısın.', 'Yerleşim yeri dışında kavşağa kaç metre kala şerit değiştirilmez?', '150 m', '30 m', '50 m');
f(15, 'k.sagdon', 'KTK md. 53', 's:4.1.2', 'Sağa dönüş dar kavisle, sola dönüş geniş kavisle yapılır.', 'Sağa dönüş nasıl yapılır?', 'Dar kavisle', 'Geniş kavisle', 'Sol şeritten');
f(15, 'k.soldon', 'KTK md. 53', 's:3.18.2', 'Sola dönerken sola yanaş, sağdan ve karşıdan gelene yol ver, geniş kavisle dön.', 'Sola dönüş serbest olan kavşakta nasıl dönersin?', 'Geniş kavisle', 'Dar kavisle', 'Sağ şeritten');
f(15, 'k.sinyal', 'KTY md. 137', 'g:signal', 'Sinyal niyetini bildirir, öncelik vermez. Sinyal verdiğin anda aniden şerit değiştirmek yasaktır.', 'Sinyal verdin. Hemen şerit değiştirebilir misin?', 'Hayır, önce kontrol ederim', 'Evet, sinyal öncelik verir', 'Evet, arkadaki yavaşlar');
f(15, 'k.mulk', 'KTK md. 57', 'g:yard', 'Bahçe, otopark veya mülkten yola çıkan, yoldan gelene yol verir.', 'Otoparktan caddeye çıkıyorsun. Kim bekler?', 'Ben', 'Caddedeki araç', 'Sinyal vermeyen');
f(15, 'k.kapi', 'KTY md. 110', 't:!', 'Kapıyı açmadan önce arkayı kontrol et. Yolcu sağ taraftan indirilir.', 'Yolcu hangi taraftan indirilir?', 'Sağdan', 'Soldan', 'Fark etmez');

// 16 — Hız
f(16, 'k.v50', 'KTY md. 100', 'n:50', 'Yerleşim yeri içinde, aksine levha yoksa otomobil sınırı 50 km/s.', 'Şehir içinde levha yok. Azami hız?', '50', '60', '70');
f(16, 'k.v90', 'KTY md. 100', 'n:90', 'Şehirler arası çift yönlü yolda otomobil sınırı 90 km/s.', 'Şehirler arası çift yönlü yolda otomobil sınırı?', '90', '110', '70');
f(16, 'k.v110', 'KTY md. 100', 'n:110', 'Bölünmüş yolda otomobil sınırı 110 km/s.', 'Bölünmüş yolda otomobil sınırı?', '110', '90', '130');
f(16, 'k.v120', 'KTY md. 100', 's:5.1', 'Yönetmelikte otomobilin otoyol sınırı 120. Birçok otoyolda levha 130 veya 140\'a izin verir: levhaya uy.', 'Yönetmeliğe göre otomobilin genel otoyol sınırı?', '120', '100', '90');
f(16, 'k.romork', 'KTY md. 100', 's:3.7', 'Römork takınca sınır 10 km/s düşer.', 'Otomobille römork çekiyorsun, bölünmüş yoldasın. Sınır?', '100', '110', '120');
f(16, 'k.oto40', 'KTY md. 100', 's:5.1', 'Otoyolda zorunlu bir neden yoksa 40 km/s\'nin altında gidilmez.', 'Otoyolda asgari hız?', '40', '20', '70');
f(16, 'k.takip', 'KTY md. 107', 'g:gap', 'Takip mesafesi en az hızının yarısı kadar metredir: 90 km/s hızda 45 m.', '90 km/s ile gidiyorsun. Takip mesafesi en az?', '45 m', '20 m', '10 m');
f(16, 'k.2sn', 'KTY md. 107', 'g:gap', 'Öndeki araç bir direği geçince "seksen sekiz, seksen dokuz" de. Sen önce geçtiysen çok yakınsın.', 'Takip mesafesi en az kaç saniyelik yoldur?', '2', '1', '10');
f(16, 'k.14m', '', 't:14 m', '50 km/s hızla her saniye yaklaşık 14 metre gidersin. Telefona 3 saniye bakmak 42 metre kör sürüştür.', '50 km/s ile saniyede yaklaşık kaç metre gidersin?', '14 m', '5 m', '30 m');

// 17 — Geçme
f(17, 'k.soldan', 'KTK md. 54', 'g:over', 'Geçme soldan yapılır. Öndeki sola sinyal verip dönüyorsa sağındaki şeritten geçilebilir. Banketten geçilmez.', 'Öndeki sola sinyal vermiş, dönmek için bekliyor. Nereden geçersin?', 'Sağındaki şeritten', 'Solundan', 'Banketten');
f(17, 'k.yasakyer', 'KTK md. 54', 's:1.13', 'Görüşü kapalı tepe üstü ve virajda, yaya geçidi, kavşak ve demiryolu geçidi yaklaşımında geçme yasaktır.', 'Tepe üstüne yaklaşıyorsun, ilerisi görünmüyor. Geçme yapılır mı?', H, E);
f(17, 'k.koprutunel', 'KTK md. 54', 's:1.29', 'Gidiş ve geliş için birer şeridi olan köprü ve tünelde geçme yasaktır.', 'Gidiş geliş birer şeritli tünelde öndeki kamyon geçilir mi?', H, E);
f(17, 'k.ikili', 'KTK md. 54', 'g:double', 'Öndeki araç başkasını geçmeye başladıysa sen geçmeye kalkma.', 'Öndeki zaten başka aracı geçiyor. Onu geçebilir misin?', H, E);
f(17, 'k.gecilen', 'KTK md. 55', 'g:over', 'Seni geçerlerken sağa yakın git ve hızını artırma.', 'Seni geçiyorlar. Ne yaparsın?', 'Hızımı artırmam', 'Hızlanırım', 'Sola kayarım');
f(17, 'k.yokus', 'KTK md. 56', 's:1.14', 'Dik ve dar yolda inen araç, çıkana yol verir.', 'Dar dağ yolunda karşılaştınız. Kim yol verir?', 'İnen', 'Çıkan', 'Küçük olan');
f(17, 'k.daryol', 'KTK md. 56', 's:1.18.1', 'Dar yolda levha yoksa sıra şöyledir: otomobil, minibüs, kamyonet, otobüs, kamyon, traktör. Sonraki öncekine kolaylık sağlar.', 'Dar yolda otomobil ile kamyon karşılaştı. Kim kolaylık sağlar?', 'Kamyon', 'Otomobil', 'Hızlı gelen');

// 18 — Duraklama ve park
f(18, 'k.d5', 'KTK md. 60', 'd:5 m|1.6.1', 'Yerleşim yerinde kavşak, tünel ve köprüye 5 m içinde duraklanmaz.', 'Yerleşim yerinde kavşağa kaç metre içinde duraklanmaz?', '5 m', '1 m', '50 m');
f(18, 'k.d100', 'KTK md. 60', 'd:100 m|1.6.1', 'Yerleşim yeri dışında kavşak, tünel ve köprüye 100 m içinde duraklanmaz.', 'Yerleşim yeri dışında kavşağa kaç metre içinde duraklanmaz?', '100 m', '30 m', '5 m');
f(18, 'k.durak', 'KTK md. 61', 'd:15 m|5.12', 'Durak levhasına iki yönde 15 m içinde park edilmez.', 'Otobüs durağı levhasına kaç metre içinde park edilmez?', '15 m', '5 m', '3 m');
f(18, 'k.yangin', 'KTK md. 61', 't:5 m', 'Yangın musluğuna iki yönde 5 m içinde park edilmez.', 'Yangın musluğuna kaç metre içinde park edilmez?', '5 m', '1 m', '25 m');
f(18, 'k.garaj', 'KTK md. 61', 'g:gate', 'Geçiş yolu ve garaj önüne park edilmez.', 'Garaj kapısının önüne park edilir mi?', H, E);
f(18, 'k.inis', 'KTY md. 118', 's:1.13', 'İnişte geri vites, yokuşta birinci vites, el freni çekili, ön tekerlekler sağa çevrili.', 'Yokuş aşağı park ediyorsun. Hangi vites?', 'Geri vites', 'Birinci vites', 'Boş vites');
f(18, 'k.cikis', 'KTY md. 118', 's:1.14', 'Yokuş yukarı parkta araç birinci vitese takılır.', 'Yokuş yukarı park ediyorsun. Hangi vites?', 'Birinci vites', 'Geri vites', 'Boş vites');

// 19 — Işıklı kavşak
f(19, 'k.solyesil', 'KTK md. 53', 'l:g', 'Yeşilde sola dönen, karşıdan gelene yol verir.', 'İki tarafa da yeşil. Sen sola, karşıdaki düz gidiyor. Kim bekler?', 'Ben', 'Karşıdaki', 'Geç gelen');
f(19, 'k.isiklevha', 'KTK md. 47', 'l:g s:2.5', 'Işık çalışıyorsa levhadan önce gelir.', 'Işık yeşil, direkte DUR levhası var. Hangisine uyarsın?', 'Işığa', 'Levhaya', 'İkisine de uymam');
f(19, 'k.kilit', 'KTK md. 57', 'l:g', 'Yeşil yansa bile kavşak içinde durmak zorunda kalacaksan girme.', 'Yeşil var ama öndekiler kavşakta sıkışmış. Girilir mi?', H, E);
f(19, 'k.gecitte', 'KTK md. 53', 's:5.16.2', 'Dönerken kurala uygun geçen yayaya, bisikletliye ve skuterliye yol ver.', 'Yeşilde sağa dönüyorsun, yaya o yolu geçiyor. Kim bekler?', 'Ben', 'Yaya', 'Hiç kimse');
f(19, 'k.oyalanma', 'KTK md. 57', 'l:g', 'Işıklı kavşak en kısa zamanda geçilir. Kavşakta yolcu indirip bindirmek yasaktır.', 'Işıklı kavşağın içinde yolcu indirilir mi?', H, E);

// 20 — Kontrolsüz kavşak
f(20, 'k.sagdan', 'KTK md. 57', 's:1.6.1', 'Yollar eşitse soldaki araç, sağdan gelene yol verir.', 'Levha ve ışık yok, ikiniz de düz gidiyorsunuz. Kime yol verirsin?', 'Sağdan gelene', 'Soldan gelene', 'Hızlı gelene');
f(20, 'k.duzgiden', 'KTY md. 109', 's:1.6.1', 'Levhasız kavşakta dönüş yapan, düz gidene yol verir.', 'Levhasız kavşak: sen dönüyorsun, diğeri düz gidiyor. Kim önce?', 'Düz giden', 'Dönen', 'Soldaki');
f(20, 'k.tramvay', 'KTK md. 57', 's:1.5', 'Aksine işaret yoksa düz giden tramvay herkesten önce geçer, sen ana yolda olsan bile. Tek istisna sirenli araçlardır.', 'Işık yok. Sen ana yoldasın, tramvay düz geliyor. Kim önce?', 'Tramvay', 'Ben', 'Sağdaki');
f(20, 'k.tali', 'KTK md. 57', 's:2.1 s:2.4', 'Tali yoldan çıkan, ana yoldakine yol verir.', 'Tali yoldan ana yola çıkıyorsun. Kim bekler?', 'Ben', 'Ana yoldaki', 'Sağdan gelen');
f(20, 'k.bolunmus', 'KTK md. 57', 's:4.2.1', 'Bölünmüş yola çıkan, o yoldan geçene yol verir.', 'Tek şeritli yoldan bölünmüş yola çıkıyorsun. Öncelik kimde?', 'Bölünmüş yoldakinde', 'Bende', 'Sağdakinde');
f(20, 'k.traktor', 'KTY md. 109', 's:3.6', 'Eşit kavşakta traktör ve iş makinesi, diğer motorlu araçlara yol verir.', 'Eşit kavşakta traktör ile otomobil. Kim yol verir?', 'Traktör', 'Otomobil', 'Sağdaki');

// 22 — Yaya, okul, ambulans
f(22, 'k.yaya', 'KTK md. 74', 's:5.16.2', 'Işıksız yaya geçidinde geçen veya geçmek üzere olan yayaya durarak yol verilir.', 'Yaya, ışıksız geçidin başında bekliyor. Ne yaparsın?', 'Dururum, geçer', 'Korna çalarım', 'Hızla geçerim');
f(22, 'k.baston', 'KTY md. 149', 't:!', 'Beyaz bastonlu görme engelli yola çıktıysa yavaşla, gerekirse dur ve yardımcı ol.', 'Beyaz bastonlu biri yola indi, geçit yok. Ne yaparsın?', 'Yavaşlar, gerekirse dururum', 'Korna çalarım', 'Yanından geçerim');
f(22, 'k.oncelik', 'KTK md. 71', 't:1 2 3', 'Geçiş üstünlüğü sırası: ambulans, itfaiye, polis.', 'Ambulans, itfaiye ve polis aynı kavşakta, hepsi görevde. İlk kim geçer?', 'Ambulans', 'İtfaiye', 'Polis');
f(22, 'k.yerac', 'KTY md. 142', 't:112', 'Siren duyunca yer aç, gerekirse dur, tamamen geçene kadar bekle. Kavşaktaysan önce kavşağı boşalt.', 'Kavşağın içindesin, arkadan siren geliyor. Ne yaparsın?', 'Kavşağı boşaltıp dururum', 'Hemen olduğum yerde dururum', 'Ambulansın peşine takılırım');
f(22, 'k.sarilamba', 'KTY md. 143', 's:1.23', 'Yol onarım aracının sarı uyarı ışığı geçiş üstünlüğü vermez, sadece uyarır.', 'Sarı ışıklı yol onarım aracının geçiş üstünlüğü var mı?', H, E);
f(22, 'k.okul', 'KTY md. 147', 's:1.21', 'Okul taşıtının DUR ışığı yanınca arkadan gelen bütün araçlar durur.', 'Okul servisinin DUR ışığı yandı, sen arkadasın. Ne yaparsın?', 'Dururum', 'Yavaşça geçerim', 'Selektör yaparım');
f(22, 'k.yurume', 'KTK md. 68', 's:4.6', 'Yaya yolu ve banket yoksa yaya, yolun sol kenarından yürür ki gelen aracı görsün.', 'Yaya yolu ve banket yok. Yaya hangi kenardan yürür?', 'Sol', 'Sağ', 'Ortadan');
f(22, 'k.skuter', 'KTK md. 37', 't:15', 'Elektrikli skuter için 15 yaşını bitirmek gerekir. Bisiklette sınır 11 yaş.', 'E-skuter kullanmak için kaç yaş bitmiş olmalı?', '15', '11', '18');

// 23 — Demiryolu, otoyol, arıza
f(23, 'k.bariyer', 'KTK md. 76', 'l:rr', 'Bariyer inmeye başladıysa veya kırmızı yanıyorsa girilmez, tren görünmese de.', 'Bariyer iniyor, tren görünmüyor. Geçer misin?', H, E);
f(23, 'k.emniyet', 'KTK md. 46', 'g:right', 'Emniyet şeridi kaza, arıza ve acil yardım gibi durumlar içindir. Ambulansın yoludur.', 'Trafik sıkıştı. Emniyet şeridinden gidilir mi?', H, E);
f(23, 'k.kacirdin', 'KTK md. 46', 's:5.1', 'Otoyolda ters yönde sürmek yasaktır. Çıkışı kaçırdıysan sonrakini bekle.', 'Otoyolda çıkışı kaçırdın. Ne yaparsın?', 'Sonraki çıkışa giderim', 'Geri giderim', 'U dönüşü yaparım');
f(23, 'k.yansitici', 'KTY md. 135', 'd:150 m', 'Arızalı aracın önüne ve arkasına konan kırmızı yansıtıcı 150 m\'den görülmelidir.', 'Reflektör kaç metreden görülebilmelidir?', '150 m', '30 m', '50 m');
f(23, 'k.viraj30', 'KTY md. 135', 'd:30 m|1.12.1', 'Viraj ve tepe üstünde reflektör araçtan en az 30 m uzağa konur.', 'Virajda arızalandın. Reflektör araçtan en az kaç metre uzağa?', '30 m', '5 m', '10 m');
f(23, 'k.cek5', 'KTY md. 133', 'd:5 m', 'Arızalı aracı çekerken iki araç arası en çok 5 m olur.', 'Çekilen araçla arandaki mesafe en çok?', '5 m', '15 m', '25 m');
f(23, 'k.cek20', 'KTY md. 100', 't:20', 'Arızalı araç çekerken yerleşim yerinde sınır 20 km/s.', 'Şehir içinde arızalı araç çekiyorsun. Sınır?', '20', '50', '40');

// 24 — Sürücü ve trafik adabı
f(24, 'k.promil', 'KTK md. 48', 't:0,50 ‰', 'Hususi otomobilde sınır 0,50 promil. En doğru rakam sıfırdır.', 'Hususi otomobil sürücüsünde yasal alkol sınırı?', '0,50 promil', '1,00 promil', '1,50 promil');
f(24, 'k.promil2', 'KTY md. 97', 't:0,20 ‰', 'Ticari araç, kamyon ve motosiklet gibi diğer araçlarda sınır 0,20 promildir.', 'Taksi veya kamyon sürücüsünde sınır?', '0,20 promil', '0,50 promil', '0,80 promil');
f(24, 'k.telefon', 'KTY md. 145', 'g:phone', 'Seyir hâlinde telefonu elde kullanmak yasaktır.', 'Seyir hâlinde telefonla nasıl konuşulur?', 'Ele almadan', 'Yavaş giderken elde', 'Tek elle');
f(24, 'ad.tanim', '', 't:?', 'Trafik adabı, ceza korkusuyla değil, başkasına saygı duyduğun için kurala uymaktır.', 'Trafik adabı nedir?', 'Kurala saygı ve sorumlulukla uymak', 'Yalnız polis varken uymak', 'Hızlı sürebilmek');
f(24, 'ad.empati', '', 'g:block', 'Empati: kendini karşıdakinin yerine koymak. Acemi sürücü yavaşladıysa sebebi vardır.', 'Öndeki acemi, yokuşta aracını stop ettirdi. Ne yaparsın?', 'Sabırla beklerim', 'Sürekli korna çalarım', 'Dibine yanaşırım');
f(24, 'ad.diger', '', 'g:signal', 'Diğergamlık: başkasının iyiliğini kendi çıkarının önüne koymak.', 'Şeride girmek isteyene yer açtın. Bu hangi davranış?', 'Diğergamlık', 'Bencillik', 'İnatlaşma');
f(24, 'ad.ofke', 'KTK md. 46', 't:!', 'Trafikte saldırmak için ısrarla takip etmek veya araçtan inmek yasaktır. Öfkeliysen uzaklaş, sakinleş.', 'Bir sürücü sana bağırdı. En doğrusu?', 'Karşılık vermeyip uzaklaşmak', 'Araçtan inmek', 'Peşinden gitmek');
f(24, 'ad.korna', '', 's:3.26', 'Korna uyarmak içindir, kızmak veya selamlamak için değil.', 'Yeşil yeni yandı, öndeki hâlâ duruyor. İlk tepkin?', 'Kısa bir an beklerim', 'Uzun uzun korna çalarım', 'Bağırırım');
f(24, 'ad.cevre', 'KTY md. 145', 't:!', 'Araçtan izmarit veya çöp atmak yasaktır. Yol herkesin.', 'Araçta çöp birikti. Ne yaparsın?', 'Çöp kutusuna kadar saklarım', 'Camdan atarım', 'Kavşakta bırakırım');
f(24, 'ad.su', 'KTY md. 145', 's:1.15', 'Su birikintisinden geçerken yayaya su sıçratmak yasaktır. Yavaşla.', 'Kaldırımda yaya var, yolda su birikintisi. Ne yaparsın?', 'Yavaşlarım', 'Hızla geçerim', 'Korna çalarım');

// 25 — Araç tekniği: motor
f(25, 'at.zaman', '', 't:1 2 3 4', 'Dört zaman: emme, sıkıştırma, iş (ateşleme), egzoz.', 'Dört zamanlı motorda sıkıştırmadan sonra ne gelir?', 'İş (ateşleme)', 'Emme', 'Egzoz');
f(25, 'at.yaglamba', '', 't:!', 'Yağ basınç lambası sürerken yanarsa güvenle dur ve motoru hemen durdur. Yağsız motor kilitlenir.', 'Sürerken yağ basınç lambası yandı. Ne yaparsın?', 'Güvenle durup motoru kapatırım', 'Eve kadar giderim', 'Gaza basarım');
f(25, 'at.hararet', '', 't:!', 'Motor hararet yaptıysa sıcakken radyatör kapağını açma: kaynar su fışkırır. Soğumasını bekle.', 'Motor hararet yaptı. Radyatör kapağı ne zaman açılır?', 'Motor soğuyunca', 'Hemen', 'Motor çalışırken');
f(25, 'at.sarj', '', 't:+ −', 'Şarj lambası sürerken yanarsa akü şarj olmuyordur. İlk şüpheli alternatör ve kayışıdır.', 'Sürerken şarj lambası yandı. Sorun nerede olabilir?', 'Alternatör veya kayışında', 'Fren balatasında', 'Lastikte');
f(25, 'at.yagcubugu', '', 't:MIN MAX', 'Yağ seviyesi düz zeminde, motor kapalıyken ölçülür. İki çizgi arasında olmalı.', 'Motor yağı nerede ölçülür?', 'Düz zeminde, motor kapalıyken', 'Yokuşta, motor kapalıyken', 'Motor çalışırken');
f(25, 'at.antifriz', '', 't:−20°', 'Antifriz soğutma suyunun donmasını önler, motoru paslanmaya karşı da korur.', 'Antifriz nereye konur?', 'Soğutma suyuna', 'Yakıt deposuna', 'Motor yağına');
f(25, 'at.mars', '', 't:10 sn', 'Marşa bir seferde 10-15 saniyeden uzun basma, araya biraz dinlenme koy. Yoksa akü ve marş motoru zarar görür.', 'Marşa sürekli basılırsa ne olur?', 'Akü ve marş motoru zarar görür', 'Motor yağı artar', 'Lastikler ısınır');
f(25, 'at.filtre', '', 't:CO₂', 'Kirli hava filtresi motoru boğar: yakıt tüketimi artar, egzozdan siyah duman çıkar.', 'Hava filtresi tıkandı. Ne olur?', 'Yakıt tüketimi artar', 'Fren sertleşir', 'Far söner');
f(25, 'at.dizel', '', 't:D', 'Dizel motorda buji yoktur, yakıt sıkışmış sıcak havayla tutuşur.', 'Dizel motorda hangisi bulunmaz?', 'Ateşleme bujisi', 'Enjektör', 'Piston');

// 26 — Araç tekniği 2 ve belgeler
f(26, 'at.kare', '', 't:×2 → ×4', 'Hız iki katına çıkınca fren mesafesi dört katına çıkar.', 'Hızı 40\'tan 80\'e çıkardın. Fren mesafesi kaç kat uzar?', '4', '2', '3');
f(26, 'at.abs', '', 't:ABS', 'ABS tekerleklerin kilitlenmesini önler. Frene sonuna kadar basarken direksiyona hâkim kalırsın.', 'ABS ne işe yarar?', 'Tekerlek kilitlenmesini önler', 'Motoru soğutur', 'Farları ayarlar');
f(26, 'at.dis', '', 't:1,6 mm', 'Otomobil lastiğinde diş derinliği en az 1,6 mm olmalıdır.', 'Lastikte en az diş derinliği?', '1,6 mm', '0,5 mm', '5 mm');
f(26, 'at.basinc', '', 't:bar', 'Havası az lastik kenarlardan, havası fazla lastik ortadan aşınır.', 'Lastik ortasından aşınmış. Sebep?', 'Havası fazla', 'Havası az', 'Balans bozuk');
f(26, 'at.kis', 'KTK md. 65/A', 't:15.11 – 15.04', 'Şehirler arası yolcu ve yük taşıyan ticari araçlarda 15 Kasım – 15 Nisan arası kış lastiği zorunludur.', 'Ticari araçlarda kış lastiği zorunluluğu ne zaman başlar?', '15 Kasım', '1 Ocak', '1 Şubat');
f(26, 'k.kemer', 'KTK md. 78', 'g:belt', 'Kemer ön ve arka bütün koltuklarda zorunludur.', 'Arka koltukta emniyet kemeri zorunlu mu?', E, H);
f(26, 'k.cocuk', 'KTY md. 150', 't:150 cm', '150 cm\'den kısa ve 36 kg\'dan hafif çocuk, çocuk koltuğuyla taşınır. 135 cm\'yi geçen, arka koltukta kemer kullanabilir.', 'Hangi boydan kısa ve 36 kg\'dan hafif çocuk çocuk koltuğuyla taşınır?', '150 cm', '100 cm', '180 cm');
f(26, 'k.bsinifi', 'KTK md. 38', 't:B', 'B sınıfı 18 yaşında alınır: 3500 kg\'a kadar otomobil ve kamyonet.', 'B sınıfı sürücü belgesi kaç yaşında alınır?', '18', '16', '21');
f(26, 'k.aday', 'KTY ek md. 3', 't:?', 'Belgeyi ilk kez alan sürücü iki yıl "aday sürücü" sayılır.', 'Aday sürücülük kaç yıl sürer?', '2', '1', '5');
f(26, 'k.puan', 'KTY md. 167', 't:?', 'Bir yılda 100 ceza puanını aşanın belgesi ilk seferde 2 ay geri alınır.', 'Bir yılda kaç ceza puanını aşınca belge geri alınır?', '100', '50', '200');

// 27 — İlk yardım 1
f(27, 'iy.112', '', 't:?', 'Türkiye\'de ambulans, polis, itfaiye ve jandarma için tek numara 112.', 'Kaza gördün, yaralı var. Hangi numara?', '112', '156', '182');
f(27, 'iy.kbk', '', 't:?', 'İlk yardımın temeli KBK: koruma, bildirme, kurtarma. Önce olay yerini güvenli yap.', 'İlk yardımda ilk adım hangisi?', 'Koruma', 'Kurtarma', 'Bildirme');
f(27, 'iy.bilinc', '', 't:?', 'Omuzlarına hafifçe dokunup "İyi misiniz?" diye sor. Bilinç böyle kontrol edilir.', 'Yerde hareketsiz biri var, çevre güvenli. Önce ne yaparsın?', 'Bilincini kontrol ederim', 'Su içiririm', 'Ayağa kaldırırım');
f(27, 'iy.bdh', '', 't:10 sn', 'Solunum "bak, dinle, hisset" ile en çok 10 saniye kontrol edilir.', 'Solunum "bak, dinle, hisset" ile kaç saniye kontrol edilir?', '10', '60', '120');
f(27, 'iy.oran', '', 't:30 : 2', 'Yetişkinde temel yaşam desteği: 30 kalp basısı, 2 suni solunum.', 'Kalp basısı ve suni solunum oranı?', '30 : 2', '5 : 5', '10 : 1');
f(27, 'iy.hiz', '', 't:100–120', 'Kalp basısı dakikada 100-120 hızında yapılır.', 'Kalp basısının hızı dakikada kaçtır?', '100–120', '40–60', '180–200');
f(27, 'iy.derin', '', 't:5–6 cm', 'Yetişkinde göğüs kemiği en az 5, en çok 6 cm çökecek şekilde bastırılır.', 'Yetişkinde kalp basısı derinliği?', '5–6 cm', '1–2 cm', '9–10 cm');
f(27, 'iy.koma', '', 't:?', 'Bilinci kapalı ama normal soluyan hasta derlenme (yan yatış) pozisyonuna getirilir. Eski adı koma pozisyonu.', 'Bilinci kapalı, normal soluyor, yaralanma şüphesi yok. Hangi pozisyon?', 'Derlenme (yan yatış)', 'Oturur', 'Sırtüstü, baş altında yastık');
f(27, 'iy.heimlich', '', 't:5 + 5', 'Güçlü öksürüyorsa dokunma, öksürmeye teşvik et. Konuşamıyor ve öksüremiyorsa 5 sırt vurusu, sonra 5 karın basısı uygula.', 'Boğazına lokma kaçan kişi güçlü öksürüyor. Ne yaparsın?', 'Öksürmeye teşvik ederim', 'Hemen karnına bastırırım', 'Su içiririm');
f(27, 'k.kaza', 'KTK md. 81', 't:?', 'Kazaya karışan durur, önlem alır, yetkililer gelene kadar ayrılmaz. Yalnız maddi hasarda taraflar anlaşıp tutanak tutabilir.', 'Yaralı var. Kaza yerinden ayrılabilir misin?', 'Hayır, haber verir beklerim', 'Evet, sigorta halleder', 'Evet, kusurum yoksa');

// 28 — İlk yardım 2
f(28, 'iy.basi', '', 't:!', 'Kanamada ilk iş: temiz bezle yaranın üstüne doğrudan bastırmak.', 'Koldan kan akıyor. İlk ne yaparsın?', 'Üstüne temiz bezle bastırırım', 'Turnike takarım', 'Yarayı yıkar beklerim');
f(28, 'iy.turnike', '', 'g:tourniquet', 'Turnike, bası ile durmayan ve hayatı tehdit eden kol veya bacak kanamasında, tek kemikli bölgeye uygulanır. Saati yazılır, ekip gelene kadar gevşetilmez.', 'Turnike ne zaman uygulanır?', 'Bası ile durmayan ciddi uzuv kanamasında', 'Her kesikte hemen', 'Burun kanamasında');
f(28, 'iy.sok', '', 't:30 cm', 'Şokta hasta sırtüstü yatırılır, ayakları yaklaşık 30 cm kaldırılır, üstü örtülür.', 'Yüzü soluk, nabzı hızlı ve zayıf. Hangi pozisyon?', 'Sırtüstü, ayaklar yukarıda', 'Oturur', 'Yüzüstü');
f(28, 'iy.yanik', '', 't:20 dk', 'Küçük yanık soğuk akan su altında en az 20 dakika tutulur. Diş macunu, yoğurt, buz sürülmez, su kesecikleri patlatılmaz.', 'Eline sıcak su döküldü. İlk ne yaparsın?', 'Soğuk akan suya tutarım', 'Diş macunu sürerim', 'Kesecikleri patlatırım');
f(28, 'iy.kirik', '', 't:!', 'Kırık şüphesinde bölge oynatılmaz, bulunduğu şekilde alt ve üst eklemiyle sabitlenir.', 'Kol kırılmış olabilir. Ne yaparsın?', 'Oynatmadan sabitlerim', 'Çekip düzeltirim', 'Masaj yaparım');
f(28, 'iy.boyun', '', 't:!', 'Boyun yaralanması şüphesi varsa hasta kımıldatılmaz. İstisna: hayati tehlike.', 'Motosikletten düştü, boynu ağrıyor. Ne yaparsın?', 'Kımıldatmam, 112\'yi ararım', 'Oturturum', 'Başını çeviririm');
f(28, 'iy.burun', '', 't:5 dk', 'Burun kanamasında baş hafifçe öne eğilir, burun kanatları 5 dakika sıkılır.', 'Burun kanamasında baş nasıl tutulur?', 'Hafifçe öne', 'Geriye', 'Yana yatık');
f(28, 'iy.batan', '', 't:!', 'Saplanmış cisim çıkarılmaz: kanamayı tutan odur. Sabitlenip hastaneye gidilir.', 'Bacağa cam saplanmış. Ne yaparsın?', 'Çıkarmam, sabitlerim', 'Çekip çıkarırım', 'İyice iterim');
export const FACTS = F;

// ---------- Kardeş rota: Azerbaycan (türkcə interfeys, Azərbaycan qaydaları) ----------
// Farklar: [konu, Türkiye, Azerbaycan]. Hər sətir iki ölkənin öz qanunundan götürülüb; quiz: content.js-dəki uyğun suallar
export const DIFF = [
  ['Şehir içi hız', '50 km/s', '60 km/s'],
  ['Otoyolda otomobil', '120, levhayla 130–140', '110, ücretlide 130 km/s'],
  ['Alkol sınırı, özel otomobil', '0,50 promil', '0,3 promil'],
  ['Düz giden tramvay ile ana yol', 'Önce tramvay', 'Önce ana yoldaki'],
  ['Levhasız kavşakta dönen ile düz giden', 'Önce düz giden', 'Önce sağdan gelen'],
  ['Şehir dışında kavşağa yakın duraklama', '100 m içinde yasak', '5 m içinde yasak'],
  ['Arızalı aracı çekme hızı, şehir içi', '20 km/s', '50 km/s'],
  ['Halatla çekmede ara mesafe', 'En çok 5 m', '4–6 m'],
  ['Çocuk koltuğu', '150 cm ve 36 kg\'a kadar', 'Önde 12 yaşına kadar'],
  ['Dur levhasındaki yazı', 'DUR', 'STOP'],
  ['Teorik sınav', '50 soru, 35 doğru', '10 soru, 9 doğru'],
];
export const DIFFQ = ['v60', 'v110', 'promil', 'tramvay', 'sagel', 'dkes', 'vyedek', 'yedek', 'usaq12', 'agoy'];
// UI-dakı türkcə mətnlərin Azərbaycan rotasındakı qarşılığı
export const UIAZ = {
  examSub: '10 soru, 15 dakika, en az 9 doğru', minutes: '10 soru, 15 dakika', needFinal: 'Son durak için 9 doğru cevap gerekiyor.',
  certSub: 'Azerbaycan turu bitti. Artık iki ülkenin kurallarını da biliyorsun.',
  aboutText: 'Bu rota Azerbaycan\'ın "Yol hareketi hakkında" kanununa göredir, Türkiye sınavı için değildir. Sorular bağımsız hazırlandı, resmî soru bankası değildir. Güncel metin: e-qanun.az.',
};

