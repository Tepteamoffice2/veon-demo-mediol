// Adds .is-visible to [data-reveal] elements when they enter the viewport.
// Items inside [data-reveal-group] follow their group: the group is watched with a zero margin,
// so the whole row appears together (each child keeps its own --reveal-delay).
// Content stays visible without JS and with prefers-reduced-motion.
const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
const groups = document.querySelectorAll<HTMLElement>("[data-reveal-group]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
  items.forEach((el) => { if (!el.closest("[data-reveal-group]")) io.observe(el); });

  const groupIo = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
        groupIo.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px", threshold: 0 });
  groups.forEach((g) => groupIo.observe(g));
}
