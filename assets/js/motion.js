(() => {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  if (window.Lenis) {
    const lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, anchors: true });
    window.lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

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

    gsap.fromTo(words, { autoAlpha: 0, y: 22 }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.62,
      stagger: 0.055,
      ease: "power3.out",
      scrollTrigger: { trigger: heading, start: "top 84%", once: true }
    });
  });

  const cardSelector = ".svc li, .gal li, .steps li, .prices li";
  const useGsapCards = () => {
    gsap.utils.toArray(cardSelector).forEach((card, index) => {
      gsap.fromTo(card, { autoAlpha: 0, y: 24, scale: 0.97 }, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.62,
        delay: (index % 4) * 0.055,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 91%", once: true }
      });
    });

    window.replayGalleryMotion = items => {
      if (!items.length) return;
      gsap.fromTo(items, { autoAlpha: 0, y: 18, scale: 0.97 }, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.46,
        stagger: 0.055,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "opacity,visibility,transform"
      });
    };

    if (window.matchMedia("(hover: hover)").matches) {
      document.querySelectorAll(".svc li, .gal li, .prices li").forEach(card => {
        card.addEventListener("mouseenter", () => gsap.to(card, { y: -5, scale: 1.012, duration: 0.22, ease: "power2.out", overwrite: "auto" }));
        card.addEventListener("mouseleave", () => gsap.to(card, { y: 0, scale: 1, duration: 0.25, ease: "power2.out", overwrite: "auto" }));
      });
    }
  };

  const useMotionCards = ({ animate, hover, inView }) => {
    const revealed = new WeakSet();
    inView(cardSelector, card => {
      if (revealed.has(card)) return;
      revealed.add(card);
      const index = [...card.parentElement.children].indexOf(card);
      animate(card, { opacity: [0, 1], y: [24, 0], scale: [0.97, 1] }, {
        duration: 0.62,
        delay: (index % 4) * 0.055,
        ease: "easeOut"
      });
    }, { amount: 0.12 });

    if (window.matchMedia("(hover: hover)").matches) {
      hover(".svc li, .gal li, .prices li", card => {
        const animation = animate(card, { y: -5, scale: 1.012 }, { duration: 0.22, ease: "easeOut" });
        return () => {
          animation.stop();
          animate(card, { y: 0, scale: 1 }, { duration: 0.25, ease: "easeOut" });
        };
      });
    }

    window.replayGalleryMotion = items => items.forEach((card, index) => {
      animate(card, { opacity: [0, 1], y: [18, 0], scale: [0.97, 1] }, {
        duration: 0.46,
        delay: index * 0.055,
        ease: "easeOut"
      });
    });
  };

  if (location.protocol === "file:") {
    useGsapCards();
  } else {
    import("https://cdn.jsdelivr.net/npm/motion@12.23.12/+esm")
      .then(useMotionCards)
      .catch(error => {
        console.warn("Motion gagal dimuat; animasi kartu memakai GSAP.", error);
        useGsapCards();
      });
  }
})();
