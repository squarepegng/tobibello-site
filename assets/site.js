// Portfolio behaviours: theme, menu, light scroll reveals, case-study video.
document.documentElement.classList.remove("no-js");

const root = document.documentElement;
const themeBtn = document.querySelector("[data-theme-toggle]");

function currentTheme() {
  return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  try { localStorage.setItem("theme", theme); } catch (e) {}
  if (themeBtn) {
    const next = theme === "dark" ? "light" : "dark";
    themeBtn.setAttribute("aria-label", "Switch to " + next + " mode");
    themeBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }
}

applyTheme(currentTheme());
themeBtn?.addEventListener("click", () => applyTheme(currentTheme() === "dark" ? "light" : "dark"));

const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");
toggle?.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
menu?.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  })
);

const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const reveals = document.querySelectorAll(".reveal");
if (!calm && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

const clips = document.querySelectorAll(".video-file video, video.case-cover");
if (clips.length && "IntersectionObserver" in window) {
  const vo = new IntersectionObserver((entries) => entries.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) {
      if (v.preload === "none") v.preload = "auto";
      v.play().catch(() => {});
    } else v.pause();
  }), { threshold: 0.35 });
  clips.forEach((v) => vo.observe(v));
} else {
  clips.forEach((v) => { v.play().catch(() => {}); });
}
