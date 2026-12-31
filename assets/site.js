document.documentElement.classList.remove("no-js");
const root = document.documentElement;
const themeBtn = document.querySelector("[data-theme-toggle]");
function currentTheme() { return root.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  try { localStorage.setItem("theme", theme); } catch (e) {}
  if (themeBtn) themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}
applyTheme(currentTheme());
themeBtn?.addEventListener("click", () => applyTheme(currentTheme() === "dark" ? "light" : "dark"));

const copyBtn = document.querySelector("[data-copy-email]");
copyBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("tobijohnbello@gmail.com");
    copyBtn.textContent = "Copied";
    setTimeout(() => { copyBtn.textContent = "Copy email"; }, 1400);
  } catch (e) {
    copyBtn.textContent = "tobijohnbello@gmail.com";
  }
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
