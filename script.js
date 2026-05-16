// =========================================
// 1. NAVBAR — shrinks on scroll + highlight
// =========================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  // Add 'scrolled' class when user scrolls down 50px
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// =========================================
// 2. HAMBURGER MENU (mobile toggle)
// =========================================
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu when a nav link is clicked on mobile
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// =========================================
// 3. SCROLL REVEAL ANIMATION
// We use IntersectionObserver to detect when
// elements enter the viewport, then show them
// =========================================

// First, add the 'reveal' class to all sections
// (they start hidden via CSS: opacity:0, translateY:40px)
const revealTargets = document.querySelectorAll(
  '.about-inner, .menu-card, .contact-inner, .section-header, .stat'
);

revealTargets.forEach(el => {
  el.classList.add('reveal');
});

// IntersectionObserver fires when an element
// becomes 15% visible in the viewport
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // stop watching once visible
    }
  });
}, { threshold: 0.15 });

// Attach observer to each target
revealTargets.forEach(el => observer.observe(el));

// =========================================
// 4. MENU CARD STAGGER DELAY
// Each card reveals slightly after the previous
// =========================================
document.querySelectorAll('.menu-card').forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.1}s`;
});

// =========================================
// 5. ACTIVE NAV LINK (highlight current section)
// =========================================
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navAnchors.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === `#${currentSection}`) {
      a.style.color = 'var(--amber)';
    }
  });
});

// =========================================
// 6. FORM BUTTON feedback
// =========================================
document.querySelector('.contact-form .btn').addEventListener('click', function () {
  this.textContent = '✅ Message Sent!';
  this.style.background = '#2d6a4f';
  setTimeout(() => {
    this.textContent = 'Send Message';
    this.style.background = '';
  }, 3000);
});