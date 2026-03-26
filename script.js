const initSmoothAnchors = () => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    });
  });
};

const initStoryScroll = () => {
  if (!window.gsap) return;

  if (window.ScrollTrigger) {
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  const sections = document.querySelectorAll("[data-story-section]");

  const buildTimeline = (section, endValue) => {
    const title = section.querySelector(".story-title");
    const image = section.querySelector(".story-image img");
    const overlay = section.querySelector(".story-overlay");
    const steps = section.querySelectorAll(".story-step");
    if (!title || !steps.length) return;

    gsap.set(steps, { opacity: 0, y: 18 });
    gsap.set(title, { opacity: 1, y: 0 });
    if (image) {
      gsap.set(image, { opacity: 0, scale: 1.02 });
    }
    if (overlay) {
      gsap.set(overlay, { opacity: 0.2 });
    }

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: endValue,
        scrub: true,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    if (image) {
      timeline.to(image, { opacity: 1, scale: 1, duration: 0.4, ease: "none" });
    }

    timeline
      .to({}, { duration: 0.15 })
      .to(title, { opacity: 0, y: -40, duration: 0.3, ease: "none" })
      .to({}, { duration: 0.25 })
      .to(steps, { opacity: 1, y: 0, stagger: 0.2, duration: 0.6, ease: "none" }, "+=0.05");

    if (overlay) {
      timeline.to(overlay, { opacity: 1, duration: 1.2, ease: "none" });
    }
    if (image) {
      timeline.to(image, { opacity: 0.05, duration: 1.2, ease: "none" }, "<");
    }
  };

  const mm = gsap.matchMedia();
  mm.add("(max-width: 900px)", () => {
    sections.forEach((section) => {
      const title = section.querySelector(".story-title");
      const steps = section.querySelectorAll(".story-step");
      const image = section.querySelector(".story-image img");
      const overlay = section.querySelector(".story-overlay");
      if (title) gsap.set(title, { opacity: 1, y: 0 });
      if (steps.length) gsap.set(steps, { opacity: 1, y: 0 });
      if (image) gsap.set(image, { opacity: 1, scale: 1 });
      if (overlay) gsap.set(overlay, { opacity: 0.35 });
    });
  });
  mm.add("(min-width: 901px)", () => {
    sections.forEach((section) => buildTimeline(section, "+=200%"));
  });

  if (window.ScrollTrigger) {
    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
    });
  }
};

initSmoothAnchors();
initStoryScroll();
