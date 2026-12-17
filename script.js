const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Subtle reveal animation for sections and cards.
const revealTargets = document.querySelectorAll('.about, .skills, .creator-band, .connect, .skill-card, .social-card');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(item => observer.observe(item));
} else {
  revealTargets.forEach(item => item.classList.add('in-view'));
}
