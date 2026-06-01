/* ============================================
   CYBORG-X — script.js
   All interactive features:
   Loading • Cursor • Matrix • Particles
   Three.js Sphere • Typing • Scroll Animations
   Counters • Progress Bars • Form • Ripple
   ============================================ */

'use strict';

// ============================================
// 1. LOADING SCREEN + MATRIX
// ============================================
function initLoader() {
  const canvas    = document.getElementById('matrixCanvas');
  const ctx       = canvas.getContext('2d');
  const loaderBar = document.getElementById('loaderBar');
  const loaderTxt = document.getElementById('loaderStatus');

  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const chars   = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*ｦｧｨｩｪｫｬｭｮｯｱｲｳｴｵカキクケコ';
  const fontSize = 13;
  const cols    = Math.floor(canvas.width / fontSize);
  const drops   = Array.from({ length: cols }, () => Math.random() * -50);

  function drawMatrix() {
    ctx.fillStyle = 'rgba(5,8,22,0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const y    = drops[i] * fontSize;
      const x    = i * fontSize;

      if (drops[i] < 3) {
        ctx.fillStyle = '#ffffff';
      } else {
        const a = Math.random() * 0.6 + 0.3;
        ctx.fillStyle = `rgba(0,212,255,${a})`;
      }

      ctx.font = `${fontSize}px 'Share Tech Mono', monospace`;
      ctx.fillText(char, x, y);

      if (y > canvas.height && Math.random() > 0.972) drops[i] = 0;
      drops[i] += 0.6;
    }
  }

  const matrixTimer = setInterval(drawMatrix, 30);

  // Progress bar
  const phases = [
    'INITIALIZING NEURAL NETWORKS...',
    'LOADING AI MODULES...',
    'CALIBRATING QUANTUM PROCESSORS...',
    'ESTABLISHING NEURAL LINK...',
    'SYSTEM ONLINE — WELCOME, OPERATOR.'
  ];

  let pct       = 0;
  let phaseIdx  = 0;

  const barTimer = setInterval(() => {
    pct += Math.random() * 2.5 + 0.5;
    if (pct > 100) pct = 100;
    loaderBar.style.width = pct + '%';

    const newIdx = Math.min(Math.floor((pct / 100) * phases.length), phases.length - 1);
    if (newIdx !== phaseIdx) {
      phaseIdx = newIdx;
      loaderTxt.style.opacity = '0';
      setTimeout(() => {
        loaderTxt.textContent = phases[phaseIdx];
        loaderTxt.style.opacity = '1';
      }, 200);
    }

    if (pct >= 100) {
      clearInterval(barTimer);
      setTimeout(() => {
        clearInterval(matrixTimer);
        const ls = document.getElementById('loadingScreen');
        ls.style.opacity = '0';
        setTimeout(() => {
          ls.style.display = 'none';
          document.body.classList.add('loaded');
          // Kick off everything that waits for body to be visible
          initAll();
        }, 800);
      }, 600);
    }
  }, 28);
}

// ============================================
// 2. CUSTOM CURSOR
// ============================================
function initCursor() {
  const outer = document.getElementById('cursorOuter');
  const inner = document.getElementById('cursorInner');
  if (!outer || !inner) return;

  let ox = window.innerWidth / 2, oy = window.innerHeight / 2;
  let tx = ox, ty = oy;

  document.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    inner.style.left = tx + 'px';
    inner.style.top  = ty + 'px';
  });

  // Lag outer cursor
  (function lagOuter() {
    ox += (tx - ox) * 0.18;
    oy += (ty - oy) * 0.18;
    outer.style.left = ox + 'px';
    outer.style.top  = oy + 'px';
    requestAnimationFrame(lagOuter);
  })();

  // Hover states
  const hoverEls = document.querySelectorAll('a, button, input, textarea, .feat-card, .stat-card, .testi-card, .soc-link');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

