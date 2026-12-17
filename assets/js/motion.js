(() => {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  // Smooth scroll hanya untuk mouse/trackpad. Di HP scroll bawaan sudah halus; Lenis di sana cuma menambah kerja tiap frame.
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (window.Lenis && finePointer) {
    const lenis = new window.Lenis({ lerp: 0.14, smoothWheel: true });  // lerp: mengikuti roda mouse dengan cepat, tidak "licin"
    window.lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Layar kecil: jarak geser lebih pendek dan durasi lebih singkat, supaya tetap terasa ringan saat scroll cepat.
  const small = window.matchMedia("(max-width: 640px)").matches;
  const dist = small ? 14 : 24;
  const dur = small ? 0.48 : 0.62;

  document.querySelectorAll(".hero h1, section h2").forEach(heading => {
    const label = heading.textContent.trim();
    const fragment = document.createDocumentFragment();
    const words = [];

    heading.setAttribute("aria-label", label);
    label.split(/(\s+)/).forEach(part => {
      if (/^\s+$/.test(part)) {
        fragment.append(document.createTextNode(part));
        return;
      }
      const word = document.createElement("span");
      word.className = "heading-word";
      word.setAttribute("aria-hidden", "true");
      word.textContent = part;
      words.push(word);
      fragment.append(word);
    });
    heading.replaceChildren(fragment);

    gsap.fromTo(words, { autoAlpha: 0, y: dist - 4 }, {
      autoAlpha: 1,
      y: 0,
      duration: dur,
      stagger: small ? 0.04 : 0.055,
      ease: "power3.out",
      scrollTrigger: { trigger: heading, start: "top 88%", once: true }
    });
  });

  // Kartu muncul per kelompok (batch) dengan GSAP yang sudah dimuat; tidak perlu library animasi kedua.
  const cardSelector = ".svc li, .gal li, .steps li, .prices li";
  gsap.set(cardSelector, { autoAlpha: 0, y: dist, scale: 0.97 });
  ScrollTrigger.batch(cardSelector, {
    start: "top 94%",
    once: true,
    onEnter: cards => gsap.to(cards, {
      autoAlpha: 1, y: 0, scale: 1,
      duration: dur, stagger: 0.06, ease: "power3.out",
      overwrite: "auto", clearProps: "transform"
    })
  });

  window.replayGalleryMotion = items => {
    if (!items.length) return;
    gsap.fromTo(items, { autoAlpha: 0, y: dist - 6, scale: 0.97 }, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: small ? 0.36 : 0.46,
      stagger: 0.05,
      ease: "power2.out",
      overwrite: "auto",
      clearProps: "opacity,visibility,transform"
    });
  };

  if (finePointer) {
    document.querySelectorAll(".svc li, .gal li").forEach(card => {
      card.addEventListener("mouseenter", () => gsap.to(card, { y: -5, scale: 1.012, duration: 0.22, ease: "power2.out", overwrite: "auto" }));
      card.addEventListener("mouseleave", () => gsap.to(card, { y: 0, scale: 1, duration: 0.25, ease: "power2.out", overwrite: "auto" }));
    });
  }
})();
