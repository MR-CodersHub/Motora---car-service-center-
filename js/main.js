/**
 * APEX AUTO - Global JavaScript Functionality
 * Mobile Navigation, Global Modals, Toast Notification System, Shared Utilities
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initRtlToggle();
  initAccountDropdown();
  initImageFallbacks();
  initMobileNav();
  initStickyHeader();
  initGlobalModals();
  initQuickBarBooking();
  initNewsletterForms();
  initCouponCopy();
  initScrollAnimations();
});

/* --------------------------------------------------------------------------
   0C. ACCOUNT DROPDOWN SYSTEM
   -------------------------------------------------------------------------- */
function initAccountDropdown() {
  const accountWraps = document.querySelectorAll('.account-dropdown-wrap');
  if (!accountWraps.length) return;

  // Check saved session
  const currentUser = JSON.parse(localStorage.getItem('apex_user') || 'null');
  if (currentUser) {
    document.querySelectorAll('.account-user-name').forEach(el => el.innerText = currentUser.name || 'David Miller');
    document.querySelectorAll('.account-user-role').forEach(el => el.innerText = currentUser.role === 'admin' ? 'Workshop Administrator' : 'Verified Vehicle Owner');
  }

  accountWraps.forEach(wrap => {
    const btn = wrap.querySelector('.account-toggle-btn');
    if (!btn) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = wrap.classList.contains('active');
      
      // Close all other dropdowns
      document.querySelectorAll('.account-dropdown-wrap').forEach(w => {
        w.classList.remove('active');
        const b = w.querySelector('.account-toggle-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        wrap.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.account-dropdown-wrap')) {
      document.querySelectorAll('.account-dropdown-wrap').forEach(wrap => {
        wrap.classList.remove('active');
        const btn = wrap.querySelector('.account-toggle-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.account-dropdown-wrap').forEach(wrap => {
        wrap.classList.remove('active');
        const btn = wrap.querySelector('.account-toggle-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });
}

/* --------------------------------------------------------------------------
   0A. THEME TOGGLE CONTROLLER (LIGHT / DARK)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const savedTheme = localStorage.getItem('apex_theme') || 'light';
  applyTheme(savedTheme);

  const themeBtns = document.querySelectorAll('.theme-toggle-btn');
  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
    });
  });
}

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('apex_theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('apex_theme', 'light');
  }
  updateThemeIcons(theme);
}

function updateThemeIcons(theme) {
  const themeBtns = document.querySelectorAll('.theme-toggle-btn');
  themeBtns.forEach(btn => {
    if (theme === 'dark') {
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
      btn.setAttribute('title', 'Switch to Light Mode');
    } else {
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
      btn.setAttribute('title', 'Switch to Dark Mode');
    }
  });
}

/* --------------------------------------------------------------------------
   0B. RTL TOGGLE CONTROLLER (LTR / RTL)
   -------------------------------------------------------------------------- */
function initRtlToggle() {
  const savedDir = localStorage.getItem('apex_dir') || 'ltr';
  applyDirection(savedDir);

  const rtlBtns = document.querySelectorAll('.rtl-toggle-btn');
  rtlBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
      const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
      applyDirection(newDir);
    });
  });
}

function applyDirection(dir) {
  const rtlBtns = document.querySelectorAll('.rtl-toggle-btn');
  if (dir === 'rtl') {
    document.documentElement.setAttribute('dir', 'rtl');
    document.body.classList.add('rtl-mode');
    localStorage.setItem('apex_dir', 'rtl');
    rtlBtns.forEach(btn => {
      btn.classList.add('rtl-active');
      btn.innerText = 'LTR';
      btn.setAttribute('title', 'Switch to Left-to-Right layout');
    });
  } else {
    document.documentElement.setAttribute('dir', 'ltr');
    document.body.classList.remove('rtl-mode');
    localStorage.setItem('apex_dir', 'ltr');
    rtlBtns.forEach(btn => {
      btn.classList.remove('rtl-active');
      btn.innerText = 'RTL';
      btn.setAttribute('title', 'Switch to Right-to-Left layout');
    });
  }
}

/* --------------------------------------------------------------------------
   0. AUTOMATIC IMAGE FALLBACK RECOVERY
   -------------------------------------------------------------------------- */
function initImageFallbacks() {
  const defaultFallback = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80';
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
      if (this.src !== defaultFallback) {
        this.src = defaultFallback;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   1. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.mobile-nav-overlay');
  const closeBtn = document.querySelector('.mobile-close-btn');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !drawer || !overlay) return;

  function openDrawer() {
    toggleBtn.classList.add('active');
    drawer.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    toggleBtn.classList.remove('active');
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', () => {
    if (drawer.classList.contains('active')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* --------------------------------------------------------------------------
   2. STICKY HEADER EFFECT
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.querySelector('.main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* --------------------------------------------------------------------------
   3. GLOBAL APPOINTMENT BOOKING MODAL & TOASTS
   -------------------------------------------------------------------------- */
function initGlobalModals() {
  const modalOverlay = document.getElementById('appointmentModal');
  const openModalBtns = document.querySelectorAll('[data-open-modal="appointmentModal"]');
  const closeModalBtns = document.querySelectorAll('[data-close-modal]');
  const modalForm = document.getElementById('globalAppointmentForm');
  const serviceSelect = document.getElementById('modalServiceSelect');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const prefilledService = btn.getAttribute('data-service-name');
      if (prefilledService && serviceSelect) {
        serviceSelect.value = prefilledService;
      }
      openModal(modalOverlay);
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetModal = btn.closest('.modal-overlay');
      if (targetModal) closeModal(targetModal);
    });
  });

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal(modalOverlay);
    });
  }

  // Handle Global Booking Form Submit
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('modalName');
      const phoneInput = document.getElementById('modalPhone');
      const carInput = document.getElementById('modalCar');
      const dateInput = document.getElementById('modalDate');

      let isValid = true;

      [nameInput, phoneInput, carInput, dateInput].forEach(input => {
        if (input && !input.value.trim()) {
          input.classList.add('error');
          isValid = false;
        } else if (input) {
          input.classList.remove('error');
        }
      });

      if (!isValid) {
        showToast('Required Fields Missing', 'Please fill in all marked fields to confirm your appointment.', 'error');
        return;
      }

      // Save to localStorage for demo
      const newAppt = {
        id: 'APX-' + Math.floor(1000 + Math.random() * 9000),
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        car: carInput ? carInput.value.trim() : 'BMW 330i',
        service: serviceSelect ? serviceSelect.value : 'General Inspection',
        date: dateInput.value,
        time: document.getElementById('modalTime') ? document.getElementById('modalTime').value : '10:00 AM',
        status: 'Confirmed',
        technician: 'Marcus Vance'
      };

      try {
        const stored = JSON.parse(localStorage.getItem('apex_appointments') || '[]');
        stored.unshift(newAppt);
        localStorage.setItem('apex_appointments', JSON.stringify(stored));
      } catch (err) {
        console.warn('Storage error:', err);
      }

      closeModal(modalOverlay);
      modalForm.reset();
      showToast('Appointment Booked!', `Your ${newAppt.service} appointment has been scheduled for ${newAppt.date}.`, 'success');
    });
  }
}

