// ─────────────────────────────────────────────────────────────
//  KİŞİSEL BİLGİLER  —  buradan düzenle
// ─────────────────────────────────────────────────────────────
window.PROFILE = {
  name: "Batuhan Çelikkaya",
  handle: "Devbatu",
  role: "Web Developer / Laravel",
  // Hero altındaki dönen başlıklar
  roles: ["Full-Stack Developer", "Laravel Developer", "AI Uygulama Geliştirici", "E-Ticaret Uzmanı"],
  tagline:
    "Ölçeklenebilir, yüksek performanslı web uygulamaları geliştiren, sonuç odaklı bir Laravel geliştiricisiyim. Laravel MVC, RESTful API'ler ve veritabanı optimizasyonunda güçlüyüm; fikirden production'a kadar temiz, sürdürülebilir kod üretirim.",
  location: "Türkiye",
  email: "batuhan.celikkaya@hotmail.com",
  phone: "+90 507 863 05 88",
  cv: "assets/cv.pdf", // CV dosyanı buraya koy: Portfoy/assets/cv.pdf
  photo: "myface.png",
  socials: [
    { label: "GitHub", url: "https://github.com/Devbatu", icon: "github" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/batuhan-çelikkaya-3846b9176", icon: "linkedin" },
    { label: "E-posta", url: "mailto:batuhan.celikkaya@hotmail.com", icon: "mail" },
  ],
  // Öne çıkan yetenekler (CV'den)
  stack: [
    "Laravel", "PHP", "React.js", "Redux", "JavaScript", "TypeScript",
    "Java", ".NET", "Python", "FastAPI", "MySQL", "PostgreSQL",
    "REST API", "OOP", "SOLID", "Docker", "Kubernetes", "GitHub Actions",
    "TailwindCSS", "Bootstrap", "Livewire", "Git",
  ],
};

// ─────────────────────────────────────────────────────────────
//  DENEYİM (CV)
// ─────────────────────────────────────────────────────────────
window.EXPERIENCE = [
  {
    role: "Fullstack Developer",
    company: "Batunet Technology",
    points: [
      "Laravel ve modern web teknolojileriyle web uygulamaları geliştirme.",
      "RESTful API'ler ve ilişkisel veritabanlarıyla çalışma.",
      "Özellik geliştirme, hata düzeltme ve performans iyileştirmeleri.",
      "Temiz kod prensipleri ve agile geliştirme pratikleri.",
    ],
  },
  {
    role: "Fullstack Developer",
    company: "Globaltex Fine Linens",
    points: [
      "İç sistemler ve e-ticaret için Laravel tabanlı uygulamalar geliştirme ve bakımı.",
      "Backend iş mantığı, veritabanı sorguları ve API entegrasyonları.",
      "Optimizasyon ve hata ayıklama ile uygulama performansını iyileştirme.",
      "İş odaklı çözümler için birimler arası ekiplerle çalışma.",
    ],
  },
  {
    role: "E-Commerce & Fullstack Developer",
    company: "TRK Textile",
    points: [
      "E-ticaret platformunun yeniden tasarımı ve optimizasyonuna katkı.",
      "Kullanıcı deneyimi ve site performansını iyileştirme.",
      "Laravel best-practice'lerine göre legacy kod refactor'ü.",
      "Gelişmiş arama filtreleri ve kullanıcı yorum sistemi gibi özel özellikler.",
    ],
  },
  {
    role: "Backend Developer (Intern)",
    company: "Polo Plus Makina Ar-Ge",
    points: [
      "Ödeme sistemleri dahil üçüncü parti API entegrasyonları.",
      "Sayfa yükleme hızı ve SEO için veritabanı sorgu optimizasyonu.",
      "Laravel ile özel bir CMS geliştirilmesine katkı.",
      "İçerik ve geliştirme ekipleriyle sürekli iyileştirme.",
    ],
  },
];

// ─────────────────────────────────────────────────────────────
//  EĞİTİM & DİLLER (CV)
// ─────────────────────────────────────────────────────────────
window.EDUCATION = [
  { school: "Akdeniz Üniversitesi", field: "Bilgisayar Programcılığı", years: "2019 – 2021" },
  { school: "Mehmet Akif Ersoy Üniversitesi", field: "Yönetim Bilişim Sistemleri (MIS)", years: "2021 – 2025" },
];
window.LANGUAGES = [
  { name: "Türkçe", level: "Ana dil", pct: 100 },
  { name: "İngilizce", level: "B2", pct: 75 },
];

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
    link: "voicesong-pitch.html",
    linkLabel: "Pitch Sunumu",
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
