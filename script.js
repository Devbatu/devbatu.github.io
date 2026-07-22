// ── Kısayollar ─────────────────────────────────────────────
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, c) => { const e = document.createElement(t); if (c) e.className = c; return e; };
const lerp = (a, b, n) => a + (b - a) * n;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const getPath = (o, path) => path.split(".").reduce((a, k) => (a == null ? a : a[k]), o);

const P = window.PROFILE || {};
const PROJECTS = window.PROJECTS || [];
const CAP_ICONS = window.CAP_ICONS || [];
const EDU_YEARS = window.EDU_YEARS || [];
const LANG_PCT = window.LANG_PCT || [];
const STRINGS = window.STRINGS || {};
const LANGS = window.LANGS || [{ code: "en", label: "English", flag: "🇬🇧" }];
const DEFAULT_LANG = window.DEFAULT_LANG || "en";
const NODESC = { en: "No description.", tr: "Açıklama eklenmemiş.", es: "Sin descripción." };

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarse = window.matchMedia("(pointer: coarse)").matches;

// Aktif dil
let LANG = localStorage.getItem("lang");
if (!STRINGS[LANG]) LANG = DEFAULT_LANG;
let T = STRINGS[LANG];

$("#year").textContent = new Date().getFullYear();
if (P.name) document.title = `${P.name} — Full-Stack Developer`;
if (P.name) $("#photoFallback").textContent = P.name.split(" ").map(w => w[0]).slice(0, 2).join("");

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

// ── Fotoğraf ───────────────────────────────────────────────
const photo = $("#pPhoto");
if (P.photo) photo.src = P.photo;
if (photo.complete && photo.naturalWidth) photo.classList.add("loaded");
photo.addEventListener("load", () => photo.classList.add("loaded"));
photo.addEventListener("error", () => photo.style.display = "none");

// ── Reveal (IntersectionObserver) ──────────────────────────
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.14 });
function revealScan(scope = document) {
  $$(".reveal", scope).forEach(r => {
    if (!r.classList.contains("__rvd")) {
      r.classList.add("__rvd");
      if (r.matches(".section-sub")) r.classList.add("rv-right");
      else if (r.closest(".section-head")) r.classList.add("rv-left");
    }
    io.observe(r);
  });
  $$(".cap-card, .stack-item, .mini-card, .work-row, .tl-item", scope).forEach((r, i) => {
    if (r.classList.contains("__rv")) return;
    r.classList.add("reveal", "__rv");
    if (r.classList.contains("work-row")) r.classList.add(i % 2 ? "rv-right" : "rv-left");
    r.style.transitionDelay = (i % 8) * 55 + "ms";
    io.observe(r);
  });
}

const langBarIO = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.pct + "%"; langBarIO.unobserve(e.target); } });
}, { threshold: 0.4 });

// ── Dile bağımlı render fonksiyonları ──────────────────────
function applyStaticI18n() {
  $$("[data-i18n]").forEach(node => {
    const v = getPath(T, node.dataset.i18n);
    if (typeof v === "string") node.textContent = v;
  });
}

function renderHeroTitle() {
  $("#heroTitle").innerHTML = (T.hero.titleLines || []).map(l => `<span class="line"><span>${l}</span></span>`).join("");
}

function renderHeroStats() {
  const vals = [PROJECTS.length + "+", "4+", (P.stack?.length || 14) + "+"];
  const wrap = $("#heroStats"); wrap.innerHTML = "";
  vals.forEach((n, i) => {
    const d = el("div", "st");
    d.innerHTML = `<b>${n}</b><span>${(T.hero.stats[i] || [""])[0]}</span>`;
    wrap.appendChild(d);
  });
}

let stSpans = [];
const stEl = $("#statementText");
function renderStatement() {
  const words = (T.statement || "").trim().split(/\s+/);
  stEl.innerHTML = words.map(w => `<span class="w">${w}</span>`).join(" ");
  stSpans = $$(".w", stEl);
}

