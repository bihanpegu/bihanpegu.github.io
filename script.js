(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Short boot sequence
  window.addEventListener('load', () => setTimeout(() => $('#bootScreen')?.classList.add('done'), 650));
  $('#year').textContent = new Date().getFullYear();

  // Animated star / data-particle field
  const canvas = $('#starfield');
  const ctx = canvas?.getContext('2d');
  let particles = [], width = 0, height = 0, raf = 0;
  const isMobile = window.matchMedia('(max-width: 650px), (pointer: coarse)').matches;
  let lastFrame = 0;
  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const particleLimit = isMobile ? 18 : 38;
    particles = Array.from({ length: Math.min(particleLimit, Math.floor(width / (isMobile ? 28 : 24))) }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 1.25 + .25, speed: Math.random() * .22 + .06,
      alpha: Math.random() * .45 + .12, drift: (Math.random() - .5) * .12
    }));
  }
  function drawParticles(timestamp = 0) {
    if (!ctx || document.hidden) return;
    if (timestamp - lastFrame < 33) { raf = requestAnimationFrame(drawParticles); return; }
    lastFrame = timestamp;
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.y -= p.speed; p.x += p.drift;
      if (p.y < -4) { p.y = height + 4; p.x = Math.random() * width; }
      if (p.x < -4) p.x = width + 4; if (p.x > width + 4) p.x = -4;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(197,151,255,${p.alpha})`; ctx.fill();
    }
    raf = requestAnimationFrame(drawParticles);
  }
  if (ctx && !reducedMotion) {
    resizeCanvas(); drawParticles();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else { lastFrame = 0; raf = requestAnimationFrame(drawParticles); }
    });
  }

  // Pointer aura + subtle player card tilt
  const aura = $('#cursorAura');
  if (window.matchMedia('(pointer:fine)').matches && !reducedMotion) {
    window.addEventListener('pointermove', e => {
      if (aura) { aura.style.left = e.clientX + 'px'; aura.style.top = e.clientY + 'px'; }
      const card = $('#playerCard');
      if (card) {
        const r = card.getBoundingClientRect();
        if (e.clientX >= r.left - 50 && e.clientX <= r.right + 50 && e.clientY >= r.top - 50 && e.clientY <= r.bottom + 50) {
          const rx = ((e.clientY - (r.top + r.height / 2)) / r.height) * -5;
          const ry = ((e.clientX - (r.left + r.width / 2)) / r.width) * 6;
          card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
        } else card.style.transform = 'rotateX(0) rotateY(0)';
      }
    }, { passive: true });
  }

  // Reveal-on-scroll
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, obs) => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
    }), { threshold: .12 });
    revealItems.forEach(el => observer.observe(el));
  } else revealItems.forEach(el => el.classList.add('visible'));

  // Rotating developer role label
  const roleText = $('#roleText');
  const roles = ['Android Developer', 'Java Programmer', 'Web Developer', 'Digital Creator', 'UI/UX Explorer'];
  let roleIndex = 0;
  if (roleText && !reducedMotion) setInterval(() => {
    roleText.classList.add('role-out');
    setTimeout(() => { roleIndex = (roleIndex + 1) % roles.length; roleText.textContent = roles[roleIndex]; roleText.classList.remove('role-out'); }, 220);
  }, 2400);

  // Skill cards update the inspector panel
  const skillTitle = $('#skillTitle'), skillDetail = $('#skillDetail');
  $$('.skill-card').forEach(card => card.addEventListener('click', () => {
    $$('.skill-card').forEach(item => item.classList.remove('selected'));
    card.classList.add('selected');
    if (skillTitle) skillTitle.textContent = card.dataset.skill.toUpperCase();
    if (skillDetail) skillDetail.textContent = card.dataset.detail;
  }));

  // Expandable quest log entries
  $$('.quest-expand').forEach(button => button.addEventListener('click', () => {
    const item = button.closest('.quest-item');
    const open = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
    button.firstChild.textContent = open ? 'HIDE QUEST DETAILS ' : 'VIEW QUEST DETAILS ';
  }));

  // Mobile navigation
  const menu = $('#menuToggle'), nav = $('.main-nav');
  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  $$('.nav-link').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false');
  }));

  // Highlight current section in navigation
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
      }
    }), { rootMargin: '-35% 0px -55% 0px' });
    ['home', 'profile', 'skills', 'quests', 'projects'].forEach(id => { const el = document.getElementById(id); if (el) sectionObserver.observe(el); });
  }

  // User-initiated background music (browsers block autoplay)
  const music = $('#backgroundMusic'), musicToggle = $('#musicToggle'), musicLabel = $('#musicLabel');
  musicToggle?.addEventListener('click', async () => {
    if (!music) return;
    if (music.paused) {
      try {
        await music.play(); musicToggle.classList.add('playing');
        musicToggle.setAttribute('aria-pressed', 'true'); musicToggle.setAttribute('aria-label', 'Pause background music');
        musicLabel.textContent = 'SOUND ON';
      } catch (_) { showToast('Music could not be played. Check assets/music.mp3.'); }
    } else {
      music.pause(); musicToggle.classList.remove('playing');
      musicToggle.setAttribute('aria-pressed', 'false'); musicToggle.setAttribute('aria-label', 'Play background music');
      musicLabel.textContent = 'SOUND OFF';
    }
  });

  let toastTimer;
  function showToast(message) {
    const toast = $('#toast'); if (!toast) return;
    toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }
})();
