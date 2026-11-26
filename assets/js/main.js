/**
 * Phoenix Holdings - Enterprise Hospitality & Tender Presentation Script
 * Author: Senior UI/UX Engineer
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Navigation Scroll Effect & Active Spy & Progress Bar
  const navbar = document.querySelector('.phx-navbar');
  const navLinks = document.querySelectorAll('.phx-navbar .nav-link');
  const sections = document.querySelectorAll('section[id]');
  const progressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Update Top Progress Bar
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollPercent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      progressBar.style.width = `${scrollPercent}%`;
    }

    // Toggle Back to Top Button
    if (backToTopBtn) {
      if (scrollY > 350) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // Scroll Spy for Nav links
    let current = '';
    const scrollPosition = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && href === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Back to Top Click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 1b. Scroll Reveal Intersection Observer
  const revealElements = document.querySelectorAll('.reveal-item');
  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }

  // 2. Mobile Nav Collapse on click
  const navMenu = document.getElementById('navbarNav');
  const navToggler = document.querySelector('.navbar-toggler');
  if (navMenu && navToggler) {
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('show')) {
          navToggler.click();
        }
      });
    });
  }

  // 3. Portfolio Filter Functionality
  const filterButtons = document.querySelectorAll('.filter-btn');
  const businessCards = document.querySelectorAll('.business-grid-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      businessCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
          card.classList.add('fade-in-up');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 4. Pre-select Contact Enquiry Category from CTA buttons
  window.selectEnquiryCategory = function(categoryValue, targetSectionId = 'contact') {
    const categorySelect = document.getElementById('enquiryCategory');
    if (categorySelect) {
      categorySelect.value = categoryValue;
      // Trigger change event if needed
      categorySelect.dispatchEvent(new Event('change'));
    }

    const targetSection = document.getElementById(targetSectionId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
      // Flash highlight on the form
      const formWrap = document.querySelector('.contact-card-wrap');
      if (formWrap) {
        formWrap.style.boxShadow = '0 0 0 4px rgba(212, 175, 55, 0.4)';
        setTimeout(() => {
          formWrap.style.boxShadow = '';
        }, 1200);
      }
    }
  };

  // 5. Contact Form Submission & Feedback
  const contactForm = document.getElementById('phoenixContactForm');
  const formSuccessAlert = document.getElementById('formSuccessAlert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        e.stopPropagation();
        contactForm.classList.add('was-validated');
        return;
      }

      // Simulate submission
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Processing Enquiry...`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        contactForm.reset();
        contactForm.classList.remove('was-validated');

        // Show success alert
        if (formSuccessAlert) {
          formSuccessAlert.classList.remove('d-none');
          formSuccessAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          setTimeout(() => {
            formSuccessAlert.classList.add('d-none');
          }, 8000);
        } else {
          alert('Thank you for contacting Phoenix Holdings. A member of our executive hospitality team will be in touch shortly.');
        }
      }, 1200);
    });
  }

  // 6. Interactive Tender Capability Print / Download Simulation
  const printTenderBtn = document.getElementById('printTenderBtn');
  if (printTenderBtn) {
    printTenderBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // 7. Interactive Stats Counter (when scrolling into view)
  const statNumbers = document.querySelectorAll('.counter-val');
  let counted = false;

  const countUp = () => {
    statNumbers.forEach(el => {
      const target = parseInt(el.getAttribute('data-target') || '100', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      let current = 0;
      const step = Math.ceil(target / 40);

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current + suffix;
      }, 35);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        countUp();
      }
    });
  }, { threshold: 0.2 });

  // 8. Live Typography Theme Switcher
  const fontSwitchBtns = document.querySelectorAll('.font-switch-btn');
  const savedFontTheme = localStorage.getItem('phx_font_theme') || 'editorial';

  function applyFontTheme(theme) {
    document.body.classList.remove('font-theme-editorial', 'font-theme-executive', 'font-theme-classic');
    document.body.classList.add(`font-theme-${theme}`);

    fontSwitchBtns.forEach(btn => {
      const isCurrent = btn.getAttribute('data-theme') === theme;
      if (btn.classList.contains('btn-outline-dark') || btn.classList.contains('btn-dark')) {
        if (isCurrent) {
          btn.classList.add('active', 'btn-dark', 'text-white');
          btn.classList.remove('btn-outline-dark');
        } else {
          btn.classList.remove('active', 'btn-dark', 'text-white');
          btn.classList.add('btn-outline-dark');
        }
      } else {
        if (isCurrent) {
          btn.classList.add('active', 'fw-bold', 'text-gold');
          btn.classList.remove('text-light', 'text-opacity-75');
        } else {
          btn.classList.remove('active', 'fw-bold', 'text-gold');
          btn.classList.add('text-light', 'text-opacity-75');
        }
      }
    });

    localStorage.setItem('phx_font_theme', theme);
  }

  // Initialize with saved or default theme
  applyFontTheme(savedFontTheme);

  // 9. Continuous Ambient Video Showcase Playback
  const showcaseVideo = document.getElementById('showcaseVideo');
  if (showcaseVideo) {
    showcaseVideo.play().catch(() => {
      const playOnInteract = () => {
        showcaseVideo.play().catch(() => {});
        window.removeEventListener('scroll', playOnInteract);
        window.removeEventListener('click', playOnInteract);
      };
      window.addEventListener('scroll', playOnInteract, { once: true });
      window.addEventListener('click', playOnInteract, { once: true });
    });
  }
});
