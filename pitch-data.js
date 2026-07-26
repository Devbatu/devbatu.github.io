// ─────────────────────────────────────────────────────────────
//  PITCH İÇERİKLERİ (yatırımcı sunumu seviyesi)
//  pitch.html?p=<slug> ile açılır. Fiyat/pazar rakamları TEMSİLİDİR.
//  Slaytlar: Kapak · Problem · Çözüm · Nasıl Çalışır · Özellikler ·
//            Teknoloji · Pazar · İş Modeli/Fiyat · Rekabet · Yol Haritası ·
//            Metrikler · Kapanış
// ─────────────────────────────────────────────────────────────
window.PITCHES = {
  epheusapp: {
    name: "Ephesus", icon: "🏛️", category: "Kurumsal SaaS · ERP + E-Ticaret + B2B",
    accent: "#f59e0b", accent2: "#ef4444",
    tagline: "Çok şubeli bir Akdeniz gıda şirketini tek dijital çatı altında yöneten kurumsal platform.",
    painPoints: [
      { t: "Dağınık sistemler", d: "Sipariş, stok, muhasebe ve online satış ayrı araçlarda; veri kopuk." },
      { t: "Şubeler arası kör nokta", d: "5 şube birbirinden habersiz; merkezi görünürlük yok." },
      { t: "Yavaş raporlama", d: "Karar almak için gereken veriler saatler sonra, elle derleniyor." },
      { t: "B2B ↔ B2C kopukluğu", d: "Toptan ve perakende süreçleri ayrı, tekrar eden iş yükü." },
    ],
    solutionPoints: [
      { t: "Tek platform", d: "ERP + E-Ticaret + B2B tek sistemde; tüm operasyon bir arada." },
      { t: "Gerçek zamanlı senkron", d: "Şubeler ve stok anlık güncel, merkezi kontrol." },
      { t: "Rol bazlı güvenlik", d: "Her kullanıcı yalnızca yetkili olduğu veriye erişir." },
      { t: "Uluslararası hazır", d: "Çoklu para birimi ve büyümeye ölçeklenebilir mimari." },
    ],
    steps: [
      { n: "1", t: "Entegre Et", d: "Şubeler, ürünler ve stok tek sisteme aktarılır." },
      { n: "2", t: "Yönet", d: "Sipariş, muhasebe ve satış tek panelden yürütülür." },
      { n: "3", t: "Büyü", d: "Canlı raporlarla karar al, yeni şube/pazara ölçekle." },
    ],
    features: [
      { i: "🏢", t: "Çok Şubeli ERP", d: "Merkezi stok, sipariş ve muhasebe yönetimi." },
      { i: "🛒", t: "B2B + B2C", d: "Toptan ve perakende tek altyapıda." },
      { i: "🔎", t: "Meilisearch", d: "Şimşek hızında, hataya toleranslı arama." },
      { i: "🔐", t: "Rol Bazlı Yetki", d: "Spatie Permission ile kademeli erişim." },
      { i: "⚙️", t: "Kuyruk & Cache", d: "Redis + Horizon ile hızlı arayüz." },
      { i: "📊", t: "Canlı Raporlama", d: "Şube/ürün bazında anlık performans." },
    ],
    techLayers: [
      { l: "Backend", t: "Laravel 12 · PHP 8.4 · Sanctum" },
      { l: "Frontend", t: "React 19 · TypeScript · TailwindCSS" },
      { l: "Veri", t: "PostgreSQL 16 · Redis 7 · Meilisearch" },
      { l: "Altyapı", t: "Docker · AWS S3 · Horizon" },
    ],
    market: {
      stats: [{ v: "$6.3T", l: "Global ERP + e-ticaret pazarı" }, { v: "%14", l: "Yıllık büyüme (CAGR)" }, { v: "KOBİ→Kurumsal", l: "Hedef segment" }],
      note: "Çok şubeli perakende ve gıda dağıtımı yapan işletmeler, entegre ve uygun maliyetli bir ERP+e-ticaret çözümüne aç.",
    },
    pricing: [
      { name: "Başlangıç", price: "₺4.900", per: "/ay", items: ["1 şube", "Temel ERP", "E-ticaret", "E-posta destek"] },
      { name: "Büyüme", price: "₺12.900", per: "/ay", popular: true, items: ["5 şubeye kadar", "B2B + B2C", "Gelişmiş raporlar", "Öncelikli destek"] },
      { name: "Kurumsal", price: "Özel", per: "", items: ["Sınırsız şube", "Özel entegrasyonlar", "SLA & yerinde kurulum", "Özel geliştirme"] },
    ],
    compare: {
      cols: ["Ephesus", "Manuel/Excel", "Hazır ERP"],
      rows: [
        { f: "Çok şubeli senkron", v: [true, false, "partial"] },
        { f: "Entegre e-ticaret", v: [true, false, "partial"] },
        { f: "B2B + B2C tek yerde", v: [true, false, false] },
        { f: "Özelleştirilebilir", v: [true, "partial", false] },
        { f: "Uygun maliyet", v: [true, true, false] },
      ],
    },
    roadmap: [
      { p: "Faz 1", t: "Çekirdek ERP", d: "Stok, sipariş, muhasebe, çok şube." },
      { p: "Faz 2", t: "E-Ticaret & B2B", d: "Online mağaza ve toptan portalı." },
      { p: "Faz 3", t: "Zekâ", d: "Talep tahmini ve otomatik sipariş önerileri." },
    ],
    metrics: [{ v: "5", l: "Fiziksel şube" }, { v: "12+", l: "Modül" }, { v: "%100", l: "Merkezi görünürlük" }],
    ask: "Kurumsal ölçekte, production'a hazır bir platform. Pilot veya iş birliği için görüşelim.",
  },

  sosyalhane: {
    name: "Sosyalhane", icon: "📡", category: "AI SaaS · Sosyal Medya Otomasyonu",
    accent: "#8b5cf6", accent2: "#ec4899",
    tagline: "Yapay zekânın içerik ürettiği, zamanladığı ve çoklu platformda otomatik yayınladığı multi-tenant SaaS.",
    painPoints: [
      { t: "Zaman kaybı", d: "İçerik + görsel + video üretmek saatler alıyor." },
      { t: "Dağınık araçlar", d: "Her platform ve her adım için ayrı uygulama." },
      { t: "Ölçeklenemiyor", d: "Ajanslar çok sayıda hesabı elle yönetemiyor." },
      { t: "Tutarsız yayın", d: "Düzensiz paylaşım, düşük etkileşim." },
    ],
    solutionPoints: [
      { t: "AI içerik motoru", d: "Metin, görsel ve video tek tıkla üretilir." },
      { t: "Multi-tenant", d: "Ajanslar tüm müşterilerini tek panelden yönetir." },
      { t: "Otomatik yayın", d: "Zamanla, sıraya koy, platformlara otomatik gönder." },
      { t: "Sağlayıcı seçimi", d: "Kullanıcı hangi AI modelini kullanacağına karar verir." },
    ],
    steps: [
      { n: "1", t: "Bağla", d: "Sosyal hesapları ve tercih edilen AI'ı bağla." },
      { n: "2", t: "Üret", d: "AI ile içerik, görsel ve videoyu oluştur." },
      { n: "3", t: "Yayınla", d: "Zamanla ve çoklu platformda otomatik paylaş." },
    ],
    features: [
      { i: "🏬", t: "Multi-Tenant", d: "İzole veri ve markayla çok kiracılı yapı." },
      { i: "🤖", t: "7 AI Sağlayıcı", d: "OpenAI, Claude, Gemini, DeepSeek, Mistral, Grok, OpenRouter." },
      { i: "🎬", t: "Video Üretimi", d: "FFmpeg ile otomatik video işleme." },
      { i: "🗓️", t: "Zamanlama", d: "Planlı, otomatik çoklu-platform yayını." },
      { i: "🔑", t: "Güvenli Giriş", d: "Sanctum, JWT, OAuth ve 2FA." },
      { i: "💳", t: "Abonelik", d: "Stripe/PayPal ile plan bazlı ücretlendirme." },
    ],
    techLayers: [
      { l: "Backend", t: "Laravel 12 · PHP 8.4 · Modüler DDD" },
      { l: "Frontend", t: "Angular 20 · TypeScript" },
      { l: "AI & Medya", t: "7 sağlayıcı · FFmpeg" },
      { l: "Altyapı", t: "PostgreSQL · Redis · Docker · AWS" },
    ],
    market: {
      stats: [{ v: "$25B+", l: "Sosyal medya yönetim yazılımı" }, { v: "%23", l: "Yıllık büyüme (CAGR)" }, { v: "200M+", l: "Küçük işletme & creator" }],
      note: "İçerik üretimi patladı ama zaman kısıtlı. AI destekli otomasyon, ajanslar ve markalar için zorunluluk haline geliyor.",
    },
    pricing: [
      { name: "Creator", price: "$19", per: "/ay", items: ["3 hesap", "100 AI içerik", "Zamanlama", "Temel analiz"] },
      { name: "Pro", price: "$49", per: "/ay", popular: true, items: ["10 hesap", "Sınırsız içerik", "Video üretimi", "Tüm AI sağlayıcılar"] },
      { name: "Ajans", price: "$149", per: "/ay", items: ["Multi-tenant", "Sınırsız müşteri", "Ekip & rol yönetimi", "White-label"] },
    ],
    compare: {
      cols: ["Sosyalhane", "Tekil araçlar", "Klasik planlayıcı"],
      rows: [
        { f: "AI içerik + görsel", v: [true, "partial", false] },
        { f: "AI video", v: [true, false, false] },
        { f: "Multi-tenant / ajans", v: [true, false, "partial"] },
        { f: "Sağlayıcı seçimi", v: [true, false, false] },
        { f: "Otomatik yayın", v: [true, "partial", true] },
      ],
    },
    roadmap: [
      { p: "Faz 1", t: "Çekirdek", d: "AI içerik, zamanlama, multi-tenant." },
      { p: "Faz 2", t: "Video & Analitik", d: "Otomatik video ve performans paneli." },
      { p: "Faz 3", t: "Otonom", d: "Kampanya öneren, kendi kendini optimize eden AI." },
    ],
    metrics: [{ v: "7", l: "AI sağlayıcı" }, { v: "12", l: "Modül" }, { v: "∞", l: "Kiracı" }],
    ask: "Creator economy'nin büyüyen otomasyon ihtiyacına hazır bir SaaS. Beta/yatırım için konuşalım.",
  },

  voicesong: {
    name: "VoiceSong", icon: "🎵", category: "AI Studio · Ses & Müzik",
    accent: "#ec4899", accent2: "#8b5cf6",
    tagline: "Metinden müzik, ses klonlama ve stem ayrıştırmayı tek platformda birleştiren yapay zekâ stüdyosu.",
    painPoints: [
      { t: "Karmaşık araçlar", d: "Müzik üretimi ve ses işleme teknik bilgi ister." },
      { t: "Dağınık iş akışı", d: "Üretim, dönüştürme ve miks ayrı programlarda." },
      { t: "Yüksek maliyet", d: "Profesyonel stüdyo ve yazılımlar pahalı." },
      { t: "Erişilemezlik", d: "Sıradan kullanıcı için giriş bariyeri yüksek." },
    ],
    solutionPoints: [
      { t: "Hepsi bir arada", d: "Üretim, klonlama, ayırma ve miks tek arayüzde." },
      { t: "Metinden müzik", d: "AudioCraft/MusicGen ile tarifle enstrümantal üret." },
      { t: "Ses klonlama", d: "RVC ile kendi sesinle veya modellerle şarkı." },
      { t: "Profesyonel miks", d: "5 kanallı mikser, efektler, AI mix asistanı." },
    ],
    steps: [
      { n: "1", t: "Üret / Yükle", d: "Metinden üret ya da ses dosyanı yükle." },
      { n: "2", t: "Dönüştür", d: "Klonla, stem'lere ayır, düzenle." },
      { n: "3", t: "Mikle & Dışa Aktar", d: "5 kanalda harmanla ve indir." },
    ],
    features: [
      { i: "🎹", t: "Text-to-Music", d: "MusicGen ile metinden enstrümantal." },
      { i: "🎤", t: "Ses Klonlama", d: "RVC tabanlı ses dönüştürme." },
      { i: "🎚️", t: "Stem Ayırma", d: "Demucs ile vokal/davul/bas ayrıştırma." },
      { i: "🎛️", t: "5 Track Mixer", d: "VU meter, fader, pan, 8 efekt." },
      { i: "🤖", t: "AI Mix Asistanı", d: "Otomatik miks önerileri." },
      { i: "📤", t: "Kolay Yükleme", d: "Drag & drop dosya yönetimi." },
    ],
    techLayers: [
      { l: "Backend", t: "FastAPI · Python · PyTorch" },
      { l: "AI Modelleri", t: "AudioCraft · RVC · Demucs" },
      { l: "Frontend", t: "React · TypeScript · Vite" },
      { l: "Altyapı", t: "Docker · GPU sunucu" },
    ],
    market: {
      stats: [{ v: "$65B", l: "Global müzik & ses pazarı" }, { v: "$4B+", l: "AI müzik (2030 tahmini)" }, { v: "50M+", l: "İçerik üreticisi" }],
      note: "AI müzik üretimi hızla büyüyor; içerik üreticileri telifsiz, hızlı ve kişisel ses/müzik çözümlerine yöneliyor.",
    },
    pricing: [
      { name: "Free", price: "$0", per: "", items: ["Günlük 3 üretim", "Temel miks", "Filigranlı çıktı"] },
      { name: "Creator", price: "$15", per: "/ay", popular: true, items: ["Sınırsız üretim", "Ses klonlama", "HD dışa aktarma", "Tüm efektler"] },
      { name: "Pro", price: "$39", per: "/ay", items: ["Öncelikli GPU", "Ticari lisans", "API erişimi", "Toplu işleme"] },
    ],
    compare: {
      cols: ["VoiceSong", "Tekil AI araç", "Klasik DAW"],
      rows: [
        { f: "Text-to-Music", v: [true, "partial", false] },
        { f: "Ses klonlama", v: [true, "partial", false] },
        { f: "Stem ayırma", v: [true, false, "partial"] },
        { f: "Entegre mikser", v: [true, false, true] },
        { f: "Kolay kullanım", v: [true, "partial", false] },
      ],
    },
    roadmap: [
      { p: "Faz 1", t: "Stüdyo", d: "Üretim, klonlama, ayırma, mikser." },
      { p: "Faz 2", t: "İşbirliği", d: "Bulut projeler ve paylaşım." },
      { p: "Faz 3", t: "Mobil & API", d: "Uygulama ve geliştirici API'si." },
    ],
    metrics: [{ v: "7", l: "Araç" }, { v: "8", l: "Efekt" }, { v: "5", l: "Mikser kanalı" }],
    ask: "AI müzik dalgasında konumlanmış, uçtan uca bir stüdyo. Demo ve ortaklık için görüşelim.",
  },

  kriptorich: {
    name: "KriptoRich", icon: "📈", category: "FinTech · Paper Trading",
    accent: "#22c55e", accent2: "#06b6d4",
    tagline: "Gerçek para riski olmadan; canlı fiyat, teknik analiz ve otomatik botla kripto trading simülatörü.",
    painPoints: [
      { t: "Riskli öğrenme", d: "Yeni yatırımcılar gerçek parayla kaybediyor." },
      { t: "Güvenli alan yok", d: "Strateji ve bot denemek için ortam eksik." },
      { t: "Karmaşık analiz", d: "Teknik göstergeler yeni başlayana zor geliyor." },
      { t: "Duygusal kararlar", d: "Piyasa psikolojisi hataya yol açıyor." },
    ],
    solutionPoints: [
      { t: "Risksiz simülasyon", d: "10.000 USDT sanal bakiyeyle güvenli deneme." },
      { t: "Canlı piyasa", d: "WebSocket ile gerçek zamanlı fiyat ve grafikler." },
      { t: "Otomatik bot", d: "RSI/MACD tabanlı al/sat kararları." },
      { t: "Sentiment", d: "Fear & Greed + trend verisiyle duygu analizi." },
    ],
    steps: [
      { n: "1", t: "Başla", d: "Sanal bakiyeyle hesabını aç." },
      { n: "2", t: "İşlem Yap", d: "Manuel veya botla al/sat dene." },
      { n: "3", t: "Öğren", d: "P&L ve analizlerle stratejini geliştir." },
    ],
    features: [
      { i: "📊", t: "Canlı Grafikler", d: "Gerçek zamanlı mum grafikleri." },
      { i: "🤖", t: "Trading Bot", d: "RSI, MACD, hareketli ortalama." },
      { i: "😱", t: "Sentiment", d: "Fear & Greed Index + trendler." },
      { i: "🎯", t: "Risk Yönetimi", d: "Stop-Loss / Take-Profit." },
      { i: "💰", t: "Sanal Bakiye", d: "10.000 USDT risksiz." },
      { i: "📱", t: "Responsive", d: "Masaüstü ve mobil uyumlu." },
    ],
    techLayers: [
      { l: "Frontend", t: "React · TradingView · Charts" },
      { l: "Gerçek Zamanlı", t: "WebSocket · REST API" },
      { l: "Bot", t: "RSI · MACD · MA mantığı" },
      { l: "Veri", t: "CoinGecko · Fear & Greed" },
    ],
    market: {
      stats: [{ v: "580M", l: "Global kripto kullanıcısı" }, { v: "$2.5T+", l: "Piyasa değeri" }, { v: "%80", l: "Eğitim ihtiyacı olan yeni kullanıcı" }],
      note: "Kripto kitleselleşiyor; kullanıcılar risksiz öğrenme ve strateji testi için simülasyon araçlarına ihtiyaç duyuyor.",
    },
    pricing: [
      { name: "Free", price: "$0", per: "", items: ["Sanal trading", "Temel göstergeler", "5 coin"] },
      { name: "Trader", price: "$9", per: "/ay", popular: true, items: ["Tüm coinler", "Bot & backtest", "Gelişmiş göstergeler", "Sentiment"] },
      { name: "Elite", price: "$29", per: "/ay", items: ["Çoklu bot", "Özel stratejiler", "Öncelikli veri", "API"] },
    ],
    compare: {
      cols: ["KriptoRich", "Gerçek borsa", "Basit takip"],
      rows: [
        { f: "Risksiz deneme", v: [true, false, "partial"] },
        { f: "Otomatik bot", v: [true, "partial", false] },
        { f: "Sentiment analiz", v: [true, false, false] },
        { f: "Eğitim odaklı", v: [true, false, "partial"] },
        { f: "Ücretsiz başlangıç", v: [true, "partial", true] },
      ],
    },
    roadmap: [
      { p: "Faz 1", t: "Simülatör", d: "Canlı fiyat, manuel + bot trading." },
      { p: "Faz 2", t: "Backtest", d: "Geçmiş veride strateji testi." },
      { p: "Faz 3", t: "Sosyal", d: "Strateji paylaşımı ve sıralama." },
    ],
    metrics: [{ v: "15+", l: "Coin" }, { v: "RSI·MACD", l: "Gösterge" }, { v: "10K", l: "USDT sanal" }],
    ask: "Kripto eğitimi ve strateji testinde güvenli bir giriş noktası. İş birliği için görüşelim.",
  },

  "kitap-tiryakisi": {
    name: "Kitap Tiryakisi", icon: "📚", category: "Web Uygulaması · Topluluk",
    accent: "#3b82f6", accent2: "#6366f1",
    tagline: "Kitapseverler için okuma listesi, inceleme ve keşif platformu.",
    painPoints: [
      { t: "Dağınık takip", d: "Okunanlar farklı yerlerde, düzensiz." },
      { t: "Güvensiz yorumlar", d: "Kaliteli, tarafsız inceleme bulmak zor." },
      { t: "Keşif eksik", d: "Yeni ve ilgili kitap önerisi yetersiz." },
    ],
    solutionPoints: [
      { t: "Kişisel kütüphane", d: "Okuma listeleri ve ilerleme takibi." },
      { t: "Topluluk incelemeleri", d: "Puan ve yorumlarla güvenilir rehber." },
      { t: "Akıllı keşif", d: "Kategori ve popülerliğe göre öneriler." },
    ],
    steps: [
      { n: "1", t: "Kaydol", d: "Profilini ve listelerini oluştur." },
      { n: "2", t: "Ekle & Puanla", d: "Kitap ekle, incele, derecelendir." },
      { n: "3", t: "Keşfet", d: "Toplulukla yeni kitaplar bul." },
    ],
    features: [
      { i: "👤", t: "Kullanıcı Sistemi", d: "Kayıt, profil, kişisel listeler." },
      { i: "⭐", t: "İnceleme & Puan", d: "Yorum ve derecelendirme." },
      { i: "🔍", t: "Keşif", d: "Kategori bazlı öneriler." },
      { i: "🛠️", t: "İçerik Yönetimi", d: "Yönetici paneli." },
    ],
    techLayers: [
      { l: "Backend", t: "Laravel · PHP" },
      { l: "Frontend", t: "Blade · TailwindCSS" },
      { l: "Veri", t: "MySQL" },
      { l: "Mimari", t: "MVC · Auth" },
    ],
    market: {
      stats: [{ v: "1B+", l: "Aktif okur (global)" }, { v: "$5B", l: "Kitap keşif & sosyal okuma" }, { v: "Gen Z", l: "BookTok etkisiyle büyüyen kitle" }],
      note: "BookTok ile okuma toplulukları büyüyor; keşif ve sosyal etkileşim odaklı platformlara talep artıyor.",
    },
    pricing: [
      { name: "Ücretsiz", price: "₺0", per: "", items: ["Sınırsız liste", "İnceleme & puan", "Keşif"] },
      { name: "Plus", price: "₺39", per: "/ay", popular: true, items: ["Gelişmiş istatistik", "Reklamsız", "Özel rozetler", "Okuma hedefleri"] },
    ],
    compare: {
      cols: ["Kitap Tiryakisi", "Not defteri", "Genel forum"],
      rows: [
        { f: "Okuma takibi", v: [true, "partial", false] },
        { f: "Topluluk incelemesi", v: [true, false, "partial"] },
        { f: "Keşif önerileri", v: [true, false, false] },
        { f: "Tek platform", v: [true, false, "partial"] },
      ],
    },
    roadmap: [
      { p: "Faz 1", t: "Çekirdek", d: "Listeler, incelemeler, keşif." },
      { p: "Faz 2", t: "Sosyal", d: "Takip, tartışma, kulüpler." },
      { p: "Faz 3", t: "Mobil", d: "Uygulama ve barkod ekleme." },
    ],
    metrics: [{ v: "CRUD", l: "İçerik" }, { v: "Auth", l: "Kullanıcı" }, { v: "MVC", l: "Mimari" }],
    ask: "Sosyal okuma trendinde konumlanabilir bir topluluk platformu.",
  },

  housing4u: {
    name: "Housing4U", icon: "🏠", category: "Web Uygulaması · Emlak",
    accent: "#06b6d4", accent2: "#3b82f6",
    tagline: "Kiralık ve satılık gayrimenkulleri buluşturan emlak ilan platformu.",
    painPoints: [
      { t: "Dağınık ilanlar", d: "Arayan kişi çok sayıda siteyi taramak zorunda." },
      { t: "Zayıf filtre", d: "İhtiyaca göre net sonuç bulmak zor." },
      { t: "Güvensizlik", d: "Sahte/eski ilanlar zaman kaybettiriyor." },
    ],
    solutionPoints: [
      { t: "Tek platform", d: "Kiralık ve satılık ilanlar bir arada." },
      { t: "Gelişmiş filtre", d: "Fiyat, konum, oda, türe göre hızlı arama." },
      { t: "Kolay iletişim", d: "İlan sahibiyle doğrudan bağlantı." },
    ],
    steps: [
      { n: "1", t: "İlan Ver / Ara", d: "İlan oluştur ya da filtrele." },
      { n: "2", t: "Eşleş", d: "Kritere uyan gayrimenkulleri bul." },
      { n: "3", t: "İletişime Geç", d: "İlan sahibiyle bağlan." },
    ],
    features: [
      { i: "📝", t: "İlan Yönetimi", d: "Fotoğraf ve detaylı ilanlar." },
      { i: "🎚️", t: "Gelişmiş Filtre", d: "Fiyat, konum, oda, tür." },
      { i: "🗺️", t: "Konum Odaklı", d: "Bölgeye göre listeleme." },
      { i: "📞", t: "İletişim", d: "Doğrudan iletişim akışı." },
    ],
    techLayers: [
      { l: "Backend", t: "Laravel · PHP" },
      { l: "Frontend", t: "Blade · TailwindCSS" },
      { l: "Veri", t: "MySQL" },
      { l: "Mimari", t: "MVC" },
    ],
    market: {
      stats: [{ v: "$4.9T", l: "Global proptech pazarı" }, { v: "%15", l: "Yıllık büyüme" }, { v: "Yerel", l: "Odak: bölgesel emlak" }],
      note: "Emlak arama dijitalleşiyor; kullanıcılar hızlı, filtrelenebilir ve güvenilir platformlara yöneliyor.",
    },
    pricing: [
      { name: "Bireysel", price: "₺0", per: "", items: ["3 aktif ilan", "Temel filtre", "Mesajlaşma"] },
      { name: "Emlakçı", price: "₺299", per: "/ay", popular: true, items: ["Sınırsız ilan", "Öne çıkan ilan", "İstatistik", "Öncelikli listeleme"] },
    ],
    compare: {
      cols: ["Housing4U", "Genel ilan sitesi", "Sosyal medya"],
      rows: [
        { f: "Emlak odaklı filtre", v: [true, "partial", false] },
        { f: "İlan yönetimi", v: [true, true, false] },
        { f: "Doğrudan iletişim", v: [true, "partial", true] },
        { f: "Sade deneyim", v: [true, false, "partial"] },
      ],
    },
    roadmap: [
      { p: "Faz 1", t: "Çekirdek", d: "İlan, filtre, iletişim." },
      { p: "Faz 2", t: "Harita & Doğrulama", d: "Harita görünümü, ilan doğrulama." },
      { p: "Faz 3", t: "Mobil", d: "Uygulama ve bildirimler." },
    ],
    metrics: [{ v: "Filtre", l: "Arama" }, { v: "İlan", l: "Yönetim" }, { v: "MVC", l: "Mimari" }],
    ask: "Bölgesel emlak için sade ve hızlı bir platform.",
  },

  procotton: {
    name: "Procotton", icon: "🧵", category: "E-Ticaret · Tekstil",
    accent: "#14b8a6", accent2: "#22c55e",
    tagline: "Pamuk ve tekstil ürünleri için sayfa yenilenmeden çalışan modern alışveriş deneyimi.",
    painPoints: [
      { t: "Yavaş deneyim", d: "Klasik sitelerde her tıklamada sayfa yenilenir." },
      { t: "Kesintili akış", d: "Sepet ve filtreler akıcı çalışmıyor." },
      { t: "Mobil zayıf", d: "Küçük ekranlarda kötü deneyim." },
    ],
    solutionPoints: [
      { t: "SPA hissi", d: "Livewire ile sayfa yenilenmeden etkileşim." },
      { t: "Akıcı sepet", d: "Anlık sepet ve ödeme akışı." },
      { t: "Responsive", d: "TailwindCSS ile mobil öncelikli tasarım." },
    ],
    steps: [
      { n: "1", t: "Keşfet", d: "Ürünleri dinamik olarak filtrele." },
      { n: "2", t: "Sepete Ekle", d: "Sayfa yenilenmeden anlık ekleme." },
      { n: "3", t: "Öde", d: "Hızlı ve akıcı ödeme." },
    ],
    features: [
      { i: "⚡", t: "SPA Hissi", d: "Livewire ile anlık etkileşim." },
      { i: "🛒", t: "Sepet & Ödeme", d: "Akıcı sepet yönetimi." },
      { i: "🔍", t: "Ürün Filtresi", d: "Dinamik listeleme." },
      { i: "📱", t: "Mobil Uyumlu", d: "Responsive tasarım." },
    ],
    techLayers: [
      { l: "Backend", t: "Laravel · PHP" },
      { l: "Reaktif UI", t: "Livewire · Alpine.js" },
      { l: "Stil", t: "TailwindCSS" },
      { l: "Veri", t: "MySQL" },
    ],
    market: {
      stats: [{ v: "$6.3T", l: "Global e-ticaret" }, { v: "$1.2T", l: "Tekstil & giyim online" }, { v: "%70", l: "Mobil alışveriş payı" }],
      note: "Tekstil e-ticaretinde hız ve mobil deneyim, dönüşüm oranını doğrudan etkiliyor.",
    },
    pricing: [
      { name: "Kurulum", price: "₺9.900", per: "tek sefer", items: ["Mağaza kurulumu", "Ürün yükleme", "Ödeme entegrasyonu"] },
      { name: "Bakım", price: "₺990", per: "/ay", popular: true, items: ["Güncelleme", "Destek", "Yedekleme", "Küçük geliştirmeler"] },
    ],
    compare: {
      cols: ["Procotton", "Klasik e-ticaret", "Pazar yeri"],
      rows: [
        { f: "SPA hızında", v: [true, false, "partial"] },
        { f: "Kendi markası", v: [true, true, false] },
        { f: "Komisyon yok", v: [true, true, false] },
        { f: "Özelleştirilebilir", v: [true, "partial", false] },
      ],
    },
    roadmap: [
      { p: "Faz 1", t: "Mağaza", d: "Katalog, sepet, ödeme." },
      { p: "Faz 2", t: "Pazarlama", d: "Kupon, kampanya, SEO." },
      { p: "Faz 3", t: "Ölçek", d: "Çoklu dil ve para birimi." },
    ],
    metrics: [{ v: "SPA", l: "Deneyim" }, { v: "Livewire", l: "Reaktif" }, { v: "Responsive", l: "Tasarım" }],
    ask: "Markanı hızlı, modern bir mağazayla dijitale taşıyalım.",
  },

  batucommerce: {
    name: "Batucommerce", icon: "🛒", category: "E-Ticaret · Full-Stack",
    accent: "#ef4444", accent2: "#f59e0b",
    tagline: "Sıfırdan geliştirilmiş, eksiksiz bir Laravel e-ticaret altyapısı.",
    painPoints: [
      { t: "Esneklik yok", d: "Hazır çözümler özelleştirmeye kapalı." },
      { t: "Gereksiz yük", d: "Kullanılmayan modüller sistemi şişiriyor." },
      { t: "Komisyon/kilit", d: "Platform bağımlılığı ve kesintiler." },
    ],
    solutionPoints: [
      { t: "Tam kontrol", d: "Sıfırdan, ihtiyaca göre inşa edilmiş altyapı." },
      { t: "Eksiksiz akış", d: "Katalog, sepet, sipariş, admin paneli." },
      { t: "Genişletilebilir", d: "Yeni özellikler kolayca eklenir." },
    ],
    steps: [
      { n: "1", t: "Kurulum", d: "Ürün ve kategori yapısını kur." },
      { n: "2", t: "Sat", d: "Sepet ve sipariş akışını çalıştır." },
      { n: "3", t: "Yönet", d: "Admin panelden her şeyi kontrol et." },
    ],
    features: [
      { i: "📦", t: "Ürün Kataloğu", d: "Kategori, varyant, stok." },
      { i: "🛒", t: "Sepet & Sipariş", d: "Uçtan uca sipariş." },
      { i: "🧑‍💼", t: "Admin Panel", d: "Ürün/sipariş/kullanıcı yönetimi." },
      { i: "🔐", t: "Güvenli", d: "Kimlik doğrulama & yetki." },
    ],
    techLayers: [
      { l: "Backend", t: "Laravel · PHP" },
      { l: "Frontend", t: "Blade · TailwindCSS" },
      { l: "Veri", t: "MySQL" },
      { l: "Mimari", t: "MVC · Auth" },
    ],
    market: {
      stats: [{ v: "$6.3T", l: "Global e-ticaret" }, { v: "%20", l: "Perakendenin online payı" }, { v: "KOBİ", l: "Hedef segment" }],
      note: "KOBİ'ler komisyonsuz, tam kontrol edilebilir kendi mağazalarına yöneliyor.",
    },
    pricing: [
      { name: "Kurulum", price: "₺14.900", per: "tek sefer", items: ["Özel mağaza", "Admin panel", "Ödeme entegrasyonu", "Eğitim"] },
      { name: "Bakım", price: "₺1.290", per: "/ay", popular: true, items: ["Destek", "Güncelleme", "Yedekleme", "Geliştirme"] },
    ],
    compare: {
      cols: ["Batucommerce", "Hazır platform", "Pazar yeri"],
      rows: [
        { f: "Tam kontrol", v: [true, "partial", false] },
        { f: "Komisyon yok", v: [true, "partial", false] },
        { f: "Özel özellik", v: [true, false, false] },
        { f: "Kendi verisi", v: [true, "partial", false] },
      ],
    },
    roadmap: [
      { p: "Faz 1", t: "Çekirdek", d: "Katalog, sepet, sipariş, admin." },
      { p: "Faz 2", t: "Büyüme", d: "Kampanya, kupon, analitik." },
      { p: "Faz 3", t: "Ölçek", d: "Çoklu dil, API, entegrasyonlar." },
    ],
    metrics: [{ v: "Sıfırdan", l: "Özel" }, { v: "Admin", l: "Panel" }, { v: "MVC", l: "Mimari" }],
    ask: "Komisyonsuz, tam sana ait bir mağaza altyapısı.",
  },

  celaning: {
    name: "Temizlik Hizmetleri", icon: "🧹", category: "Kurumsal Web · Randevu",
    accent: "#0ea5e9", accent2: "#22d3ee",
    tagline: "Temizlik firması için kurumsal tanıtım ve online randevu sitesi.",
    painPoints: [
      { t: "Telefonla randevu", d: "Süreç elle, yavaş ve hataya açık." },
      { t: "Zayıf tanıtım", d: "Hizmetler dijitalde yeterince görünmüyor." },
      { t: "Kaçan müşteri", d: "Mesai dışı taleplere yanıt verilemiyor." },
    ],
    solutionPoints: [
      { t: "Online randevu", d: "7/24 dakikalar içinde rezervasyon." },
      { t: "Hizmet vitrini", d: "Sunulan hizmetlerin şık tanıtımı." },
      { t: "Kolay iletişim", d: "Form ve iletişim bilgileriyle ulaşım." },
    ],
    steps: [
      { n: "1", t: "Seç", d: "Hizmeti ve zamanı seç." },
      { n: "2", t: "Rezervasyon", d: "Bilgileri gir, randevu al." },
      { n: "3", t: "Onay", d: "Anında onay ve hatırlatma." },
    ],
    features: [
      { i: "🗓️", t: "Online Randevu", d: "Tarih/saat ile rezervasyon." },
      { i: "✨", t: "Hizmet Vitrini", d: "Şık hizmet tanıtımı." },
      { i: "📞", t: "İletişim", d: "Form ve iletişim." },
      { i: "📱", t: "Mobil Uyumlu", d: "Her cihazda sorunsuz." },
    ],
    techLayers: [
      { l: "Backend", t: "Laravel · PHP" },
      { l: "Frontend", t: "Blade · TailwindCSS" },
      { l: "Veri", t: "MySQL" },
      { l: "Mimari", t: "MVC" },
    ],
    market: {
      stats: [{ v: "$400B", l: "Global temizlik hizmetleri" }, { v: "%6", l: "Yıllık büyüme" }, { v: "Yerel", l: "Odak: bölgesel firmalar" }],
      note: "Yerel hizmet firmaları online randevu ve dijital vitrinle daha çok müşteriye ulaşıyor.",
    },
    pricing: [
      { name: "Başlangıç", price: "₺4.900", per: "tek sefer", items: ["Tanıtım sitesi", "Randevu formu", "Mobil uyumlu"] },
      { name: "Pro", price: "₺490", per: "/ay", popular: true, items: ["Online randevu sistemi", "Takvim yönetimi", "SMS/e-posta hatırlatma", "Destek"] },
    ],
    compare: {
      cols: ["Temizlik Sitesi", "Telefon", "Sosyal medya"],
      rows: [
        { f: "7/24 randevu", v: [true, false, false] },
        { f: "Hizmet vitrini", v: [true, false, "partial"] },
        { f: "Otomatik hatırlatma", v: [true, false, false] },
        { f: "Profesyonel imaj", v: [true, "partial", "partial"] },
      ],
    },
    roadmap: [
      { p: "Faz 1", t: "Site & Randevu", d: "Tanıtım ve rezervasyon." },
      { p: "Faz 2", t: "Yönetim", d: "Takvim ve hatırlatmalar." },
      { p: "Faz 3", t: "Büyüme", d: "Online ödeme ve değerlendirme." },
    ],
    metrics: [{ v: "Online", l: "Randevu" }, { v: "Kurumsal", l: "Vitrin" }, { v: "Responsive", l: "Tasarım" }],
    ask: "Yerel işletmeyi dijitalleştiren, randevu odaklı bir çözüm.",
  },

  "finance-growth": {
    name: "Finance Growth", icon: "📊", category: "Landing Page · Finans",
    accent: "#a855f7", accent2: "#ec4899",
    tagline: "Finansal okuryazarlık ve kişisel gelişim odaklı, dönüşüm hedefli landing page.",
    painPoints: [
      { t: "Zayıf ilk izlenim", d: "Etkisiz vitrin, ziyaretçiyi kaçırıyor." },
      { t: "Belirsiz mesaj", d: "Değer önerisi net değil." },
      { t: "Düşük dönüşüm", d: "Ziyaretçi aksiyona geçmiyor." },
    ],
    solutionPoints: [
      { t: "Net mesaj", d: "Güçlü değer önerisi ve tek CTA." },
      { t: "Modern tasarım", d: "Temiz tipografi, etkileyici geçişler." },
      { t: "Hız", d: "Hafif, hızlı yüklenen sayfa." },
    ],
    steps: [
      { n: "1", t: "Yakala", d: "Güçlü başlık ve değer önerisi." },
      { n: "2", t: "İkna Et", d: "Faydalar ve sosyal kanıt." },
      { n: "3", t: "Dönüştür", d: "Net çağrı-aksiyon." },
    ],
    features: [
      { i: "🎯", t: "Dönüşüm Odaklı", d: "Net CTA." },
      { i: "🎨", t: "Modern UI", d: "Temiz tipografi." },
      { i: "📱", t: "Responsive", d: "Tüm ekranlar." },
      { i: "⚡", t: "Hızlı", d: "Hafif yükleme." },
    ],
    techLayers: [
      { l: "Yapı", t: "HTML" },
      { l: "Stil", t: "CSS / SCSS" },
      { l: "Etkileşim", t: "JavaScript" },
      { l: "Odak", t: "Dönüşüm & Performans" },
    ],
    market: {
      stats: [{ v: "$300B", l: "Kişisel gelişim pazarı" }, { v: "%2-5", l: "Tipik landing dönüşümü" }, { v: "x2", l: "İyi tasarımla dönüşüm artışı" }],
      note: "İyi tasarlanmış bir landing page, aynı trafikle dönüşümü kat kat artırabilir.",
    },
    pricing: [
      { name: "Temel", price: "₺3.900", per: "tek sefer", items: ["Tek sayfa", "Responsive", "Temel SEO"] },
      { name: "Pro", price: "₺6.900", per: "tek sefer", popular: true, items: ["Animasyonlar", "A/B varyant", "Analitik", "Form entegrasyonu"] },
    ],
    compare: {
      cols: ["Bu Landing", "Şablon", "Kurumsal site"],
      rows: [
        { f: "Dönüşüm odaklı", v: [true, "partial", false] },
        { f: "Özel tasarım", v: [true, false, "partial"] },
        { f: "Hızlı yükleme", v: [true, "partial", false] },
        { f: "Uygun maliyet", v: [true, true, false] },
      ],
    },
    roadmap: [
      { p: "Faz 1", t: "Tasarım", d: "Landing ve mesaj." },
      { p: "Faz 2", t: "Optimize", d: "A/B testi ve analitik." },
      { p: "Faz 3", t: "Ölçek", d: "Kampanya sayfaları." },
    ],
    metrics: [{ v: "CTA", l: "Dönüşüm" }, { v: "Modern", l: "Tasarım" }, { v: "Hızlı", l: "Performans" }],
    ask: "Ziyaretçiyi müşteriye çeviren ikna edici bir vitrin.",
  },

  bookingpro: {
    name: "BookingPro", icon: "📅", category: "Landing Page · PWA",
    accent: "#f97316", accent2: "#f43f5e",
    tagline: "Rezervasyon odaklı işletmeler için PWA destekli tanıtım ve booking arayüzü.",
    painPoints: [
      { t: "Uygulama maliyeti", d: "Native uygulama pahalı ve yavaş." },
      { t: "Mobil deneyim", d: "Site mobilde uygulama gibi hissettirmiyor." },
      { t: "Zor rezervasyon", d: "Karmaşık adımlar müşteriyi kaçırıyor." },
    ],
    solutionPoints: [
      { t: "PWA", d: "Ana ekrana eklenir, uygulama gibi çalışır." },
      { t: "Mobil öncelikli", d: "Önce mobil düşünülerek tasarlandı." },
      { t: "Basit booking", d: "Hızlı, net rezervasyon adımları." },
    ],
    steps: [
      { n: "1", t: "Aç", d: "Tarayıcıdan aç, ana ekrana ekle." },
      { n: "2", t: "Seç", d: "Hizmet ve zamanı belirle." },
      { n: "3", t: "Rezerve Et", d: "Tek akışta rezervasyonu tamamla." },
    ],
    features: [
      { i: "📲", t: "PWA", d: "Kurulabilir, uygulama benzeri." },
      { i: "📱", t: "Mobil Öncelikli", d: "Mobil için tasarlandı." },
      { i: "📅", t: "Booking Akışı", d: "Hızlı rezervasyon." },
      { i: "⚡", t: "Hafif", d: "Bağımlılıksız, hızlı." },
    ],
    techLayers: [
      { l: "Yapı", t: "HTML" },
      { l: "Stil", t: "CSS" },
      { l: "Etkileşim", t: "JavaScript" },
      { l: "Platform", t: "PWA · Service Worker" },
    ],
    market: {
      stats: [{ v: "$5B", l: "Online rezervasyon yazılımı" }, { v: "%70", l: "Mobil trafik payı" }, { v: "PWA", l: "Native'e uygun maliyetli alternatif" }],
      note: "PWA'lar, native uygulama maliyeti olmadan uygulama benzeri rezervasyon deneyimi sunar.",
    },
    pricing: [
      { name: "Temel", price: "₺4.900", per: "tek sefer", items: ["PWA landing", "Booking formu", "Mobil öncelikli"] },
      { name: "Pro", price: "₺8.900", per: "tek sefer", popular: true, items: ["Takvim entegrasyonu", "Bildirimler", "Analitik", "Özel tasarım"] },
    ],
    compare: {
      cols: ["BookingPro", "Native app", "Klasik site"],
      rows: [
        { f: "Kurulabilir (PWA)", v: [true, true, false] },
        { f: "Düşük maliyet", v: [true, false, true] },
        { f: "Hızlı yükleme", v: [true, "partial", "partial"] },
        { f: "Kolay booking", v: [true, true, "partial"] },
      ],
    },
    roadmap: [
      { p: "Faz 1", t: "PWA & Booking", d: "Landing ve rezervasyon." },
      { p: "Faz 2", t: "Bildirim", d: "Push bildirim ve hatırlatma." },
      { p: "Faz 3", t: "Entegrasyon", d: "Takvim ve ödeme." },
    ],
    metrics: [{ v: "PWA", l: "Kurulabilir" }, { v: "Mobil", l: "Öncelik" }, { v: "Hızlı", l: "Performans" }],
    ask: "Cebe sığan, uygulama gibi hissettiren bir rezervasyon deneyimi.",
  },
};
