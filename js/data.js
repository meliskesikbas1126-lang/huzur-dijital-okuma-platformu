/* Huzur – Etkileşimli Okuma: 17 seçili ifadenin içerikleri.
   Her kayıt metindeki sıraya göredir. "medya" alanı:
   - {tur:"foto", src, alt, alt_yazi, lisans}  → gerçek görsel (img/ klasörü)
   - {tur:"kart", osm, okunus, koken}          → kelime kökeni kartı (Osmanlı harfleriyle yazılış)
   - {tur:"harita", odak}                      → şematik İstanbul haritası
   Bir kayıtta birden fazla medya olabilir. */
window.HUZUR_KELIMELER = [
{
  id: "tasarruf", ifade: "tasarrufa", baslik: "Tasarruf", tur: "Kelime · Arapça kökenli", renk: "kirmizi",
  medya: [{ tur: "kart", osm: "تصرّف", okunus: "tasarruf", koken: "Arapça ṣ-r-f kökünden: “çevirmek, harcamak, kullanmak”" }],
  anlam: "Bugün daha çok “para ya da malı idareli kullanma, biriktirme” anlamında kullanılır. Kelimenin daha eski ve temel anlamı ise <b>bir şeyi dilediği gibi kullanma, üzerinde söz sahibi olma, yönetme yetkisi</b>dir. Hukuktaki “tasarruf hakkı” (bir mal üzerinde istediği gibi işlem yapabilme hakkı) bu anlamı korur.",
  metin: "“Mümtaz’ın hayatını tasarrufa kalkmamıştı” cümlesinde kelime, birikim değil <b>sahiplenme ve yönetme</b> anlamındadır. Nuran, sevdiği adamın hayatını bir mülk gibi ele geçirip yönetmeye hiç kalkışmamıştır.",
  arka: "Tanpınar, Arapça ve Farsça kökenli kelimeleri çoğu zaman sözlükteki en eski, en köklü anlamlarıyla kullanır. Bu yüzden onun metinlerinde tanıdık görünen bir kelime bile yeniden düşünülmelidir. Öğretmen işaretinin de bu kelimede olması tesadüf değildir: Gündelik anlamıyla okunursa cümle yanlış anlaşılır.",
  dusun: "“Tasarruf” kelimesini “biriktirme” anlamıyla okusaydık cümle ne anlatırdı? Doğru anlamı bilmek Nuran’ın karakterini nasıl değiştiriyor?",
  kaynak: "TDK Güncel Türkçe Sözlük, “tasarruf”; Kubbealtı Lugatı, “tasarruf”."
},
{
  id: "tecavuz", ifade: "tecavüz", baslik: "Tecavüz", tur: "Kelime · Arapça kökenli", renk: "kirmizi",
  medya: [{ tur: "kart", osm: "تجاوز", okunus: "tecâvüz", koken: "Arapça c-v-z kökünden: “geçmek, aşmak”" }],
  anlam: "Kelimenin kök anlamı <b>bir sınırı aşmak, haddi geçmek</b>tir. Buradan “başkasının hakkına ya da alanına saldırma, el uzatma” anlamı doğmuştur. Hukuk dilindeki “hakka tecavüz”, “sınır tecavüzü” gibi kullanımlar bu anlamı taşır.",
  metin: "“Sevginin insan hürriyetine bir tecavüz olmamasını istiyordu.” Nuran’a göre sevgi, karşıdaki insanın özgürlük sınırını <b>aşmamalı, onun alanını işgal etmemelidir</b>. Sevmek, sevileni kuşatmak ya da boyun eğdirmek değildir.",
  arka: "Bugünkü Türkçede bu kelime çoğunlukla dar ve ağır bir suç anlamıyla düşünülür. 1940’ların yazı dilinde ise “sınırı çiğneme, hakka saldırı” anlamında yaygın biçimde kullanılırdı. Kelimeyi dönemin diliyle okumak, metnin asıl düşüncesini (sevgi ile özgürlük dengesi) görmemizi sağlar.",
  dusun: "Nuran’ın sevgi anlayışında “özgürlük” neden bu kadar önemlidir? Bu düşünce bir önceki “tasarruf” ifadesiyle nasıl bağlantılıdır?",
  kaynak: "TDK Güncel Türkçe Sözlük, “tecavüz”; Kubbealtı Lugatı, “tecâvüz”."
},
{
  id: "abbasi", ifade: "eski ve cömert Abbasi halifeleri", baslik: "Eski ve cömert Abbasî halifeleri", tur: "Tarih · Benzetme", renk: "mavi",
  medya: [{ tur: "foto", src: "img/abbasi.jpg", alt: "Abbasî halifesi Harun Reşid’i gösteren eski bir minyatür", alt_yazi: "Harun Reşid’in hikâyesini resmeden bir minyatür. Harun Reşid, Binbir Gece Masalları’nın cömert halifesi olarak tanınır.", lisans: "" }],
  anlam: "<b>Abbasîler</b>, 750–1258 yılları arasında hüküm süren İslam halifeliğidir. Başkentleri, 762’de kurulan <b>Bağdat</b> idi. Halife Harun Reşid (786–809) ve oğlu Me’mun döneminde Bağdat; bilim, çeviri (Beytü’l-Hikme) ve sanatın merkezi oldu.",
  metin: "Mümtaz ömrünü ve hayatını Nuran’a hediye eder; Nuran bunların hepsini <b>bir halife gibi büyük bir gönül zenginliğiyle kabul eder, sonra yine ona geri verir</b>: “Benimdir, fakat sende kalsın…” Hediyeyi kabul edip bağışlayan halife, sahip olmadan sahip olmanın, cömertçe almanın ve vermenin simgesidir.",
  arka: "Abbasî halifeleri, özellikle Harun Reşid, Doğu edebiyatında ve <b>Binbir Gece Masalları</b>’nda saraya gelen hediyeleri kabul eden, şairlere ve yolculara bol bağışlar yapan cömert hükümdarlar olarak anlatılır. Tanpınar bu benzetmeyle bir aşk ilişkisini masalsı, eski bir Doğu sahnesine taşır.",
  dusun: "Nuran’ın “Benimdir, fakat sende kalsın…” sözü hangi duyguyu anlatıyor: sahiplik mi, güven mi, özgürlük mü? Neden bir halife benzetmesi seçilmiş olabilir?",
  kaynak: "TDV İslâm Ansiklopedisi, “Abbâsîler” ve “Hârûnürreşîd” maddeleri."
},
{
  id: "istigna", ifade: "latif istiğnanın", baslik: "Latif istiğna", tur: "Kavram · Arapça kökenli", renk: "kirmizi",
  medya: [{ tur: "kart", osm: "لطيف استغنا", okunus: "latîf istiğnâ", koken: "latîf: l-ṭ-f kökünden “ince, hoş”; istiğnâ: ğ-n-y kökünden “zengin, muhtaç olmayan”" }],
  anlam: "<b>Latif</b>: hoş, ince, zarif. <b>İstiğna</b>: hiçbir şeye ihtiyaç duymama, gönül tokluğu; bir şeyi elde etmeye hevesli görünmeme. Bazen “naz, umursamaz görünme” anlamına da gelir. <b>Latif istiğna</b> ise kırıcı olmayan, zarif bir “muhtaç olmama” hâlidir.",
  metin: "“Bu latif istiğnanın sahibi” Nuran’dır. Mümtaz’ın sunduklarını hırsla sahiplenmeyen, “bana gerek yok” der gibi geri veren kadın; aslında hiç söz etmeden <b>bütün ömrünü Mümtaz’a vermiştir</b>. Tanpınar burada bir karşıtlık kurar: Görünüşte alıp vermeyen, gerçekte her şeyini veren biri.",
  arka: "İstiğna, tasavvufta önemli bir kavramdır: Allah’ın “el-Ganî” (hiçbir şeye muhtaç olmayan) sıfatıyla ilgilidir. Feridüddin Attâr’ın <i>Mantıku’t-Tayr</i> eserinde ruhun geçtiği yedi vadiden birinin adı “İstiğna Vadisi”dir. Divan şiirinde ise sevgilinin âşığa karşı “istiğnası” (nazı, umursamaz tavrı) sık işlenen bir motiftir. Tanpınar bu eski motifi yeniden yorumlar: Nuran’ın istiğnası kibir değil, zarafettir.",
  dusun: "Divan şiirindeki “nazlı sevgili” ile Nuran arasında nasıl bir fark var? “Latif” sıfatı bu farkı nasıl gösteriyor?",
  kaynak: "TDV İslâm Ansiklopedisi, “İstiğnâ”; TDK Güncel Türkçe Sözlük, “latif”, “istiğna”."
},
{
  id: "istiklal", ifade: "istiklal fikrinin", baslik: "İstiklal fikri", tur: "Kavram · Arapça kökenli", renk: "kirmizi",
  medya: [{ tur: "kart", osm: "استقلال", okunus: "istiklâl", koken: "Arapça ḳ-l-l kökünden: “kendi başına durmak, bağımsız olmak”" }],
  anlam: "<b>İstiklal</b>: bağımsızlık, kendi kendine yetme, başkasının buyruğu altında olmama. <b>İstiklal fikri</b> ise bir insanın kendi iç dünyasını ve kararlarını kendisine ait tutma düşüncesidir.",
  metin: "Mümtaz, Nuran’ın cömertliğinin yanı başında “hiçbir kuvvetin, hatta aşkın bile zorlayamayacağı bir <b>iç kale</b>” seziyor. Bu iç kale Nuran’ın <b>istiklal fikridir</b>: Kendisine sadık kalma, “kendi kendisini yalancı çıkarmama” arzusu. Nuran her şeyini verse de benliğini teslim etmez.",
  arka: "Tanpınar’ın kuşağı için “istiklal” kelimesi Millî Mücadele’yi ve İstiklal Marşı’nı (1921) hatırlatan güçlü bir kelimedir. Yazar, bir milletin bağımsızlığı için kullanılan bu kelimeyi burada <b>bireyin iç bağımsızlığı</b> için kullanır. “Kale” metaforu da kelimeyle birlikte bir savunma, korunan bir alan düşüncesi kurar.",
  dusun: "Metindeki “iç kale” ile “istiklal fikri” arasında nasıl bir ilişki var? Sizce bir insan sevdiği birine karşı da “bağımsız” kalabilir mi?",
  kaynak: "TDK Güncel Türkçe Sözlük, “istiklal”; Kubbealtı Lugatı, “istiklâl”."
},
{
  id: "bogaz", ifade: "Boğaz’da", baslik: "Boğaz (Boğaziçi)", tur: "Mekân · İstanbul", renk: "yesil",
  medya: [{ tur: "foto", src: "img/bogaz.jpg", alt: "Kıyısında yalıların sıralandığı İstanbul Boğazı", alt_yazi: "İstanbul Boğazı ve kıyı boyunca yalılar.", lisans: "" }, { tur: "harita", odak: "bogaz" }],
  anlam: "<b>İstanbul Boğazı</b>, Karadeniz’i Marmara Denizi’ne bağlayan, yaklaşık 30 km uzunluğundaki su yoludur. Avrupa ile Asya’yı birbirinden ayırır. Kıyılarındaki köyler, yalılar ve korular “Boğaziçi” adıyla anılan özel bir yaşam ve kültür oluşturmuştur.",
  metin: "Nuran, fotoğrafı çektirdiği yılları anlatırken “Fakat Boğaz’da değildik.” der. Bu küçük cümle, Nuran’ın hayatının <b>Boğaz ile Anadolu yakasının iç kesimleri (Çamlıca, Libade)</b> arasında geçtiğini gösterir. Romanın şimdiki zamanında ise aşk hikâyesi büyük ölçüde Boğaz’da yaşanır.",
  arka: "Boğaz, <i>Huzur</i>’un en önemli mekânıdır. Mümtaz ile Nuran’ın aşkı Boğaz köyleri, vapurlar, mehtap gezintileri ve kıyı kahveleri arasında yaşanır. Tanpınar, <i>Beş Şehir</i> kitabının İstanbul bölümünde de Boğaziçi’ni, eski İstanbul medeniyetinin en olgun yüzü olarak anlatır.",
  dusun: "Bir romanda mekân yalnızca “olayın geçtiği yer” midir? Boğaz’ın deniz, vapur ve iki yaka gibi özellikleri bir aşk hikâyesine nasıl anlam katabilir?",
  kaynak: "Dünden Bugüne İstanbul Ansiklopedisi, “Boğaziçi”; A. H. Tanpınar, Beş Şehir (1946)."
},
{
  id: "libade", ifade: "Libade'de", baslik: "Libade (Libadiye)", tur: "Mekân · Üsküdar", renk: "yesil",
  medya: [{ tur: "harita", odak: "libade" }, { tur: "foto", src: "img/libade.jpg", alt: "Üsküdar’ın Çamlıca–Libadiye çevresi", alt_yazi: "Libadiye ve Çamlıca çevresi, Üsküdar.", lisans: "" }],
  anlam: "<b>Libade</b>, bugün <b>Libadiye</b> adıyla bilinen, İstanbul’un Anadolu yakasında, Üsküdar ile Çamlıca tepeleri arasındaki semttir. Adının Rumcada “çayır, otlak” anlamına gelen <i>livadi</i> kelimesinden geldiği kabul edilir.",
  metin: "Nuran çocukluğunu ve genç kızlığını anlatırken “Libade’de oturuyorduk.” der. Böylece kendi geçmişini, denizden uzak, <b>bahçeli köşklerin ve yeşil tepelerin</b> bulunduğu eski bir İstanbul semtine yerleştirir.",
  arka: "Eskiden Libade ve çevresi, bağlar, bostanlar ve geniş bahçeli konaklarla dolu, sakin bir semtti. Tanpınar bu semt adını eski söylenişiyle (“Libade”) kullanır. Bu söyleyiş, Nuran’ın ait olduğu eski İstanbul ailesinin dünyasını hissettirir.",
  dusun: "Nuran neden fotoğrafı anlatırken nerede oturduklarını özellikle belirtiyor? Bir mekân bir insanın kimliği hakkında bize ne söyleyebilir?",
  kaynak: "Dünden Bugüne İstanbul Ansiklopedisi, “Libadiye”; Üsküdar Belediyesi semt bilgileri."
},
{
  id: "camlica", ifade: "Çamlıca'yı", baslik: "Çamlıca", tur: "Mekân · Üsküdar", renk: "yesil",
  medya: [{ tur: "foto", src: "img/camlica.jpg", alt: "Çamlıca tepesinden İstanbul manzarası", alt_yazi: "Çamlıca tepeleri ve İstanbul manzarası.", lisans: "" }, { tur: "harita", odak: "camlica" }],
  anlam: "<b>Çamlıca</b>, Üsküdar’da bulunan iki tepenin (Büyük ve Küçük Çamlıca) ve çevresinin adıdır. Büyük Çamlıca, İstanbul’un Anadolu yakasındaki en yüksek noktalardan biridir; tepeden Boğaz, Marmara ve tarihî yarımada görülür.",
  metin: "Nuran’ın “Bilmem, Çamlıca’yı tanır mısınız?” sorusu, Mümtaz’ı kendi çocukluk dünyasına davet eder. Böylece konuşma bir fotoğraftan bir <b>hatıra mekânına</b> geçer.",
  arka: "Osmanlı döneminde Çamlıca; çam ağaçları, temiz havası, suları ve manzarasıyla ünlü bir <b>mesire yeri</b>ydi. Paşaların, varlıklı ailelerin köşkleri buradaydı; İstanbullular gezmeye, piknik yapmaya buraya çıkardı. Eski İstanbul edebiyatında Çamlıca, aile hayatının ve bahar gezintilerinin simgesidir.",
  dusun: "“Tanır mısınız?” sorusu sadece bir yeri mi soruyor, yoksa Mümtaz’ı başka bir şeye mi davet ediyor? Bu soru iki karakteri nasıl yakınlaştırıyor?",
  kaynak: "Dünden Bugüne İstanbul Ansiklopedisi, “Çamlıca”."
},
{
  id: "nevai", ifade: "Ali Şir Nevai'ye", baslik: "Ali Şîr Nevâî", tur: "Edebiyat · Şair", renk: "mor",
  medya: [{ tur: "foto", src: "img/nevai.jpg", alt: "Ali Şîr Nevâî’yi gösteren Herat üslubunda minyatür portre", alt_yazi: "Ali Şîr Nevâî’nin Herat okulu üslubunda yapılmış minyatür portresi.", lisans: "" }],
  anlam: "<b>Ali Şîr Nevâî</b> (1441–1501), Timurlular döneminde <b>Herat</b>’ta yaşamış büyük Türk şairidir. Çağatay Türkçesinin en büyük edebî ismi kabul edilir. Sultan Hüseyin Baykara’nın yakın dostu ve devlet adamıydı.",
  metin: "Mümtaz, Nuran’ın fotoğrafını <b>eski minyatürlere</b> benzetir: Nuran’ın oturuşu, minyatürlerde Ali Şîr Nevâî’ye şarap kadehi sunan genci (sâkî) hatırlatır. Nuran’ın cevabı da “ecdat mirası”dır: Geçmişin estetiği onun bedeninde, duruşunda yaşamaktadır.",
  arka: "Nevâî, <i>Muhâkemetü’l-Lugateyn</i> (1499) adlı eserinde Türkçenin Farsça kadar zengin bir edebiyat dili olduğunu savunmuştur. Hamse’si ve divanlarıyla Türk edebiyatını derinden etkilemiştir. Aynı zamanda büyük bir sanat hamisiydi: Ünlü minyatür ustası <b>Bihzâd</b> da onun desteklediği Herat sanat çevresinde yetişti. Bu yüzden “minyatür” ile “Nevâî” bu metinde birbirini çağırır.",
  dusun: "Bir insanın duruşunu bir minyatüre benzetmek ne anlatır? Nuran’ın “Uzviyetimde var” cevabı bu benzetmeyi nasıl tamamlıyor?",
  kaynak: "TDV İslâm Ansiklopedisi, “Ali Şîr Nevâî” ve “Bihzâd” maddeleri."
},
{
  id: "uzviyet", ifade: "Uzviyetimde", baslik: "Uzviyet", tur: "Kelime · Arapça kökenli", renk: "bordo",
  medya: [{ tur: "kart", osm: "عضويت", okunus: "uzviyet", koken: "Arapça uzv (organ) kelimesinden: “organlardan oluşan bütün”" }],
  anlam: "<b>Uzuv</b>, vücudun bir organı ya da parçasıdır. <b>Uzviyet</b> ise organizma, vücut yapısı, bünye demektir. “Uzviyetimde var” ifadesi “yaratılışımda, bedenimde var; doğuştan bende” anlamına gelir.",
  metin: "Mümtaz, Nuran’a minyatürlerdeki o oturuşu nereden bulduğunu sorar. Nuran gülerek “Dedim ya, ecdat mirası… <b>Uzviyetimde var. Onlarla doğmuşum.</b>” der. Atalardan gelen zarafet, öğrenilmiş değil, bedene işlemiş bir mirastır.",
  arka: "Bu ifade Tanpınar’ın temel düşüncelerinden birine bağlanır: Geçmiş yok olmaz, <b>insanın içinde ve bedeninde yaşamaya devam eder</b>. Tanpınar buna “değişerek devam etmek” der. Nuran, eski İstanbul’un musikisini, zevkini ve duruşunu kendi varlığında taşıyan bir karakterdir.",
  dusun: "Ailemizden ya da kültürümüzden “doğuştan” taşıdığımızı düşündüğümüz bir alışkanlık, tavır ya da zevk var mı? Bunu bir örnekle açıklayın.",
  kaynak: "TDK Güncel Türkçe Sözlük, “uzviyet”, “uzuv”."
},
{
  id: "kandilli", ifade: "Kandilli'ye", baslik: "Kandilli", tur: "Mekân · Boğaz köyü", renk: "yesilkoyu",
  medya: [{ tur: "foto", src: "img/kandilli.jpg", alt: "Boğaz kıyısında Kandilli ve yalılar", alt_yazi: "Boğaz’ın Anadolu yakasında Kandilli.", lisans: "" }, { tur: "harita", odak: "kandilli" }],
  anlam: "<b>Kandilli</b>, İstanbul Boğazı’nın Anadolu yakasında, Vaniköy ile Anadoluhisarı arasında yer alan eski bir Boğaz köyüdür. Önündeki burun, Boğaz’ın akıntının en güçlü olduğu noktalarından biridir.",
  metin: "“Kandilli’ye beraber çıktılar.” Mümtaz ile Nuran vapurdan birlikte inerler. Yazar bunu “o günün üçüncü mühim hadisesi” olarak anlatır: Birlikte yapılan sıradan bir yolculuk, aşkın başlangıcında <b>büyük bir olay</b> gibi yaşanır.",
  arka: "Adının, burnun önündeki tehlikeli akıntı yüzünden geceleri gemilere yol göstermek için yakılan kandillerden geldiği anlatılır. Kandilli, ahşap yalıları ve sırtındaki <b>Kandilli Rasathanesi</b> (gözlemevi) ile tanınır. Boğaz vapurlarının uğradığı Kandilli iskelesi, köyün hayatının merkeziydi.",
  dusun: "Yazar neden birlikte vapurdan inmeyi “mühim bir hadise” olarak görüyor? Bu küçük olay, iki karakterin ilişkisinde neyin değiştiğini gösteriyor?",
  kaynak: "Dünden Bugüne İstanbul Ansiklopedisi, “Kandilli”; Boğaziçi Üniversitesi Kandilli Rasathanesi tarihçesi."
},
{
  id: "iskele", ifade: "İskele meydanından", baslik: "İskele meydanı", tur: "Mekân · Boğaz hayatı", renk: "yesilkoyu",
  medya: [{ tur: "foto", src: "img/iskele.jpg", alt: "Boğaz’da ahşap bir vapur iskelesi", alt_yazi: "Boğaz’da bir vapur iskelesi.", lisans: "" }, { tur: "harita", odak: "kandilli" }],
  anlam: "<b>İskele</b>, gemilerin ve vapurların yanaştığı yerdir. <b>İskele meydanı</b> ise Boğaz köylerinde vapur iskelesinin önündeki küçük meydandır; genellikle cami, çınar, kahvehane ve dükkânlar bu meydanın çevresinde toplanır.",
  metin: "Mümtaz ile Nuran iskelenin tahta döşemesi üzerinde yürür, biletlerini kapıdaki memura verir ve “İskele meydanından beraberce” geçerler. Ardından yokuş yukarı yürümeye başlarlar. Bu sahnede <b>herkesin gözü önündeki bir meydan</b>, Nuran’ın “Acaba yüzümden herkes ne yaptığımı okuyor mu?” endişesini hazırlar.",
  arka: "Romanın geçtiği 1930’larda Boğaz’da ulaşım büyük ölçüde <b>vapurlarla</b> sağlanırdı. Boğaz vapurlarını 1851’de kurulan <b>Şirket-i Hayriye</b> işletiyordu. Biletler iskele kapısındaki görevliye verilirdi. Bu yüzden iskele ve meydanı, Boğaz köylerinde insanların birbirini gördüğü, tanıdığı yerlerdi.",
  dusun: "Nuran’ın “Ağlayacak gibiydi.” ruh hâli ile kalabalık bir iskele meydanından geçmek arasında nasıl bir bağ kurulabilir?",
  kaynak: "Dünden Bugüne İstanbul Ansiklopedisi, “Şirket-i Hayriye” ve “İskele”."
},
{
  id: "debussy", ifade: "Debussy'ler", baslik: "Claude Debussy", tur: "Müzik · Besteci", renk: "altin",
  medya: [{ tur: "foto", src: "img/debussy.jpg", alt: "Fransız besteci Claude Debussy’nin portre fotoğrafı", alt_yazi: "Claude Debussy (1862–1918).", lisans: "" }],
  anlam: "<b>Claude Debussy</b> (1862–1918), Fransız bestecidir. Müzikte <b>izlenimcilik (empresyonizm)</b> akımının en önemli ismi kabul edilir. Ünlü eserleri arasında <i>Clair de lune</i> (Ay Işığı), <i>Bir Faunun Öğleden Sonrası’na Prelüd</i> ve <i>La Mer</i> (Deniz) vardır.",
  metin: "“Yeni Debussy’ler aldım.” Burada “Debussy’ler”, <b>Debussy’nin eserlerinin plakları</b> demektir. Mümtaz, Nuran’ı yeni aldığı plakları dinlemeye çağırır. Bir bestecinin adının çoğul yapılması, onun eserlerini kastetme yoludur (“Yahya Kemal’leri okumak” gibi).",
  arka: "Debussy, kesin çizgiler yerine ışık, su, sis ve renk etkisi uyandıran bir müzik yazdı. 1889 Paris Dünya Fuarı’nda dinlediği <b>Cava gamelan müziği</b> onu derinden etkiledi; yani Batı müziğinin içinde Doğu’ya açılan bir besteciydi. Bu özellik, Doğu ile Batı’yı birleştirmeye çalışan <i>Huzur</i> için anlamlıdır. 1930’larda bu eserler gramofonda çalınan <b>78 devirli plaklardan</b> dinlenirdi.",
  dusun: "Mümtaz’ın Nuran’ı “Debussy dinlemeye” çağırması onun hakkında ne söylüyor? Davette müzik neden önemli bir bahane oluyor?",
  kaynak: "Encyclopaedia Britannica, “Claude Debussy”; Grove Music Online, “Debussy”."
},
{
  id: "behemehal", ifade: "Behemehal", baslik: "Behemehal", tur: "Kelime · Farsça kökenli", renk: "kahve",
  medya: [{ tur: "kart", osm: "بهمه حال", okunus: "behemehâl", koken: "Farsça be (ile) + heme (bütün) + Arapça hâl: “her hâl ile”" }],
  anlam: "<b>Behemehal</b>: ne olursa olsun, her durumda, <b>mutlaka</b>. Kelime Farsça <i>be-heme-hâl</i> yapısından gelir ve “her hâlükârda” anlamını taşır.",
  metin: "“Yeni Debussy’ler aldım. Behemehal gelin…” Mümtaz telefonda Nuran’ı <b>ısrarla</b> davet etmektedir. Kelime, davetin içindeki heyecanı ve beklentiyi gösterir. Nuran ise gişenin önünde “Dönsem mi?” diye kararsız kalır.",
  arka: "Behemehal, Osmanlı Türkçesinde ve 20. yüzyılın ilk yarısında İstanbul konuşma dilinde sık kullanılan bir kelimeydi; bugün “mutlaka” ya da “kesinlikle” deriz. Tanpınar, karakterlerin konuşmalarında dönemin kibar İstanbul Türkçesini yansıtmak için bu tür kelimeleri kullanır.",
  dusun: "“Behemehal gelin” ile “Mutlaka gelin” arasında anlam farkı var mı? Eski kelime, metne ve karaktere hangi havayı katıyor?",
  kaynak: "TDK Güncel Türkçe Sözlük, “behemehal”; Kubbealtı Lugatı, “behemehâl”."
},
{
  id: "wagner", ifade: "Wagner'i", baslik: "Richard Wagner", tur: "Müzik · Besteci", renk: "altin",
  medya: [{ tur: "foto", src: "img/wagner.jpg", alt: "Alman besteci Richard Wagner’in portre fotoğrafı", alt_yazi: "Richard Wagner (1813–1883).", lisans: "" }],
  anlam: "<b>Richard Wagner</b> (1813–1883), Alman besteci ve opera yazarıdır. Operayı müzik, şiir, sahne ve görselliği birleştiren bir <b>“toplam sanat eseri”</b> (<i>Gesamtkunstwerk</i>) olarak düşündü. Başlıca eserleri: <i>Tristan ve Isolde</i>, dört operadan oluşan <i>Nibelung Yüzüğü</i>.",
  metin: "“Debussy’yi Wagner’i sevmek…” Mümtaz’ın kuşağı Batı müziğinin büyük ustalarını tanıyan ve seven bir kuşaktır. Debussy ile Wagner, Batı müziğinin iki farklı yüzünü temsil eder; ikisi birlikte <b>Batı kültürünün tamamını</b> sembolize eder.",
  arka: "Wagner’in müziği güçlü, yoğun ve tutkuludur; tekrar eden müzik temalarıyla (<b>leitmotiv</b>) kişileri ve duyguları anlatır. Debussy gençliğinde Wagner’e hayrandı, sonra onun etkisinden kurtulmaya çalışarak kendi yolunu buldu. Wagner’in aşk ve ölümü birlikte işleyen <i>Tristan ve Isolde</i>’si, 20. yüzyıl edebiyatında aşk temasının önemli bir müzikal karşılığı olmuştur.",
  dusun: "Cümlede Batılı iki besteciden sonra bir Türk musikisi eseri (Mahur Beste) geliyor. Bu sıralama size ne düşündürüyor?",
  kaynak: "Encyclopaedia Britannica, “Richard Wagner”; Grove Music Online, “Wagner, Richard”."
},
{
  id: "mahur", ifade: "Mahur Beste'yi", baslik: "Mahur Beste", tur: "Müzik · Klasik Türk musikisi", renk: "altin",
  medya: [{ tur: "video", yt: "QnaKnkwv-pc", baslik: "İzleyin ve dinleyin: Mahur makamında bir eser", aciklama: "Videoyu proje ekibi seçti. Video YouTube’dan bu sayfaya gömülü olarak oynatılır; telif hakkı video sahibine aittir." }, { tur: "dizi" }],
  anlam: "<b>Mahur</b>, klasik Türk musikisinin eski makamlarından biridir; dizisi Batı müziğindeki majör (büyük) dizi ile benzerlik gösterir. <b>Beste</b> ise klasik Türk musikisinde ağır usullerle bestelenen, sözlü, büyük formlu eserdir. Fasıl düzeninde peşrevden ve kârdan sonra gelir.",
  metin: "<i>Huzur</i>’da Mahur Beste, <b>Nuran’ın ailesinden gelen, büyük dedesi Talât Bey’in bestelediği bir eserdir</b>. Mümtaz için bu beste, Nuran’ın ve eski İstanbul’un ruhunu taşır. “Mahur Beste’yi yaşamak” ifadesi, onu yalnızca dinlemeyi değil, <b>bir mirası hayatın içinde sürdürmeyi</b> anlatır.",
  arka: "Tanpınar, musikiyi bir medeniyetin en derin ifadesi sayar. Itrî ve Dede Efendi gibi bestekârları, eski İstanbul’un ruhunu anlatan sanatçılar olarak över. Yazarın <i>Mahur Beste</i> adlı bir romanı da vardır (1944’te tefrika edildi). Dikkat edin: Cümlede Batılı besteciler için “sevmek”, Mahur Beste için “<b>yaşamak</b>” fiili kullanılmıştır.",
  dusun: "Cümlede Debussy ve Wagner için “sevmek”, Mahur Beste için “yaşamak” denmesi arasında nasıl bir fark var?",
  kaynak: "TDV İslâm Ansiklopedisi, “Mâhur” ve “Beste” maddeleri; A. H. Tanpınar, Huzur (1949)."
},
{
  id: "talih", ifade: "talihimizdi", baslik: "Talih", tur: "Kelime · Arapça kökenli", renk: "kahve",
  medya: [{ tur: "kart", osm: "طالع", okunus: "tâli’ → talih", koken: "Arapça ṭ-l-ʿ kökünden: “doğmak, yükselmek”" }],
  anlam: "<b>Talih</b>: baht, kader, şans. Arapça <i>tâli’</i> (doğan, yükselen) kelimesinden gelir. Eski yıldız bilgisinde bir insanın doğduğu anda ufuktan yükselen yıldızın, onun kaderini belirlediğine inanılırdı. Kelime bu yüzden hem “şans” hem de “alın yazısı” anlamını taşır.",
  metin: "“Debussy’yi Wagner’i sevmek ve Mahur Beste’yi yaşamak, bu bizim <b>talihimizdi</b>.” Mümtaz’ın kuşağı hem Batı müziğini seven hem de eski Türk musikisini kendi hayatında taşıyan bir kuşaktır. Bu ikilik onların <b>hem şansı hem kaderidir</b>: Zengin ama bazen yorucu bir arada kalmışlık.",
  arka: "Bu cümle <i>Huzur</i>’un ana düşüncesini özetler: <b>Doğu ile Batı arasında kalan</b> bir kuşağın bu iki dünyayı nasıl birleştireceği. Tanpınar, ikisinden birini seçmek yerine bir <b>sentez</b> arar: Batı’yı tanırken kendi geleneğini yaşatmak. “Talih” kelimesi, bu durumun bir tercih olmaktan çok tarihin bir kuşağa yüklediği bir yazgı olduğunu hissettirir.",
  dusun: "“Talih” kelimesini “şans” olarak mı, yoksa “kader” olarak mı okumak daha anlamlı? Sizin kuşağınızın “talihi” hangi iki dünyanın arasında olabilir?",
  kaynak: "TDK Güncel Türkçe Sözlük, “talih”; Kubbealtı Lugatı, “tâli’ ”."
}
];
