document.addEventListener('DOMContentLoaded', () => {

  // --- Theme Toggle (Light / Dark) ---
  const themeToggle = document.getElementById('theme-toggle');
  
  // Check local storage or system preferences
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'dark') {
    document.body.classList.add('dark-theme');
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    
    // Save preference
    if (document.body.classList.contains('dark-theme')) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  });

  // --- 1. Sticky Navigation Scroll Effect ---
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 2. Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    menuToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close mobile menu when link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // --- 3. Scroll Reveal & Scroll Spy (Intersection Observer) ---
  const sections = document.querySelectorAll('section');
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  // Scroll Spy: Highlight nav links on scroll
  const spyOptions = {
    root: null,
    threshold: 0.35, // Trigger when 35% of the section is visible
  };

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, spyOptions);

  sections.forEach(section => spyObserver.observe(section));

  // Scroll Reveal: Fade/Slide-in elements
  const revealOptions = {
    root: null,
    threshold: 0.1, // Trigger as soon as 10% is visible
    rootMargin: '0px 0px -50px 0px' // Slightly offset bottom
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        observer.unobserve(entry.target); // Animates once
      }
    });
  }, revealOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // --- 4. Interactive 3D Card Tilt Effect ---
  const heroVisual = document.querySelector('.hero-visual');
  const glassCard = document.querySelector('.glass-card-3d');

  if (heroVisual && glassCard) {
    heroVisual.addEventListener('mousemove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position inside container
      const y = e.clientY - rect.top;  // y position inside container
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate rotation (-15 to 15 degrees)
      const rotateY = ((x - centerX) / centerX) * 15;
      const rotateX = -((y - centerY) / centerY) * 15;
      
      glassCard.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateY(-5px)`;
    });

    heroVisual.addEventListener('mouseleave', () => {
      // Revert to initial template style rotation
      glassCard.style.transform = 'rotateY(-15deg) rotateX(10deg)';
    });
  }

  // --- 5. Contact Form Validation & Success Modal ---
  const contactForm = document.getElementById('contact-form');
  const successModal = document.getElementById('success-modal');
  const modalClose = document.getElementById('modal-close');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Reset styles
    const inputs = contactForm.querySelectorAll('.form-input');
    let isValid = true;

    inputs.forEach(input => {
      input.style.borderColor = ''; // reset border color
      
      // Simple custom validation feedback
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = 'var(--brand-red)';
      }

      if (input.type === 'email') {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(input.value.trim())) {
          isValid = false;
          input.style.borderColor = 'var(--brand-red)';
        }
      }
    });

    if (isValid) {
      // Show Success Modal
      successModal.classList.add('open');
      contactForm.reset();
    }
  });

  // Close Modal
  modalClose.addEventListener('click', () => {
    successModal.classList.remove('open');
  });

  // Close Modal by clicking outside content
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      successModal.classList.remove('open');
    }
  });

});
