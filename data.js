// ─────────────────────────────────────────────────────────────
//  KİŞİSEL BİLGİLER  —  buradan düzenle
// ─────────────────────────────────────────────────────────────
window.PROFILE = {
  name: "Batuhan Çelikkaya",
  handle: "devbatu",
  role: "Full-Stack Developer",
  // Hero altındaki dönen başlıklar
  roles: ["Full-Stack Developer", "Laravel & React Uzmanı", "AI Uygulama Geliştirici", "SaaS Mimarı"],
  tagline:
    "Kurumsal ölçekte web platformları, yapay zekâ destekli SaaS ürünleri ve modern arayüzler tasarlayıp geliştiriyorum. Fikirden production'a kadar tüm süreci uçtan uca kurgularım.",
  location: "Türkiye",
  email: "defendtome35@gmail.com",
  photo: "myface.png", // Portre fotoğrafın
  socials: [
    { label: "GitHub", url: "https://github.com/devbatu", icon: "github" },
    { label: "E-posta", url: "mailto:defendtome35@gmail.com", icon: "mail" },
  ],
  // Öne çıkan yetenekler
  stack: [
    "Laravel", "PHP", "React", "TypeScript", "Angular",
    "FastAPI", "Python", "PostgreSQL", "Redis", "TailwindCSS",
    "Docker", "AWS", "Livewire", "Node.js",
  ],
};

