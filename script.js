// ── Kısayollar ─────────────────────────────────────────────
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, c) => { const e = document.createElement(t); if (c) e.className = c; return e; };
const lerp = (a, b, n) => a + (b - a) * n;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const P = window.PROFILE || {};
const PROJECTS = window.PROJECTS || [];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarse = window.matchMedia("(pointer: coarse)").matches;

$("#year").textContent = new Date().getFullYear();

// ── Tema ───────────────────────────────────────────────────
const root = document.documentElement;
const themeBtn = $("#themeToggle");
root.setAttribute("data-theme", localStorage.getItem("theme") || "dark");
const setThemeIcon = () => themeBtn.textContent = root.getAttribute("data-theme") === "light" ? "☀️" : "🌙";
setThemeIcon();
themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  setThemeIcon();
});

// ── Profil ─────────────────────────────────────────────────
if (P.name) document.title = `${P.name} — ${P.role || "Portföy"}`;
if (P.tagline) { $("#pTag").textContent = P.tagline; $("#aboutText").textContent = P.tagline; }
if (P.name) $("#photoFallback").textContent = P.name.split(" ").map(w => w[0]).slice(0, 2).join("");

const photo = $("#pPhoto");
if (P.photo) photo.src = P.photo;
if (photo.complete && photo.naturalWidth) photo.classList.add("loaded");
photo.addEventListener("load", () => photo.classList.add("loaded"));
photo.addEventListener("error", () => photo.style.display = "none");

// Hero istatistik
const heroStats = [
  { n: PROJECTS.length + "+", l: "Proje" },
  { n: "3+", l: "Yıl" },
  { n: (P.stack?.length || 14) + "+", l: "Teknoloji" },
];
heroStats.forEach(s => { const d = el("div", "st"); d.innerHTML = `<b>${s.n}</b><span>${s.l}</span>`; $("#heroStats").appendChild(d); });

