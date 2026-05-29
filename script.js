/* ============================================================
   SkillCraft Technology — script.js
   - Waterfall canvas animation
   - Falling leaves
   - Navbar: scroll colour change (nature vs pink-violet)
   - Active link tracking
   - Hamburger menu
   - Scroll progress bar
   - Scroll reveal animations
   ============================================================ */
 
/* ============================================================
   1. WATER FLOW CANVAS (animated streaks over the real photo)
   ============================================================ */
(function initWaterFlow() {
  const canvas = document.getElementById('waterFlowCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
 
  function resize() {
    canvas.width = canvas.offsetWidth || window.innerWidth;
    canvas.height = canvas.offsetHeight || window.innerHeight;
    buildStreaks();
  }
 
  let streaks = [];
 
  function buildStreaks() {
    const W = canvas.width, H = canvas.height;
    streaks = [];
 
    // Main vertical waterfall streams — concentrated in center
    for (let i = 0; i < 60; i++) {
      // Cluster streams in the central/right area to follow the photo's falls
      const zone = Math.random();
      let x;
      if (zone < 0.5) x = W * 0.3 + Math.random() * W * 0.2;      // left fall
      else if (zone < 0.85) x = W * 0.5 + Math.random() * W * 0.2; // center fall
      else x = Math.random() * W;                                     // scattered
 
      streaks.push({
        x,
        y: Math.random() * H,
        length: 40 + Math.random() * 120,
        speed: 2 + Math.random() * 5,
        opacity: 0.1 + Math.random() * 0.35,
        width: 0.8 + Math.random() * 2.5,
        drift: (Math.random() - 0.5) * 0.2,
        phase: Math.random() * Math.PI * 2,
        // colour: mostly white/light-blue (waterfall whites)
        hue: Math.random() < 0.7 ? 'white' : 'teal'
      });
    }
 
    // Foam bubble particles at the base
    for (let i = 0; i < 30; i++) {
      streaks.push({
        type: 'bubble',
        x: W * 0.25 + Math.random() * W * 0.5,
        y: H * 0.7 + Math.random() * H * 0.3,
        r: 1 + Math.random() * 3,
        opacity: 0.15 + Math.random() * 0.3,
        vy: -0.2 - Math.random() * 0.6,
        vx: (Math.random() - 0.5) * 0.4,
        phase: Math.random() * Math.PI * 2,
        life: Math.random()
      });
    }
  }
 
  resize();
  window.addEventListener('resize', resize);
 
  let frame = 0;
 
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;
    const W = canvas.width, H = canvas.height;
 
    streaks.forEach(s => {
      if (s.type === 'bubble') {
        // Bubble
        s.life += 0.005;
        if (s.life > 1) {
          s.life = 0;
          s.x = W * 0.25 + Math.random() * W * 0.5;
          s.y = H * 0.75 + Math.random() * H * 0.2;
        }
        s.x += s.vx;
        s.y += s.vy;
        const alpha = s.opacity * Math.sin(s.life * Math.PI);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
        return;
      }
 
      // Streak movement
      s.y += s.speed;
      s.x += s.drift;
      if (s.y - s.length > H) {
        s.y = -s.length;
        // Reset x to maintain clustering
        const zone = Math.random();
        if (zone < 0.5) s.x = W * 0.3 + Math.random() * W * 0.2;
        else if (zone < 0.85) s.x = W * 0.5 + Math.random() * W * 0.2;
        else s.x = Math.random() * W;
      }
 
      const shimmer = 0.75 + 0.25 * Math.sin(frame * 0.04 + s.phase);
      const alpha = s.opacity * shimmer;
 
      const grad = ctx.createLinearGradient(s.x, s.y - s.length, s.x + s.drift * 8, s.y);
      if (s.hue === 'white') {
        grad.addColorStop(0, `rgba(255,255,255,0)`);
        grad.addColorStop(0.4, `rgba(255,255,255,${alpha * 0.8})`);
        grad.addColorStop(0.7, `rgba(220,240,255,${alpha})`);
        grad.addColorStop(1, `rgba(200,235,255,0)`);
      } else {
        grad.addColorStop(0, `rgba(168,230,228,0)`);
        grad.addColorStop(0.5, `rgba(168,230,228,${alpha})`);
        grad.addColorStop(1, `rgba(91,191,188,0)`);
      }
 
      ctx.beginPath();
      ctx.moveTo(s.x, s.y - s.length);
      ctx.lineTo(s.x + s.drift * 8, s.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = s.width;
      ctx.lineCap = 'round';
      ctx.stroke();
    });
 
    // Mist glow at bottom — subtle radial bloom
    const mistGrad = ctx.createRadialGradient(W * 0.5, H, 10, W * 0.5, H, H * 0.45);
    mistGrad.addColorStop(0, `rgba(200, 240, 235, ${0.06 + 0.03 * Math.sin(frame * 0.015)})`);
    mistGrad.addColorStop(1, 'rgba(200, 240, 235, 0)');
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, 0, W, H);
 
    requestAnimationFrame(draw);
  }
 
  draw();
})();
 
 
/* ============================================================
   2. FALLING LEAVES
   ============================================================ */
