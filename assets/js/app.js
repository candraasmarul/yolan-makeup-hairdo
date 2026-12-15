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
  const waUrl = `https://wa.me/${C.wa}?text=${encodeURIComponent(S.settings.waMessage)}`;
  $$("[data-wa]").forEach(a => (a.href = waUrl));
  const done = el => {                                                    // lepas kelas animasi setelah selesai
    const end = () => { el.removeEventListener("transitionend", h); el.classList.remove("rv", "in"); el.style.removeProperty("--d"); };
    const h = ev => { if (ev.target === el && ev.propertyName === "opacity") end(); };
    el.addEventListener("transitionend", h); setTimeout(end, 2200);
  };

  // Info singkat di hero
  const facts = [
    ["Layanan", "Makeup dan hairdo untuk akad, resepsi, wisuda, party"],
    ["Pesan lewat", `<a href="${waUrl}" ${ext}>WhatsApp ${C.waShow}</a>`],
    ["Area layanan", S.info.area], ["Jam layanan", S.info.hours]
  ];
  $("#facts").innerHTML = facts.filter(f => keep(f[1])).map(f => `<li><b>${f[0]}</b>${f[1][0] === "<" ? f[1] : esc(f[1])}</li>`).join("");

  // Tentang
  keep(S.about.tagline, ...S.about.paragraphs)
    ? ($("#story").innerHTML = `<p class="about-tagline">${esc(S.about.tagline)}</p>${S.about.paragraphs.map(p => `<p>${esc(p)}</p>`).join("")}`)
    : 0;

  // Layanan
  $("#svc").innerHTML = S.services.map(s => `<li><img src="${imagePath(s.photo, "640")}" alt="" width="88" height="110" loading="lazy" decoding="async"><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><button type="button" class="link" data-go="${s.cat}">Lihat contoh</button></div></li>`).join("");

  // Galeri + filter
  const cats = [["all", "Semua"], ...S.categories];
  const igFor = c => (c === "hairdo" ? [C.igHair] : c === "all" ? [C.igMua, C.igHair] : [C.igMua]);
  $("#chips").innerHTML = cats.map(([k, l]) => `<button type="button" data-cat="${k}" aria-pressed="${k === "all"}">${l}</button>`).join("");
  $("#gal").innerHTML = S.gallery.map((g, i) => `<li data-cat="${g.cat}"><button type="button" data-i="${i}" aria-haspopup="dialog"><img src="${imagePath(g.src, "640")}" alt="${esc(g.alt)}" width="640" height="800" loading="lazy" decoding="async"></button></li>`).join("");
  const filter = (c, anim) => {
    $$("#chips button").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === c));
    $$("#gal li").forEach(li => (li.hidden = c !== "all" && li.dataset.cat !== c));
    $("#gal").classList.toggle("all", c === "all");   // foto pertama tampil besar hanya di tampilan "Semua"
    if (anim) {
      const visible = $$("#gal li:not([hidden])");
      if (typeof window.replayGalleryMotion === "function") window.replayGalleryMotion(visible);
      else visible.forEach((li, i) => {   // fallback bila library animasi tidak tersedia
        li.style.setProperty("--d", Math.min(i, 8) * 45 + "ms"); li.style.transition = "none"; li.classList.add("rv"); void li.offsetWidth;
        li.style.transition = ""; li.classList.add("in"); done(li);
      });
    }
    $("#more").innerHTML = igFor(c).map(x => `<a href="${x.url}" ${ext}>${ico("ig")}Lihat karya lainnya di ${x.handle}</a>`).join("");
  };
  filter("all");
  $("#chips").onclick = e => { const b = e.target.closest("button"); if (b) filter(b.dataset.cat, true); };
  $("#svc").onclick = e => { const b = e.target.closest("[data-go]"); if (b) { filter(b.dataset.go, true); window.lenis ? window.lenis.scrollTo($("#portofolio")) : $("#portofolio").scrollIntoView({ behavior: "smooth" }); } };

  // Cara pesan, harga, FAQ, kontak
  $("#steps").innerHTML = S.steps.filter(s => keep(s.d)).map(s => `<li><div><b>${esc(s.t)}</b><span>${esc(s.d)}</span></div></li>`).join("");
  $("#prices").innerHTML = S.priceGroups.map((g, i) => `<div class="price-group"><h3 id="price-group-${i}">${esc(g.title)}</h3><ul class="prices" aria-labelledby="price-group-${i}">${g.items.map(p => `<li><div><h4>${esc(p.name)}</h4>${p.detail ? `<p class="price-note">${esc(p.detail)}</p>` : ""}</div><p class="amt">${esc(p.price).replace(/Rp /g, "Rp&nbsp;").replace(/(\d)\//g, "$1<wbr>/")}</p></li>`).join("")}</ul></div>`).join("");
  $("#price-terms").innerHTML = S.priceTerms.map(term => `<li>${esc(term)}</li>`).join("");
  $("#faqs").innerHTML = S.faq.filter(f => keep(f.a)).map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
  const det = [["Area layanan", S.info.area], ["Jam layanan", S.info.hours], ["Alamat studio", S.info.address]].filter(d => keep(d[1]));
  $("#det").innerHTML = det.map(d => `<div><dt>${d[0]}</dt><dd>${esc(d[1])}</dd></div>`).join("");
  $("#det").hidden = !det.length;

  // Testimoni (tangkapan layar) + tombol geser
  const T = S.testimonials.map(t => ({ ...t, big: t.src + "-1000.webp" }));
  $("#rail").innerHTML = T.map((t, i) => `<li>${t.q ? `<figure class="quote"><figcaption>${esc(t.label || "")}</figcaption><blockquote>“${esc(t.q)}”</blockquote></figure>` : ""}<button type="button" data-t="${i}" aria-haspopup="dialog"><img src="${IMG}${t.src}-480.webp" alt="${esc(t.alt)}" width="480" height="${t.h}" loading="lazy" decoding="async"><span>Lihat chat asli</span></button></li>`).join("");
  const rail = $("#rail"), slide = d => rail.scrollBy({ left: d * rail.clientWidth * 0.8, behavior: "smooth" });
  $("#prev").onclick = () => slide(-1); $("#next").onclick = () => slide(1);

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
  rail.onclick = e => { const b = e.target.closest("button[data-t]"); if (b) open(T, +b.dataset.t, b); };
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
  // Transisi saat scroll: elemen muncul halus satu per satu (dilewati bila pengunjung memilih tanpa animasi)
  const REV = ".split>*,section:not(.hero) .wrap>.sub,.chips,.more,.steps+.btn,.rail,.rbtn,#faqs details,.ccards>*,.det,footer .wrap>:not(.fab)";
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add("in"); done(e.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(REV).forEach(el => {
      el.style.setProperty("--d", Math.min([...el.parentNode.children].indexOf(el), 5) * 70 + "ms");
      el.classList.add("rv"); io.observe(el);
    });
  }
  // Menu atas menandai bagian yang sedang dilihat
  if ("IntersectionObserver" in window) {
    const links = $$(".nav a:not([hidden])");
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => (a.getAttribute("href") === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    }), { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(a => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });
  }
  const top = $(".top");   // bayangan header saat halaman di-scroll
  const hero = $(".hero");   // tombol WhatsApp melayang disembunyikan selama hero (yang sudah punya tombol sendiri) terlihat
  const onScroll = () => { top.classList.toggle("sh", scrollY > 8); document.body.classList.toggle("at-hero", scrollY < hero.offsetHeight - innerHeight * 0.4); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  // Scroll halus saat tautan menu (#...) diklik: Lenis 1.0 tidak menangani anchor, dan CSS smooth mati saat Lenis aktif
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]:not(.skip)'), id = a && a.getAttribute("href"), el = id && id.length > 1 && $(id);
    if (!el) return;
    e.preventDefault();
    const off = (getComputedStyle(top).position === "sticky" ? top.offsetHeight : 0) + 16;
    if (window.lenis && !calm) window.lenis.scrollTo(el, { offset: -off });
    else scrollTo({ top: el.getBoundingClientRect().top + scrollY - off, behavior: calm ? "auto" : "smooth" });
    history.pushState(null, "", id);
  });
  $("#yr").textContent = new Date().getFullYear();
})();
