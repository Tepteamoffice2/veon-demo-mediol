// Page behaviour: header state, mobile menu, the bottom action bar and the marker on the problems axis.
// Everything works as plain links without this script.
const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

// Header gets a hairline and a smaller logo after the first screen.
const header = document.querySelector<HTMLElement>("[data-header]");
const hero = document.getElementById("hero");
const bar = document.querySelector<HTMLElement>("[data-action-bar]");
if (hero && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([entry]) => {
    const past = !entry.isIntersecting;
    header?.classList.toggle("is-scrolled", past);
    bar?.classList.toggle("is-shown", past);
  }, { rootMargin: "-25% 0px 0px 0px" });
  io.observe(hero);
} else {
  bar?.classList.add("is-shown");
}

// Mobile menu: full screen, Escape and links close it, focus returns to the button.
const menu = document.querySelector<HTMLElement>("[data-menu]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");
function setMenu(open: boolean): void {
  if (!menu || !openBtn) return;
  menu.hidden = !open;
  openBtn.setAttribute("aria-expanded", String(open));
  root.style.overflow = open ? "hidden" : "";
  if (open) closeBtn?.focus();
  else openBtn.focus({ preventScroll: true });
}
openBtn?.addEventListener("click", () => setMenu(true));
closeBtn?.addEventListener("click", () => setMenu(false));
menu?.querySelectorAll<HTMLAnchorElement>("[data-menu-link]").forEach((a) => {
  a.addEventListener("click", () => {
    if (!menu || !openBtn) return;
    menu.hidden = true;
    openBtn.setAttribute("aria-expanded", "false");
    root.style.overflow = "";
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu && !menu.hidden) setMenu(false);
});
window.matchMedia("(min-width: 64rem)").addEventListener("change", (e) => {
  if (e.matches && menu && !menu.hidden) setMenu(false);
});

// Problems: the gold marker slides along the axis to the row under the pointer or focus.
const index = document.querySelector<HTMLElement>("[data-index]");
const marker = index?.querySelector<HTMLElement>("[data-marker]");
if (index && marker) {
  const place = (row: HTMLElement): void => {
    const top = row.getBoundingClientRect().top - index.getBoundingClientRect().top;
    marker.style.setProperty("--y", `${Math.round(top)}px`);
    marker.style.setProperty("--h", `${Math.round(row.offsetHeight)}px`);
    index.classList.add("has-marker");
  };
  const fine = window.matchMedia("(hover: hover)");
  index.querySelectorAll<HTMLElement>(".row").forEach((row) => {
    row.addEventListener("pointerenter", () => { if (fine.matches || reduce.matches) place(row); });
    row.addEventListener("focus", () => place(row));
  });
  index.addEventListener("pointerleave", () => index.classList.remove("has-marker"));
  index.addEventListener("focusout", (e) => {
    if (!index.contains(e.relatedTarget as Node | null)) index.classList.remove("has-marker");
  });
}
