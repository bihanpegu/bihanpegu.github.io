const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Reveal RPG panels as they enter the screen.
const revealTargets = document.querySelectorAll('.about, .skills, .creator-band, .connect, .skill-card, .social-card');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach((item, index) => {
    item.style.transitionDelay = `${(index % 6) * 75}ms`;
    observer.observe(item);
  });
} else {
  revealTargets.forEach(item => item.classList.add('in-view'));
}
