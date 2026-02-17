// Fade-in kortit scrollissa
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");

    // jos ei löydy kortteja, lopeta
    if (!cards.length) return;

    const obs = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in");
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    cards.forEach((c, i) => {
        // pieni porrastus
        c.style.transitionDelay = `${i * 70}ms`;
        obs.observe(c);
    });
});
// Kevyt parallax hero-taustalle
(() => {
  const hero = document.querySelector(".section.hero");
  if (!hero) return;

  let ticking = false;

  const onScroll = () => {
    if (ticking) return;
    ticking = true;

    window.requestAnimationFrame(() => {
      const y = window.scrollY || 0;
      // pieni liike, ei överi
      const offset = Math.min(y * 0.18, 120);
      hero.style.backgroundPosition = `center calc(50% + ${offset}px)`;
      ticking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
document.addEventListener("DOMContentLoaded", () => {
  // merkitään elementit joita halutaan paljastaa scrollissa
  const targets = document.querySelectorAll(".card, .panel, .map-wrap, .section h2, .section .meta");

  targets.forEach(el => el.classList.add("reveal"));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => io.observe(el));
});
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".faq-toggle-all");
  if (!btn) return;

  const section = btn.closest("#faq") || btn.closest(".section") || document;
  const items = section.querySelectorAll("details.faq-item");
  if (!items.length) return;

  const shouldOpen = btn.getAttribute("data-open") !== "1";

  items.forEach((d) => (d.open = shouldOpen));

  btn.setAttribute("data-open", shouldOpen ? "1" : "0");
  btn.textContent = shouldOpen ? "Sulje kaikki" : "Avaa kaikki";
});