function renderCaps() {
  const grid = $("#capGrid"); grid.innerHTML = "";
  (T.caps || []).forEach((c, i) => {
    const d = el("div", "cap-card");
    d.innerHTML = `<div class="cap-ico">${CAP_ICONS[i] || "•"}</div><h3>${c.t}</h3><p>${c.d}</p>`;
    grid.appendChild(d);
  });
}

const timeline = $("#timeline");
function renderExperience() {
  if (!timeline) return;
  timeline.innerHTML = "";
  (T.experience || []).forEach((job) => {
    const item = el("div", "tl-item");
    item.innerHTML = `
      <div class="tl-dot"></div>
      <div class="tl-card">
        <div class="tl-head"><h3>${job.role}</h3><span class="tl-company">${job.company}</span></div>
        <ul class="tl-points">${(job.points || []).map(p => `<li>${p}</li>`).join("")}</ul>
      </div>`;
    timeline.appendChild(item);
  });
  revealScan(timeline);
}

const eduList = $("#eduList"), langList = $("#langList");
function renderEduLang() {
  if (eduList) {
    eduList.innerHTML = "";
    (T.education || []).forEach((e, i) => {
      const d = el("div", "edu-item");
      d.innerHTML = `<b>${e.school}</b><span>${e.field}</span><em>${EDU_YEARS[i] || ""}</em>`;
      eduList.appendChild(d);
    });
  }
  if (langList) {
    langList.innerHTML = "";
    (T.languages || []).forEach((l, i) => {
      const d = el("div", "lang-item");
      d.innerHTML = `
        <div class="lang-top"><span>${l.name}</span><span class="lang-lvl">${l.level}</span></div>
        <div class="lang-bar"><i data-pct="${LANG_PCT[i] ?? 100}"></i></div>`;
      langList.appendChild(d);
    });
    $$(".lang-bar i", langList).forEach(b => langBarIO.observe(b));
  }
}

// ── Work list ──────────────────────────────────────────────
const workList = $("#workList");
const filtersWrap = $("#filters");
function projFull(p) {
  const t = (T.projects && T.projects[p.slug]) || {};
  return { ...p, title: t.title || p.slug, category: t.category || "", summary: t.summary || "", highlights: t.highlights || [], linkLabel: t.linkLabel || "" };
}
function renderWork(list) {
  workList.innerHTML = "";
  list.forEach((raw, idx) => {
    const p = projFull(raw);
    const row = el(p.link ? "a" : "article", "work-row");
    row.style.setProperty("--row-accent", p.accent || "var(--accent)");
    if (p.link) { row.href = p.link; row.target = "_blank"; row.rel = "noopener"; }
    row.innerHTML = `
      <div class="work-num">${String(idx + 1).padStart(2, "0")}</div>
      <div class="work-main">
        <div class="work-title">${p.title}</div>
        <div class="work-meta">
          ${p.featured ? `<span class="badge-feat">${T.work.featured}</span>` : ""}
          <span class="work-cat">${p.category}</span>
          <span>${p.year || ""}</span>
          ${p.link ? `<span class="work-link-tag">▶ ${p.linkLabel || ""}</span>` : ""}
          <span class="work-tags">${(p.tags || []).slice(0, 4).map(t => `<span class="chip">${t}</span>`).join("")}</span>
        </div>
        <p class="work-desc">${p.summary}</p>
      </div>
      <div class="work-arrow">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H8M17 7v9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>`;
    workList.appendChild(row);
  });
  revealScan(workList);
}
function renderFilters() {
  filtersWrap.innerHTML = "";
  const cats = [T.work.all, ...new Set(PROJECTS.map(p => projFull(p).category).filter(Boolean))];
  cats.forEach((cat, i) => {
    const b = el("button", "filter-btn" + (i === 0 ? " active" : ""));
    b.textContent = cat;
    b.addEventListener("click", () => {
      $$(".filter-btn", filtersWrap).forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      renderWork(i === 0 ? PROJECTS : PROJECTS.filter(p => projFull(p).category === cat));
    });
    filtersWrap.appendChild(b);
  });
}

