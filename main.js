// ============================================
// EXPERTOS — MAIN JS
// GSAP + ScrollTrigger animations
// ============================================

// Wait for GSAP to load
window.addEventListener('load', () => {
  gsap.registerPlugin(ScrollTrigger);

  // ── Progress bar ──────────────────────────
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    document.getElementById('progress-bar').style.width = pct + '%';
  }, { passive: true });

  // ── Nav dots ──────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const dots = document.querySelectorAll('.nav-dot');
  
  const updateDots = () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - window.innerHeight / 2) current = s.id;
    });
    dots.forEach(d => {
      d.classList.toggle('active', d.dataset.target === current);
    });
  };
  window.addEventListener('scroll', updateDots, { passive: true });
  dots.forEach(d => {
    d.addEventListener('click', () => {
      document.getElementById(d.dataset.target)?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ── Hero animations ───────────────────────
  const heroTl = gsap.timeline();
  heroTl
    .from('.hero-eyebrow', { opacity: 0, y: 20, duration: 0.6 })
    .from('.hero-title-1', { opacity: 0, y: 60, duration: 0.8 }, '-=0.2')
    .from('.hero-title-2', { opacity: 0, y: 60, duration: 0.8 }, '-=0.5')
    .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.6 }, '-=0.3')
    .from('.hero-cta', { opacity: 0, y: 20, scale: 0.95, duration: 0.5 }, '-=0.2')
    .from('.hero-scroll-hint', { opacity: 0, duration: 0.5 }, '-=0.1');

  // ── Generic fade-up on scroll ─────────────
  gsap.utils.toArray('.fade-up').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0,
        duration: 0.8,
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      }
    );
  });

  // ── Stagger children ──────────────────────
  gsap.utils.toArray('.stagger-children').forEach(container => {
    gsap.fromTo(container.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        stagger: 0.15,
        scrollTrigger: { trigger: container, start: 'top 80%', toggleActions: 'play none none none' }
      }
    );
  });

  // ── SECTION 2: Qué es Expertos — pin ──────
  ScrollTrigger.create({
    trigger: '#que-es',
    start: 'top top',
    end: '+=600',
    pin: true,
    scrub: 1,
  });

  gsap.fromTo('#que-es .reveal-text',
    { opacity: 0, x: -60 },
    {
      opacity: 1, x: 0,
      duration: 1,
      scrollTrigger: { trigger: '#que-es', start: 'top 70%' }
    }
  );

  // ── SECTION 3: Referencias ────────────────
  gsap.fromTo('.ref-card',
    { opacity: 0, scale: 0.85, y: 30 },
    {
      opacity: 1, scale: 1, y: 0,
      stagger: 0.2,
      duration: 0.7,
      scrollTrigger: { trigger: '#referencias', start: 'top 75%' }
    }
  );

  // ── SECTION 4: Modelo sponsor — pin ───────
  ScrollTrigger.create({
    trigger: '#modelo',
    start: 'top top',
    end: '+=800',
    pin: true,
    scrub: 1,
  });

  gsap.fromTo('#modelo .sponsor-card',
    { opacity: 0, y: 80 },
    {
      opacity: 1, y: 0,
      duration: 1,
      scrollTrigger: { trigger: '#modelo', start: 'top 70%' }
    }
  );

  gsap.fromTo('#modelo .checklist li',
    { opacity: 0, x: -30 },
    {
      opacity: 1, x: 0,
      stagger: 0.12,
      duration: 0.5,
      scrollTrigger: { trigger: '#modelo .checklist', start: 'top 80%' }
    }
  );

  // ── SECTION 5: KPIs ───────────────────────
  const counters = document.querySelectorAll('[data-count]');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        const target = parseFloat(entry.target.dataset.count);
        const prefix = entry.target.dataset.prefix || '';
        const suffix = entry.target.dataset.suffix || '';
        animateCounter(entry.target, target, 2000, prefix, suffix);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObs.observe(c));

  function animateCounter(el, target, duration, prefix, suffix) {
    const start = performance.now();
    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = prefix + value.toLocaleString('es-CL') + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  // ── SECTION 6: Chart.js ───────────────────
  let chartInited = false;
  const chartObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !chartInited) {
      chartInited = true;
      initChart();
    }
  }, { threshold: 0.4 });
  const chartSection = document.getElementById('crecimiento');
  if (chartSection) chartObs.observe(chartSection);

  function initChart() {
    const ctx = document.getElementById('growthChart')?.getContext('2d');
    if (!ctx) return;
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mes 1', 'Mes 2', 'Mes 3', 'Mes 4', 'Mes 5', 'Mes 6'],
        datasets: [
          {
            label: 'Views (miles)',
            data: [12, 28, 55, 90, 130, 200],
            borderColor: '#c8ff00',
            backgroundColor: 'rgba(200,255,0,0.08)',
            borderWidth: 2.5,
            pointBackgroundColor: '#c8ff00',
            pointRadius: 5,
            fill: true,
            tension: 0.4
          },
          {
            label: 'Alcance de marca (miles)',
            data: [5, 14, 30, 55, 85, 140],
            borderColor: '#9b5cf6',
            backgroundColor: 'rgba(155,92,246,0.08)',
            borderWidth: 2.5,
            pointBackgroundColor: '#9b5cf6',
            pointRadius: 5,
            fill: true,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 1500, easing: 'easeInOutQuart' },
        plugins: {
          legend: { labels: { color: 'rgba(242,240,255,0.7)', font: { family: 'DM Sans', size: 13 } } },
          tooltip: {
            backgroundColor: '#16162a',
            titleColor: '#c8ff00',
            bodyColor: 'rgba(242,240,255,0.8)',
            borderColor: 'rgba(155,92,246,0.4)',
            borderWidth: 1
          }
        },
        scales: {
          x: { ticks: { color: 'rgba(242,240,255,0.5)' }, grid: { color: 'rgba(255,255,255,0.05)' } },
          y: { ticks: { color: 'rgba(242,240,255,0.5)' }, grid: { color: 'rgba(255,255,255,0.05)' } }
        }
      }
    });
  }

  // ── SECTION 7: Plataformas ────────────────
  gsap.fromTo('.platform-pill',
    { opacity: 0, scale: 0.8 },
    {
      opacity: 1, scale: 1,
      stagger: 0.1,
      duration: 0.5,
      scrollTrigger: { trigger: '#plataformas', start: 'top 80%' }
    }
  );

  // ── SECTION 8: Cierre — pin ───────────────
  ScrollTrigger.create({
    trigger: '#cierre',
    start: 'top top',
    end: '+=600',
    pin: true,
    scrub: 1,
  });

  gsap.fromTo('#cierre .closing-logo',
    { opacity: 0, scale: 0.7 },
    {
      opacity: 1, scale: 1,
      duration: 1,
      scrollTrigger: { trigger: '#cierre', start: 'top 70%' }
    }
  );

  gsap.fromTo('#cierre .closing-text',
    { opacity: 0, y: 40 },
    {
      opacity: 1, y: 0,
      duration: 0.8,
      delay: 0.3,
      scrollTrigger: { trigger: '#cierre', start: 'top 70%' }
    }
  );

  updateDots();
});
