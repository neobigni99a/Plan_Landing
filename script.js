// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'بستن منو' : 'باز کردن منو');
  });

  // Close menu when a nav link is clicked (mobile)
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'باز کردن منو');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.classList.contains('is-open')) return;
    const withinNav = navLinks.contains(e.target);
    const withinToggle = menuToggle.contains(e.target);
    if (!withinNav && !withinToggle) {
      navLinks.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'باز کردن منو');
    }
  });
}

// Signup form (demo)
const signupForm = document.getElementById('signupForm');
const emailInput = document.getElementById('emailInput');
const formMessage = document.getElementById('formMessage');

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (signupForm && emailInput && formMessage) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    formMessage.className = 'form-message';
    formMessage.textContent = '';

    if (!email) {
      formMessage.textContent = 'لطفاً ایمیل خود را وارد کنید.';
      formMessage.classList.add('error');
      emailInput.focus();
      return;
    }

    if (!isValidEmail(email)) {
      formMessage.textContent = 'ایمیل وارد شده معتبر نیست. لطفاً دوباره بررسی کنید.';
      formMessage.classList.add('error');
      emailInput.focus();
      return;
    }

    // Demo success state (no backend)
    formMessage.textContent = 'عالی! ثبت‌نام شما با موفقیت انجام شد. به زودی با شما در تماس خواهیم بود.';
    formMessage.classList.add('success');
    signupForm.reset();
  });
}

// Subtle reveal on scroll
const revealTargets = [
  '.feature-card',
  '.testimonial-card',
  '.price-card',
  '.step-row',
  '.logos-row',
  '.cta-box'
];

const revealElements = document.querySelectorAll(revealTargets.join(', '));

revealElements.forEach((el) => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  // Fallback: show everything
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

// Smooth-scroll offset for sticky header (for browsers that need it)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;

    // Let native smooth scroll work, but adjust for sticky header
    const header = document.querySelector('.site-header');
    const headerHeight = header ? header.offsetHeight : 0;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

    e.preventDefault();
    window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });

    // Update hash without jump
    history.pushState(null, '', targetId);
  });
});