(function initLeaves() {
  const container = document.getElementById('fallingLeaves');
  if (!container) return;
 
  const EMOJIS = ['🍃', '🌿', '🍀', '🌱', '🍂'];
  const LEAF_COUNT = 18;
 
  for (let i = 0; i < LEAF_COUNT; i++) {
    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
 
    const left = Math.random() * 100;
    const duration = 8 + Math.random() * 12;
    const delay = Math.random() * 15;
    const size = 0.8 + Math.random() * 0.8;
 
    leaf.style.cssText = `
      left: ${left}%;
      font-size: ${size}rem;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
    `;
    container.appendChild(leaf);
  }
})();
 
 
/* ============================================================
   3. NAVBAR — Scroll colour change + Active tracking
   ============================================================ */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('navLinks');
  const scrollProgress = document.getElementById('scrollProgress');
 
  if (!navbar) return;
 
  // Determine which section is currently dominant in viewport
  function getActiveSection() {
    let active = null;
    let maxVisible = 0;
 
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      if (visible > maxVisible) {
        maxVisible = visible;
        active = section.id;
      }
    });
    return active;
  }
 
  // Determine if we're past the first section (hero)
  function isInNatureZone() {
    const heroSection = document.getElementById('home');
    if (!heroSection) return true;
    const rect = heroSection.getBoundingClientRect();
    // In nature zone if hero bottom is still visible (past navbar height)
    return rect.bottom > 80;
  }
 
  function updateNavbar() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
 
    // Update progress bar
    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
 
    const inNature = isInNatureZone();
 
    // Remove old theme classes
    navbar.classList.remove('scrolled-nature', 'scrolled-pv', 'theme-nature', 'theme-pv');
 
    if (scrollY > 50) {
      // Apply correct scrolled style
      navbar.classList.add(inNature ? 'scrolled-nature' : 'scrolled-pv');
    }
 
    // Theme class for active link colouring
    navbar.classList.add(inNature ? 'theme-nature' : 'theme-pv');
 
    // Active link
    const activeId = getActiveSection();
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('data-section') === activeId);
    });
  }
 
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar(); // Run on load
 
  // Hamburger toggle
  if (hamburger && navLinksList) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinksList.classList.toggle('open');
    });
 
    // Close on link click (mobile)
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinksList.classList.remove('open');
      });
    });
  }
 
  // Smooth scroll offset (accounting for fixed navbar)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });
})();
 
 
/* ============================================================
   4. SCROLL REVEAL
   ============================================================ */
(function initReveal() {
  // Add reveal class to cards, grids, content blocks
  const targets = [
    '.about-card', '.service-card', '.portfolio-card',
    '.contact-item', '.contact-form-wrapper',
    '.about-text', '.about-visual',
    '.hero-badge', '.hero-title', '.hero-subtitle', '.hero-cta',
    '.section-label', '.section-title'
  ];
 
  targets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('reveal');
    });
  });
 
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Stagger children in the same parent
          const siblings = entry.target.parentElement.querySelectorAll('.reveal');
          let delay = 0;
          siblings.forEach(sibling => {
            if (!sibling.classList.contains('visible')) {
              setTimeout(() => sibling.classList.add('visible'), delay);
              delay += 80;
            }
          });
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
 
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();
 
 
/* ============================================================
   5. CONTACT FORM — simple submit feedback
   ============================================================ */
(function initForm() {
  const btn = document.querySelector('.btn-send');
  if (!btn) return;
 
  btn.addEventListener('click', () => {
    const inputs = document.querySelectorAll('.form-input');
    let allFilled = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        allFilled = false;
        input.style.borderColor = 'rgba(232, 68, 154, 0.8)';
        setTimeout(() => input.style.borderColor = '', 1500);
      }
    });
    if (allFilled) {
      btn.textContent = 'Message Sent! ✓';
      btn.style.background = 'linear-gradient(135deg, #4caf50, #2e7d32)';
      setTimeout(() => {
        btn.textContent = 'Send Message ✦';
        btn.style.background = '';
        inputs.forEach(input => input.value = '');
      }, 2500);
    }
  });
})();