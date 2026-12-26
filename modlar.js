/* ErtoCraft mod listesi.
   Yeni mod eklemek için aşağıdaki { ... } bloğunu kopyala, bilgilerini değiştir, .jar dosyasını bu klasöre koy.
   "id" yalnızca küçük harf, rakam ve tire olsun; mod sayfasının adresi olur. */
const MODLAR = [
  {
    id: 'soyledigin-olur',
    ad: 'Söylediğin Olur',
    kisa: 'Sohbete Türkçe yaz, oyunda gerçek olsun.',
    uzun: 'Komut ezberlemek yok. Oyunun sohbetine ne istediğini yaz, mod anlayıp anında yapsın: gökten altın yağsın, yanına araba insin, sırtından kanat çıksın.',
    tur: 'Eğlence',
    renk: '#8f0d1f',
    simge: 'sohbet',
    resim: 'soyledigin-olur.jpg', // kapak resmi (16:9). Bu satır olmazsa simge görünür
    minecraft: '26.3', // Minecraft'ın sürümü
    surum: '1.8.1',    // modun kendi güncelleme numarası
    yukleyici: 'Fabric',
    boyut: '9,5 MB',
    tarih: '2026-12-21',
    dosya: 'ErtoLive-Mod-Minecraft-26.3.jar',
    demo: true,
    ozellikler: [
      ['Vampir', 'Kan içer, yarasa sürüsüne dönüşür, hipnotize eder. Güneşte yanmamak için yüzüğünü tak.'],
      ['Kan Açlığı', 'Vampirken gözlerin arada kapanıp açılır. Açlığın 3 but eksilince ekranın iki yanından kan akar, görüşün bulanır. Birini ısırıp açlığını doldurunca geçer.'],
      ['Kaya Dev', 'Shift ile 35 blok zıplar. Yere inince etrafındaki her şey yıkılır.'],
      ['Ağ Ustası', 'Ağ atıp binadan binaya sallanır, duvara tırmanır.'],
      ['Zift', 'Sırtından dokunaçlar çıkar, uzaktaki canlıyı yakalayıp kendine çeker.'],
      ['Araçlar', 'Araba, motosiklet, kamyon ve uçak. Bin, sür, kornaya bas.'],
      ['Zoom ve hareketler', 'V ile 40 kata kadar yakınlaş. 18 yeni yürüme ve durma animasyonu hep açık.']
    ],
    ornekler: [
      ['elmas yağmuru yağsın', 'gökten elmas düşer'], ['5 araba ver', 'yanına beş araba iner'], ['uçak ver', 'binip uçurursun'],
      ['vampir olayım', 'vampire dönüşürsün'], ['kaslı olayım', 'vücudun değişir'], ['inekler dev olsun', 'canlılar büyür']
    ],
    notlar: ['Tek oyunculu dünyalar için yapıldı.', 'Fabric API ayrıca gerekmez.', 'Kaya Dev blokları kırar. İstemezsen sohbete "yıkımı kapat" yaz.']
  },
  {
    id: 'kabus-goruyorum',
    ad: 'Kabus Görüyorum',
    kisa: 'Her uyku 3 dakikalık bir kâbus. Beş gece, dört yaratık, tek suçlu.',
    uzun: 'Minecraft ama kâbus görüyorum. Yatağa her yattığında 3 dakikalık bir kâbusa düşersin. Her gece başka bir yaratık, başka bir dünya ve gömülü bir sır. Beşinci gecede asıl suçlunun kim olduğunu öğrenirsin.',
    tur: 'Korku',
    renk: '#3a0a0e',
    simge: 'canavar',
    resim: 'kabus-goruyorum.jpg', // kapak resmi (16:9)
    minecraft: '26.3', // Minecraft'ın sürümü
    surum: '1.0.0',    // modun kendi güncelleme numarası
    yukleyici: 'Fabric',
    boyut: '7,5 MB',
    tarih: '2026-12-26',
    dosya: 'ErtoLive-Kabus-Goruyorum-Minecraft-26.3.jar',
    demo: false,
    ozellikler: [
      ['Kök', '1. gece, karanlık orman. Ona baktığın sürece kıpırdamaz.'],
      ['Çürük', '2. gece, mezarlık. Gözünü her kırptığında biraz daha yaklaşır.'],
      ['Yankı', '3. gece, derin tüneller. Seni göremez ama duyar. Eğilerek yürü.'],
      ['Paslı', '4. gece, eski maden. Çığlık attığında hemen kenara kaç.'],
      ['Beşinci Yatak', 'Son gece. Dört mumu söndür, beşinciyi bekle. Kâbusu gören sen değilsin.'],
      ['Hikâye ve sesler', 'Her gecenin kendi hikâyesi, kanlı sayfaları, çığlıkları ve korku sesleri var.']
    ],
    ornekler: [
      ['1. gece', 'Kök'], ['2. gece', 'Çürük'], ['3. gece', 'Yankı'], ['4. gece', 'Paslı'], ['Son gece', 'Beşinci Yatak']
    ],
    notlar: ['+18 korku. Ani korkutmalar, kan ve sert sahneler içerir.', 'Başlamak için bir yatakta uyu. Her kâbus 3 dakika sürer.', 'Tek oyunculu dünyalar için yapıldı.', 'Fabric API ayrıca gerekmez.']
  }
];
