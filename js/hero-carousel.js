/* ═══════════════════════════════════════════
   hero-carousel.js — Resilda's
   Full-bleed photo slider: fades between
   background photos, updates the bottom-right
   label and dots. Also drives the gold particles.
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Navbar height (used by hero-carousel.css's
         base .hero height calc as a fallback) ───── */
  function setNavbarHeight() {
    const navbar  = document.getElementById('navbar');
    const navbarH = navbar ? navbar.getBoundingClientRect().height : 72;
    document.documentElement.style.setProperty('--navbar-h', navbarH + 'px');
  }
  setNavbarHeight();
  window.addEventListener('resize', setNavbarHeight);
  window.addEventListener('orientationchange', () => setTimeout(setNavbarHeight, 300));


  /* ─── Hero photo slider ──────────────────── */
  const slider    = document.getElementById('heroSlider');
  const dotsWrap  = document.getElementById('heroDots');
  const labelEl   = document.getElementById('heroLabel');

  if (slider) {
    const slides = [...slider.querySelectorAll('.hero-slide')];
    const dots   = dotsWrap ? [...dotsWrap.querySelectorAll('.hero-dot')] : [];
    let current  = Math.max(0, slides.findIndex(s => s.classList.contains('active')));
    let timer;

    /* Image fails to load → just hide it, the gradient fallback behind shows through */
    slides.forEach(slide => {
      const img = slide.querySelector('img');
      if (!img) return;
      img.addEventListener('error', () => { img.style.display = 'none'; });
      if (img.complete && img.naturalWidth === 0) img.style.display = 'none';
    });

    function render(index) {
      slides.forEach((s, i) => s.classList.toggle('active', i === index));
      dots.forEach((d, i) => d.classList.toggle('active', i === index));

      if (labelEl) {
        const newLabel = slides[index].dataset.label || '';
        labelEl.style.opacity = 0;
        setTimeout(() => {
          labelEl.textContent = newLabel;
          labelEl.style.opacity = 1;
        }, 300);
      }

      updateHeroText(index);
    }

    function updateHeroText(index) {
      const heroText  = document.querySelector('.hero-text');
      const tagEl     = document.getElementById('heroTag');
      const titleEl   = document.getElementById('heroTitle');
      const taglineEl = document.getElementById('heroTagline');
      if (!heroText || !tagEl || !titleEl || !taglineEl) return;

      const slide      = slides[index];
      const newTag     = slide.dataset.tag;
      const newTitle   = slide.dataset.title;
      const newTagline = slide.dataset.tagline;
      if (!newTag && !newTitle && !newTagline) return;

      heroText.classList.add('is-fading');
      setTimeout(() => {
        if (newTag)     tagEl.textContent   = newTag;
        if (newTitle)   titleEl.innerHTML   = newTitle;
        if (newTagline) taglineEl.innerHTML = newTagline;
        heroText.classList.remove('is-fading');
      }, 350);
    }

    function next() {
      current = (current + 1) % slides.length;
      render(current);
    }

    function goTo(index) {
      current = index;
      render(current);
    }

    function startTimer() { timer = setInterval(next, 4500); }
    function stopTimer()  { clearInterval(timer); }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        stopTimer();
        goTo(i);
        startTimer();
      });
    });

    /* Touch swipe support */
    let touchStartX = 0;
    slider.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].clientX;
      stopTimer();
    }, { passive: true });
    slider.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          next();
        } else {
          goTo((current - 1 + slides.length) % slides.length);
        }
      }
      startTimer();
    }, { passive: true });

    render(current);
    startTimer();
  }


  /* ─── Gold Particles ─────────────────────── */
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    const hero = canvas.closest('.hero') || canvas.parentElement;
    W = canvas.width  = hero.offsetWidth;
    H = canvas.height = hero.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(true); }
    reset(initial = false) {
      this.x       = Math.random() * W;
      this.y       = initial ? Math.random() * H : H + 10;
      this.r       = Math.random() * 1.8 + 0.4;
      this.vy      = -(Math.random() * 0.4 + 0.15);
      this.vx      = (Math.random() - 0.5) * 0.25;
      this.life    = 0;
      this.maxLife = Math.random() * 180 + 120;
      this.twinkle = Math.random() * Math.PI * 2;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life++;
      this.twinkle += 0.04;
      if (this.life > this.maxLife || this.y < -10) this.reset();
    }
    draw() {
      const progress = this.life / this.maxLife;
      const fade     = progress < 0.15
        ? progress / 0.15
        : progress > 0.75
          ? 1 - (progress - 0.75) / 0.25
          : 1;
      const alpha = fade * (0.55 + 0.45 * Math.sin(this.twinkle)) * 0.9;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      const grd = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 2.5);
      grd.addColorStop(0,   'rgba(255,220,100,1)');
      grd.addColorStop(0.5, 'rgba(212,160,23,0.8)');
      grd.addColorStop(1,   'rgba(212,160,23,0)');
      ctx.fillStyle = grd;
      ctx.fill();
      ctx.restore();
    }
  }

  function initParticles() {
    const count = window.innerWidth <= 768 ? 35 : 70;
    particles = Array.from({ length: count }, () => new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }

  resize();
  initParticles();
  animate();

  window.addEventListener('resize', () => {
    resize();
    particles.forEach(p => p.reset(true));
  });

});