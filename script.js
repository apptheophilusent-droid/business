document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');

  toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });

  // Smooth scroll with offset
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const id = this.getAttribute('href').substring(1);
      const target = document.getElementById(id);
      const offset = document.querySelector('header').offsetHeight;
      const top = target.offsetTop - offset;

      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });

      // Close nav on mobile
      nav.classList.remove('active');
    });
  });

  // Contact form stub
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    alert('Thanks! We’ll be in touch.');
    e.target.reset();
  });
});
