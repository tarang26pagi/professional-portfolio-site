const items = document.querySelectorAll(
  ".section, .timeline-item, .skill-card, .edu-card, .achievement-card, .hero-stats article"
);

items.forEach((item) => item.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

items.forEach((item) => observer.observe(item));
