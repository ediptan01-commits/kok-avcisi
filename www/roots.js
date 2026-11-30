/* Kök Avcısı – kök verisi.
   Alanlar:
   id      kalıcı kimlik (sözlük kaydı ve günün kökü için; değiştirme)
   anchor  çıkış kelimesi; mark verilirse o parça altı çizili gösterilir ve soru eke yönelir
   lang    doğru dil (LANGS içinden), via: aktarım yolu
   root    kök levhasındaki harfler, meaning: kökün anlamı
   words   ok=true akraba, ok=false tuzak; g: kısa açıklama
   note    tur sonu bilgi notu */

window.LANGS = ["Türkçe", "Arapça", "Farsça", "Yunanca", "Latince"];

window.ROOTS = [
  /* ---------------- ARAPÇA ---------------- */
  {
    id: "ktb", anchor: "kitap", lang: "Arapça", root: ["K", "T", "B"], meaning: "yazmak",
    words: [
      { w: "kâtip", ok: true, g: "Yazan kişi, yazıcı." },
      { w: "mektup", ok: true, g: "Yazılmış şey." },
      { w: "mektep", ok: true, g: "Yazı öğrenilen yer, okul." },
      { w: "kitabe", ok: true, g: "Taşa kazınmış yazı, yazıt." },
      { w: "kütüphane", ok: true, g: "Kütüb (kitaplar) + hane (ev)." },
      { w: "kitle", ok: false, g: "Arapça k-t-l kökünden: yığın, küme." },
      { w: "kıta", ok: false, g: "Arapça q-ṭ-ʿ kökünden: kesilmiş parça." },
      { w: "kabile", ok: false, g: "Arapça q-b-l kökünden." },
      { w: "katman", ok: false, g: "Türkçe kat sözcüğünden türetildi." }
    ],
    note: "Arapçada kelimelerin çoğu üç ünsüzlü bir kökten türer. Ünlüler ve kalıplar değiştikçe anlam da değişir: kâtip yazan kişi, mektup yazılan şey, mektep ise yazının öğrenildiği yerdir."
  },
  {
    id: "alm", anchor: "ilim", lang: "Arapça", root: ["ʿ", "L", "M"], meaning: "bilmek",
    words: [
      { w: "âlim", ok: true, g: "Bilen kişi, bilgin." },
      { w: "ulema", ok: true, g: "Âlimler; âlim'in çoğulu." },
      { w: "muallim", ok: true, g: "Bilgi öğreten, öğretmen." },
      { w: "malumat", ok: true, g: "Bilinen şeyler, bilgi." },
      { w: "talim", ok: true, g: "Öğretme, alıştırma." },
      { w: "elem", ok: false, g: "Arapça ʾ-l-m kökünden: acı, keder." },
      { w: "ilan", ok: false, g: "Arapça ʿ-l-n kökünden: açığa vurma." },
      { w: "ilaç", ok: false, g: "Arapça ʿ-l-j kökünden: tedavi." },
      { w: "ilmek", ok: false, g: "Türkçe il- (takmak) fiilinden." }
    ],
    note: "ʿ işareti Arapçadaki ayn sesini gösterir; Türkçede bu ses çoğunlukla duyulmaz. Elem başka bir harfle (hemze) başladığı için ilim ile akraba değildir, ne kadar benzese de."
  },
  {
    id: "hkm", anchor: "hüküm", lang: "Arapça", root: ["Ḥ", "K", "M"], meaning: "hükmetmek, karar vermek",
    words: [
      { w: "hâkim", ok: true, g: "Hüküm veren, yargıç." },
      { w: "hekim", ok: true, g: "Hikmet sahibi, bilge; sonra doktor." },
      { w: "mahkeme", ok: true, g: "Hüküm verilen yer." },
      { w: "hükümet", ok: true, g: "Hükmetme, yönetim." },
      { w: "hikmet", ok: true, g: "Bilgelik, derin anlam." },
      { w: "hikâye", ok: false, g: "Arapça ḥ-k-y kökünden: anlatmak." },
      { w: "hakikat", ok: false, g: "Arapça ḥ-q-q kökünden: gerçek olmak." },
      { w: "mahalle", ok: false, g: "Arapça ḥ-l-l kökünden: konaklanan yer." },
      { w: "hücum", ok: false, g: "Arapça h-j-m kökünden: saldırmak." }
    ],
    note: "Hekim ile hâkim kardeş kelimelerdir. İkisi de önceleri bilgili, hikmet sahibi kişiyi anlatıyordu. Zamanla biri tıpta, öteki yargıda uzmanlaştı."
  },
  {
    id: "drs", anchor: "ders", lang: "Arapça", root: ["D", "R", "S"], meaning: "okumak, çalışmak",
    words: [
      { w: "medrese", ok: true, g: "Ders okunan yer." },
      { w: "müderris", ok: true, g: "Ders veren, medrese hocası." },
      { w: "tedris", ok: true, g: "Ders verme, öğretim." },
      { w: "tedrisat", ok: true, g: "Öğretim işleri; tedris'in çoğulu." },
      { w: "derece", ok: false, g: "Arapça d-r-j kökünden: basamak." },
      { w: "idrak", ok: false, g: "Arapça d-r-k kökünden: erişmek, kavramak." },
      { w: "dert", ok: false, g: "Farsça dard: acı, ağrı." },
      { w: "dirsek", ok: false, g: "Öz Türkçe." },
      { w: "derin", ok: false, g: "Öz Türkçe." }
    ],
    note: "Arapçada ma-/me- ile başlayan kalıp çoğu zaman bir yeri anlatır: medrese ders yeri, mektep yazı yeri, mahkeme hüküm yeri. Bu kalıbı tanırsan hiç görmediğin kelimeleri de tahmin edebilirsin."
  },
  {
    id: "slm", anchor: "selam", lang: "Arapça", root: ["S", "L", "M"], meaning: "esenlik, barış, teslim olmak",
    words: [
      { w: "selamet", ok: true, g: "Esenlik, kurtuluş." },
      { w: "teslim", ok: true, g: "Bırakma, verme." },
      { w: "İslam", ok: true, g: "Teslim olma." },
      { w: "Müslüman", ok: true, g: "Farsça yoluyla müslim: teslim olan." },
      { w: "selim", ok: true, g: "Sağlam, kusursuz." },
      { w: "sulh", ok: false, g: "Arapça ṣ-l-ḥ kökünden. Anlamı yakın, kökü başka." },
      { w: "silah", ok: false, g: "Arapça s-l-ḥ kökünden." },
      { w: "salon", ok: false, g: "Fransızca salon." },
      { w: "sülale", ok: false, g: "Arapça s-l-l kökünden: soy." }
    ],
    note: "Sulh da barış demektir ama başka bir kökten gelir. Bir kelimenin hangi aileye ait olduğunu anlamı değil, kök harfleri belirler."
  },
  {
    id: "nzr", anchor: "nazar", lang: "Arapça", root: ["N", "Ẓ", "R"], meaning: "bakmak, görmek",
    words: [
      { w: "manzara", ok: true, g: "Bakılan yer, görünüm." },
      { w: "nazır", ok: true, g: "Bakan; eski bakanlık unvanı." },
      { w: "nezaret", ok: true, g: "Gözetim, bakanlık." },
      { w: "nazariye", ok: true, g: "Kuram; bir bakış biçimi." },
      { w: "münazara", ok: true, g: "Karşılıklı bakışma; tartışma." },
      { w: "nazik", ok: false, g: "Farsça nâzük: ince, zarif." },
      { w: "nazlı", ok: false, g: "Farsça nâz + Türkçe -lı." },
      { w: "nezle", ok: false, g: "Arapça n-z-l kökünden: inmek." },
      { w: "nezih", ok: false, g: "Arapça n-z-h kökünden: temiz." }
    ],
    note: "Nezle kelimesi inmek kökünden gelir. Eski tıpta bu hastalığın baştan aşağı inen bir sıvıdan kaynaklandığı düşünülürdü."
  },
  {
    id: "sna", anchor: "sanat", lang: "Arapça", root: ["Ṣ", "N", "ʿ"], meaning: "yapmak, işlemek",
    words: [
      { w: "sanayi", ok: true, g: "Sanatlar, yapım işleri." },
      { w: "sanatkâr", ok: true, g: "Sanat + Farsça -kâr: sanat yapan." },
      { w: "masnu", ok: true, g: "Yapılmış, yapma." },
      { w: "sanatçı", ok: true, g: "Sanat + Türkçe -çı." },
      { w: "sanatoryum", ok: false, g: "Latince sanare: iyileştirmek." },
      { w: "sınıf", ok: false, g: "Arapça ṣ-n-f kökünden: tür, bölük." },
      { w: "tasnif", ok: false, g: "Arapça ṣ-n-f kökünden: sınıflama." },
      { w: "senet", ok: false, g: "Arapça s-n-d kökünden: dayanak." }
    ],
    note: "Sanatoryum çok benziyor ama Latince sanare (iyileştirmek) fiilinden gelir. Sınıf ve tasnif ise ṣ-n-f kökünden; tek bir harf bütün aileyi değiştirir."
  },
  {
    id: "adl", anchor: "adalet", lang: "Arapça", root: ["ʿ", "D", "L"], meaning: "denk olmak, doğru ölçmek",
    words: [
      { w: "adil", ok: true, g: "Adaletli, hakkı gözeten." },
      { w: "muadil", ok: true, g: "Denk, eşdeğer." },
      { w: "tadil", ok: true, g: "Denkleştirme, değiştirme." },
      { w: "itidal", ok: true, g: "Ölçülülük, denge." },
      { w: "adale", ok: false, g: "Arapça ʿ-ḍ-l kökünden: kas." },
      { w: "adet", ok: false, g: "Arapça ʿ-d-d kökünden: sayı." },
      { w: "âdet", ok: false, g: "Arapça ʿ-w-d kökünden: alışkanlık." },
      { w: "ada", ok: false, g: "Öz Türkçe." }
    ],
    note: "Adalet ile adale arasında tek harf fark var: d yerine ḍ (kalın d). Bu küçük fark, kelimeyi terazinin dünyasından kasların dünyasına taşır."
  },
  {
    id: "hsb", anchor: "hesap", lang: "Arapça", root: ["Ḥ", "S", "B"], meaning: "saymak, hesaplamak",
    words: [
      { w: "muhasebe", ok: true, g: "Karşılıklı hesaplaşma, hesap işleri." },
      { w: "muhasip", ok: true, g: "Hesap tutan kişi." },
      { w: "mahsup", ok: true, g: "Hesaba geçirilmiş, sayılmış." },
      { w: "hasbelkader", ok: true, g: "Kaderin hesabıyla, rastlantıyla." },
      { w: "haset", ok: false, g: "Arapça ḥ-s-d kökünden: kıskançlık." },
      { w: "hasret", ok: false, g: "Arapça ḥ-s-r kökünden: özlem." },
      { w: "hasım", ok: false, g: "Arapça ḫ-ṣ-m kökünden: düşman." },
      { w: "hasta", ok: false, g: "Farsça ḫasta: yorgun, yaralı." }
    ],
    note: "Hasbelkader Arapça bir söz öbeğidir: hasb (hesap, ölçü) + el-kader (kader). Bir şeyin kaderin hesabına göre, yani tesadüfen olduğunu anlatır."
  },
  {
    id: "qbl", anchor: "kabul", lang: "Arapça", root: ["Q", "B", "L"], meaning: "karşılamak, önünde olmak",
    words: [
      { w: "kabile", ok: true, g: "Bir arada karşılaşan topluluk, boy." },
      { w: "kıble", ok: true, g: "Karşıya, yönelinen yön." },
      { w: "mukabele", ok: true, g: "Karşılık verme." },
      { w: "istikbal", ok: true, g: "Karşılama; gelecek." },
      { w: "makbul", ok: true, g: "Kabul edilen, beğenilen." },
      { w: "kabus", ok: false, g: "Arapça k-b-s kökünden: üstüne çöken." },
      { w: "takip", ok: false, g: "Arapça ʿ-q-b kökünden: arkadan gitmek." },
      { w: "kabuk", ok: false, g: "Öz Türkçe." },
      { w: "kaba", ok: false, g: "Öz Türkçe." }
    ],
    note: "İstikbal hem karşılama hem gelecek demektir. Gelecek, insanın karşısına çıkıp onu karşılayan zamandır."
  },
  {
    id: "hbr", anchor: "haber", lang: "Arapça", root: ["Ḫ", "B", "R"], meaning: "bilgi vermek",
    words: [
      { w: "muhabir", ok: true, g: "Haber veren, haberci." },
      { w: "muhabere", ok: true, g: "Haberleşme." },
      { w: "ihbar", ok: true, g: "Haber verme, bildirme." },
      { w: "haberdar", ok: true, g: "Haber + Farsça -dâr: haberi olan." },
      { w: "habis", ok: false, g: "Arapça ḫ-b-ṯ kökünden: kötü." },
      { w: "harabe", ok: false, g: "Arapça ḫ-r-b kökünden: yıkıntı." },
      { w: "hamur", ok: false, g: "Arapça ḫ-m-r kökünden: mayalanmış." },
      { w: "hasır", ok: false, g: "Arapça ḥ-ṣ-r kökünden." }
    ],
    note: "Muhabir ve muhabere aynı kalıptan iki kelimedir: biri haberi getiren kişi, öteki iki tarafın karşılıklı haberleşmesidir. Askerlikteki muhabere sınıfı da buradan gelir."
  },
  {
    id: "rsm", anchor: "resim", lang: "Arapça", root: ["R", "S", "M"], meaning: "çizmek, iz bırakmak",
    words: [
      { w: "ressam", ok: true, g: "Resim yapan kişi." },
      { w: "resmî", ok: true, g: "Kurallara göre çizilmiş; devlete ait." },
      { w: "merasim", ok: true, g: "Belirlenmiş usuller, tören." },
      { w: "resmigeçit", ok: true, g: "Resmî + geçit: tören yürüyüşü." },
      { w: "resul", ok: false, g: "Arapça r-s-l kökünden: elçi." },
      { w: "risale", ok: false, g: "Arapça r-s-l kökünden: mektup, kitapçık." },
      { w: "rasat", ok: false, g: "Arapça r-ṣ-d kökünden: gözlem." },
      { w: "rastlantı", ok: false, g: "Türkçe rast gelmek'ten; Farsça rast: doğru." }
    ],
    note: "Resmî kelimesi aslında çizilmiş demektir: önceden çizilmiş kurallara uyan şey. Merasim de önceden çizilmiş usullerle yapılan törendir."
  },
  {
    id: "hfz", anchor: "hafıza", lang: "Arapça", root: ["Ḥ", "F", "Ẓ"], meaning: "korumak, saklamak",
    words: [
      { w: "hafız", ok: true, g: "Kur'an'ı ezberinde koruyan kişi." },
      { w: "muhafız", ok: true, g: "Koruyan, bekçi." },
      { w: "muhafaza", ok: true, g: "Koruma, saklama." },
      { w: "muhafazakâr", ok: true, g: "Korumayı gözeten, tutucu." },
      { w: "hafif", ok: false, g: "Arapça ḫ-f-f kökünden: hafif olmak." },
      { w: "hafiye", ok: false, g: "Arapça ḫ-f-y kökünden: gizli; casus." },
      { w: "hafriyat", ok: false, g: "Arapça ḥ-f-r kökünden: kazmak." },
      { w: "hafta", ok: false, g: "Farsça hafta: yedi." }
    ],
    note: "Hafıza ile muhafız aynı kökten gelir: biri bilgiyi korur, öteki insanları. Hafta ise Farsça yedi demektir; haftanın yedi gününden."
  },
  {
    id: "aml", anchor: "ameliyat", lang: "Arapça", root: ["ʿ", "M", "L"], meaning: "yapmak, çalışmak",
    words: [
      { w: "amele", ok: true, g: "Çalışanlar, işçi." },
      { w: "muamele", ok: true, g: "Karşılıklı iş, davranış." },
      { w: "imalat", ok: true, g: "Yapım işleri, üretim." },
      { w: "mamul", ok: true, g: "Yapılmış, üretilmiş." },
      { w: "emel", ok: false, g: "Arapça ʾ-m-l kökünden: umut, istek." },
      { w: "emlak", ok: false, g: "Arapça m-l-k kökünden: mülkler." },
      { w: "amaç", ok: false, g: "Öz Türkçe." },
      { w: "amca", ok: false, g: "Öz Türkçe." }
    ],
    note: "Ameliyat aslında işlemler demektir. Cerrahi anlamını sonradan kazandı. Emel ile amel ise elem ve ilim gibi: biri hemze, öteki ayn ile başlar."
  },
  /* ---------------- FARSÇA ---------------- */
  {
    id: "hane", anchor: "hastane", mark: "ane", lang: "Farsça", root: ["HÂNE"], meaning: "ev, yer",
    q: "Altı çizili -hane parçası hangi dilden geldi?",
    words: [
      { w: "eczane", ok: true, g: "Ecza (ilaçlar) + hane." },
      { w: "postane", ok: true, g: "Posta + hane; melez bir bileşik." },
      { w: "meyhane", ok: true, g: "Mey (şarap) + hane." },
      { w: "cephane", ok: true, g: "Cebe (zırh, silah) + hane." },
      { w: "kütüphane", ok: true, g: "Kütüb (kitaplar) + hane." },
      { w: "şahane", ok: false, g: "Şah + -âne: şaha yakışır biçimde." },
      { w: "bahane", ok: false, g: "Farsça bahâne; tek parça bir kelime." },
      { w: "divane", ok: false, g: "Dîv (cin) + -âne: cin çarpmış gibi." },
      { w: "mahzen", ok: false, g: "Arapça ḫ-z-n kökünden: depolamak." }
    ],
    note: "-hane ile -âne kolayca karışır. -hane ev ya da yer demektir. -âne ise -ce, -casına anlamında bir ektir: şahane, şaha yaraşır biçimde demektir."
  },
  {
    id: "dar", anchor: "taraftar", mark: "tar", lang: "Farsça", root: ["-DÂR"], meaning: "tutan, sahip olan",
    q: "Altı çizili -tar/-dar eki hangi dilden geldi?",
    words: [
      { w: "bayraktar", ok: true, g: "Bayrak + -dâr: bayrağı taşıyan." },
      { w: "defterdar", ok: true, g: "Defter + -dâr: maliye sorumlusu." },
      { w: "silahtar", ok: true, g: "Silah + -dâr: padişahın silahını taşıyan." },
      { w: "alemdar", ok: true, g: "Alem (bayrak) + -dâr: sancaktar." },
      { w: "kantar", ok: false, g: "Arapça qinṭār; kökü Latince centenarium (yüzlük)." },
      { w: "katar", ok: false, g: "Arapça qiṭār: dizi, kervan." },
      { w: "kader", ok: false, g: "Arapça q-d-r kökünden: ölçü." },
      { w: "Haydar", ok: false, g: "Arapça bir ad: aslan." }
    ],
    note: "Farsça -dâr eki tutmak fiilinden gelir. Türkçede ötümsüz sesten sonra -tar olur: bayraktar, silahtar. Yani taraftar, bir tarafı tutan kişidir."
  },
  {
    id: "istan", anchor: "Hindistan", mark: "istan", lang: "Farsça", root: ["-İSTAN"], meaning: "yer, ülke",
    q: "Altı çizili -istan eki hangi dilden geldi?",
    words: [
      { w: "gülistan", ok: true, g: "Gül + -istan: gül bahçesi." },
      { w: "Yunanistan", ok: true, g: "Yunan + -istan." },
      { w: "Kazakistan", ok: true, g: "Kazak + -istan." },
      { w: "Bulgaristan", ok: true, g: "Bulgar + -istan." },
      { w: "destan", ok: false, g: "Farsça dâstân: hikâye; tek parça bir kelime." },
      { w: "İstanbul", ok: false, g: "Yunanca 'şehre doğru' sözünden geldiği kabul edilir." },
      { w: "istasyon", ok: false, g: "İtalyanca stazione: durak." },
      { w: "istavrit", ok: false, g: "Rumca bir balık adından." }
    ],
    note: "-istan Farsçada yer bildirir: gülistan gül yeri, Hindistan Hintlilerin yeri. Destan ise bu ekle hiçbir ilgisi olmayan, kendi başına bir kelimedir."
  },
  /* ---------------- YUNANCA ---------------- */
  {
    id: "graph", anchor: "fotoğraf", lang: "Yunanca", via: "Fransızca yoluyla", root: ["GRAPH"], meaning: "yazmak, çizmek",
    words: [
      { w: "coğrafya", ok: true, g: "Geo (yer) + graphia: yerin betimlenmesi." },
      { w: "telgraf", ok: true, g: "Tele (uzak) + graph: uzağa yazma." },
      { w: "paragraf", ok: true, g: "Para (yanında) + graph: kenara çizilen işaret." },
      { w: "biyografi", ok: true, g: "Bios (yaşam) + graph: yaşam yazısı." },
      { w: "grafik", ok: true, g: "Yazıya, çizime ait olan." },
      { w: "grip", ok: false, g: "Fransızca grippe: yakalamak." },
      { w: "grup", ok: false, g: "İtalyanca gruppo: küme, düğüm." },
      { w: "greyfurt", ok: false, g: "İngilizce grape (üzüm) + fruit." },
      { w: "gravür", ok: false, g: "Fransızca graver: oymak; Cermen kökenli." }
    ],
    note: "Fotoğraf ışıkla yazmak demektir: phōs (ışık) + graphein (yazmak). Bilim dallarının pek çoğu da bu kökü taşır: demografi, kartografya, okyanusografi."
  },
  {
    id: "logos", anchor: "jeoloji", mark: "loji", lang: "Yunanca", via: "Fransızca yoluyla", root: ["LOG"], meaning: "söz, akıl, bilim",
    q: "Altı çizili -loji parçası hangi dilden geldi?",
    words: [
      { w: "psikoloji", ok: true, g: "Psykhē (ruh) + logos: ruh bilimi." },
      { w: "mitoloji", ok: true, g: "Mythos (söylence) + logos." },
      { w: "diyalog", ok: true, g: "Dia (arasında) + logos: karşılıklı söz." },
      { w: "analoji", ok: true, g: "Ana + logos: oranlı söz, benzetme." },
      { w: "ekoloji", ok: true, g: "Oikos (ev) + logos: canlıların evi bilimi." },
      { w: "loca", ok: false, g: "İtalyanca loggia: balkonlu oda." },
      { w: "lokum", ok: false, g: "Arapça rahat el-hulkum: boğaz rahatlığı." },
      { w: "lokanta", ok: false, g: "İtalyanca locanda: han, konak." },
      { w: "loto", ok: false, g: "İtalyanca lotto: kura payı." }
    ],
    note: "Logos hem söz hem akıl demektir. -loji ile biten bilim adları bir konu hakkında akılla söylenen sözleri, yani o konunun bilimini anlatır."
  },
  {
    id: "kron", anchor: "kronometre", lang: "Yunanca", via: "Fransızca yoluyla", root: ["KRON"], meaning: "zaman",
    words: [
      { w: "kronoloji", ok: true, g: "Khronos + logos: zaman sırası." },
      { w: "kronik", ok: true, g: "Zamana yayılan, süreğen." },
      { w: "senkron", ok: true, g: "Syn (birlikte) + khronos: eş zamanlı." },
      { w: "anakronizm", ok: true, g: "Ana (geri) + khronos: zaman yanlışlığı." },
      { w: "krom", ok: false, g: "Yunanca khrōma: renk." },
      { w: "kroki", ok: false, g: "Fransızca croquis: taslak çizim." },
      { w: "kral", ok: false, g: "Slav dillerinden kralj." },
      { w: "kreş", ok: false, g: "Fransızca crèche: yemlik, beşik." }
    ],
    note: "Krom elementi adını renkli bileşiklerinden alır: Yunanca khrōma renk demektir. Kronometre ise zamanı ölçen alettir: khronos + metron."
  },
  {
    id: "phone", anchor: "telefon", lang: "Yunanca", via: "Fransızca yoluyla", root: ["FON"], meaning: "ses",
    words: [
      { w: "mikrofon", ok: true, g: "Mikros (küçük) + phōnē: küçük sesi yakalayan." },
      { w: "senfoni", ok: true, g: "Syn (birlikte) + phōnē: birlikte ses." },
      { w: "fonetik", ok: true, g: "Ses bilgisi." },
      { w: "megafon", ok: true, g: "Mega (büyük) + phōnē." },
      { w: "saksafon", ok: true, g: "Mucidi Adolphe Sax + phōnē." },
      { w: "fon", ok: false, g: "Fransızca fond: dip; sermaye." },
      { w: "fondöten", ok: false, g: "Fransızca fond de teint: ten zemini." },
      { w: "fenomen", ok: false, g: "Yunanca phainomenon: görünen şey." },
      { w: "fanus", ok: false, g: "Yunanca phanos: fener." }
    ],
    note: "Telefon uzaktaki ses demektir: tele (uzak) + phōnē (ses). Fenomen de Yunancadır ama başka bir kökten, görünmek fiilinden gelir."
  },
  {
    id: "demos", anchor: "demokrasi", lang: "Yunanca", via: "Fransızca yoluyla", root: ["DEMOS"], meaning: "halk",
    words: [
      { w: "demografi", ok: true, g: "Demos + graph: halkın betimlenmesi." },
      { w: "demagog", ok: true, g: "Demos + agōgos: halkı güden." },
      { w: "epidemi", ok: true, g: "Epi (üzerine) + demos: halkın üstüne çöken." },
      { w: "pandemi", ok: true, g: "Pan (hepsi) + demos: bütün halk." },
      { w: "demir", ok: false, g: "Öz Türkçe." },
      { w: "demlik", ok: false, g: "Farsça dem: nefes, an." },
      { w: "dekor", ok: false, g: "Fransızca décor: süs." },
      { w: "deniz", ok: false, g: "Öz Türkçe." }
    ],
    note: "Pandemi, bir salgının bütün halkı sardığını anlatır: pan (hepsi) + demos (halk). Demokrasi de demos + kratos: halkın gücü."
  },
  /* ---------------- LATİNCE ---------------- */
  {
    id: "port", anchor: "portatif", lang: "Latince", via: "Fransızca yoluyla", root: ["PORT"], meaning: "taşımak",
    words: [
      { w: "portföy", ok: true, g: "Porter + feuille: kâğıt taşıyan çanta." },
      { w: "rapor", ok: true, g: "Rapporter: geri getirmek, aktarmak." },
      { w: "spor", ok: true, g: "Desporter: işten uzaklaşıp eğlenmek." },
      { w: "portmanto", ok: true, g: "Porter + manteau: palto taşıyan askı." },
      { w: "portakal", ok: false, g: "Portekiz'in adından." },
      { w: "portre", ok: false, g: "Latince protrahere: çekip çıkarmak, çizmek." },
      { w: "porselen", ok: false, g: "İtalyanca porcellana: bir deniz kabuğu." },
      { w: "porsiyon", ok: false, g: "Latince portio: pay, parça." }
    ],
    note: "Spor kelimesinin atası taşımak fiilidir. Eski Fransızcadaki desporter, insanın kendini işten uzağa taşıması, yani eğlenmesi anlamına geliyordu."
  },
  {
    id: "vid", anchor: "vizyon", lang: "Latince", via: "Fransızca yoluyla", root: ["VID", "VIS"], meaning: "görmek",
    words: [
      { w: "televizyon", ok: true, g: "Tele (uzak, Yunanca) + visio: uzağı görme." },
      { w: "revizyon", ok: true, g: "Yeniden görme, gözden geçirme." },
      { w: "vize", ok: true, g: "Charta visa: görülmüş kâğıt." },
      { w: "video", ok: true, g: "Latincede tek kelimelik cümle: görüyorum." },
      { w: "provizyon", ok: true, g: "Providere: önceden görmek, sağlamak." },
      { w: "vizon", ok: false, g: "Fransızca vison: bir hayvan adı." },
      { w: "virgül", ok: false, g: "Latince virgula: küçük çubuk." },
      { w: "vitamin", ok: false, g: "Latince vita (yaşam) + amin." },
      { w: "vitrin", ok: false, g: "Fransızca vitre: cam." }
    ],
    note: "Video Latincede tek başına bir cümledir: görüyorum. Vize de görülmüş anlamına gelir; pasaporta basılan mühür, belgenin görülüp onaylandığını gösterir."
  },
  {
    id: "manus", anchor: "manüel", lang: "Latince", via: "Fransızca yoluyla", root: ["MAN"], meaning: "el",
    words: [
      { w: "manikür", ok: true, g: "Manus (el) + cura (bakım)." },
      { w: "manipülasyon", ok: true, g: "Manipulus: bir avuç; elle yönlendirme." },
      { w: "manifatura", ok: true, g: "Manus + factura: el yapımı kumaş." },
      { w: "manuskript", ok: true, g: "Manus + scriptus: elle yazılmış." },
      { w: "manto", ok: false, g: "Fransızca manteau: pelerin." },
      { w: "manyetik", ok: false, g: "Mıknatıs taşının çıkarıldığı Magnesia bölgesinden." },
      { w: "mangal", ok: false, g: "Arapça manqal." },
      { w: "mandalina", ok: false, g: "Portekizce mandarim kökenli." }
    ],
    note: "Manikür el bakımı demektir: manus + cura. Aynı mantıkla pedikür de pes, pedis (ayak) + cura, yani ayak bakımıdır."
  },
  {
    id: "mov", anchor: "motor", lang: "Latince", via: "Fransızca yoluyla", root: ["MOT", "MOB"], meaning: "hareket ettirmek",
    words: [
      { w: "mobilya", ok: true, g: "Mobilis: taşınabilir eşya." },
      { w: "otomobil", ok: true, g: "Auto (kendi, Yunanca) + mobilis." },
      { w: "lokomotif", ok: true, g: "Loco (yerinden) + motivus: yer değiştiren." },
      { w: "motivasyon", ok: true, g: "İnsanı harekete geçiren şey." },
      { w: "mobil", ok: true, g: "Hareketli, taşınabilir." },
      { w: "mozaik", ok: false, g: "Yunanca mousa: sanat perisi." },
      { w: "moda", ok: false, g: "Latince modus: ölçü, tarz." },
      { w: "moral", ok: false, g: "Latince mos, moris: töre." },
      { w: "molekül", ok: false, g: "Latince moles: kütle." }
    ],
    note: "Mobilya taşınabilir eşya demektir. Binaya sabit olanlar ise taşınmaz sayılır; Fransızcadaki immobilier (emlak) kelimesi buradan gelir."
  },
  {
    id: "fac", anchor: "faktör", lang: "Latince", via: "Fransızca yoluyla", root: ["FAC", "FACT"], meaning: "yapmak",
    words: [
      { w: "fakülte", ok: true, g: "Facultas: yapabilme gücü, yeti." },
      { w: "fatura", ok: true, g: "İtalyanca fattura: yapılmış iş." },
      { w: "faks", ok: true, g: "Fac simile: benzerini yap." },
      { w: "efekt", ok: true, g: "Effectus: ortaya çıkarılan sonuç." },
      { w: "fakir", ok: false, g: "Arapça f-q-r kökünden: yoksul." },
      { w: "fakat", ok: false, g: "Arapça: yalnızca." },
      { w: "fanus", ok: false, g: "Yunanca phanos: fener." },
      { w: "fabrika", ok: false, g: "Latince faber: zanaatkâr; başka bir kök." }
    ],
    note: "Faks, Latince fac simile (benzerini yap) sözünün kısaltmasıdır. Fabrika ise yanıltıcıdır: yapmak değil, zanaatkâr anlamındaki faber kelimesinden gelir."
  },
  /* ---------------- TÜRKÇE ---------------- */
  {
    id: "bil", anchor: "bilgi", lang: "Türkçe", root: ["BİL-"], meaning: "bilmek",
    words: [
      { w: "bilim", ok: true, g: "Bil- + -im; Dil Devrimi'nde türetildi." },
      { w: "bilge", ok: true, g: "Bil- + -ge: çok bilen kişi." },
      { w: "bilinç", ok: true, g: "Bil- fiilinden türetildi." },
      { w: "bilirkişi", ok: true, g: "Bilir + kişi: uzman tanık." },
      { w: "bilgisayar", ok: true, g: "Bilgi + sayar: bilgiyi sayan makine." },
      { w: "bilet", ok: false, g: "Fransızca billet." },
      { w: "bilardo", ok: false, g: "Fransızca billard." },
      { w: "bilezik", ok: false, g: "Türkçe bilek + -zik; başka bir kök." },
      { w: "bilye", ok: false, g: "İtalyanca biglia." }
    ],
    note: "Bil- fiili en az 1300 yıldır kullanılıyor; Orhun Yazıtlarındaki Bilge Kağan'ın adında da geçer. Dil Devrimi döneminde bu fiilden bilim ve bilinç gibi yeni kelimeler türetildi."
  },
  {
    id: "say", anchor: "sayı", lang: "Türkçe", root: ["SAY-"], meaning: "saymak; değer vermek",
    words: [
      { w: "saygı", ok: true, g: "Saymak = değer vermek." },
      { w: "saygın", ok: true, g: "Saygı gören, itibarlı." },
      { w: "sayman", ok: true, g: "Hesap tutan kişi." },
      { w: "sayım", ok: true, g: "Sayma işi." },
      { w: "Sayıştay", ok: true, g: "Devletin hesaplarını denetleyen kurum." },
      { w: "sayfa", ok: false, g: "Arapça ṣaḥīfa: yaprak." },
      { w: "saye", ok: false, g: "Farsça sâye: gölge." },
      { w: "saray", ok: false, g: "Farsça sarây: konak." },
      { w: "sayha", ok: false, g: "Arapça ṣayḥa: çığlık." }
    ],
    note: "Saymak hem hesaplamak hem de değer vermek demektir. Saygı ikinci anlamdan gelir: birini saymak, onu hesaba katmaktır."
  },
  {
    id: "gor", anchor: "görmek", lang: "Türkçe", root: ["GÖR-"], meaning: "görmek; iş görmek",
    words: [
      { w: "görev", ok: true, g: "Gör- + -ev: görülecek iş." },
      { w: "görkem", ok: true, g: "Gör- + -kem: göz alıcılık." },
      { w: "görgü", ok: true, g: "Görerek edinilen terbiye." },
      { w: "görüntü", ok: true, g: "Görünen şey, imge." },
      { w: "gürültü", ok: false, g: "Başka bir kök; ses yansımalı." },
      { w: "gömlek", ok: false, g: "Başka bir kök." },
      { w: "gönül", ok: false, g: "Başka bir kök." },
      { w: "göbek", ok: false, g: "Başka bir kök." }
    ],
    note: "Görev kelimesi gör- fiilinin yapmak, yerine getirmek anlamından türetildi. Bugün de iş görmek deriz: görev, görülecek iştir."
  },
  {
    id: "yaz", anchor: "yazı", lang: "Türkçe", root: ["YAZ-"], meaning: "yazmak",
    words: [
      { w: "yazar", ok: true, g: "Yazan kişi." },
      { w: "yazıt", ok: true, g: "Taşa yazılmış metin; kitabe karşılığı." },
      { w: "yazılım", ok: true, g: "Software karşılığı olarak türetildi." },
      { w: "yazgı", ok: true, g: "Alnına yazılan; kader." },
      { w: "yazman", ok: true, g: "Yazı işlerini yürüten; kâtip karşılığı." },
      { w: "yaz", ok: false, g: "Mevsim adı; yazmak fiiliyle ilgisi yok." },
      { w: "yazık", ok: false, g: "Eski Türkçe yazuk: günah; başka bir yaz- fiilinden." },
      { w: "yaygı", ok: false, g: "Yay- (sermek) fiilinden." },
      { w: "yaşmak", ok: false, g: "Başka bir kök." }
    ],
    note: "Yazgı, kaderin insanın alnına yazıldığı inancından gelir. Yazıt ve yazman ise Arapça kitabe ve kâtip kelimelerine karşılık olarak türetildi."
  },
  {
    id: "kur", anchor: "kurmak", lang: "Türkçe", root: ["KUR-"], meaning: "kurmak, düzenlemek",
    words: [
      { w: "kurum", ok: true, g: "Kurulmuş düzen, müessese." },
      { w: "kurul", ok: true, g: "Kurulan topluluk, heyet." },
      { w: "kural", ok: true, g: "Kurulan ölçü, kaide." },
      { w: "kuruluş", ok: true, g: "Kurulma işi; teşkilat." },
      { w: "kurgu", ok: true, g: "Kurulan düzen; hayal ürünü anlatı." },
      { w: "kurban", ok: false, g: "Arapça q-r-b kökünden: yaklaşmak." },
      { w: "kurt", ok: false, g: "Başka bir kök." },
      { w: "kuru", ok: false, g: "Başka bir kök." },
      { w: "kurşun", ok: false, g: "Başka bir kelime." }
    ],
    note: "Kurul, kurum, kural ve kurgu 20. yüzyılda kurmak fiilinden türetildi. Bu fiil Dil Devrimi'nin en verimli köklerinden biri oldu."
  },
  {
    id: "ogren", anchor: "öğrenmek", lang: "Türkçe", root: ["ÖĞREN-", "ÖĞRET-"], meaning: "öğrenmek, öğretmek",
    words: [
      { w: "öğretmen", ok: true, g: "Muallim karşılığı olarak türetildi." },
      { w: "öğrenci", ok: true, g: "Öğrenen kişi; talebe." },
      { w: "öğrenim", ok: true, g: "Öğrenme süreci; tahsil." },
      { w: "öğreti", ok: true, g: "Öğretilen düşünce; doktrin." },
      { w: "övgü", ok: false, g: "Öv- (övmek) fiilinden." },
      { w: "öğle", ok: false, g: "Günün ortası; başka bir kök." },
      { w: "öbek", ok: false, g: "Başka bir kök." },
      { w: "ördek", ok: false, g: "Başka bir kök." }
    ],
    note: "Öğretmen, Arapça muallim kelimesinin karşılığı olarak türetildi ve kısa sürede onun yerini aldı. Öğrenci de talebe karşılığıdır."
  }
];
