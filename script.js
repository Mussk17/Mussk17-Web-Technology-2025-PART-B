// ========================================
// Mobile Navigation Toggle
// ========================================

const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('primary-nav');

toggle?.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!expanded));
  nav?.setAttribute('data-open', String(!expanded));
  
  // Animate menu toggle icon
  toggle.classList.toggle('active');
});

// Close menu when clicking on a link
const navLinks = nav?.querySelectorAll('a');
navLinks?.forEach(link => {
  link.addEventListener('click', () => {
    toggle?.setAttribute('aria-expanded', 'false');
    nav?.setAttribute('data-open', 'false');
    toggle?.classList.remove('active');
  });
});

// ========================================
// Smooth Scrolling for Navigation Links
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ========================================
// Form Handling with Enhanced Validation
// ========================================

const form = document.getElementById('contactForm');
const msg = document.getElementById('message');

form?.addEventListener('submit', function (e) {
  e.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const messageText = document.getElementById('message-text')?.value.trim() || '';

  // Enhanced email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  // Validation checks
  if (!name) {
    showMessage('Please enter your name.', 'error');
    return;
  }
  
  if (name.length < 2) {
    showMessage('Name must be at least 2 characters long.', 'error');
    return;
  }
  
  if (!email) {
    showMessage('Please enter your email address.', 'error');
    return;
  }
  
  if (!emailRegex.test(email)) {
    showMessage('Please enter a valid email address.', 'error');
    return;
  }
  
  if (messageText && messageText.length < 10) {
    showMessage('Message must be at least 10 characters long.', 'error');
    return;
  }

  // Store in localStorage
  try {
    const entry = {
      name,
      email,
      message: messageText,
      savedAt: new Date().toISOString(),
      timestamp: Date.now()
    };
    
    const existing = JSON.parse(localStorage.getItem('contacts') || '[]');
    existing.push(entry);
    localStorage.setItem('contacts', JSON.stringify(existing));

    showMessage(`Thank you, ${name}! Your message has been sent successfully. I'll get back to you soon.`, 'success');
    form.reset();
    
    // Add a subtle success animation
    msg.style.animation = 'fadeInUp 0.5s ease-out';
  } catch (error) {
    showMessage('There was an error saving your message. Please try again.', 'error');
  }
});

function showMessage(text, type) {
  if (msg) {
    msg.textContent = text;
    msg.style.color = type === 'success' ? '#059669' : '#dc2626';
    msg.style.background = type === 'success' ? '#d1fae5' : '#fee2e2';
    msg.style.border = `2px solid ${type === 'success' ? '#059669' : '#dc2626'}`;
    msg.style.padding = '1rem';
    msg.style.borderRadius = '8px';
    msg.style.marginTop = '1rem';
    msg.style.animation = 'fadeInUp 0.5s ease-out';
  }
}

// ========================================
// Scroll Animations for Sections
// ========================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all major sections
const sections = document.querySelectorAll('section');
sections.forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(30px)';
  section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  observer.observe(section);
});

// ========================================
// Project Cards Stagger Animation
// ========================================

const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = `opacity 0.5s ease-out ${index * 0.1}s, transform 0.5s ease-out ${index * 0.1}s`;
  
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  cardObserver.observe(card);
});

// ========================================
// Skill Items Stagger Animation
// ========================================

const skillItems = document.querySelectorAll('.skill-item');
skillItems.forEach((item, index) => {
  item.style.opacity = '0';
  item.style.transform = 'translateX(-20px)';
  item.style.transition = `opacity 0.4s ease-out ${index * 0.05}s, transform 0.4s ease-out ${index * 0.05}s`;
  
  const itemObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
        itemObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  itemObserver.observe(item);
});

// ========================================
// Header Scroll Effect
// ========================================

let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll <= 0) {
    header.style.boxShadow = 'none';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }
  
  // Hide header on scroll down, show on scroll up
  if (currentScroll > lastScroll && currentScroll > 100) {
    header.style.transform = 'translateY(-100%)';
  } else {
    header.style.transform = 'translateY(0)';
  }
  
  lastScroll = currentScroll;
});

// ========================================
// Parallax Effect for Hero Section
// ========================================

const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');

if (hero && heroContent) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    
    if (scrolled < hero.offsetHeight) {
      heroContent.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
      heroContent.style.opacity = 1 - (scrolled / hero.offsetHeight);
    }
  });
}

// ========================================
// Animated Counter for Stats
// ========================================

const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(element) {
  const target = element.textContent;
  const isPercentage = target.includes('%');
  const numericValue = parseInt(target.replace(/\D/g, ''));
  
  if (isNaN(numericValue)) return;
  
  let current = 0;
  const increment = numericValue / 50;
  const duration = 1500;
  const stepTime = duration / 50;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= numericValue) {
      element.textContent = isPercentage ? `${numericValue}%` : `${numericValue}+`;
      clearInterval(timer);
    } else {
      element.textContent = isPercentage ? `${Math.floor(current)}%` : `${Math.floor(current)}+`;
    }
  }, stepTime);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(stat => statsObserver.observe(stat));

// ========================================
// Add active state to current section in navigation
// ========================================

const navSections = document.querySelectorAll('section[id]');
const navLinksArray = document.querySelectorAll('nav a[href^="#"]');

function updateActiveNavLink() {
  const scrollPosition = window.scrollY + 100;
  
  navSections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinksArray.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.style.color = 'var(--color-highlight)';
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink);

// ========================================
// Cursor Trail Effect (Optional Enhancement)
// ========================================

const createCursorTrail = () => {
  if (window.innerWidth < 768) return; // Disable on mobile
  
  const trail = [];
  const trailLength = 20;
  
  document.addEventListener('mousemove', (e) => {
    trail.push({ x: e.clientX, y: e.clientY });
    
    if (trail.length > trailLength) {
      trail.shift();
    }
  });
};

// Uncomment to enable cursor trail
// createCursorTrail();

// ========================================
// Form Input Focus Effects
// ========================================

const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
  input.addEventListener('focus', function() {
    this.parentElement.classList.add('focused');
  });
  
  input.addEventListener('blur', function() {
    if (!this.value) {
      this.parentElement.classList.remove('focused');
    }
  });
  
  // Add floating label effect
  if (input.value) {
    input.parentElement.classList.add('focused');
  }
});

// ========================================
// Loading Animation on Page Load
// ========================================

window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease-in';
  
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});

// ========================================
// Keyboard Navigation Enhancement
// ========================================

document.addEventListener('keydown', (e) => {
  // ESC key to close mobile menu
  if (e.key === 'Escape' && nav?.getAttribute('data-open') === 'true') {
    toggle?.setAttribute('aria-expanded', 'false');
    nav?.setAttribute('data-open', 'false');
    toggle?.classList.remove('active');
  }
});

// ========================================
// Console Easter Egg
// ========================================

console.log(
  '%c👋 Hello, Developer!',
  'font-size: 20px; font-weight: bold; color: #e94560;'
);
console.log(
  '%cInterested in the code? Check out the source!',
  'font-size: 14px; color: #1a1a2e;'
);
console.log(
  '%c✨ Built with HTML, CSS, and JavaScript',
  'font-size: 12px; color: #718096;'
);
