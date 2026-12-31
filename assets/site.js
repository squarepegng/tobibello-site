document.documentElement.classList.remove("no-js");

const root = document.documentElement;
const themeBtn = document.querySelector("[data-theme-toggle]");
function currentTheme() { return root.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  try { localStorage.setItem("theme", theme); } catch (e) {}
  if (themeBtn) {
    themeBtn.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " mode");
    themeBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }
}
applyTheme(currentTheme());
themeBtn?.addEventListener("click", () => applyTheme(currentTheme() === "dark" ? "light" : "dark"));

const preview = document.querySelector(".preview");
const previewImg = preview?.querySelector("img");
function showPreview(src, alt) {
  if (!preview || !previewImg || matchMedia("(max-width: 760px)").matches) return;
  previewImg.src = src;
  previewImg.alt = alt || "";
  preview.classList.add("on");
}
function hidePreview() { preview?.classList.remove("on"); }
document.querySelectorAll("[data-preview]").forEach((el) => {
  el.addEventListener("mouseenter", () => showPreview(el.dataset.preview, el.dataset.previewAlt));
  el.addEventListener("focus", () => showPreview(el.dataset.preview, el.dataset.previewAlt));
  el.addEventListener("mouseleave", hidePreview);
  el.addEventListener("blur", hidePreview);
});

const clips = document.querySelectorAll(".video-file video, video.case-cover");
if (clips.length && "IntersectionObserver" in window) {
  const vo = new IntersectionObserver((entries) => entries.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { if (v.preload === "none") v.preload = "auto"; v.play().catch(() => {}); }
    else v.pause();
  }), { threshold: 0.3 });
  clips.forEach((v) => vo.observe(v));
}