function openModal(modal) {
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

/* --------------------------------------------------------------------------
   4. TOAST NOTIFICATION SYSTEM
   -------------------------------------------------------------------------- */
function showToast(title, message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const iconSvg = type === 'success' 
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="toast-icon" style="color:#2D6A4F"><polyline points="20 6 9 17 4 12"/></svg>'
    : type === 'error'
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="toast-icon" style="color:#C93B3B"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="toast-icon" style="color:#D4A373"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';

  toast.innerHTML = `
    ${iconSvg}
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      ${message ? `<div class="toast-message">${message}</div>` : ''}
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s ease reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

/* --------------------------------------------------------------------------
   5. NEWSLETTER & PROMO FORMS
   -------------------------------------------------------------------------- */
function initNewsletterForms() {
  const forms = document.querySelectorAll('.footer-form, .newsletter-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value && input.value.includes('@')) {
        showToast('Subscribed!', 'Thank you for subscribing to Apex Auto maintenance updates & discounts.', 'success');
        input.value = '';
      } else {
        showToast('Invalid Email', 'Please enter a valid email address.', 'error');
      }
    });
  });
}

function initCouponCopy() {
  const couponBtns = document.querySelectorAll('.btn-copy-code');
  couponBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-code') || 'CARE25';
      navigator.clipboard.writeText(code).then(() => {
        showToast('Promo Code Copied!', `Code "${code}" copied to clipboard. Apply at service check-in for 25% off.`, 'success');
      }).catch(() => {
        showToast('Code: ' + code, 'Mention this code during your booking for discount.', 'success');
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. SCROLL ANIMATIONS / INTERSECTION OBSERVER
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.service-card, .pillar-card, .tech-card, .testimonial-card, .process-step-card');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach(el => {
      el.style.opacity = '0.92';
      el.style.transform = 'translateY(10px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }
}

/* --------------------------------------------------------------------------
   7. QUICK BAR BOOKING WIDGET (HOME SECTION 3)
   -------------------------------------------------------------------------- */
function initQuickBarBooking() {
  const quickForm = document.getElementById('quickBarBookingForm');
  if (!quickForm) return;

  // Set min date to tomorrow
  const dateInput = document.getElementById('quickDate');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.setAttribute('min', tomorrow.toISOString().split('T')[0]);
  }

  quickForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const vehicle = document.getElementById('quickVehicle')?.value || '';
    const service = document.getElementById('quickService')?.value || '';
    const date = document.getElementById('quickDate')?.value || '';
    const phone = document.getElementById('quickPhone')?.value || '';

    // Pre-fill modal
    const modalCar = document.getElementById('modalCar');
    const modalService = document.getElementById('modalServiceSelect');
    const modalDate = document.getElementById('modalDate');
    const modalPhone = document.getElementById('modalPhone');
    const modalOverlay = document.getElementById('appointmentModal');

    if (modalCar && vehicle) modalCar.value = vehicle;
    if (modalService && service) modalService.value = service;
    if (modalDate && date) modalDate.value = date;
    if (modalPhone && phone) modalPhone.value = phone;

    if (modalOverlay) {
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      showToast('Bay Slot Available!', 'Please review your booking details and confirm.', 'success');
    }
  });
}
