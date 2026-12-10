
// Social links and contact information
const SOCIAL_LINKS = {
  youtube: "https://www.youtube.com/@sakuranight7",
  instagram: "https://www.instagram.com/_bihan_pegu/",
  telegram: "https://t.me/+K4dIx2cZKsFjYTY1"
};

const CONTACT_EMAIL = "foranybusinessenquirydm@gmail.com";

// Update copyright year automatically
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Reveal sections gently as they enter the screen
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealItems.forEach(item => observer.observe(item));

} else {
  revealItems.forEach(item => {
    item.classList.add("visible");
  });
}

// Fill social media links
document.querySelectorAll("[data-link-placeholder]").forEach(link => {
  const key = link.dataset.linkPlaceholder;
  const url = SOCIAL_LINKS[key];

  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});

// Set contact email
const emailLink = document.querySelector("[data-email-placeholder]");

if (emailLink) {
  emailLink.href = "mailto:" + CONTACT_EMAIL;
}

// Background music controls
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

if (music && musicToggle && musicLabel) {

  musicToggle.addEventListener("click", async () => {

    if (music.paused) {

      try {
        await music.play();

        musicToggle.classList.add("playing");
        musicToggle.setAttribute("aria-pressed", "true");
        musicToggle.setAttribute(
          "aria-label",
          "Pause background music"
        );

        musicLabel.textContent = "Pause music";

      } catch (error) {
        alert(
          "Add your music.mp3 file inside the assets folder."
        );
      }

    } else {

      music.pause();

      musicToggle.classList.remove("playing");
      musicToggle.setAttribute("aria-pressed", "false");
      musicToggle.setAttribute(
        "aria-label",
        "Play background music"
      );

      musicLabel.textContent = "Play music";
    }

  });

}
