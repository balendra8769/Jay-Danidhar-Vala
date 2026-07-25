// ===== Element references =====
const pageLoader = document.getElementById('pageLoader');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const backToTop = document.getElementById('backToTop');
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const contactForm = document.getElementById('contactForm');
const header = document.getElementById('header');

// ===== Page loader section =====
window.addEventListener('load', () => {
  setTimeout(() => {
    pageLoader.classList.add('hide');
  }, 1200); // 1200 ms = 1.2 seconds
});

// ===== Mobile navigation section =====
const navClose = document.getElementById('navClose');

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('nav-open', isOpen);
});

hamburger.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    hamburger.click();
  }
});

navClose.addEventListener('click', closeMobileNav);

navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileNav);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navMenu.classList.contains('open')) {
    closeMobileNav();
  }
});

document.addEventListener('click', (event) => {
  const isClickInsideNav = navMenu.contains(event.target);
  const isClickOnToggle = hamburger.contains(event.target);
  if (
    navMenu.classList.contains('open') &&
    !isClickInsideNav &&
    !isClickOnToggle &&
    window.innerWidth <= 780
  ) {
    closeMobileNav();
  }
});

function closeMobileNav() {
  navMenu.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('nav-open');
}

// ===== Header scroll + back-to-top section =====
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 20;
  header.classList.toggle('scrolled', scrolled);
  backToTop.classList.toggle('show', window.scrollY > 400);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Gallery lightbox section =====
galleryGrid.addEventListener('click', (event) => {
  const item = event.target.closest('.gallery-item');
  if (!item) return;

  const imageUrl = item.getAttribute('data-image');
  if (!imageUrl) return;

  lightboxImage.src = imageUrl;
  lightbox.classList.add('visible');
  lightbox.setAttribute('aria-hidden', 'false');
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

function closeLightbox() {
  lightbox.classList.remove('visible');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}

// ===== Contact form handling section =====
function validateForm(formData) {
  const errors = [];

  // Validate name
  if (!formData.name || formData.name.trim().length < 2) {
    errors.push('Please enter a valid name (at least 2 characters)');
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email || !emailRegex.test(formData.email)) {
    errors.push('Please enter a valid email address');
  }

  // Validate phone (optional but if provided, must be valid)
  if (formData.phone && !/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) {
    errors.push('Please enter a valid phone number');
  }

  // Validate message
  if (!formData.message || formData.message.trim().length < 10) {
    errors.push('Please enter a message (at least 10 characters)');
  }

  return errors;
}

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    message: document.getElementById('message').value,
  };

  const errors = validateForm(formData);

  if (errors.length > 0) {
    showFormMessage(errors.join('\n'), 'error');
  } else {
    submitForm(formData);
  }
});

function submitForm(formData) {
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  const whatsappMessage = `Hello, I'm interested in your Travel Agency services.%0A%0A` +
    `Name: ${encodeURIComponent(formData.name)}%0A` +
    `Email: ${encodeURIComponent(formData.email)}%0A` +
    `Phone: ${encodeURIComponent(formData.phone || 'Not provided')}%0A%0A` +
    `Message: ${encodeURIComponent(formData.message)}`;

  const whatsappPhone = '917990480170';

  setTimeout(() => {
    contactForm.reset();
    showFormMessage('Thank you for your message! Opening WhatsApp...', 'success');

    setTimeout(() => {
      window.open(`https://wa.me/${whatsappPhone}?text=${whatsappMessage}`, '_blank');
    }, 500);

    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }, 1500);
}

function showFormMessage(message, type) {
  const existingMessage = contactForm.querySelector('.form-message');
  if (existingMessage) {
    existingMessage.remove();
  }

  const messageEl = document.createElement('div');
  messageEl.className = `form-message form-message-${type}`;
  messageEl.style.cssText = `
    padding: 15px;
    margin: 15px 0;
    border-radius: 5px;
    font-size: 14px;
    animation: slideInUp 0.3s ease-out;
  `;

  if (type === 'success') {
    messageEl.style.background = '#d4edda';
    messageEl.style.color = '#155724';
    messageEl.style.border = '1px solid #c3e6cb';
  } else {
    messageEl.style.background = '#f8d7da';
    messageEl.style.color = '#721c24';
    messageEl.style.border = '1px solid #f5c6cb';
  }

  messageEl.textContent = message;
  contactForm.insertBefore(messageEl, contactForm.querySelector('button'));

  setTimeout(() => {
    messageEl.style.animation = 'fadeOut 0.3s ease-out';
    setTimeout(() => messageEl.remove(), 300);
  }, 5000);
}

// ===== Scroll reveal animation section =====
const intersectionItems = document.querySelectorAll('.section, .service-card, .review-card, .info-card, .feature-card, .gallery-item, .hero-copy, .highlight-card, .contact-form, .stat-card');
const options = {
  root: null,
  threshold: 0.15,
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-visible');
      observer.unobserve(entry.target);
    }
  });
}, options);

intersectionItems.forEach((item) => revealObserver.observe(item));

const counters = document.querySelectorAll('.counter');
if (counters.length) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  counters.forEach((counter) => counterObserver.observe(counter));
}

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const duration = 10;
  let start = 0;
  const stepTime = Math.max(Math.floor(duration / target), 1);

  const timer = setInterval(() => {
    start += 1;
    counter.textContent = start;
    if (start >= target) {
      clearInterval(timer);
    }
  }, stepTime);
}
