/**
 * main.js — martin.dev
 * Entry point. Each feature is initialized in its own section block below.
 * Scripts are loaded at the bottom of <body> so the DOM is ready when this runs.
 */

/* ============================================================
   SECTION 1: Loading Screen
   Fades out and hides #loader once the page has fully loaded.
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Trigger fade-out after a brief moment so the loader is visible
  setTimeout(() => {
    loader.style.opacity = '0';
    // Remove from layout after the CSS transition (0.5s) finishes
    loader.addEventListener('transitionend', () => {
      loader.style.display = 'none';
    }, { once: true });
  }, 400);
});


/* ============================================================
   SECTION 2: Custom Cursor
   Tracks mousemove and updates #cursor position via CSS transform.
   ============================================================ */
const cursor = document.getElementById('cursor');

if (cursor) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
}


/* ============================================================
   SECTION 3: Navbar — Active Link Tracking & Mobile Menu
   IntersectionObserver updates the active nav link on scroll.
   Hamburger button toggles .nav-open on <nav>.
   Nav link clicks close the mobile menu.
   ============================================================ */
// TODO (Task 7): Implement active nav link tracking and mobile menu.


/* ============================================================
   SECTION 4: Hero — particles.js & typed.js
   Neural-network particle background and self-typing text effect.
   ============================================================ */
if (typeof particlesJS !== 'undefined') {
  particlesJS('particles-js', {
    particles: {
      number: { value: 80 },
      color: { value: '#00d4ff' },
      shape: { type: 'circle' },
      opacity: { value: 0.5, random: true },
      size: { value: 3, random: true },
      line_linked: {
        enable: true,
        distance: 150,
        color: '#00d4ff',
        opacity: 0.4,
        width: 1
      },
      move: { enable: true, speed: 2 }
    },
    interactivity: {
      events: {
        onhover: { enable: true, mode: 'grab' },
        onclick: { enable: true, mode: 'push' }
      },
      modes: {
        grab: { distance: 150 },
        push: { particles_nb: 3 }
      }
    },
    retina_detect: true
  });
}

if (typeof Typed !== 'undefined') {
  new Typed('#typed-text', {
    strings: ['Full Stack Developer', 'AI-Powered with Kiro', 'Python & JavaScript'],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true
  });
}


/* ============================================================
   SECTION 5: About — Animated Counters
   IntersectionObserver triggers count-up animation for .counter elements.
   ============================================================ */
// Animated counters via IntersectionObserver
const counters = document.querySelectorAll('.counter');
if (counters.length && 'IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 2000; // ms
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          el.textContent = target;
        }
      }
      requestAnimationFrame(updateCounter);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(counter => counterObserver.observe(counter));
}


/* ============================================================
   SECTION 6: Skills — Animated Progress Bars
   IntersectionObserver triggers skill bar width animation on .skill-item elements.
   ============================================================ */
// Animated skill bars via IntersectionObserver
const skillItems = document.querySelectorAll('.skill-item');
if (skillItems.length && 'IntersectionObserver' in window) {
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const fill = el.querySelector('.skill-fill');
      if (fill) {
        fill.style.width = el.dataset.width + '%';
      }
      skillObserver.unobserve(el);
    });
  }, { threshold: 0.3 });
  skillItems.forEach(item => skillObserver.observe(item));
}


/* ============================================================
   SECTION 7: Projects — 3D Card Tilt & ScrollReveal
   mousemove per card calculates rotateX/Y for 3D tilt.
   ScrollReveal animates cards into view.
   ============================================================ */
/* Projects — 3D tilt on mousemove + ScrollReveal */
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = (-y / rect.height) * 15;
    const rotateY = (x / rect.width) * 15;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  });
});

if (typeof ScrollReveal !== 'undefined') {
  ScrollReveal().reveal('.project-card', {
    delay: 200,
    interval: 100,
    origin: 'bottom',
    distance: '30px',
    opacity: 0,
    duration: 600
  });
}


/* ============================================================
   SECTION 8: Experience & Blog — AOS (Animate On Scroll)
   AOS.init() drives fade-left/fade-right/fade-up animations.
   ============================================================ */
// Initialize AOS (Animate On Scroll)
if (typeof AOS !== 'undefined') {
  AOS.init({ duration: 800, once: true, offset: 80 });
}


/* ============================================================
   SECTION 9: Contact Form — Fetch Submission & Validation
   Handles Formspree submission and displays success/error feedback.
   ============================================================ */
// TODO (Task 7): Implement contact form fetch submission and error handling.


/* ============================================================
   SECTION 10: IntersectionObserver Fallback
   For environments that do not support IntersectionObserver,
   trigger all animations immediately so nothing stays hidden.
   ============================================================ */
if (!('IntersectionObserver' in window)) {
  // Counters: set to target value immediately
  document.querySelectorAll('.counter').forEach(el => {
    el.textContent = el.dataset.target || '0';
  });
  // Skill bars: set width immediately
  document.querySelectorAll('.skill-item').forEach(el => {
    const fill = el.querySelector('.skill-fill');
    if (fill) fill.style.width = (el.dataset.width || '0') + '%';
  });
}
