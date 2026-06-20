/* ==========================================================================
   NALANDA DENTAL CLINIC - script.js
   Author: Senior Frontend Developer
   Description: Vanilla JS for interactive elements, animations and validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. STICKY HEADER & ACTIVE SCROLL LINK
     ========================================== */
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Toggle header shadow/height on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll Spy active navigation link
    let currentId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120; // offset for sticky header
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });

  /* ==========================================
     2. MOBILE HAMBURGER MENU
     ========================================== */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when navigation link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  /* ==========================================
     3. SCROLL REVEAL ANIMATION (INTERSECTION OBSERVER)
     ========================================== */
  const reveals = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(element => {
    revealObserver.observe(element);
  });

  /* ==========================================
     4. STATS COUNTER ANIMATION
     ========================================== */
  const statsSection = document.getElementById('stats');
  const statNumbers = document.querySelectorAll('.stat-number');
  let counterAnimated = false;

  const animateCounters = () => {
    statNumbers.forEach(stat => {
      const target = parseFloat(stat.getAttribute('data-target'));
      const decimals = parseInt(stat.getAttribute('data-decimals') || '0');
      let current = 0;
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepValue = target / steps;
      const intervalTime = duration / steps;

      const counter = setInterval(() => {
        current += stepValue;
        if (current >= target) {
          stat.textContent = target.toLocaleString('en-IN', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
          }) + (stat.getAttribute('data-target') === '100' ? '%' : (target === 4.9 ? '★' : '+'));
          clearInterval(counter);
        } else {
          stat.textContent = current.toLocaleString('en-IN', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
          }) + (stat.getAttribute('data-target') === '100' ? '%' : (target === 4.9 ? '★' : '+'));
        }
      }, intervalTime);
    });
  };

  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counterAnimated) {
          animateCounters();
          counterAnimated = true;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  }

  /* ==========================================
     5. TESTIMONIAL SLIDER
     ========================================== */
  const track = document.getElementById('testimonials-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  const dotsContainer = document.getElementById('slider-dots');

  if (track && slides.length > 0) {
    let currentSlide = 0;
    const slideCount = slides.length;
    let autoPlayInterval;

    // Create Dots dynamically
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.classList.add('slider-dot');
      if (idx === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(idx);
        resetAutoPlay();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.slider-dot');

    const updateSlider = () => {
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
      });
    };

    const goToSlide = (idx) => {
      currentSlide = (idx + slideCount) % slideCount;
      updateSlider();
    };

    // Controls listeners
    prevBtn.addEventListener('click', () => {
      goToSlide(currentSlide - 1);
      resetAutoPlay();
    });

    nextBtn.addEventListener('click', () => {
      goToSlide(currentSlide + 1);
      resetAutoPlay();
    });

    // Auto Play logic
    const startAutoPlay = () => {
      autoPlayInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, 5000); // changes every 5 seconds
    };

    const resetAutoPlay = () => {
      clearInterval(autoPlayInterval);
      startAutoPlay();
    };

    startAutoPlay();

    // Swipe support for touch devices
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    const handleSwipe = () => {
      const swipeThreshold = 50;
      if (touchStartX - touchEndX > swipeThreshold) {
        goToSlide(currentSlide + 1); // swipe left -> next
        resetAutoPlay();
      } else if (touchEndX - touchStartX > swipeThreshold) {
        goToSlide(currentSlide - 1); // swipe right -> prev
        resetAutoPlay();
      }
    };
  }

  /* ==========================================
     6. BEFORE & AFTER GALLERY FILTERING
     ========================================== */
  const filterTabs = document.querySelectorAll('.gallery-tab');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.classList.add('show');
        } else {
          item.classList.remove('show');
        }
      });
    });
  });

  /* ==========================================
     7. BEFORE & AFTER LIGHTBOX
     ========================================== */
  const galleryBoxes = document.querySelectorAll('.gallery-image-box');
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxBefore = document.getElementById('lightbox-before-img');
  const lightboxAfter = document.getElementById('lightbox-after-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  if (lightbox && galleryBoxes.length > 0) {
    galleryBoxes.forEach(box => {
      box.addEventListener('click', () => {
        const title = box.getAttribute('data-title');
        const beforeImg = box.getAttribute('data-img-before');
        const afterImg = box.getAttribute('data-img-after');

        lightboxBefore.setAttribute('src', beforeImg);
        lightboxAfter.setAttribute('src', afterImg);
        lightboxCaption.textContent = title;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // stop page scrolling
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = ''; // restore scrolling
    };

    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close on click outside lightbox content
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Close on ESC key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  /* ==========================================
     8. APPOINTMENT FORM VALIDATION & POPUP
     ========================================== */
  const bookingForm = document.getElementById('booking-form');
  const successModal = document.getElementById('success-modal');
  const successModalClose = document.getElementById('success-modal-close');
  
  // Set minimum date picker input to today's date
  const dateInput = document.getElementById('book-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isFormValid = true;
      const formGroups = bookingForm.querySelectorAll('.form-group');

      formGroups.forEach(group => {
        const input = group.querySelector('.form-input');
        if (!input) return;

        // Reset state
        group.classList.remove('invalid');

        // Check validation rules
        if (input.hasAttribute('required') && !input.value.trim()) {
          group.classList.add('invalid');
          isFormValid = false;
        } else if (input.id === 'book-phone') {
          // Validate 10-digit mobile number
          const phonePattern = /^[0-9]{10}$/;
          if (!phonePattern.test(input.value.trim())) {
            group.classList.add('invalid');
            isFormValid = false;
          }
        } else if (input.id === 'book-email' && input.value.trim()) {
          // If email is provided, validate its structure
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(input.value.trim())) {
            group.classList.add('invalid');
            isFormValid = false;
          }
        } else if (input.id === 'book-date' && input.value) {
          // Check that date is not in the past
          const selectedDate = new Date(input.value);
          const todayDate = new Date();
          todayDate.setHours(0,0,0,0);
          selectedDate.setHours(0,0,0,0);

          if (selectedDate < todayDate) {
            group.classList.add('invalid');
            isFormValid = false;
          }
        }
      });

      if (isFormValid) {
        // Collect data
        const clientName = document.getElementById('book-name').value;
        const clientPhone = document.getElementById('book-phone').value;
        const treatmentSelect = document.getElementById('book-treatment');
        const treatmentName = treatmentSelect.options[treatmentSelect.selectedIndex].text;

        // Fill popup text
        document.getElementById('success-client-name').textContent = clientName;
        document.getElementById('success-client-phone').textContent = '+91 ' + clientPhone;
        document.getElementById('success-treatment-name').textContent = treatmentName;

        // Show Success Modal
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });

    if (successModalClose) {
      successModalClose.addEventListener('click', () => {
        successModal.classList.remove('active');
        document.body.style.overflow = '';
        bookingForm.reset(); // clear form
      });
    }
  }

  /* ==========================================
     9. FAQ ACCORDION
     ========================================== */
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.parentNode;
      const content = trigger.nextElementSibling;
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close all other FAQs
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-content').style.maxHeight = null;
          otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current FAQ
      if (isExpanded) {
        item.classList.remove('active');
        content.style.maxHeight = null;
        trigger.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ==========================================
     10. FLOATING ACTION BUTTONS (SCROLL TO TOP)
     ========================================== */
  const floatTopBtn = document.getElementById('float-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      floatTopBtn.classList.add('active');
    } else {
      floatTopBtn.classList.remove('active');
    }
  });

  if (floatTopBtn) {
    floatTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});
