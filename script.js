
/* ==========================================================================
   KSHITIJ PATENE — PORTFOLIO SCRIPT
   Vanilla JS only. Organized by feature, each self-contained so sections
   can be reused or removed independently.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initFooterYear();
  initCursorGlow();
  initNavigation();
  initTypingEffect();
  initScrollReveal();
  initSkillBars();
  initSkillRings();
  initCountUp();
  initTiltCards();
  initMagneticButtons();
  initRippleEffect();
  initParallaxBlobs();
  initBackToTop();
  initContactForm();
});

/* ---------------------------------- LOADER ---------------------------------- */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('is-hidden');
    }, 600);
  });
}

/* ---------------------------------- FOOTER YEAR ---------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ---------------------------------- CURSOR GLOW ---------------------------------- */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || !window.matchMedia('(hover: hover)').matches) return;

  document.addEventListener('mousemove', (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
    glow.classList.add('is-active');
  });

  document.addEventListener('mouseleave', () => {
    glow.classList.remove('is-active');
  });
}

/* ---------------------------------- NAVIGATION ---------------------------------- */
function initNavigation() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  if (!nav) return;

  // Shrink nav on scroll
  const handleScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('is-active');
      links.classList.toggle('is-open');
    });

    links.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.classList.remove('is-active');
        links.classList.remove('is-open');
      });
    });
  }
}

/* ---------------------------------- TYPING EFFECT ---------------------------------- */
function initTypingEffect() {
  const target = document.getElementById('typedText');
  if (!target) return;

  const phrases = [
    'Aspiring Full Stack Web Developer',
    'Front-End Enthusiast',
    'Future Backend Engineer',
    'Problem Solver in Progress',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const TYPE_SPEED = 65;
  const DELETE_SPEED = 35;
  const HOLD_TIME = 1600;

  function tick() {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      charIndex++;
      target.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(tick, HOLD_TIME);
        return;
      }
    } else {
      charIndex--;
      target.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    setTimeout(tick, isDeleting ? DELETE_SPEED : TYPE_SPEED);
  }

  tick();
}

/* ---------------------------------- SCROLL REVEAL ---------------------------------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el, index) => {
    el.style.transitionDelay = `${(index % 4) * 0.08}s`;
    observer.observe(el);
  });
}

/* ---------------------------------- SKILL BARS ---------------------------------- */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar__fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const width = fill.dataset.width || 0;
          fill.style.width = `${width}%`;
          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.4 }
  );

  bars.forEach((bar) => observer.observe(bar));
}

/* ---------------------------------- SKILL RINGS (circular progress) ---------------------------------- */
function initSkillRings() {
  const rings = document.querySelectorAll('.ring__fill');
  if (!rings.length) return;

  const CIRCUMFERENCE = 2 * Math.PI * 52; // matches r="52" in SVG

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const ring = entry.target;
          const pct = parseFloat(ring.dataset.pct) || 0;
          const offset = CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;
          ring.style.strokeDasharray = `${CIRCUMFERENCE}`;
          ring.style.strokeDashoffset = `${offset}`;
          observer.unobserve(ring);
        }
      });
    },
    { threshold: 0.4 }
  );

  rings.forEach((ring) => observer.observe(ring));
}

/* ---------------------------------- COUNT UP STATS ---------------------------------- */
function initCountUp() {
  const counters = document.querySelectorAll('.stat__num');
  if (!counters.length) return;

  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1200;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* ---------------------------------- 3D TILT ON PROJECT CARDS ---------------------------------- */
function initTiltCards() {
  const cards = document.querySelectorAll('.tilt');
  if (!cards.length || !window.matchMedia('(hover: hover)').matches) return;

  const MAX_TILT = 8;

  cards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -MAX_TILT;
      const rotateY = ((x - centerX) / centerX) * MAX_TILT;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

/* ---------------------------------- MAGNETIC BUTTONS ---------------------------------- */
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.magnetic');
  if (!buttons.length || !window.matchMedia('(hover: hover)').matches) return;

  const STRENGTH = 0.35;

  buttons.forEach((button) => {
    button.addEventListener('mousemove', (event) => {
      const rect = button.getBoundingClientRect();
      const offsetX = event.clientX - rect.left - rect.width / 2;
      const offsetY = event.clientY - rect.top - rect.height / 2;

      button.style.transform = `translate(${offsetX * STRENGTH}px, ${offsetY * STRENGTH}px)`;
    });

    button.addEventListener('mouseleave', () => {
      button.style.transform = 'translate(0, 0)';
    });
  });
}

/* ---------------------------------- RIPPLE EFFECT ---------------------------------- */
function initRippleEffect() {
  const clickables = document.querySelectorAll('.btn');
  if (!clickables.length) return;

  clickables.forEach((el) => {
    el.style.position = el.style.position || 'relative';

    el.addEventListener('click', (event) => {
      const rect = el.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);

      ripple.classList.add('ripple');
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

      el.appendChild(ripple);

      setTimeout(() => ripple.remove(), 650);
    });
  });
}

/* ---------------------------------- PARALLAX BLOBS ---------------------------------- */
function initParallaxBlobs() {
  const hero = document.querySelector('.hero');
  const blobs = document.querySelectorAll('.blob');
  if (!hero || !blobs.length || !window.matchMedia('(hover: hover)').matches) return;

  hero.addEventListener('mousemove', (event) => {
    const { innerWidth, innerHeight } = window;
    const xRatio = (event.clientX / innerWidth - 0.5) * 2;
    const yRatio = (event.clientY / innerHeight - 0.5) * 2;

    blobs.forEach((blob, index) => {
      const depth = (index + 1) * 10;
      blob.style.transform = `translate(${xRatio * depth}px, ${yRatio * depth}px)`;
    });
  });
}

/* ---------------------------------- BACK TO TOP ---------------------------------- */
function initBackToTop() {
  const button = document.getElementById('backToTop');
  if (!button) return;

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------------------------- CONTACT FORM VALIDATION ---------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const successMessage = document.getElementById('formSuccess');

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('nameError'),
      validate: (value) => value.trim().length >= 2,
      message: 'Please enter your full name.',
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
      message: 'Please enter a valid email address.',
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (value) => value.trim().length >= 10,
      message: 'Message should be at least 10 characters.',
    },
  };

  function validateField(field) {
    const value = field.input.value;
    const isValid = field.validate(value);
    const row = field.input.closest('.form-row');

    if (isValid) {
      row.classList.remove('has-error');
      field.error.textContent = '';
    } else {
      row.classList.add('has-error');
      field.error.textContent = field.message;
    }

    return isValid;
  }

  Object.values(fields).forEach((field) => {
    field.input.addEventListener('blur', () => validateField(field));
    field.input.addEventListener('input', () => {
      if (field.input.closest('.form-row').classList.contains('has-error')) {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const results = Object.values(fields).map((field) => validateField(field));
    const allValid = results.every(Boolean);

    if (!allValid) {
      successMessage.classList.remove('is-visible');
      return;
    }

    // No backend connected yet — simulate a successful send.
    successMessage.classList.add('is-visible');
    form.reset();

    setTimeout(() => {
      successMessage.classList.remove('is-visible');
    }, 5000);
  });
}