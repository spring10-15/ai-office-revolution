const scenarioLinks = Array.from(document.querySelectorAll(".scenario-nav a"));
const scenarioCards = Array.from(document.querySelectorAll("[data-scenario]"));
const revealCards = Array.from(
  document.querySelectorAll(
    ".dashboard-card, .data-table-card, .thesis-card, .framework-column, .roadmap-grid article, .question-grid article, .timeline article"
  )
);
const counterNodes = Array.from(document.querySelectorAll("[data-count]"));

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute("id");
      const link = scenarioLinks.find((item) => item.getAttribute("href") === `#${id}`);

      if (entry.isIntersecting) {
        scenarioLinks.forEach((item) => item.classList.remove("active"));
        if (link) {
          link.classList.add("active");
        }
      }
    });
  },
  {
    rootMargin: "-35% 0px -45% 0px",
    threshold: 0.2,
  }
);

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.18,
  }
);

scenarioCards.forEach((card) => {
  navObserver.observe(card);
  revealObserver.observe(card);
});

revealCards.forEach((card) => {
  revealObserver.observe(card);
});

const animateCount = (node) => {
  const target = Number(node.dataset.count);
  const duration = 900;
  const start = performance.now();

  const frame = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    node.textContent = String(Math.floor(progress * target));

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      node.textContent = String(target);
    }
  };

  requestAnimationFrame(frame);
};

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      animateCount(entry.target);
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.6 }
);

counterNodes.forEach((node) => counterObserver.observe(node));