// İletişim
(P.socials || []).forEach((s, i) => {
  const a = el("a", i === 0 ? "btn btn-primary" : "btn btn-ghost");
  a.href = s.url; a.textContent = s.label;
  if (!/^(mailto:|tel:)/.test(s.url)) { a.target = "_blank"; a.rel = "noopener"; }
  $("#contactActions").appendChild(a);
});
if (P.phone) {
  const t = el("a", "btn btn-ghost");
  t.href = "tel:" + P.phone.replace(/\s/g, ""); t.textContent = P.phone;
  $("#contactActions").appendChild(t);
}
if (P.cv) {
  const cv = el("a", "btn btn-ghost cv-link");
  cv.href = P.cv;
  cv.setAttribute("download", "Batuhan-Celikkaya-CV.pdf");
  cv.innerHTML = `CV İndir <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  $("#contactActions").appendChild(cv);
}

// ── Typewriter ─────────────────────────────────────────────
const roles = (P.roles && P.roles.length) ? P.roles : [P.role || "Developer"];
const typeEl = $("#roleType");
let ri = 0, ci = 0, deleting = false;
(function typeLoop() {
  const word = roles[ri];
  typeEl.textContent = word.slice(0, ci);
  if (!deleting && ci < word.length) { ci++; setTimeout(typeLoop, 70); }
  else if (!deleting) { deleting = true; setTimeout(typeLoop, 1600); }
  else if (ci > 0) { ci--; setTimeout(typeLoop, 34); }
  else { deleting = false; ri = (ri + 1) % roles.length; setTimeout(typeLoop, 280); }
})();

// ── Marquee ────────────────────────────────────────────────
const marquee = $("#marqueeTrack");
const stackList = P.stack || [];
const marqueeHtml = stackList.map(t => `<span class="marquee-item">${t}</span>`).join("");
marquee.innerHTML = marqueeHtml + marqueeHtml; // iki kopya = kesintisiz döngü

// ── Statement kelime aydınlatma ────────────────────────────
const stEl = $("#statementText");
const stWords = stEl.textContent.trim().split(/\s+/);
stEl.innerHTML = stWords.map(w => `<span class="w">${w}</span>`).join(" ");
const stSpans = $$(".w", stEl);

// ── Capabilities ───────────────────────────────────────────
const CAPS = [
  { i: "🏗️", t: "Backend & Mimari", d: "Laravel/PHP ve FastAPI ile ölçeklenebilir API'ler, çok kiracılı SaaS ve ERP mimarileri." },
  { i: "🎨", t: "Frontend & UI", d: "React, Angular ve TypeScript ile hızlı, erişilebilir ve zarif kullanıcı arayüzleri." },
  { i: "🤖", t: "AI Entegrasyonu", d: "OpenAI, Claude, Gemini gibi sağlayıcılarla içerik, görsel ve ses üreten akıllı ürünler." },
  { i: "🗄️", t: "Veri & Altyapı", d: "PostgreSQL, Redis, Docker ve AWS ile güvenilir, performanslı production ortamları." },
  { i: "⚡", t: "Gerçek Zamanlı", d: "WebSocket tabanlı canlı veri akışları, botlar ve anlık bildirim sistemleri." },
  { i: "🛒", t: "E-Ticaret", d: "Ürün kataloğu, sepet, ödeme entegrasyonu ve yönetim panelleriyle tam mağazalar." },
];
CAPS.forEach(c => {
  const d = el("div", "cap-card");
  d.innerHTML = `<div class="cap-ico">${c.i}</div><h3>${c.t}</h3><p>${c.d}</p>`;
  $("#capGrid").appendChild(d);
});
stackList.forEach(t => { const s = el("div", "stack-item"); s.innerHTML = `<span class="dot"></span>${t}`; $("#stackCloud").appendChild(s); });

// ── Deneyim (timeline) ─────────────────────────────────────
const EXPERIENCE = window.EXPERIENCE || [];
const timeline = $("#timeline");
if (timeline) EXPERIENCE.forEach((job, i) => {
  const item = el("div", "tl-item reveal");
  item.classList.add(i % 2 ? "rv-right" : "rv-left");
  item.innerHTML = `
    <div class="tl-dot"></div>
    <div class="tl-card">
      <div class="tl-head">
        <h3>${job.role}</h3>
        <span class="tl-company">${job.company}</span>
      </div>
      <ul class="tl-points">${(job.points || []).map(p => `<li>${p}</li>`).join("")}</ul>
    </div>`;
  timeline.appendChild(item);
});

// ── Eğitim & Diller ────────────────────────────────────────
const EDUCATION = window.EDUCATION || [];
const LANGUAGES = window.LANGUAGES || [];
const eduList = $("#eduList");
if (eduList) EDUCATION.forEach(e => {
  const d = el("div", "edu-item");
  d.innerHTML = `<b>${e.school}</b><span>${e.field}</span><em>${e.years}</em>`;
  eduList.appendChild(d);
});
const langList = $("#langList");
if (langList) {
  LANGUAGES.forEach(l => {
    const d = el("div", "lang-item");
    d.innerHTML = `
      <div class="lang-top"><span>${l.name}</span><span class="lang-lvl">${l.level}</span></div>
      <div class="lang-bar"><i data-pct="${l.pct}"></i></div>`;
    langList.appendChild(d);
  });
  // görünürce dolum animasyonu
  const langBarIO = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.pct + "%"; langBarIO.unobserve(e.target); } });
  }, { threshold: 0.4 });
  $$(".lang-bar i", langList).forEach(b => langBarIO.observe(b));
}

// ── CV butonları (dosya yoksa hepsini gizle) ───────────────
const cvLinks = $$(".cv-link");
if (cvLinks.length) {
  if (P.cv) {
    fetch(P.cv, { method: "HEAD" })
      .then(r => { if (!r.ok) cvLinks.forEach(b => b.style.display = "none"); })
      .catch(() => cvLinks.forEach(b => b.style.display = "none"));
  } else cvLinks.forEach(b => b.style.display = "none");
}

// ── Reveal (IntersectionObserver) — erken tanımlanır ───────
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.14 });
function revealScan(scope = document) {
  $$(".reveal", scope).forEach(r => {
    if (!r.classList.contains("__rvd")) {
      r.classList.add("__rvd");
      // yön çeşitliliği: alt yazılar sağdan, başlıklar soldan
      if (r.matches(".section-sub")) r.classList.add("rv-right");
      else if (r.closest(".section-head")) r.classList.add("rv-left");
    }
    io.observe(r);
  });
  $$(".cap-card, .stack-item, .mini-card, .work-row", scope).forEach((r, i) => {
    if (r.classList.contains("__rv")) return;
    r.classList.add("reveal", "__rv");
    // proje satırları dönüşümlü olarak yandan gelsin
    if (r.classList.contains("work-row")) r.classList.add(i % 2 ? "rv-right" : "rv-left");
    r.style.transitionDelay = (i % 8) * 55 + "ms";
    io.observe(r);
  });
}

// ── Work list ──────────────────────────────────────────────
const workList = $("#workList");
const filtersWrap = $("#filters");

function renderWork(list) {
  workList.innerHTML = "";
  list.forEach((p, idx) => {
    const row = el(p.link ? "a" : "article", "work-row");
    row.style.setProperty("--row-accent", p.accent || "var(--accent)");
    if (p.link) { row.href = p.link; row.target = "_blank"; row.rel = "noopener"; }
    row.innerHTML = `
      <div class="work-num">${String(idx + 1).padStart(2, "0")}</div>
      <div class="work-main">
        <div class="work-title">${p.title}</div>
        <div class="work-meta">
          ${p.featured ? '<span class="badge-feat">Öne Çıkan</span>' : ""}
          <span class="work-cat">${p.category || ""}</span>
          <span>${p.year || ""}</span>
          ${p.link ? `<span class="work-link-tag">▶ ${p.linkLabel || "Görüntüle"}</span>` : ""}
          <span class="work-tags">${(p.tags || []).slice(0, 4).map(t => `<span class="chip">${t}</span>`).join("")}</span>
        </div>
        <p class="work-desc">${p.summary || ""}</p>
      </div>
      <div class="work-arrow">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H8M17 7v9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>`;
    workList.appendChild(row);
  });
  revealScan(workList);
}

// filtreler
const cats = ["Tümü", ...new Set(PROJECTS.map(p => p.category).filter(Boolean))];
cats.forEach((cat, i) => {
  const b = el("button", "filter-btn" + (i === 0 ? " active" : ""));
  b.textContent = cat;
  b.addEventListener("click", () => {
    $$(".filter-btn", filtersWrap).forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    renderWork(cat === "Tümü" ? PROJECTS : PROJECTS.filter(p => p.category === cat));
  });
  filtersWrap.appendChild(b);
});
renderWork(PROJECTS);

// ── Custom cursor ──────────────────────────────────────────
if (!coarse && !reduceMotion) {
  const cursor = $("#cursor");
  let cx = 0, cy = 0, tx = 0, ty = 0;
  window.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; });
  (function cursorRaf() {
    cx = lerp(cx, tx, 0.2); cy = lerp(cy, ty, 0.2);
    cursor.style.transform = `translate(${cx - 13}px, ${cy - 13}px)`;
    requestAnimationFrame(cursorRaf);
  })();
  const hot = "a, button, .work-row, .stack-item, .cap-card, .mini-card";
  document.addEventListener("mouseover", (e) => { if (e.target.closest(hot)) cursor.classList.add("hot"); });
  document.addEventListener("mouseout", (e) => { if (e.target.closest(hot)) cursor.classList.remove("hot"); });
}

// ── Nav scroll durumu + aktif link ─────────────────────────
const nav = $("#nav");
const navLinks = $$(".nav-links a");
const sections = navLinks.map(a => $(a.getAttribute("href"))).filter(Boolean);

// ── Parallax + statement scrub ─────────────────────────────
// Layout değerlerini önbelleğe al (her karede reflow tetiklememek için)
const parallaxEls = $$(".parallax").map(pel => ({ el: pel, sp: parseFloat(pel.dataset.speed || "0") }));
const statementEl = $("#statement");
let cache = { secTops: [], stTop: 0, stH: 0, vh: window.innerHeight };
function measure() {
  cache.vh = window.innerHeight;
  cache.secTops = sections.map(s => ({ id: s.id, top: s.offsetTop, sel: `a[href="#${s.id}"]` }));
  cache.stTop = statementEl.offsetTop;
  cache.stH = statementEl.offsetHeight;
}
function onScrollFrame() {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 20);

  // aktif link (önbellekten)
  let cur = "";
  for (const s of cache.secTops) if (y >= s.top - 160) cur = s.id;
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));

  if (!reduceMotion) {
    for (const p of parallaxEls) p.el.style.transform = `translate3d(0, ${y * p.sp * -0.15}px, 0)`;
    // statement kelime aydınlatma (rect yerine önbellek)
    const relTop = cache.stTop - y; // getBoundingClientRect().top eşdeğeri
    const prog = clamp((cache.vh - relTop) / (cache.vh + cache.stH * 0.5), 0, 1);
    const litCount = Math.floor(prog * stSpans.length * 1.25);
    stSpans.forEach((s, i) => s.classList.toggle("lit", i < litCount));
  }
}
let ticking = false;
window.addEventListener("scroll", () => {
  if (!ticking) { requestAnimationFrame(() => { onScrollFrame(); ticking = false; }); ticking = true; }
}, { passive: true });
window.addEventListener("resize", () => { measure(); onScrollFrame(); }, { passive: true });
window.addEventListener("load", measure);
measure();

// Hero sahnesi — fareyle 3B eğim + her bileşen kendi derinliğinde hareket
if (!coarse && !reduceMotion) {
  const heroSec = $(".hero");
  const stage = $("#heroStage");
  const pieces = $$(".hpiece", stage);
  let tdx = 0, tdy = 0, cdx = 0, cdy = 0, active = false;

  heroSec.addEventListener("mousemove", (e) => {
    const r = heroSec.getBoundingClientRect();
    tdx = ((e.clientX - r.left) / r.width - 0.5) * 2;   // -1..1
    tdy = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (!active) { active = true; requestAnimationFrame(stageRaf); }
  });
  heroSec.addEventListener("mouseleave", () => { tdx = 0; tdy = 0; });

  function stageRaf() {
    cdx = lerp(cdx, tdx, 0.09); cdy = lerp(cdy, tdy, 0.09);
    stage.style.transform = `rotateY(${cdx * 7}deg) rotateX(${-cdy * 6}deg)`;
    for (const p of pieces) {
      const d = parseFloat(p.dataset.depth || "0");
      p.style.transform = `translate3d(${cdx * d}px, ${cdy * d}px, 0)`;
    }
    if (Math.abs(cdx - tdx) > 0.001 || Math.abs(cdy - tdy) > 0.001) requestAnimationFrame(stageRaf);
    else active = false;
  }
}

revealScan();

// hero başlangıç animasyonu
requestAnimationFrame(() => {
  $(".hero").classList.add("in");
  $(".hero-title").classList.add("in");
});
onScrollFrame();

// Not: Yumuşak kaydırma artık tarayıcının native + kompozitör tabanlı
// akıcı kaydırmasıyla sağlanıyor (CSS scroll-behavior: smooth). JS ile
// tekerlek ele geçirmiyoruz — bu, takılmaların ana kaynağıydı.

// ── Mascot rehber (anime, sayfa boyunca gezer) ─────────────
const mascot = $("#mascot");
const mascotText = $("#mascotText");
const mascotBody = $("#mascotBody");
// görsel yüklenemezse çizim (SVG) yedeğine düş
const mascotImg = $("#mascotImg");
mascotImg.addEventListener("error", () => mascot.classList.add("use-svg"));
if (mascotImg.complete && !mascotImg.naturalWidth) mascot.classList.add("use-svg");

// Scroll konumuna bağlı DURAKLAR (bölüme değil, sayfadaki yere bağlı).
// at: 0..1 scroll oranı · side: hangi kenara yaslanır · enter: nasıl belirir
// top: o noktadaki dikey konum (%) — duraklar arasında yumuşakça süzülür
const WAYPOINTS = [
  { at: 0.00, side: "right", enter: "side",   top: 56, m: "Selam! Ben <b>Miko</b> ✦ rehberinim. Hadi Batuhan'ın dünyasını gezelim!" },
  { at: 0.12, side: "left",  enter: "top",    top: 38, m: "Aşağı indikçe seninle birlikte geleceğim, merak etme. 🎈" },
  { at: 0.27, side: "right", enter: "behind", top: 60, m: "İşte projeler! Bir satırın üstüne gel, detaylar açılsın. ✨" },
  { at: 0.44, side: "left",  enter: "side",   top: 34, m: "Kurumsal ERP'den yapay zekâ SaaS'a kadar hepsi burada. 🚀" },
  { at: 0.61, side: "right", enter: "top",    top: 55, m: "Yetenekler: backend, frontend, AI, altyapı... hepsi onda! 🧠" },
  { at: 0.78, side: "left",  enter: "behind", top: 40, m: "Biraz da onu tanı — kod yazmayı bir zanaat gibi görüyor. 🎨" },
  { at: 0.92, side: "right", enter: "side",   top: 50, m: "Beğendiysen bir merhaba de, iletişim bir tık uzakta! 👋" },
];

const maxScrollM = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
let segIndex = -1, mascotTop = WAYPOINTS[0].top, swapT = null, started = false;

function activeIndex(p) { let i = 0; for (let k = 0; k < WAYPOINTS.length; k++) if (p >= WAYPOINTS[k].at) i = k; return i; }
function targetTop(p) {
  const i = activeIndex(p), cur = WAYPOINTS[i], nxt = WAYPOINTS[i + 1];
  if (!nxt) return cur.top;
  const seg = clamp((p - cur.at) / (nxt.at - cur.at), 0, 1);
  return cur.top + (nxt.top - cur.top) * seg; // duraklar arası yumuşak dikey süzülme
}
function enterWaypoint(i) {
  const w = WAYPOINTS[i];
  clearTimeout(swapT);
  mascot.classList.remove("show");              // önce kaybol
  swapT = setTimeout(() => {                     // sonra yeni yerden animasyonla gel
    mascot.dataset.side = w.side;
    mascot.dataset.enter = w.enter;
    mascotText.innerHTML = w.m;
    mascot.classList.add("show");
  }, 300);
}

// Sürekli akış: her karede scroll'u okuyup yumuşakça takip eder (bizimle hareket eder)
(function mascotRaf() {
  const p = clamp(window.scrollY / maxScrollM(), 0, 1);
  mascotTop = lerp(mascotTop, targetTop(p), 0.09);
  mascot.style.top = mascotTop.toFixed(2) + "%";
  const ai = activeIndex(p);
  if (started && ai !== segIndex) { segIndex = ai; enterWaypoint(ai); }
  requestAnimationFrame(mascotRaf);
})();

// İlk andan itibaren göster (şaşaalı girişle)
function mascotFirst() {
  const w = WAYPOINTS[0];
  mascot.dataset.side = w.side; mascot.dataset.enter = w.enter;
  mascotText.innerHTML = w.m; segIndex = 0;
  requestAnimationFrame(() => { mascot.classList.add("show"); started = true; });
}
if (reduceMotion) {
  mascot.dataset.side = "right"; mascot.dataset.enter = "side"; mascot.classList.add("show");
  mascotText.innerHTML = WAYPOINTS[0].m; started = true; segIndex = 0;
} else {
  mascotFirst();
}
mascotBody.addEventListener("click", () => mascot.classList.add("show"));

// ── Mobil menü ─────────────────────────────────────────────
const menuBtn = $("#menuBtn");
const navLinksEl = $("#navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinksEl.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navLinksEl.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  navLinksEl.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// ── GitHub (canlı API) ─────────────────────────────────────
const GH_USER = P.handle || "devbatu";
const GH_LANG = { JavaScript:"#f1e05a", TypeScript:"#3178c6", Python:"#3572A5", HTML:"#e34c26", CSS:"#563d7c", PHP:"#4F5D95", Java:"#b07219", "C#":"#178600", Vue:"#41b883", Blade:"#f7523f", Shell:"#89e051", Dart:"#00B4AB", Go:"#00ADD8" };

function ghRepoCard(r) {
  const c = el("article", "gh-repo");
  const dot = GH_LANG[r.language] || "var(--accent)";
  c.innerHTML = `
    <div class="gh-repo-head">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 13.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/></svg>
      <a href="${r.html_url}" target="_blank" rel="noopener">${r.name}</a>
    </div>
    <p class="gh-repo-desc">${r.description ? r.description.replace(/</g,"&lt;") : "Açıklama eklenmemiş."}</p>
    <div class="gh-repo-meta">
      ${r.language ? `<span class="lang"><span class="gh-lang-dot" style="background:${dot}"></span>${r.language}</span>` : ""}
      <span>★ ${r.stargazers_count}</span>
      ${r.forks_count ? `<span>⑂ ${r.forks_count}</span>` : ""}
    </div>`;
  return c;
}

async function loadGitHub() {
  const statsEl = $("#ghStats"), reposEl = $("#ghRepos"), note = $("#ghNote");
  try {
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GH_USER}`),
      fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=updated`),
    ]);
    if (!uRes.ok || !rRes.ok) throw new Error("GitHub API");
    const u = await uRes.json();
    let repos = await rRes.json();

    statsEl.innerHTML = "";
    [["public_repos", "Repo"], ["followers", "Takipçi"], ["following", "Takip"]].forEach(([k, l]) => {
      const d = el("div", "gh-stat");
      d.innerHTML = `<b>${u[k] ?? "—"}</b><span>${l}</span>`;
      statsEl.appendChild(d);
    });

    repos = repos.filter(r => !r.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, 6);
    reposEl.innerHTML = "";
    if (!repos.length) { note.hidden = false; note.textContent = "Herkese açık repo bulunamadı."; }
    else repos.forEach(r => reposEl.appendChild(ghRepoCard(r)));
    revealScan($("#github"));
  } catch (e) {
    console.warn("GitHub yüklenemedi:", e);
    statsEl.innerHTML = ""; reposEl.innerHTML = "";
    note.hidden = false;
    note.innerHTML = `GitHub verileri şu an yüklenemedi (API limiti olabilir). Profili doğrudan gör: <a href="https://github.com/${GH_USER}" target="_blank" rel="noopener">@${GH_USER}</a>`;
  }
}
loadGitHub();

// ── Count-up ───────────────────────────────────────────────
const countIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const node = e.target;
    const to = parseInt(node.dataset.to, 10);
    const suffix = node.dataset.suffix || "";
    let n = 0; const step = Math.max(1, Math.round(to / 40));
    const tick = () => { n = Math.min(to, n + step); node.textContent = n + suffix; if (n < to) requestAnimationFrame(tick); };
    tick();
    countIO.unobserve(node);
  });
}, { threshold: 0.5 });
$$(".count").forEach(c => countIO.observe(c));
