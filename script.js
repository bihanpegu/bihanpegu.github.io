// Update your social links and email in this file before publishing.
const SOCIAL_LINKS = {
  youtube: "https://www.youtube.com/@YOUR_CHANNEL_HANDLE",
  instagram: "https://www.instagram.com/YOUR_USERNAME/",
  facebook: "https://www.facebook.com/YOUR_PROFILE/"
};
const CONTACT_EMAIL = "YOUR-EMAIL@example.com";

document.getElementById("year").textContent = new Date().getFullYear();

// Reveal sections gently as they enter the screen.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Fill social links from the settings above. Placeholder URLs are disabled.
document.querySelectorAll("[data-link-placeholder]").forEach(link => {
  const key = link.dataset.linkPlaceholder;
  const url = SOCIAL_LINKS[key];
  if (url && !url.includes("YOUR_")) {
    link.href = url;
  } else {
    link.href = "#";
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("Add your " + key + " profile URL in script.js first.");
    });
  }
});

const emailLink = document.querySelector("[data-email-placeholder]");
if (CONTACT_EMAIL && !CONTACT_EMAIL.includes("YOUR-")) {
  emailLink.href = "mailto:" + CONTACT_EMAIL;
} else {
  emailLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Add your email address in script.js first.");
  });
}

// Music only starts after the visitor presses Play. Add your own permitted
// audio file as assets/music.mp3. Browsers block automatic audio playback.
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add("playing");
      musicToggle.setAttribute("aria-pressed", "true");
      musicToggle.setAttribute("aria-label", "Pause background music");
      musicLabel.textContent = "Pause music";
    } catch (error) {
      alert("To use background music, add your audio file named music.mp3 inside the assets folder.");
    }
  } else {
    music.pause();
    musicToggle.classList.remove("playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.setAttribute("aria-label", "Play background music");
    musicLabel.textContent = "Play music";
  }
});
