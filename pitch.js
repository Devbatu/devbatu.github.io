// ── Pitch deck motoru (yatırımcı sunumu) ──────────────────
(function () {
  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const slug = params.get("p") || Object.keys(window.PITCHES || {})[0];
  const D = (window.PITCHES || {})[slug];
  const stage = $("#pdStage");
  const esc = (s) => String(s == null ? "" : s).replace(/</g, "&lt;");

  if (!D) {
    stage.innerHTML = `<div class="pd-slide active pd-cover"><div class="pd-cover-icon">🔍</div><h1 class="pd-title">Bulunamadı</h1><p class="pd-lead">Bu proje için pitch bulunamadı.</p><div class="pd-cta"><a class="pd-btn pd-btn-p" href="index.html">← Portföye dön</a></div></div>`;
    return;
  }

  const root = document.documentElement.style;
  root.setProperty("--pd-accent", D.accent || "#6366f1");
  root.setProperty("--pd-accent2", D.accent2 || D.accent || "#8b5cf6");
  document.title = `${D.name} — Pitch · Batuhan Çelikkaya`;

  const chips = (arr) => (arr || []).map(t => `<span class="pd-chip">${esc(t)}</span>`).join("");
  const cell = (v) => v === true ? '<span class="chk">✓</span>' : v === false ? '<span class="crs">✕</span>' : v === "partial" ? '<span class="par">~</span>' : `<span class="txt">${esc(v)}</span>`;
  const foot = "* Pazar ve fiyat rakamları temsilidir; ürünün konumlanışını gösterir.";

  const S = [];

  // 1) Kapak
  S.push(`<section class="pd-slide pd-cover">
    <span class="pd-eyebrow">${esc(D.category)}</span>
    <div class="pd-cover-icon">${D.icon || "✦"}</div>
    <h1 class="pd-title">${esc(D.name)}</h1>
    <p class="pd-lead">${esc(D.tagline)}</p>
    <div class="pd-chips">${chips(D.tech ? D.tech : (D.techLayers || []).map(l => l.t))}</div>
    <span class="pd-hint">Gezmek için <b>→</b> / kaydır / dokun</span>
  </section>`);

  // 2) Problem
  S.push(`<section class="pd-slide">
    <span class="pd-eyebrow">Problem</span>
    <h2 class="pd-h">Çözülen <span class="g">problem</span></h2>
    <div class="pd-bullets">${(D.painPoints || []).map(p => `<div class="pd-bullet"><span class="pd-bullet-x">✕</span><div><b>${esc(p.t)}</b><span>${esc(p.d)}</span></div></div>`).join("")}</div>
  </section>`);

  // 3) Çözüm
  S.push(`<section class="pd-slide">
    <span class="pd-eyebrow">Çözüm</span>
    <h2 class="pd-h">Nasıl <span class="g">çözüyor</span></h2>
    <div class="pd-bullets">${(D.solutionPoints || []).map(p => `<div class="pd-bullet"><span class="pd-bullet-c">✓</span><div><b>${esc(p.t)}</b><span>${esc(p.d)}</span></div></div>`).join("")}</div>
  </section>`);

  // 4) Nasıl çalışır
  if (D.steps) S.push(`<section class="pd-slide">
    <span class="pd-eyebrow">Nasıl Çalışır</span>
    <h2 class="pd-h">3 adımda <span class="g">akış</span></h2>
    <div class="pd-steps"><span class="pd-steps-line"></span>${D.steps.map(s => `<div class="pd-step"><div class="pd-step-n">${esc(s.n)}</div><div class="pd-step-t">${esc(s.t)}</div><div class="pd-step-d">${esc(s.d)}</div></div>`).join("")}</div>
  </section>`);

  // 5) Özellikler
  S.push(`<section class="pd-slide">
    <span class="pd-eyebrow">Özellikler</span>
    <h2 class="pd-h">Öne çıkan <span class="g">yetenekler</span></h2>
    <div class="pd-grid2">${(D.features || []).map(f => `<div class="pd-card"><span class="pd-card-i">${f.i || "•"}</span><div class="pd-card-t">${esc(f.t)}</div><div class="pd-card-d">${esc(f.d)}</div></div>`).join("")}</div>
  </section>`);

  // 6) Teknoloji katmanları
  S.push(`<section class="pd-slide">
    <span class="pd-eyebrow">Teknoloji</span>
    <h2 class="pd-h">Mimari & <span class="g">teknoloji yığını</span></h2>
    <div class="pd-layers">${(D.techLayers || (D.tech || []).map(t => ({ l: "", t }))).map(l => `<div class="pd-layer"><span class="pd-layer-l">${esc(l.l)}</span><span class="pd-layer-t">${esc(l.t)}</span></div>`).join("")}</div>
  </section>`);

  // 7) Pazar / Fırsat
  if (D.market) S.push(`<section class="pd-slide">
    <span class="pd-eyebrow">Pazar & Fırsat</span>
    <h2 class="pd-h">Neden <span class="g">şimdi</span></h2>
    <div class="pd-stats">${(D.market.stats || []).map(s => `<div class="pd-stat"><div class="pd-stat-v">${esc(s.v)}</div><div class="pd-stat-l">${esc(s.l)}</div></div>`).join("")}</div>
    <p class="pd-lead" style="margin-top:20px">${esc(D.market.note)}</p>
    <span class="pd-foot">${foot}</span>
  </section>`);

  // 8) İş modeli / fiyat
  if (D.pricing) S.push(`<section class="pd-slide">
    <span class="pd-eyebrow">İş Modeli</span>
    <h2 class="pd-h">Fiyatlandırma <span class="g">planları</span></h2>
    <div class="pd-pricing">${D.pricing.map(t => `<div class="pd-tier${t.popular ? " pop" : ""}">${t.popular ? '<span class="pd-tier-badge">Popüler</span>' : ""}<div class="pd-tier-n">${esc(t.name)}</div><div class="pd-tier-p">${esc(t.price)}<small>${esc(t.per)}</small></div><ul>${(t.items || []).map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>
    <span class="pd-foot">${foot}</span>
  </section>`);

  // 9) Rekabet
  if (D.compare) S.push(`<section class="pd-slide">
    <span class="pd-eyebrow">Rekabet</span>
    <h2 class="pd-h">Karşılaştırma <span class="g">tablosu</span></h2>
    <div class="pd-tw"><table class="pd-tbl"><thead><tr><th></th>${D.compare.cols.map((c, i) => `<th class="${i === 0 ? "hl" : ""}">${esc(c)}</th>`).join("")}</tr></thead>
    <tbody>${D.compare.rows.map(r => `<tr><td>${esc(r.f)}</td>${r.v.map(v => `<td>${cell(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
  </section>`);

  // 10) Yol haritası
  if (D.roadmap) S.push(`<section class="pd-slide">
    <span class="pd-eyebrow">Yol Haritası</span>
    <h2 class="pd-h">Nereye <span class="g">gidiyor</span></h2>
    <div class="pd-road">${D.roadmap.map(r => `<div class="pd-road-i"><div class="pd-road-dot"></div><div class="pd-road-p">${esc(r.p)}</div><div class="pd-road-t">${esc(r.t)}</div><div class="pd-road-d">${esc(r.d)}</div></div>`).join("")}</div>
  </section>`);

  // 11) Metrikler
  if (D.metrics) S.push(`<section class="pd-slide">
    <span class="pd-eyebrow">Öne Çıkanlar</span>
    <h2 class="pd-h">Değer & <span class="g">metrikler</span></h2>
    <div class="pd-stats">${D.metrics.map(s => `<div class="pd-stat"><div class="pd-stat-v">${esc(s.v)}</div><div class="pd-stat-l">${esc(s.l)}</div></div>`).join("")}</div>
    <p class="pd-lead" style="margin-top:20px">${esc(D.closing || "")}</p>
  </section>`);

  // 12) Kapanış
  S.push(`<section class="pd-slide pd-close">
    <span class="pd-eyebrow">İletişim</span>
    <div class="pd-cover-icon">${D.icon || "✦"}</div>
    <h2 class="pd-h"><span class="g">${esc(D.name)}</span> ilginizi çekti mi?</h2>
    <p class="pd-lead">${esc(D.ask || D.closing || "Birlikte bir şeyler üretelim.")}</p>
    <div class="pd-cta">
      <a class="pd-btn pd-btn-p" href="index.html#contact">İletişime Geç</a>
      <a class="pd-btn pd-btn-g" href="index.html#work">Tüm Projeler</a>
    </div>
  </section>`);

  stage.innerHTML = S.join("");
  const slideEls = [...document.querySelectorAll(".pd-slide")];
  const total = slideEls.length;

  const dotsWrap = $("#pdDots");
  slideEls.forEach((_, i) => {
    const b = document.createElement("button");
    b.className = "pd-dot" + (i === 0 ? " active" : "");
    b.setAttribute("aria-label", `Slayt ${i + 1}`);
    b.addEventListener("click", () => go(i));
    dotsWrap.appendChild(b);
  });
  $("#pdTotal").textContent = String(total).padStart(2, "0");

  const prevBtn = $("#pdPrev"), nextBtn = $("#pdNext"), progress = $("#pdProgress"), numEl = $("#pdNum");
  const dotEls = [...document.querySelectorAll(".pd-dot")];
  let cur = 0;

  function go(n) {
    n = Math.max(0, Math.min(total - 1, n));
    slideEls[cur].classList.remove("active"); dotEls[cur].classList.remove("active");
    cur = n;
    slideEls[cur].classList.add("active"); dotEls[cur].classList.add("active");
    numEl.textContent = String(cur + 1).padStart(2, "0");
    progress.style.width = ((cur + 1) / total * 100) + "%";
    prevBtn.disabled = cur === 0; nextBtn.disabled = cur === total - 1;
    stage.scrollTop = 0;
  }
  const next = () => go(cur + 1), prev = () => go(cur - 1);

  prevBtn.addEventListener("click", prev);
  nextBtn.addEventListener("click", next);
  $("#pdTapL").addEventListener("click", prev);
  $("#pdTapR").addEventListener("click", next);

  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(total - 1);
  });

  let wheelLock = false;
  window.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) < 18 && Math.abs(e.deltaX) < 18) return;
    if (wheelLock) return; wheelLock = true; setTimeout(() => wheelLock = false, 700);
    (e.deltaY > 0 || e.deltaX > 0) ? next() : prev();
  }, { passive: true });

  let sx = 0, sy = 0;
  window.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  window.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); }
  }, { passive: true });

  go(0);
})();
