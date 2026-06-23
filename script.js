// ===== Typed Text Effect =====
const typedTexts = [
  'مطور Full-Stack 💻',
  'مصمم واجهات UI/UX 🎨',
  'بناء تطبيقات الويب 🚀',
  'حل المشاكل التقنية 🔧',
];

let textIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typed');

function typeEffect() {
  const currentText = typedTexts[textIndex];
  if (isDeleting) {
    typedEl.textContent = currentText.slice(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % typedTexts.length;
      setTimeout(typeEffect, 400);
      return;
    }
  } else {
    typedEl.textContent = currentText.slice(0, charIndex++);
    if (charIndex > currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 2000);
      return;
    }
  }
  setTimeout(typeEffect, isDeleting ? 50 : 80);
}

setTimeout(typeEffect, 800);

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Active Nav Links on Scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  const scrollY = window.scrollY;
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionBottom = sectionTop + section.offsetHeight;
    if (scrollY >= sectionTop && scrollY < sectionBottom) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + section.id) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// ===== Mobile Menu =====
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== Smooth Scroll for all anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== Counter Animation =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

// ===== Skill Bar Animation =====
function animateSkillBars() {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    bar.style.width = bar.dataset.width + '%';
  });
}

// ===== Intersection Observer =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Trigger counter animation
      if (entry.target.classList.contains('hero')) {
        document.querySelectorAll('.stat-num').forEach(animateCounter);
      }

      // Trigger skill bars
      if (entry.target.id === 'skills') {
        setTimeout(animateSkillBars, 300);
      }

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.section, .hero, .glass-card, .project-card, .about-card, .highlight-item').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Trigger hero counter on load
window.addEventListener('load', () => {
  const heroEl = document.querySelector('.hero');
  if (heroEl && heroEl.getBoundingClientRect().top < window.innerHeight) {
    document.querySelectorAll('.stat-num').forEach(animateCounter);
  }
});

// ===== Particles =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 30;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: rgba(${Math.random() > 0.5 ? '99,102,241' : '6,182,212'}, ${Math.random() * 0.5 + 0.1});
      border-radius: 50%;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      animation: particleFloat ${Math.random() * 15 + 10}s ease-in-out infinite;
      animation-delay: -${Math.random() * 10}s;
    `;
    container.appendChild(particle);
  }
}

const style = document.createElement('style');
style.textContent = `
  @keyframes particleFloat {
    0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 0.3; }
    25% { transform: translate(${Math.random() * 100 - 50}px, -${Math.random() * 80 + 20}px) rotate(90deg); opacity: 0.8; }
    50% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 60 - 30}px) rotate(180deg); opacity: 0.4; }
    75% { transform: translate(-${Math.random() * 80 + 10}px, ${Math.random() * 50 - 25}px) rotate(270deg); opacity: 0.7; }
  }
`;
document.head.appendChild(style);
createParticles();

// ===== Form Submit Handler =====
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  const btnText = btn.querySelector('span');
  btnText.textContent = 'تم الإرسال! ✓';
  btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
  btn.disabled = true;

  setTimeout(() => {
    btnText.textContent = 'إرسال الرسالة';
    btn.style.background = '';
    btn.disabled = false;
    e.target.reset();
  }, 3000);
}

// ===== Tilt Effect on Project Cards =====
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const tiltX = (y - 0.5) * 8;
    const tiltY = (x - 0.5) * -8;
    card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
});
