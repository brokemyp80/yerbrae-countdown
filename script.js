const countdownDate = new Date("2027-01-11T00:00:00-05:00").getTime();

const countdownFunction = setInterval(() => {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerHTML = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerHTML = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerHTML = seconds < 10 ? "0" + seconds : seconds;

    if (distance < 0) {
        clearInterval(countdownFunction);
        document.getElementById("countdown").innerHTML = "Launched!";
    }
}, 1000);
function setupCountdownBackground() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const video = document.createElement("video");

  video.className = "countdown-background-video";
  video.defaultMuted = true;
  video.muted = true;
  video.autoplay = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute("aria-hidden", "true");
  document.body.prepend(video);

  function playOnTap() {
    if (!reducedMotion.matches) {
      video.play().catch(() => {});
    }
  }

  function syncMotionPreference() {
    if (reducedMotion.matches) {
      video.pause();
      window.removeEventListener("click", playOnTap);
      return;
    }

    if (!video.hasAttribute("src")) {
      video.src = "./background.mp4";
    }

    video.play().catch(() => {
      if (!reducedMotion.matches) {
        window.addEventListener("click", playOnTap, { once: true });
      }
    });
  }

  syncMotionPreference();
  reducedMotion.addEventListener("change", syncMotionPreference);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupCountdownBackground);
} else {
  setupCountdownBackground();
}

}
