(function () {
  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncToggle(theme) {
    if (!toggle) return;
    var dark = theme === "dark";
    toggle.setAttribute("aria-pressed", dark ? "true" : "false");
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }

  function applyTheme(theme, persist) {
    if (theme === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    syncToggle(theme);
    if (!persist) return;
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }

  applyTheme(currentTheme(), false);

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  requestAnimationFrame(function () {
    root.classList.add("theme-ready");
  });

  var links = Array.prototype.slice.call(document.querySelectorAll('.side nav a[href^="#"]'));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  function setActive(id) {
    links.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function syncActive() {
    if (!sections.length) return;
    var current = sections[0].id;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.55) current = section.id;
    });
    setActive(current);
  }

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      setActive(link.getAttribute("href").slice(1));
    });
  });

  if (sections.length) {
    syncActive();
    window.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("hashchange", syncActive);
  }

  var videos = document.querySelectorAll("video");
  if (!videos.length) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function play(video) {
    if (reduce) return;
    var attempt = video.play();
    if (attempt && attempt.catch) attempt.catch(function () {});
  }

  if (!("IntersectionObserver" in window)) {
    videos.forEach(function (video) {
      if (video.preload === "none") video.preload = "metadata";
      play(video);
    });
    return;
  }

  var videoObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (entry.isIntersecting) {
        if (video.preload === "none") video.preload = "metadata";
        play(video);
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, { rootMargin: "120px 0px", threshold: 0.2 });

  videos.forEach(function (video) { videoObserver.observe(video); });
})();
