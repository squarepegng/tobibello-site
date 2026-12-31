(function () {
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

  var observer = new IntersectionObserver(function (entries) {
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

  videos.forEach(function (video) { observer.observe(video); });
})();