// ============================================
// 3. PARTICLES
// ============================================
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx    = canvas.getContext('2d');
  const isMob  = window.innerWidth < 768;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COUNT = isMob ? 55 : 140;
  const particles = [];

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      r:  Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      a:  Math.random() * 0.45 + 0.1,
      col: Math.random() > 0.55 ? '0,212,255' : '124,58,237'
    });
  }

  const LINK_DIST = isMob ? 80 : 110;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Move & draw dots
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width)  p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.col},${p.a})`;
      ctx.fill();
    });

    // Draw links
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK_DIST) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0,212,255,${(1 - d / LINK_DIST) * 0.08})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// ============================================
// 4. THREE.JS HOLOGRAPHIC SPHERE
// ============================================
function initSphere() {
  const canvas = document.getElementById('sphereCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const W = canvas.parentElement.offsetWidth;
  const H = canvas.parentElement.offsetHeight;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 100);
  camera.position.z = 2.8;

  // Inner dense sphere
  const geo1  = new THREE.IcosahedronGeometry(1, 4);
  const wire1 = new THREE.WireframeGeometry(geo1);
  const mat1  = new THREE.LineBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.55 });
  const mesh1 = new THREE.LineSegments(wire1, mat1);
  scene.add(mesh1);

  // Outer sparse sphere
  const geo2  = new THREE.IcosahedronGeometry(1.25, 1);
  const wire2 = new THREE.WireframeGeometry(geo2);
  const mat2  = new THREE.LineBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.18 });
  const mesh2 = new THREE.LineSegments(wire2, mat2);
  scene.add(mesh2);

  // Floating point cloud
  const ptCount = 260;
  const ptPositions = new Float32Array(ptCount * 3);
  for (let i = 0; i < ptCount; i++) {
    const r = 1.5 + Math.random() * 0.6;
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(1 - 2 * Math.random());
    ptPositions[i * 3]     = r * Math.sin(p) * Math.cos(t);
    ptPositions[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
    ptPositions[i * 3 + 2] = r * Math.cos(p);
  }
  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.BufferAttribute(ptPositions, 3));
  const ptMat  = new THREE.PointsMaterial({ color: 0x00d4ff, size: 0.018, transparent: true, opacity: 0.6 });
  const points = new THREE.Points(ptGeo, ptMat);
  scene.add(points);

  // Mouse-reactive rotation
  let mouseX = 0, mouseY = 0;
  const heroEl = document.getElementById('home');
  if (heroEl) {
    heroEl.addEventListener('mousemove', e => {
      const rect = heroEl.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width  - 0.5) * 0.6;
      mouseY = ((e.clientY - rect.top)  / rect.height - 0.5) * 0.4;
    });
  }

  // Pulse opacity
  let tick = 0;
  function animate() {
    requestAnimationFrame(animate);
    tick += 0.012;

    mesh1.rotation.x += 0.003 + mouseY * 0.01;
    mesh1.rotation.y += 0.006 + mouseX * 0.01;
    mesh2.rotation.x -= 0.002;
    mesh2.rotation.y += 0.004;
    points.rotation.y += 0.002;
    points.rotation.x += 0.001;

    mat1.opacity = 0.42 + Math.sin(tick) * 0.13;
    ptMat.opacity = 0.5 + Math.sin(tick * 0.7) * 0.2;

    renderer.render(scene, camera);
  }
  animate();

  // Responsive resize
  window.addEventListener('resize', () => {
    const nW = canvas.parentElement.offsetWidth;
    const nH = canvas.parentElement.offsetHeight;
    renderer.setSize(nW, nH);
    camera.aspect = nW / nH;
    camera.updateProjectionMatrix();
  });
}

// ============================================
// 5. TYPING EFFECT
// ============================================
function initTyping() {
  const el = document.getElementById('typingTarget');
  if (!el) return;

  const lines = [
    'Advanced AI-powered cybernetics merging human potential with machine precision at the quantum level.',
    'Neural interfaces enabling seamless human-machine symbiosis — think it, and it executes.',
    'Quantum-enhanced robotics redefining the very boundaries of human capability and perception.',
    'The singularity is not a future event. With CYBORG-X, it begins today.'
  ];

  let lineIdx = 0, charIdx = 0, deleting = false;
  const PAUSE_END = 2800, PAUSE_START = 400, TYPE_SPD = 38, DEL_SPD = 18;

  function type() {
    const cur = lines[lineIdx];
    if (!deleting) {
      el.textContent = cur.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === cur.length) {
        setTimeout(() => { deleting = true; setTimeout(type, DEL_SPD); }, PAUSE_END);
        return;
      }
      setTimeout(type, TYPE_SPD + Math.random() * 25);
    } else {
      el.textContent = cur.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        lineIdx  = (lineIdx + 1) % lines.length;
        setTimeout(type, PAUSE_START);
        return;
      }
      setTimeout(type, DEL_SPD);
    }
  }
  setTimeout(type, 600);
}

// ============================================
// 6. NAVBAR SCROLL + MOBILE TOGGLE
// ============================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  const links  = document.querySelectorAll('.nav-link');

  // Scroll styling
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else                      navbar.classList.remove('scrolled');
    updateActiveLink();
  }, { passive: true });

  // Mobile toggle
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    menu.classList.toggle('open');
  });

  // Close on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      menu.classList.remove('open');
    });
  });

  // Active link tracking
  function updateActiveLink() {
    const sections = ['home','features','technology','about','contact'];
    let current = 'home';
    sections.forEach(id => {
      const sec = document.getElementById(id);
      if (sec && window.scrollY >= sec.offsetTop - 120) current = id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  }
}

// ============================================
// 7. SMOOTH SCROLL
// ============================================
function smoothScrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 70;
  window.scrollTo({ top: y, behavior: 'smooth' });
}

// Make available globally (used in HTML onclick)
window.smoothScrollTo = smoothScrollTo;

// Intercept all nav-link clicks
document.querySelectorAll('.nav-link, a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const id = href.slice(1);
      if (id) smoothScrollTo(id);
    }
  });
});

// ============================================
// 8. SCROLL REVEAL (IntersectionObserver)
// ============================================
function initScrollReveal() {
  const opts = { threshold: 0.12 };

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        obs.unobserve(e.target);

        // Trigger progress bars
        if (e.target.classList.contains('reveal-bar')) {
          animateBar(e.target);
        }

        // Trigger counters
        const nums = e.target.querySelectorAll ? e.target.querySelectorAll('.stat-num') : [];
        nums.forEach(n => animateCounter(n));
      }
    });
  }, opts);

  // Also trigger counters when stat cards come into view
  const statObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.stat-num').forEach(n => animateCounter(n));
        statObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.stat-card').forEach(el => statObs.observe(el));

  document.querySelectorAll('.reveal, .reveal-card, .reveal-bar').forEach(el => obs.observe(el));
}

// ============================================
// 9. COUNTER ANIMATION
// ============================================
function animateCounter(el) {
  if (el.dataset.counted) return;
  el.dataset.counted = 'true';

  const target   = parseInt(el.dataset.target, 10);
  const duration = 2200;
  const start    = performance.now();

  function tick(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.floor(eased * target);

    // Format display
    if (target >= 1000000) {
      const m = current / 1000000;
      el.textContent = m >= 1 ? '1' : (m * 10 < 1 ? '0' : Math.floor(m * 10) / 10 + '');
    } else {
      el.textContent = current.toLocaleString();
    }

    if (progress < 1) requestAnimationFrame(tick);
    else {
      if (target >= 1000000) el.textContent = '1';
      else el.textContent = target.toLocaleString();
    }
  }
  requestAnimationFrame(tick);
}

// ============================================
// 10. PROGRESS BAR ANIMATION
// ============================================
function animateBar(item) {
  const fill = item.querySelector('.tbar-fill');
  if (!fill) return;
  setTimeout(() => fill.classList.add('animated'), 50);
}

// ============================================
// 11. CONTACT FORM VALIDATION
// ============================================
function initForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const submitB = document.getElementById('submitBtn');
  if (!form) return;

  function showErr(id, msg) {
    const span  = document.getElementById(id);
    const input = document.getElementById(id.replace('Err', ''));
    if (span)  span.textContent = msg;
    if (input) input.classList.add('error');
  }
  function clearErr(id) {
    const span  = document.getElementById(id);
    const input = document.getElementById(id.replace('Err', ''));
    if (span)  span.textContent = '';
    if (input) input.classList.remove('error');
  }

  // Live validation
  document.getElementById('fname').addEventListener('input', function() {
    if (this.value.trim().length >= 2) clearErr('fnameErr');
  });
  document.getElementById('femail').addEventListener('input', function() {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value.trim())) clearErr('femailErr');
  });
  document.getElementById('fmessage').addEventListener('input', function() {
    if (this.value.trim().length >= 10) clearErr('fmessageErr');
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const name    = document.getElementById('fname').value.trim();
    const email   = document.getElementById('femail').value.trim();
    const message = document.getElementById('fmessage').value.trim();

    if (name.length < 2)   { showErr('fnameErr', 'Identifier must be at least 2 characters.'); valid = false; }
    else clearErr('fnameErr');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showErr('femailErr', 'Invalid comm link format.');
      valid = false;
    } else clearErr('femailErr');

    if (message.length < 10) { showErr('fmessageErr', 'Transmission too short — minimum 10 characters.'); valid = false; }
    else clearErr('fmessageErr');

    if (!valid) return;

    // Simulate sending
    submitB.disabled = true;
    submitB.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>TRANSMITTING...</span>';

    setTimeout(() => {
      submitB.style.display = 'none';
      success.classList.add('show');
      form.reset();

      setTimeout(() => {
        submitB.style.display = '';
        submitB.disabled = false;
        submitB.innerHTML = '<i class="fas fa-paper-plane"></i><span>TRANSMIT MESSAGE</span>';
        success.classList.remove('show');
      }, 5000);
    }, 1800);
  });
}

// ============================================
// 12. BUTTON RIPPLE
// ============================================
function initRipple() {
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x    = e.clientX - rect.left;
      const y    = e.clientY - rect.top;
      const size = Math.max(rect.width, rect.height) * 2;

      const circle = document.createElement('span');
      circle.className = 'ripple-circle';
      circle.style.cssText = `
        width:${size}px; height:${size}px;
        left:${x - size/2}px; top:${y - size/2}px;
      `;
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 700);
    });
  });
}

// ============================================
// 13. PARALLAX HERO GRID
// ============================================
function initParallax() {
  const grid = document.querySelector('.hero-grid-bg');
  if (!grid) return;
  window.addEventListener('scroll', () => {
    const offset = window.scrollY * 0.15;
    grid.style.transform = `translateY(${offset}px)`;
  }, { passive: true });
}

// ============================================
// MAIN INIT (called after loader finishes)
// ============================================
function initAll() {
  initCursor();
  initParticles();
  initSphere();
  initTyping();
  initNavbar();
  initScrollReveal();
  initForm();
  initRipple();
  initParallax();
}

// ============================================
// ENTRY POINT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Hide body content until loader is done
  document.body.style.overflow = 'hidden';

  // Start loader
  initLoader();

  // Re-enable scroll after loader
  const observer = new MutationObserver(() => {
    if (document.body.classList.contains('loaded')) {
      document.body.style.overflow = '';
      observer.disconnect();
    }
  });
  observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
});

// ============================================
// HANDLE WINDOW RESIZE
// ============================================
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // Reload particles canvas on large resize
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  }, 250);
});
