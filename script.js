/* =========================================
   HARSH PORTFOLIO — script.js
   ========================================= */

'use strict';

/* ---- THEME TOGGLE ---- */
const root        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('portfolio-theme', theme);
}

// Restore saved preference
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});


/* ---- NAVBAR SCROLL ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });


/* ---- MOBILE MENU ---- */
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});


/* ---- TYPED TEXT ---- */
const phrases = [
  'Java Backend Developer',
  'Spring Boot Enthusiast',
  'REST API Engineer',
  'B.Tech CSE Student',
];
let phraseIdx = 0;
let charIdx   = 0;
let isDeleting = false;
const typedEl   = document.getElementById('typedText');

function typeLoop() {
  const phrase   = phrases[phraseIdx];
  const displayed = phrase.substring(0, charIdx);
  typedEl.textContent = displayed;

  let delay = isDeleting ? 60 : 110;

  if (!isDeleting && charIdx === phrase.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    delay = 400;
  }

  charIdx += isDeleting ? -1 : 1;
  setTimeout(typeLoop, delay);
}
typeLoop();


/* ---- PARTICLE CANVAS HERO ---- */
const canvas = document.getElementById('heroCanvas');
const ctx    = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

const JAVA_TERMS = [
  'Java', 'Spring', 'MySQL', 'REST', 'API', 'OOP',
  'JDBC', 'Hibernate', 'Git', 'Boot', 'JSON', 'HTTP',
];

function createParticles() {
  particles = [];
  const count = Math.floor((canvas.width * canvas.height) / 22000);
  for (let i = 0; i < Math.min(count, 40); i++) {
    particles.push({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      vx:    (Math.random() - 0.5) * 0.35,
      vy:    (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.4 + 0.08,
      label: JAVA_TERMS[Math.floor(Math.random() * JAVA_TERMS.length)],
      size:  Math.random() * 3 + 9,
    });
  }
}

const ACCENT_COLORS = ['#4285F4', '#34A853', '#FBBC04', '#EA4335'];

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const isDark = root.getAttribute('data-theme') === 'dark';
  const lineColor = isDark ? 'rgba(66,133,244,' : 'rgba(66,133,244,';

  // Draw connection lines
  particles.forEach((a, i) => {
    particles.slice(i + 1).forEach(b => {
      const dx   = a.x - b.x;
      const dy   = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 160) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = lineColor + (0.1 * (1 - dist / 160)) + ')';
        ctx.lineWidth   = 0.8;
        ctx.stroke();
      }
    });
  });

  // Draw labels
  particles.forEach((p, i) => {
    ctx.font        = `500 ${p.size}px 'Roboto Mono', monospace`;
    ctx.fillStyle   = ACCENT_COLORS[i % ACCENT_COLORS.length];
    ctx.globalAlpha = p.alpha;
    ctx.fillText(p.label, p.x, p.y);
    ctx.globalAlpha = 1;

    // Move
    p.x += p.vx;
    p.y += p.vy;

    // Bounce
    if (p.x < -40 || p.x > canvas.width + 40) p.vx *= -1;
    if (p.y < -20 || p.y > canvas.height + 20) p.vy *= -1;
  });
}

let rafId;
function startAnimation() {
  function loop() {
    drawParticles();
    rafId = requestAnimationFrame(loop);
  }
  loop();
}

const ro = new ResizeObserver(() => {
  resizeCanvas();
  createParticles();
});
ro.observe(canvas);
resizeCanvas();
createParticles();
startAnimation();


/* ---- SCROLL REVEAL ---- */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Small stagger based on sibling index in parent
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
        const idx      = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 80}ms`;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));


/* ---- PROGRESS BARS ---- */
const progressFills = document.querySelectorAll('.progress-fill');

const progressObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const width = el.getAttribute('data-width');
        // Small delay so reveal animation finishes first
        setTimeout(() => { el.style.width = width + '%'; }, 300);
        progressObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.3 }
);

progressFills.forEach(el => progressObserver.observe(el));


/* ---- ACTIVE NAV LINK ON SCROLL ---- */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--google-blue)';
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => sectionObserver.observe(s));


/* ---- SMOOTH PAGE LOAD ---- */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});