// ── İletişim + CV ──────────────────────────────────────────
let cvOk = null;
function applyCvVisibility() { if (cvOk === false) $$(".cv-link").forEach(b => b.style.display = "none"); }
function renderContact() {
  const wrap = $("#contactActions"); wrap.innerHTML = "";
  (P.socials || []).forEach((s, i) => {
    const a = el("a", i === 0 ? "btn btn-primary" : "btn btn-ghost");
    a.href = s.url; a.textContent = s.label;
    if (!/^(mailto:|tel:)/.test(s.url)) { a.target = "_blank"; a.rel = "noopener"; }
    wrap.appendChild(a);
  });
  if (P.phone) {
    const t = el("a", "btn btn-ghost");
    t.href = "tel:" + P.phone.replace(/\s/g, ""); t.textContent = P.phone;
    wrap.appendChild(t);
  }
  if (P.cv) {
    const cv = el("a", "btn btn-ghost cv-link");
    cv.href = P.cv; cv.setAttribute("download", "Batuhan-Celikkaya-CV.pdf");
    cv.innerHTML = `<span>${T.contact.cv}</span> <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    wrap.appendChild(cv);
  }
  applyCvVisibility();
}
if (P.cv) {
  fetch(P.cv, { method: "HEAD" }).then(r => { cvOk = r.ok; applyCvVisibility(); }).catch(() => { cvOk = false; applyCvVisibility(); });
} else cvOk = false;

// ── GitHub (canlı API) ─────────────────────────────────────
const GH_USER = P.handle || "devbatu";
const GH_LANG = { JavaScript:"#f1e05a", TypeScript:"#3178c6", Python:"#3572A5", HTML:"#e34c26", CSS:"#563d7c", PHP:"#4F5D95", Java:"#b07219", "C#":"#178600", Vue:"#41b883", Blade:"#f7523f", Shell:"#89e051", Dart:"#00B4AB", Go:"#00ADD8" };
let ghData = null;
function ghRepoCard(r) {
  const c = el("article", "gh-repo");
  const dot = GH_LANG[r.language] || "var(--accent)";
  c.innerHTML = `
    <div class="gh-repo-head">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 13.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/></svg>
      <a href="${r.html_url}" target="_blank" rel="noopener">${r.name}</a>
    </div>
    <p class="gh-repo-desc">${r.description ? r.description.replace(/</g, "&lt;") : (NODESC[LANG] || "")}</p>
    <div class="gh-repo-meta">
      ${r.language ? `<span class="lang"><span class="gh-lang-dot" style="background:${dot}"></span>${r.language}</span>` : ""}
      <span>★ ${r.stargazers_count}</span>
      ${r.forks_count ? `<span>⑂ ${r.forks_count}</span>` : ""}
    </div>`;
  return c;
}
function renderGitHub() {
  const statsEl = $("#ghStats"), reposEl = $("#ghRepos"), note = $("#ghNote");
  if (!ghData) return;
  if (ghData.error) {
    statsEl.innerHTML = ""; reposEl.innerHTML = "";
    note.hidden = false;
    note.innerHTML = `${T.githubSec.error} <a href="https://github.com/${GH_USER}" target="_blank" rel="noopener">@${GH_USER}</a>`;
    return;
  }
  const { u, repos } = ghData;
  statsEl.innerHTML = "";
  [["public_repos", T.githubSec.repo], ["followers", T.githubSec.followers], ["following", T.githubSec.following]].forEach(([k, l]) => {
    const d = el("div", "gh-stat");
    d.innerHTML = `<b>${u[k] ?? "—"}</b><span>${l}</span>`;
    statsEl.appendChild(d);
  });
  reposEl.innerHTML = "";
  if (!repos.length) { note.hidden = false; note.textContent = T.githubSec.empty; }
  else { note.hidden = true; repos.forEach(r => reposEl.appendChild(ghRepoCard(r))); }
  revealScan($("#github"));
}
async function loadGitHub() {
  try {
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GH_USER}`),
      fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=updated`),
    ]);
    if (!uRes.ok || !rRes.ok) throw new Error("GitHub API");
    const u = await uRes.json();
    let repos = await rRes.json();
    repos = repos.filter(r => !r.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, 6);
    ghData = { u, repos };
  } catch (e) {
    console.warn("GitHub yüklenemedi:", e);
    ghData = { error: true };
  }
  renderGitHub();
}

// ── Marquee + stack bulutu (dile bağımsız) ─────────────────
const stackList = P.stack || [];
const marqueeHtml = stackList.map(t => `<span class="marquee-item">${t}</span>`).join("");
$("#marqueeTrack").innerHTML = marqueeHtml + marqueeHtml;
stackList.forEach(t => { const s = el("div", "stack-item"); s.innerHTML = `<span class="dot"></span>${t}`; $("#stackCloud").appendChild(s); });

// ── Typewriter ─────────────────────────────────────────────
let roles = (T.hero.roles || ["Developer"]).slice();
let ri = 0, ci = 0, deleting = false;
const typeEl = $("#roleType");
(function typeLoop() {
  const word = roles[ri % roles.length] || "";
  typeEl.textContent = word.slice(0, ci);
  if (!deleting && ci < word.length) { ci++; setTimeout(typeLoop, 70); }
  else if (!deleting) { deleting = true; setTimeout(typeLoop, 1600); }
  else if (ci > 0) { ci--; setTimeout(typeLoop, 34); }
  else { deleting = false; ri = (ri + 1) % roles.length; setTimeout(typeLoop, 280); }
})();

// ── Dil değiştir (uygula) ──────────────────────────────────
function applyLang(code) {
  if (!STRINGS[code]) code = DEFAULT_LANG;
  LANG = code; T = STRINGS[code];
  localStorage.setItem("lang", code);
  document.documentElement.lang = code;
  const meta = LANGS.find(l => l.code === code);
  $("#langFlag").textContent = meta ? meta.flag : "🌐";

  applyStaticI18n();
  renderHeroTitle();
  $("#pTag").textContent = T.hero.tag;
  $("#aboutText").textContent = T.about.p1;
  renderHeroStats();
  renderStatement();
  roles = (T.hero.roles || ["Developer"]).slice(); ri = 0; ci = 0; deleting = false;
  renderCaps();
  renderExperience();
  renderEduLang();
  renderFilters(); renderWork(PROJECTS);
  renderContact();
  renderGitHub();
  if (mascot.classList.contains("show")) mascotText.innerHTML = wpMsg(segIndex < 0 ? 0 : segIndex);
  $$(".lang-opt").forEach(o => o.classList.toggle("active", o.dataset.code === code));
  if (typeof measure === "function") measure();
}

// ── Dil menüsü ─────────────────────────────────────────────
const langMenu = $("#langMenu"), langBtn = $("#langBtn"), langSwitch = $("#langSwitch");
LANGS.forEach(l => {
  const b = el("button", "lang-opt");
  b.dataset.code = l.code;
  b.innerHTML = `<span class="lang-flag">${l.flag}</span> ${l.label}`;
  b.addEventListener("click", () => { applyLang(l.code); langSwitch.classList.remove("open"); langBtn.setAttribute("aria-expanded", "false"); });
  langMenu.appendChild(b);
});
langBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = langSwitch.classList.toggle("open");
  langBtn.setAttribute("aria-expanded", String(open));
});
document.addEventListener("click", () => { langSwitch.classList.remove("open"); langBtn.setAttribute("aria-expanded", "false"); });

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

// ── Nav scroll + parallax + statement scrub ────────────────
const nav = $("#nav");
const navLinks = $$(".nav-links a");
const sections = navLinks.map(a => $(a.getAttribute("href"))).filter(Boolean);
const parallaxEls = $$(".parallax").map(pel => ({ el: pel, sp: parseFloat(pel.dataset.speed || "0") }));
const statementEl = $("#statement");
let cache = { secTops: [], stTop: 0, stH: 0, vh: window.innerHeight };
function measure() {
  cache.vh = window.innerHeight;
  cache.secTops = sections.map(s => ({ id: s.id, top: s.offsetTop }));
  cache.stTop = statementEl.offsetTop;
  cache.stH = statementEl.offsetHeight;
}
function onScrollFrame() {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 20);
  let cur = "";
  for (const s of cache.secTops) if (y >= s.top - 160) cur = s.id;
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  if (!reduceMotion) {
    for (const p of parallaxEls) p.el.style.transform = `translate3d(0, ${y * p.sp * -0.15}px, 0)`;
    const relTop = cache.stTop - y;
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

// ── Hero sahnesi (fareyle 3B eğim + katmanlı derinlik) ─────
if (!coarse && !reduceMotion) {
  const heroSec = $(".hero");
  const stage = $("#heroStage");
  const pieces = $$(".hpiece", stage);
  let tdx = 0, tdy = 0, cdx = 0, cdy = 0, active = false;
  heroSec.addEventListener("mousemove", (e) => {
    const r = heroSec.getBoundingClientRect();
    tdx = ((e.clientX - r.left) / r.width - 0.5) * 2;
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

// ── Mascot rehber (scroll konumuna bağlı) ──────────────────
const mascot = $("#mascot");
const mascotText = $("#mascotText");
const mascotBody = $("#mascotBody");
const mascotImg = $("#mascotImg");
mascotImg.addEventListener("error", () => mascot.classList.add("use-svg"));
if (mascotImg.complete && !mascotImg.naturalWidth) mascot.classList.add("use-svg");

// Duraklar: konum/animasyon dile bağımsız, mesaj T.mascot'tan
const WAYPOINTS = [
  { at: 0.00, side: "right", enter: "side",   top: 56 },
  { at: 0.12, side: "left",  enter: "top",    top: 38 },
  { at: 0.27, side: "right", enter: "behind", top: 60 },
  { at: 0.44, side: "left",  enter: "side",   top: 34 },
  { at: 0.61, side: "right", enter: "top",    top: 55 },
  { at: 0.78, side: "left",  enter: "behind", top: 40 },
  { at: 0.92, side: "right", enter: "side",   top: 50 },
];
const wpMsg = (i) => (T.mascot && T.mascot[i]) || "";
const maxScrollM = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
let segIndex = -1, mascotTop = WAYPOINTS[0].top, swapT = null, started = false;
function activeIndex(p) { let i = 0; for (let k = 0; k < WAYPOINTS.length; k++) if (p >= WAYPOINTS[k].at) i = k; return i; }
function targetTop(p) {
  const i = activeIndex(p), cur = WAYPOINTS[i], nxt = WAYPOINTS[i + 1];
  if (!nxt) return cur.top;
  const seg = clamp((p - cur.at) / (nxt.at - cur.at), 0, 1);
  return cur.top + (nxt.top - cur.top) * seg;
}
function enterWaypoint(i) {
  const w = WAYPOINTS[i];
  clearTimeout(swapT);
  mascot.classList.remove("show");
  swapT = setTimeout(() => {
    mascot.dataset.side = w.side;
    mascot.dataset.enter = w.enter;
    mascotText.innerHTML = wpMsg(i);
    mascot.classList.add("show");
  }, 300);
}
(function mascotRaf() {
  const p = clamp(window.scrollY / maxScrollM(), 0, 1);
  mascotTop = lerp(mascotTop, targetTop(p), 0.09);
  mascot.style.top = mascotTop.toFixed(2) + "%";
  const ai = activeIndex(p);
  if (started && ai !== segIndex) { segIndex = ai; enterWaypoint(ai); }
  requestAnimationFrame(mascotRaf);
})();
function mascotFirst() {
  const w = WAYPOINTS[0];
  mascot.dataset.side = w.side; mascot.dataset.enter = w.enter;
  mascotText.innerHTML = wpMsg(0); segIndex = 0;
  requestAnimationFrame(() => { mascot.classList.add("show"); started = true; });
}
mascotBody.addEventListener("click", () => mascot.classList.add("show"));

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

// ── Başlat ─────────────────────────────────────────────────
applyLang(LANG);
loadGitHub();
revealScan();
measure();
onScrollFrame();
requestAnimationFrame(() => { $(".hero").classList.add("in"); $(".hero-title").classList.add("in"); });
if (reduceMotion) {
  mascot.dataset.side = "right"; mascot.dataset.enter = "side"; mascot.classList.add("show");
  mascotText.innerHTML = wpMsg(0); started = true; segIndex = 0;
} else {
  mascotFirst();
}
