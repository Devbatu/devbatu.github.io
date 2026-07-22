// ─────────────────────────────────────────────────────────────
//  DİLE BAĞIMSIZ VERİLER
//  Çevrilebilir metinler (başlık, açıklama, deneyim vb.) i18n.js'te.
// ─────────────────────────────────────────────────────────────
window.PROFILE = {
  name: "Batuhan Çelikkaya",
  handle: "Devbatu",
  email: "batuhan.celikkaya@hotmail.com",
  phone: "+90 507 863 05 88",
  cv: "assets/cv.pdf",
  photo: "myface.png",
  socials: [
    { label: "GitHub", url: "https://github.com/Devbatu" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/batuhan-çelikkaya-3846b9176" },
    { label: "Email", url: "mailto:batuhan.celikkaya@hotmail.com" },
  ],
  stack: [
    "Laravel", "PHP", "React.js", "Redux", "JavaScript", "TypeScript",
    "Java", ".NET", "Python", "FastAPI", "MySQL", "PostgreSQL",
    "REST API", "OOP", "SOLID", "Docker", "Kubernetes", "GitHub Actions",
    "TailwindCSS", "Bootstrap", "Livewire", "Git",
  ],
};

// Proje sırası + dile bağımsız alanlar. Çevrilen metinler i18n.js > projects[slug]
window.PROJECTS = [
  { slug: "epheusapp",       featured: true,  year: "2025", accent: "#f59e0b", tags: ["Laravel 12", "React 19", "TypeScript", "PostgreSQL", "Redis", "Docker"] },
  { slug: "sosyalhane",      featured: true,  year: "2025", accent: "#8b5cf6", tags: ["Laravel 12", "Angular 20", "PostgreSQL", "FFmpeg", "OpenAI", "Stripe"] },
  { slug: "voicesong",       featured: true,  year: "2025", accent: "#ec4899", tags: ["FastAPI", "Python", "PyTorch", "React", "TypeScript", "Demucs"], link: "voicesong-pitch.html" },
  { slug: "kriptorich",      featured: true,  year: "2025", accent: "#22c55e", tags: ["React", "WebSocket", "TradingView", "Node.js"] },
  { slug: "kitap-tiryakisi", featured: false, year: "2024", accent: "#3b82f6", tags: ["Laravel", "PHP", "MySQL", "Blade"] },
  { slug: "housing4u",       featured: false, year: "2024", accent: "#06b6d4", tags: ["Laravel", "PHP", "MySQL"] },
  { slug: "procotton",       featured: false, year: "2024", accent: "#14b8a6", tags: ["Laravel", "Livewire", "Alpine.js", "TailwindCSS"] },
  { slug: "batucommerce",    featured: false, year: "2024", accent: "#ef4444", tags: ["Laravel", "PHP", "MySQL"] },
  { slug: "celaning",        featured: false, year: "2024", accent: "#0ea5e9", tags: ["Laravel", "PHP", "Blade"] },
  { slug: "finance-growth",  featured: false, year: "2024", accent: "#a855f7", tags: ["HTML", "CSS", "JavaScript"] },
  { slug: "bookingpro",      featured: false, year: "2024", accent: "#f97316", tags: ["HTML", "CSS", "JavaScript", "PWA"] },
];

// Yetenek kartı ikonları (metinler i18n.js > caps)
window.CAP_ICONS = ["🏗️", "🎨", "🤖", "🗄️", "⚡", "🛒"];
// Eğitim yılları (okul/bölüm i18n.js > education)
window.EDU_YEARS = ["2019 – 2021", "2021 – 2025"];
// Dil seviyesi yüzdeleri (isim/seviye i18n.js > languages)
window.LANG_PCT = [100, 75];
