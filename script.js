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
        const clientEmail = document.getElementById('book-email').value;
        const treatmentSelect = document.getElementById('book-treatment');
        const treatmentName = treatmentSelect.options[treatmentSelect.selectedIndex].text;
        const bookingDate = document.getElementById('book-date').value;
        const bookingMessage = document.getElementById('book-message').value;

        // Save booking details to localStorage
        const newBooking = {
          id: Date.now(),
          name: clientName,
          phone: clientPhone,
          email: clientEmail || 'N/A',
          treatment: treatmentName,
          date: bookingDate,
          message: bookingMessage || 'None',
          timestamp: new Date().toLocaleString()
        };

        const existingBookings = JSON.parse(localStorage.getItem('clinic_bookings') || '[]');
        existingBookings.push(newBooking);
        localStorage.setItem('clinic_bookings', JSON.stringify(existingBookings));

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

  /* ==========================================
     11. ADMIN MANAGER BOOKING DASHBOARD
     ========================================== */
  const adminTrigger = document.getElementById('admin-trigger');
  const passcodeOverlay = document.getElementById('passcode-overlay');
  const passcodeClose = document.getElementById('passcode-close');
  const passcodeSubmit = document.getElementById('passcode-submit');
  const passcodeInput = document.getElementById('passcode-input');
  const passcodeError = document.getElementById('passcode-error');

  const adminDashboardOverlay = document.getElementById('admin-dashboard-overlay');
  const adminCloseBtn = document.getElementById('admin-close-btn');
  const adminExportBtn = document.getElementById('admin-export-btn');
  const adminBookingsTbody = document.getElementById('admin-bookings-tbody');

  const CLINIC_PASSCODE = '77399'; // First 5 digits of the clinic phone number (+91 77399)

  // Show passcode prompt modal
  if (adminTrigger) {
    adminTrigger.addEventListener('click', () => {
      passcodeOverlay.classList.add('active');
      passcodeError.style.display = 'none';
      passcodeInput.value = '';
      passcodeInput.focus();
      document.body.style.overflow = 'hidden';
    });
  }

  // Cancel passcode modal
  if (passcodeClose) {
    passcodeClose.addEventListener('click', () => {
      passcodeOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Verify passcode
  const verifyPasscode = () => {
    if (passcodeInput.value === CLINIC_PASSCODE) {
      passcodeOverlay.classList.remove('active');
      openAdminDashboard();
    } else {
      passcodeError.style.display = 'block';
      passcodeInput.value = '';
      passcodeInput.focus();
    }
  };

  if (passcodeSubmit) {
    passcodeSubmit.addEventListener('click', verifyPasscode);
  }

  if (passcodeInput) {
    passcodeInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        verifyPasscode();
      }
    });
  }

  // Open Admin Dashboard
  const openAdminDashboard = () => {
    renderBookings();
    adminDashboardOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  // Close Admin Dashboard
  if (adminCloseBtn) {
    adminCloseBtn.addEventListener('click', () => {
      adminDashboardOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Render Bookings in Dashboard Table
  const renderBookings = () => {
    const bookings = JSON.parse(localStorage.getItem('clinic_bookings') || '[]');
    adminBookingsTbody.innerHTML = '';

    if (bookings.length === 0) {
      adminBookingsTbody.innerHTML = `
        <tr>
          <td colspan="7">
            <div class="admin-empty-state">
              <svg class="admin-empty-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
              <h3>No bookings found</h3>
              <p>When clients submit the appointment booking form, their records will appear here.</p>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    // Sort bookings by date descending
    bookings.sort((a, b) => b.id - a.id);

    bookings.forEach(booking => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="font-weight: 600; color: var(--slate-900);">${escapeHTML(booking.name)}</td>
        <td><strong>+91 ${escapeHTML(booking.phone)}</strong></td>
        <td>${escapeHTML(booking.date)}</td>
        <td><span class="admin-badge-treatment">${escapeHTML(booking.treatment)}</span></td>
        <td>${escapeHTML(booking.email)}</td>
        <td style="white-space: normal; min-width: 200px; font-size: 0.85rem;">${escapeHTML(booking.message)}</td>
        <td>
          <a href="tel:+91${booking.phone}" class="admin-btn-action admin-btn-call" title="Call Patient">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </a>
          <a href="https://wa.me/91${booking.phone}?text=Hello%20${encodeURIComponent(booking.name)},%20this%20is%20Nalanda%20Dental%20Clinic%20Patna.%20We%20received%20your%20online%20appointment%20request%20for%20${encodeURIComponent(booking.treatment)}%20on%20${encodeURIComponent(booking.date)}.%20Is%20this%20time%20suitable%20for%20you?" target="_blank" rel="noopener" class="admin-btn-action admin-btn-whatsapp" title="WhatsApp Patient">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.37 5.054L2 22l5.077-1.331a9.927 9.927 0 0 0 4.93 1.314h.005c5.507 0 9.99-4.479 9.991-9.986.002-2.67-1.036-5.18-2.926-7.072A9.924 9.924 0 0 0 12.012 2zm5.82 14.156c-.252.712-1.462 1.306-2.012 1.385-.5.072-1.15.132-3.344-.78-2.805-1.168-4.59-4.015-4.73-4.202-.14-.187-1.127-1.498-1.127-2.859 0-1.36.702-2.03.953-2.308.252-.279.554-.348.74-.348.185 0 .37.002.533.009.171.008.399-.066.623.473.23.553.78 1.902.846 2.04.067.137.112.298.022.479-.09.182-.135.297-.27.457-.135.159-.284.356-.405.479-.135.136-.277.284-.12.553.158.27 1.05 1.732 2.253 2.802 1.543 1.373 2.843 1.796 3.245 1.962.402.167.636.138.874-.137.237-.276 1.02-1.19 1.293-1.597.273-.406.545-.338.914-.202.37.137 2.348 1.107 2.748 1.307.4.2.666.3.766.475.1.175.1.986-.153 1.698z"/></svg>
          </a>
          <button class="admin-btn-action admin-btn-delete" onclick="window.deleteBooking(${booking.id})" title="Delete Record">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
          </button>
        </td>
      `;
      adminBookingsTbody.appendChild(tr);
    });
  };

  // Safe escape script injection protection
  const escapeHTML = (str) => {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  };

  // Delete individual booking
  window.deleteBooking = (id) => {
    if (confirm('Are you sure you want to delete this booking record?')) {
      const bookings = JSON.parse(localStorage.getItem('clinic_bookings') || '[]');
      const filtered = bookings.filter(b => b.id !== id);
      localStorage.setItem('clinic_bookings', JSON.stringify(filtered));
      renderBookings();
    }
  };

  // Export to CSV Excel
  if (adminExportBtn) {
    adminExportBtn.addEventListener('click', () => {
      const bookings = JSON.parse(localStorage.getItem('clinic_bookings') || '[]');
      if (bookings.length === 0) {
        alert('No booking data available to export.');
        return;
      }

      // CSV headers
      let csvContent = "data:text/csv;charset=utf-8,Patient Name,Phone,Date,Treatment,Email,Message/Symptoms,Booking Timestamp\n";

      // Append rows
      bookings.forEach(b => {
        const name = `"${b.name.replace(/"/g, '""')}"`;
        const phone = `"${b.phone}"`;
        const date = `"${b.date}"`;
        const treatment = `"${b.treatment}"`;
        const email = `"${b.email}"`;
        const msg = `"${b.message.replace(/"/g, '""').replace(/\n/g, ' ')}"`;
        const time = `"${b.timestamp}"`;

        csvContent += `${name},${phone},${date},${treatment},${email},${msg},${time}\n`;
      });

      // Trigger download
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `nalanda_dental_bookings_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link); // Required for FF
      link.click();
      document.body.removeChild(link);
    });
  }

});
