/* ==========================================================================
   MONA'S HAIR & BEAUTY SALON - ULTRA-PREMIUM INTERACTIVE SCRIPT
   Vanilla JavaScript | Modular Structure | Performance Optimized
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Sticky Header Scroll Transformation ---
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 2. Mobile Menu Toggle ---
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // --- 3. Scroll Reveal Animations (Intersection Observer) ---
  const revealElements = document.querySelectorAll('.reveal');
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Trigger counter animation if stat element
        if (entry.target.classList.contains('stat-card')) {
          animateCounter(entry.target);
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // --- 4. Stat Counter Animation ---
  function animateCounter(cardElement) {
    const numEl = cardElement.querySelector('.stat-number');
    if (!numEl || numEl.getAttribute('data-animated') === 'true') return;
    
    const targetText = numEl.innerText.trim();
    numEl.setAttribute('data-animated', 'true');

    if (targetText.includes('1999')) {
      let current = 1950;
      const timer = setInterval(() => {
        current += 1;
        numEl.innerText = current;
        if (current >= 1999) {
          numEl.innerText = 'Since 1999';
          clearInterval(timer);
        }
      }, 30);
    } else if (targetText.includes('44')) {
      let current = 0;
      const timer = setInterval(() => {
        current += 2;
        numEl.innerText = current + '+';
        if (current >= 44) {
          numEl.innerText = '44+';
          clearInterval(timer);
        }
      }, 40);
    } else if (targetText.includes('4.9')) {
      let current = 3.5;
      const timer = setInterval(() => {
        current += 0.1;
        numEl.innerText = current.toFixed(1) + '★';
        if (current >= 4.9) {
          numEl.innerText = '4.9★';
          clearInterval(timer);
        }
      }, 60);
    } else if (targetText.includes('100')) {
      let current = 50;
      const timer = setInterval(() => {
        current += 2;
        numEl.innerText = current + '%';
        if (current >= 100) {
          numEl.innerText = '100%';
          clearInterval(timer);
        }
      }, 25);
    }
  }

  // --- 5. Service Category Filter ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => card.style.opacity = '1', 50);
        } else {
          card.style.opacity = '0';
          setTimeout(() => card.style.display = 'none', 300);
        }
      });
    });
  });

  // --- 6. Before & After Interactive Slider ---
  const baContainer = document.querySelector('.ba-slider');
  if (baContainer) {
    const afterImgBox = baContainer.querySelector('.ba-img-after');
    const afterImg = afterImgBox ? afterImgBox.querySelector('img') : null;
    const beforeImg = baContainer.querySelector('.ba-img-before img');
    const handle = baContainer.querySelector('.ba-handle');
    const afterLabel = baContainer.querySelector('.ba-label-after');
    let isDragging = false;

    const syncWidth = () => {
      const rect = baContainer.getBoundingClientRect();
      if (afterImg && rect.width > 0) {
        afterImg.style.width = `${rect.width}px`;
      }
    };

    setTimeout(syncWidth, 100);
    window.addEventListener('resize', syncWidth);

    const moveSlider = (x) => {
      const rect = baContainer.getBoundingClientRect();
      let position = ((x - rect.left) / rect.width) * 100;
      if (position < 5) position = 5;
      if (position > 95) position = 95;
      
      if (afterImgBox) afterImgBox.style.width = `${position}%`;
      if (handle) handle.style.left = `${position}%`;
      syncWidth();
    };

    baContainer.addEventListener('mousedown', (e) => {
      isDragging = true;
      moveSlider(e.clientX);
    });

    window.addEventListener('mouseup', () => isDragging = false);

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      moveSlider(e.clientX);
    });

    // Touch events for mobile
    baContainer.addEventListener('touchstart', (e) => {
      isDragging = true;
      moveSlider(e.touches[0].clientX);
    });

    window.addEventListener('touchend', () => isDragging = false);

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      moveSlider(e.touches[0].clientX);
    });

    // Transformation Tabs Switcher
    const baTabBtns = document.querySelectorAll('.ba-tab-btn');
    baTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        baTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const beforeSrc = btn.getAttribute('data-before');
        const afterSrc = btn.getAttribute('data-after');
        const titleText = btn.getAttribute('data-title');

        if (beforeImg) beforeImg.src = beforeSrc;
        if (afterImg) afterImg.src = afterSrc;
        if (afterLabel) afterLabel.innerText = titleText;

        if (afterImgBox) afterImgBox.style.width = '50%';
        if (handle) handle.style.left = '50%';
        setTimeout(syncWidth, 50);
      });
    });
  }

  // --- 7. Testimonial Slider / Carousel ---
  const reviewSlides = document.querySelectorAll('.review-slide');
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');
  let currentSlide = 0;

  function showSlide(index) {
    reviewSlides.forEach((slide, idx) => {
      slide.style.display = idx === index ? 'block' : 'none';
    });
  }

  if (reviewSlides.length > 0) {
    showSlide(currentSlide);

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % reviewSlides.length;
        showSlide(currentSlide);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + reviewSlides.length) % reviewSlides.length;
        showSlide(currentSlide);
      });
    }

    // Auto play every 6 seconds
    setInterval(() => {
      currentSlide = (currentSlide + 1) % reviewSlides.length;
      showSlide(currentSlide);
    }, 6000);
  }

  // --- 8. Modal & Lightbox Handler ---
  const bookingModal = document.getElementById('bookingModal');
  const lightboxModal = document.getElementById('lightboxModal');
  const openModalBtns = document.querySelectorAll('.open-booking-modal');
  const closeModalBtns = document.querySelectorAll('.modal-close');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceAttr = btn.getAttribute('data-service');
      if (serviceAttr) {
        const selectEl = document.getElementById('modalService');
        if (selectEl) selectEl.value = serviceAttr;
      }
      bookingModal.classList.add('active');
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (bookingModal) bookingModal.classList.remove('active');
      if (lightboxModal) lightboxModal.classList.remove('active');
    });
  });

  window.addEventListener('click', (e) => {
    if (e.target === bookingModal) bookingModal.classList.remove('active');
    if (e.target === lightboxModal) lightboxModal.classList.remove('active');
  });

  // Gallery Lightbox trigger
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const lightboxImg = document.getElementById('lightboxImg');
      if (img && lightboxImg && lightboxModal) {
        lightboxImg.src = img.src;
        lightboxModal.classList.add('active');
      }
    });
  });

  // --- 9. Booking Form Dispatch (WhatsApp & Toast) ---
  const modalForm = document.getElementById('modalBookingForm');
  const inlineForm = document.getElementById('contactForm');

  function handleFormSubmit(e, form) {
    e.preventDefault();
    const name = form.querySelector('[name="name"]')?.value || 'Valued Client';
    const phone = form.querySelector('[name="phone"]')?.value || '+91';
    const service = form.querySelector('[name="service"]')?.value || 'Beauty Service';
    const message = form.querySelector('[name="message"]')?.value || 'Appointment enquiry';

    // Format WhatsApp message
    const waMessage = `Hello Mona's Hair & Beauty Salon,%0A%0AI would like to book an appointment.%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Service:* ${encodeURIComponent(service)}%0A*Message:* ${encodeURIComponent(message)}`;
    
    // Show Toast Confirmation
    showToast(`Thank you, ${name}! Redirecting to WhatsApp to confirm your appointment...`);

    setTimeout(() => {
      window.open(`https://wa.me/919885124543?text=${waMessage}`, '_blank');
      if (bookingModal) bookingModal.classList.remove('active');
      form.reset();
    }, 1500);
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => handleFormSubmit(e, modalForm));
  }

  if (inlineForm) {
    inlineForm.addEventListener('submit', (e) => handleFormSubmit(e, inlineForm));
  }

  // --- 10. Floating Toast Notification System ---
  function showToast(msg) {
    let toast = document.querySelector('.toast-notification');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast-notification';
      toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: #1E1E1E;
        color: #FFFFFF;
        padding: 16px 28px;
        border-radius: 50px;
        box-shadow: 0 15px 35px rgba(0,0,0,0.3);
        border: 1px solid #D4AF37;
        font-size: 0.95rem;
        z-index: 3000;
        transition: transform 0.4s ease, opacity 0.4s ease;
        opacity: 0;
        text-align: center;
        max-width: 90%;
      `;
      document.body.appendChild(toast);
    }
    toast.innerText = msg;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(100px)';
    }, 4000);
  }
});
