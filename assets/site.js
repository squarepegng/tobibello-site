document.documentElement.classList.remove("no-js");
const root = document.documentElement;
const themeBtn = document.querySelector("[data-theme-toggle]");
function currentTheme() { return root.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  try { localStorage.setItem("theme", theme); } catch (e) {}
  themeBtn?.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " mode");
  themeBtn?.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
}
applyTheme(currentTheme());
themeBtn?.addEventListener("click", () => applyTheme(currentTheme() === "dark" ? "light" : "dark"));

const clips = document.querySelectorAll("video");
if (clips.length && "IntersectionObserver" in window) {
  const vo = new IntersectionObserver((entries) => entries.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { if (v.preload === "none") v.preload = "auto"; v.play().catch(() => {}); }
    else if (!v.classList.contains("hero-video")) v.pause();
  }), { threshold: 0.35 });
  clips.forEach((v) => vo.observe(v));
}
