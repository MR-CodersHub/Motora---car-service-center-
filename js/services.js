/**
 * APEX AUTO - Services Page & Interactive Filter Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initServiceFilters();
  initFaqAccordions();
  initPackageToggle();
});

/* --------------------------------------------------------------------------
   1. SERVICE CATEGORY FILTER
   -------------------------------------------------------------------------- */
function initServiceFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-grid-item');
  const searchInput = document.getElementById('serviceSearchInput');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      filterServices(category, searchInput ? searchInput.value.toLowerCase() : '');
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const activeBtn = document.querySelector('.filter-btn.active');
      const category = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
      filterServices(category, e.target.value.toLowerCase());
    });
  }

  function filterServices(category, query) {
    serviceCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      const cardTitle = card.querySelector('.service-card-title')?.innerText.toLowerCase() || '';
      const cardDesc = card.querySelector('.service-card-desc')?.innerText.toLowerCase() || '';

      const matchesCategory = category === 'all' || cardCategory === category;
      const matchesQuery = !query || cardTitle.includes(query) || cardDesc.includes(query);

      if (matchesCategory && matchesQuery) {
        card.style.display = 'flex';
        card.style.animation = 'fadeIn 0.3s ease';
      } else {
        card.style.display = 'none';
      }
    });
  }
}

/* --------------------------------------------------------------------------
   2. FAQ ACCORDION INTERACTION
   -------------------------------------------------------------------------- */
function initFaqAccordions() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close other items
      faqItems.forEach(other => {
        if (other !== item) other.classList.remove('active');
      });

      if (isActive) {
        item.classList.remove('active');
      } else {
        item.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. PACKAGE SELECTOR & PRICING TOGGLE
   -------------------------------------------------------------------------- */
function initPackageToggle() {
  const planCards = document.querySelectorAll('.pricing-card');
  planCards.forEach(card => {
    const selectBtn = card.querySelector('.btn-select-plan');
    if (selectBtn) {
      selectBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const planName = card.querySelector('.pricing-tier-name')?.innerText || 'Maintenance Package';
        const serviceSelect = document.getElementById('modalServiceSelect');
        const modalOverlay = document.getElementById('appointmentModal');
        
        if (serviceSelect) {
          serviceSelect.value = planName;
        }
        if (modalOverlay) {
          modalOverlay.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    }
  });
}