// ─────────────────────────────────────────────────────────────
//  PROJELER  —  yeni proje eklemek için bir obje kopyala
//  featured: true  → üstte büyük kart olarak öne çıkar
//  repo / demo alanları opsiyoneldir (varsa buton çıkar)
// ─────────────────────────────────────────────────────────────
window.PROJECTS = [
  {
    title: "Ephesus — Enterprise Platform",
    slug: "epheusapp",
    category: "SaaS / ERP",
    featured: true,
    year: "2025",
    summary:
      "5 fiziksel şubeli bir Akdeniz gıda şirketi için production seviyesinde, çok şubeli ERP + E-Ticaret + B2B platformu. Sipariş, stok, muhasebe ve online satışı tek çatı altında toplar.",
    tags: ["Laravel 12", "React 19", "TypeScript", "PostgreSQL", "Redis", "Docker"],
    highlights: ["Çok şubeli ERP", "B2B + B2C", "Meilisearch arama", "Rol bazlı yetki"],
    accent: "#f59e0b",
  },
  {
    title: "Sosyalhane",
    slug: "sosyalhane",
    category: "AI SaaS",
    featured: true,
    year: "2025",
    summary:
      "AI destekli, çok kiracılı (multi-tenant) sosyal medya otomasyon SaaS platformu. Kullanıcılar hesaplarını bağlar; yapay zekâ ile içerik, görsel ve video üretip çoklu platformda zamanlayarak otomatik yayınlar.",
    tags: ["Laravel 12", "Angular 20", "PostgreSQL", "FFmpeg", "OpenAI", "Stripe"],
    highlights: ["Multi-tenant", "7 farklı AI sağlayıcı", "Otomatik yayınlama", "Video işleme"],
    accent: "#8b5cf6",
  },
  {
    title: "VoiceSong",
    slug: "voicesong",
    category: "AI Studio",
    featured: true,
    year: "2025",
    summary:
      "Yapay zekâ destekli ses ve müzik stüdyosu. Metinden müzik üretimi, ses klonlama (RVC), stem ayrıştırma (Demucs) ve 5 kanallı profesyonel mixer'ı tek platformda birleştirir.",
    tags: ["FastAPI", "Python", "PyTorch", "React", "TypeScript", "Demucs"],
    highlights: ["Text-to-Music", "Ses klonlama", "Stem ayırma", "5 track mixer"],
    accent: "#ec4899",
  },
  {
    title: "KriptoRich",
    slug: "kriptorich",
    category: "FinTech",
    featured: true,
    year: "2025",
    summary:
      "Gerçek zamanlı fiyat takibi, teknik analiz ve sentiment analizi yapan kripto paper-trading simülatörü. Manuel işlem yanında RSI/MACD tabanlı otomatik trading botu içerir.",
    tags: ["React", "WebSocket", "TradingView", "Node.js"],
    highlights: ["Canlı fiyatlar", "Trading bot", "RSI / MACD", "Fear & Greed Index"],
    accent: "#22c55e",
  },
  {
    title: "Kitap Tiryakisi",
    slug: "kitap-tiryakisi",
    category: "Web Uygulaması",
    year: "2024",
    summary:
      "Kitapseverler için okuma listesi, inceleme ve keşif platformu. Laravel tabanlı, kullanıcı hesapları ve içerik yönetimi ile tam kapsamlı bir web uygulaması.",
    tags: ["Laravel", "PHP", "MySQL", "Blade"],
    highlights: ["Kullanıcı sistemi", "İnceleme & puanlama"],
    accent: "#3b82f6",
  },
  {
    title: "Housing4U",
    slug: "housing4u",
    category: "Web Uygulaması",
    year: "2024",
    summary:
      "Emlak ve konut ilanları platformu. İlan yayınlama, filtreleme ve arama özellikleriyle kiralık/satılık gayrimenkulleri buluşturan Laravel tabanlı bir sistem.",
    tags: ["Laravel", "PHP", "MySQL"],
    highlights: ["İlan yönetimi", "Gelişmiş filtre"],
    accent: "#06b6d4",
  },
  {
    title: "Procotton",
    slug: "procotton",
    category: "E-Ticaret",
    year: "2024",
    summary:
      "Pamuk ve tekstil ürünleri için modern e-ticaret sitesi. Livewire ve Alpine.js ile sayfa yenilenmeden çalışan hızlı, dinamik bir alışveriş deneyimi.",
    tags: ["Laravel", "Livewire", "Alpine.js", "TailwindCSS"],
    highlights: ["SPA hissi", "Sepet & ödeme"],
    accent: "#14b8a6",
  },
  {
    title: "Batucommerce",
    slug: "batucommerce",
    category: "E-Ticaret",
    year: "2024",
    summary:
      "Sıfırdan geliştirilmiş Laravel e-ticaret altyapısı. Ürün kataloğu, sepet, sipariş yönetimi ve yönetici paneli ile eksiksiz bir online mağaza.",
    tags: ["Laravel", "PHP", "MySQL"],
    highlights: ["Admin panel", "Sipariş yönetimi"],
    accent: "#ef4444",
  },
  {
    title: "Temizlik Hizmetleri",
    slug: "celaning",
    category: "Kurumsal Web",
    year: "2024",
    summary:
      "Temizlik firması için kurumsal tanıtım ve online randevu sitesi. Hizmet vitrini, iletişim ve rezervasyon akışını içeren Laravel projesi.",
    tags: ["Laravel", "PHP", "Blade"],
    highlights: ["Online randevu", "Hizmet vitrini"],
    accent: "#0ea5e9",
  },
  {
    title: "Finance Growth Landing",
    slug: "finance-growth",
    category: "Landing Page",
    year: "2024",
    summary:
      "Finansal okuryazarlık ve kişisel gelişim odaklı, dönüşüm hedefli modern landing page. Temiz tipografi ve etkileyici bölüm geçişleriyle tasarlandı.",
    tags: ["HTML", "CSS", "JavaScript"],
    highlights: ["Responsive", "Modern UI"],
    accent: "#a855f7",
  },
  {
    title: "BookingPro",
    slug: "bookingpro",
    category: "Landing Page",
    year: "2024",
    summary:
      "Rezervasyon odaklı işletmeler için PWA destekli tanıtım ve booking arayüzü. Saf HTML/CSS/JS ile hızlı ve mobil öncelikli olarak geliştirildi.",
    tags: ["HTML", "CSS", "JavaScript", "PWA"],
    highlights: ["PWA", "Mobil öncelikli"],
    accent: "#f97316",
  },
];
