// Mobile nav toggle
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Mobile dropdown toggle — tap the parent link to open/close
document.querySelectorAll('.nav-dropdown > a').forEach(link => {
  link.addEventListener('click', (e) => {
    // Only intercept on mobile (hamburger visible)
    if (window.innerWidth <= 900) {
      e.preventDefault();
      const parent = link.parentElement;
      const menu = parent.querySelector('.dropdown-menu');
      const isOpen = menu.classList.contains('open');
      // Close all dropdowns first
      document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
      document.querySelectorAll('.nav-dropdown.open').forEach(m => m.classList.remove('open'));
      if (!isOpen) {
        menu.classList.add('open');
        parent.classList.add('open');
      }
    }
  });
});

// Close nav on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', (e) => {
    // Don't close if it's a dropdown parent on mobile
    if (link.closest('.nav-dropdown') && link.parentElement.classList.contains('nav-dropdown') && window.innerWidth <= 900) return;
    navLinks.classList.remove('open');
  });
});

// Active nav link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// Subtle scroll fade-in for elements
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .fade-in').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
