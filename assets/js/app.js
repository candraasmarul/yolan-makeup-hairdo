/* Merender isi dari content.js. Tanpa library, tanpa jaringan: hanya mengolah data di halaman. */
(() => {
  const S = window.SITE, C = S.contact;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const PH = /\[[A-Z0-9][^\]]*\]/;                       // pola placeholder: [HURUF KAPITAL ...]
  const keep = (...v) => !(S.settings.hidePlaceholders && v.some(x => PH.test(x || "")));
  const ext = 'target="_blank" rel="noopener"', IMG = "assets/img/";
  const imagePath = (name, size) => `${IMG}${/\.[a-z\d]+$/i.test(name) ? name : `${name}-${size}.webp`}`;
  const ico = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const waUrl = `https://wa.me/${C.wa}?text=${encodeURIComponent(S.settings.waMessage)}`;
  $$("[data-wa]").forEach(a => (a.href = waUrl));

  // Hero: foto berderet melengkung seperti mahkota/sisir di logo. --i = jarak dari foto tengah
  const mid = (S.heroArc.length - 1) / 2;
  $("#arc").innerHTML = S.heroArc.map((src, i) => {
    const k = i - mid;
    return `<li class="${Math.abs(k) > 2 ? "far" : ""}" style="--i:${k};--d:${(0.08 + Math.abs(k) * 0.09).toFixed(2)}s"><img src="${imagePath(src, "640")}" alt="" width="640" height="800" ${k ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></li>`;
  }).join("");

  // Tentang
  keep(S.about.tagline, ...S.about.paragraphs)
    ? ($("#story").innerHTML = `<p class="about-tagline">${esc(S.about.tagline)}</p>${S.about.paragraphs.map(p => `<p>${esc(p)}</p>`).join("")}`)
    : 0;
  const facts = [
    ["Area layanan", esc(S.info.area)],
    ["Jam layanan", esc(S.info.hours)],
    ["Pesan lewat", `<a href="${waUrl}" ${ext}>WhatsApp <span class="nw">${C.waShow}</span></a>`]
  ];
  $("#facts").innerHTML = facts.filter(f => keep(f[1])).map(f => `<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join("");

  // Layanan: panel melebar saat dipilih (port dari "Interactive Image Accordion", 21st.dev)
  $("#svc").innerHTML = S.services.map((s, i) => `<li class="${i ? "" : "on"}">
    <img src="${imagePath(s.photo, "640")}" alt="" width="640" height="800" loading="lazy" decoding="async">
    <button type="button" class="svc-toggle" aria-expanded="${!i}" aria-controls="svc-${i}"><span>${esc(s.title)}</span></button>
    <div class="svc-body" id="svc-${i}"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><button type="button" class="link" data-go="${s.cat}">Lihat contoh di portofolio</button></div>
  </li>`).join("");
  const panels = $$("#svc li");
  const pick = li => panels.forEach(p => { const on = p === li; p.classList.toggle("on", on); $(".svc-toggle", p).setAttribute("aria-expanded", on); });
  panels.forEach(li => {
    $(".svc-toggle", li).onclick = () => pick(li);
    li.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && matchMedia("(min-width:760px)").matches) pick(li); });
  });

  // Galeri + filter
  const cats = [["all", "Semua"], ...S.categories];
  const igFor = c => (c === "hairdo" ? [C.igHair] : c === "all" ? [C.igMua, C.igHair] : [C.igMua]);
  $("#chips").innerHTML = cats.map(([k, l]) => `<button type="button" data-cat="${k}" aria-pressed="${k === "all"}">${l}</button>`).join("");
  $("#gal").innerHTML = S.gallery.map((g, i) => `<li data-cat="${g.cat}"><button type="button" data-i="${i}" aria-haspopup="dialog"><img src="${imagePath(g.src, "640")}" alt="${esc(g.alt)}" width="640" height="800" loading="lazy" decoding="async"></button></li>`).join("");
  const filter = (c, anim) => {
    $$("#chips button").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === c));
    $$("#gal li").forEach(li => (li.hidden = c !== "all" && li.dataset.cat !== c));
    $("#gal").classList.toggle("all", c === "all");   // foto pertama tampil besar hanya di tampilan "Semua"
    if (anim) $$("#gal li:not([hidden]) [data-rv]").forEach(b => b.removeAttribute("data-rv"));   // hindari dua animasi sekaligus
    if (anim && !calm) $$("#gal li:not([hidden])").forEach((li, i) => li.animate(
      [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
      { duration: 380, delay: Math.min(i, 8) * 35, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }));
    $("#more").innerHTML = igFor(c).map(x => `<a href="${x.url}" ${ext}>${ico("ig")}Lihat karya lainnya di ${x.handle}</a>`).join("");
  };
  filter("all");
  $("#chips").onclick = e => { const b = e.target.closest("button"); if (b) filter(b.dataset.cat, true); };

  // Cara pesan, harga, FAQ, kontak
  $("#steps").innerHTML = S.steps.filter(s => keep(s.d)).map(s => `<li><div><b>${esc(s.t)}</b><span>${esc(s.d)}</span></div></li>`).join("");
  $("#prices").innerHTML = S.priceGroups.map((g, i) => `<div class="price-group"><h3 id="price-group-${i}">${esc(g.title)}</h3><ul class="prices" aria-labelledby="price-group-${i}">${g.items.map(p => `<li><div><h4>${esc(p.name)}</h4>${p.detail ? `<p class="price-note">${esc(p.detail)}</p>` : ""}</div><p class="amt">${esc(p.price).replace(/Rp /g, "Rp&nbsp;").replace(/(\d)\//g, "$1<wbr>/")}</p></li>`).join("")}</ul></div>`).join("");
  $("#price-terms").innerHTML = S.priceTerms.map(term => `<li>${esc(term)}</li>`).join("");
  $("#faqs").innerHTML = S.faq.filter(f => keep(f.a)).map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
  const det = [["Area layanan", S.info.area], ["Jam layanan", S.info.hours], ["Alamat studio", S.info.address]].filter(d => keep(d[1]));
  $("#det").innerHTML = det.map(d => `<div><dt>${d[0]}</dt><dd>${esc(d[1])}</dd></div>`).join("");
  $("#det").hidden = !det.length;

  // Testimoni: satu kutipan besar, berganti dengan crossfade (port dari "Quote Crossfade", 21st.dev)
  const T = S.testimonials.filter(t => t.q).map(t => ({ ...t, big: t.src + "-1000.webp" }));
  const pad = n => String(n).padStart(2, "0");
  let qi = 0;
  if (T.length) {
    $("#quotes").innerHTML = `<div class="quote-panel">
      <div class="quote-top"><span class="quote-tag" id="q-tag"></span><span class="quote-count"><span id="q-n">01</span> <small>/ ${pad(T.length)}</small></span></div>
      <blockquote class="quote-text" id="q-text" aria-live="polite"></blockquote>
      <div class="quote-foot">
        <div class="quote-who"><i aria-hidden="true">“</i><div><b>Klien Yolan</b><small>Pesan WhatsApp setelah acara</small></div></div>
        <button type="button" class="chat-link" id="q-chat" aria-haspopup="dialog">Lihat chat asli</button>
        <div class="quote-nav">
          <div class="quote-bars">${T.map((t, i) => `<button type="button" data-q="${i}" aria-label="Testimoni ${i + 1}"></button>`).join("")}</div>
          <button type="button" class="rb" id="q-prev" aria-label="Testimoni sebelumnya">${ico("l")}</button>
          <button type="button" class="rb" id="q-next" aria-label="Testimoni berikutnya">${ico("r")}</button>
        </div>
      </div>
    </div>`;
    const qText = $("#q-text");
    const paint = () => {
      const t = T[qi];
      qText.textContent = `“${t.q}”`; $("#q-tag").textContent = t.label || ""; $("#q-n").textContent = pad(qi + 1);
      $$(".quote-bars button").forEach((b, i) => b.setAttribute("aria-current", i === qi));
    };
    const go = i => {
      qi = (i + T.length) % T.length;
      if (calm) return paint();
      qText.classList.add("out"); setTimeout(() => { paint(); qText.classList.remove("out"); }, 300);
    };
    paint();
    $("#q-prev").onclick = () => go(qi - 1); $("#q-next").onclick = () => go(qi + 1);
    $(".quote-bars").onclick = e => { const b = e.target.closest("[data-q]"); if (b) go(+b.dataset.q); };
    let qx = 0; const panel = $(".quote-panel");
    panel.addEventListener("touchstart", e => (qx = e.touches[0].clientX), { passive: true });
    panel.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - qx; if (Math.abs(d) > 50) go(qi + (d < 0 ? 1 : -1)); });
  }

  // Lightbox
  const lb = $("#lb"), img = $("#lbimg"), cap = $("#lbcap");
  let list = [], ix = 0, opener = null, x0 = 0;
  const show = (dx = 0) => {
    const it = list[ix]; img.src = imagePath(it.big || it.src, "1200"); img.alt = it.alt;
    img.style.setProperty("--dx", dx * 28 + "px"); img.classList.remove("swap"); void img.offsetWidth; img.classList.add("swap");
    cap.innerHTML = esc(it.alt) + (it.cat ? "<br>" + igFor(it.cat).map(x => `<a href="${x.url}" ${ext}>Lihat lebih banyak di ${x.handle}</a>`).join(" ") : "");
  };
  const open = (arr, i, b) => { list = arr; ix = i; opener = b; show(); lb.showModal(); };
  const step = d => { ix = (ix + d + list.length) % list.length; show(d); };
  const closeLb = () => {
    if (!lb.open) return lb.close();
    lb.classList.add("out"); setTimeout(() => { lb.classList.remove("out"); lb.close(); }, 200);
  };
  $("#gal").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    const vis = $$("#gal li:not([hidden]) button");
    open(vis.map(v => {
      const item = S.gallery[v.dataset.i];
      return { ...item, big: item.big || item.src + "-1200.webp" };
    }), vis.indexOf(b), b);
  };
  if (T.length) $("#q-chat").onclick = e => open(T, qi, e.currentTarget);
  $("#lbx").onclick = closeLb; $("#lbp").onclick = () => step(-1); $("#lbn").onclick = () => step(1);
  lb.onclick = e => { if (!e.target.closest("figure,button,a")) closeLb(); };
  lb.oncancel = e => { e.preventDefault(); closeLb(); };
  lb.onkeydown = e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); };
  lb.ontouchstart = e => (x0 = e.touches[0].clientX);
  lb.ontouchend = e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); };
  lb.onclose = () => opener && opener.focus();

  // Sembunyikan section yang kosong (mis. semua isinya placeholder) beserta tautan menunya
  $$("[data-need]").forEach(s => {
    if ($(s.dataset.need).children.length) return;
    s.hidden = true; $$(`a[href="#${s.id}"]`).forEach(a => (a.hidden = true));
  });

  // Gerak saat discroll: elemen di bawah hero muncul sekali saat masuk layar (gaya di style.css, data-rv)
  if ("IntersectionObserver" in window) {
    const rv = (els, kind = "", step = 0.07, base = 0) => els.forEach((el, i) => {
      if (!el) return;
      el.dataset.rv = kind;
      el.style.setProperty("--rv-d", (base + Math.min(i, 7) * step).toFixed(2) + "s");
    });
    $$("main section:not(.hero) h2").forEach(h => rv([h], "title"));
    $$("main section:not(.hero) .sub").forEach(p => rv([p], "", 0, 0.12));
    rv([$(".mirror")]); rv($$("#story p"), "", 0.08, 0.1); rv($$("#facts li"), "", 0.08, 0.2);
    rv($$("#svc li"), "img", 0.09);
    rv([$("#chips")], "", 0, 0.15);
    const cols = getComputedStyle($("#gal")).gridTemplateColumns.split(" ").length;
    $$("#gal button").forEach((b, i) => rv([b], "img", 0, (i % cols) * 0.09));
    rv([$("#more")]);
    rv($$("#steps li"), "", 0.15); rv([$(".steps-band .btn")], "", 0, 0.3);
    rv([$(".price-card")]); $$("#prices .prices").forEach(ul => rv([...ul.children], "", 0.05, 0.15)); rv([$(".terms")]);
    rv([$(".quote-panel")], "", 0, 0.1);
    rv($$("#faqs details"), "", 0.06);
    rv([$(".contact .btn"), $(".ig-row"), $("#det")], "", 0.1, 0.15);
    rv($$(".foot img, .foot small"), "", 0.12);
    const show = el => {
      const d = parseFloat(el.style.getPropertyValue("--rv-d")) || 0;
      el.classList.add("in");
      setTimeout(() => { el.classList.remove("in"); el.removeAttribute("data-rv"); el.style.removeProperty("--rv-d"); }, (d + 1.6) * 1000);
    };
    // Elemen bertirai (clip-path) dianggap tak terlihat oleh IntersectionObserver, jadi yang diamati induknya
    const watch = new Map(), io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target); watch.get(e.target).forEach(show);
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    $$("[data-rv]").forEach(el => {
      const t = el.dataset.rv ? el.parentElement : el;
      if (!watch.has(t)) { watch.set(t, []); io.observe(t); }
      watch.get(t).push(el);
    });
  }

  // Buka-tutup FAQ dan ketentuan harga: tinggi bergerak halus di semua browser (bisa dibalik di tengah jalan)
  $$("details").forEach(d => $("summary", d).addEventListener("click", e => {
    if (calm || !d.animate) return;
    e.preventDefault();
    const from = d.offsetHeight, closing = d.open && !d.closing;
    if (d._a) d._a.cancel();
    d.open = false; const shut = d.offsetHeight; d.open = true;
    const to = closing ? shut : d.offsetHeight;
    d.closing = closing; d.classList.toggle("shut", closing); d.style.overflow = "hidden";
    const ease = "cubic-bezier(.23,1,.32,1)";
    d._a = d.animate({ height: [from + "px", to + "px"] }, { duration: 420, easing: ease });
    if (!closing) $$(":scope > :not(summary)", d).forEach(c => c.animate(
      [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 80, easing: ease, fill: "backwards" }));
    d._a.onfinish = () => { d._a = null; d.closing = false; d.classList.remove("shut"); d.style.overflow = ""; if (closing) d.open = false; };
  }));

  // Menu atas menandai bagian yang sedang dilihat
  const top = $(".top"), hero = $(".hero"), links = $$(".nav a:not([hidden])");
  let spyLock = 0;   // shortcut: jeda 1,2 dtk agar penanda menu tidak melompat-lompat saat scroll halus setelah klik; ganti ke event scrollend bila semua browser mendukung
  const setCurrent = id => links.forEach(a => (a.getAttribute("href") === id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && Date.now() > spyLock) setCurrent("#" + e.target.id);
    }), { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(a => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });
  }
  // Header berubah terang setelah lewat hero; tombol WhatsApp melayang disembunyikan selama hero terlihat
  const onScroll = () => {
    const past = scrollY > hero.offsetHeight - top.offsetHeight;
    top.classList.toggle("solid", past); top.classList.toggle("on-dark", !past);
    document.body.classList.toggle("at-hero", scrollY < hero.offsetHeight - innerHeight * 0.4);
    if (scrollY < hero.offsetHeight * 0.5 && Date.now() > spyLock) setCurrent("");   // kembali ke atas: tidak ada menu yang ditandai
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Scroll halus ke bagian tujuan saat tautan #... diklik (header tetap di desktop ikut diperhitungkan)
  const goTo = el => {
    const off = (getComputedStyle(top).position === "fixed" ? top.offsetHeight : 0) + 12;
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - off, behavior: calm ? "auto" : "smooth" });
  };
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]:not(.skip)'), id = a && a.getAttribute("href"), el = id && id.length > 1 && $(id);
    if (!el) return;
    e.preventDefault();
    if (links.includes(a)) { setCurrent(id); spyLock = Date.now() + 1200; }
    goTo(el); history.pushState(null, "", id);
  });
  $("#svc").addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) { filter(b.dataset.go, true); goTo($("#portofolio")); } });
  $("#yr").textContent = new Date().getFullYear();
})();
