/**
 * MOTORA - Customer Dashboard Interactive System
 * Manages Customer State, Vehicle Details, Appointments, Service History, and Modals
 */

// Default Seed Data
const DEFAULT_VEHICLE = {
  make: 'BMW',
  model: '330i M Sport',
  year: '2022',
  license: 'MOT-7821',
  vin: 'WBA5R7C58NF109283',
  mileage: '42,850 km',
  engine: '2.0L Turbo Inline-4',
  fuel: 'Petrol / Premium 98',
  transmission: '8-Speed Steptronic Sport',
  healthScore: '94/100'
};

const DEFAULT_APPOINTMENTS = [
  {
    id: 'MOT-9042',
    service: 'Comprehensive Major Service & Brake Inspection',
    date: '2026-08-24',
    time: '09:30 AM',
    technician: 'Marcus Vance (Master Tech)',
    status: 'Confirmed',
    car: '2022 BMW 330i M Sport'
  }
];

const DEFAULT_HISTORY = [
  {
    id: 'INV-2026-0182',
    date: '2026-02-15',
    service: 'Full Synthetic Oil Change & Filter Overhaul',
    category: 'oil',
    mileage: '38,200 km',
    technician: 'Marcus Vance',
    cost: '$189.00',
    status: 'Completed',
    notes: 'Castrol Edge 5W-30 Titanium FST used. OEM Mahle oil filter replaced. Multi-point inspection passed 100%.'
  },
  {
    id: 'INV-2025-0891',
    date: '2025-10-10',
    service: 'Front Brake Disc & Ceramic Pad Replacement',
    category: 'brakes',
    mileage: '33,500 km',
    technician: 'Darius Thorne',
    cost: '$420.00',
    status: 'Completed',
    notes: 'Brembo OEM discs fitted. High-performance ceramic pads. Brake fluid flushed with DOT 4 LV.'
  },
  {
    id: 'INV-2025-0430',
    date: '2025-06-04',
    service: 'AC System Evacuation, Sanitization & Gas Recharge',
    category: 'ac',
    mileage: '28,100 km',
    technician: 'Elena Rostova',
    cost: '$149.00',
    status: 'Completed',
    notes: 'R134a refrigerant recharged (550g). UV dye leak tested negative. Cabin HEPA filter replaced.'
  },
  {
    id: 'INV-2024-1102',
    date: '2024-12-18',
    service: '4-Wheel Laser Alignment & Dynamic Tyre Balancing',
    category: 'tyres',
    mileage: '22,400 km',
    technician: 'Carlos Mendez',
    cost: '$119.00',
    status: 'Completed',
    notes: 'Front toe adjusted to factory BMW M-Sport spec. All 4 Michelin Pilot Sport 4 tyres balanced.'
  },
  {
    id: 'INV-2024-0518',
    date: '2024-05-22',
    service: 'Annual 50-Point Digital Diagnostic & Health Audit',
    category: 'inspection',
    mileage: '15,800 km',
    technician: 'Marcus Vance',
    cost: '$120.00',
    status: 'Completed',
    notes: 'Full OBD-II scan: 0 error codes. Battery load test 98%. Suspension and bushings in perfect condition.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initDashboardState();
  initVehicleEditModal();
  initAppointmentActions();
  initHistoryFilters();
  initInvoiceModal();
  initQuickActionModals();
  initSidebarNavigation();
  initTopbarSearch();
});

/* --------------------------------------------------------------------------
   1. DASHBOARD STATE MANAGEMENT
   -------------------------------------------------------------------------- */
function initDashboardState() {
  // Check localStorage for vehicle info
  let vehicle = JSON.parse(localStorage.getItem('apex_vehicle') || 'null');
  if (!vehicle) {
    vehicle = DEFAULT_VEHICLE;
    localStorage.setItem('apex_vehicle', JSON.stringify(vehicle));
  }
  renderVehicleDetails(vehicle);

  // Check localStorage for appointments
  let appointments = JSON.parse(localStorage.getItem('apex_appointments') || 'null');
  if (!appointments || appointments.length === 0) {
    appointments = DEFAULT_APPOINTMENTS;
    localStorage.setItem('apex_appointments', JSON.stringify(appointments));
  }
  renderAppointments(appointments);

  // Render Service History
  renderHistoryTable(DEFAULT_HISTORY);
}

function renderVehicleDetails(v) {
  const modelEl = document.getElementById('dashCarModel');
  const plateEl = document.getElementById('dashCarPlate');
  const vinEl = document.getElementById('dashCarVin');
  const mileageEl = document.getElementById('dashCarMileage');
  const engineEl = document.getElementById('dashCarEngine');
  const transEl = document.getElementById('dashCarTrans');
  const userCarBanner = document.getElementById('dashUserCarBanner');
  const breadcrumbCar = document.getElementById('dashBreadcrumbCar');

  const fullName = `${v.year} ${v.make} ${v.model}`;
  if (modelEl) modelEl.innerText = fullName;
  if (userCarBanner) userCarBanner.innerText = fullName;
  if (breadcrumbCar) breadcrumbCar.innerText = fullName;
  if (plateEl) plateEl.innerText = v.license;
  if (vinEl) vinEl.innerText = v.vin;
  if (mileageEl) mileageEl.innerText = v.mileage;
  if (engineEl) engineEl.innerText = v.engine;
  if (transEl) transEl.innerText = v.transmission;
}

function renderAppointments(appts) {
  const container = document.getElementById('dashAppointmentsList');
  const sidebarBadge = document.getElementById('sidebarApptBadge');
  const kpiApptCount = document.getElementById('dashKpiApptCount');

  if (sidebarBadge) sidebarBadge.innerText = appts.length;
  if (kpiApptCount) kpiApptCount.innerText = `${appts.length} Active`;

  if (!container) return;

  if (appts.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2.5rem; background: var(--bg-light); border-radius: var(--radius-md);">
        <p style="color: var(--text-muted); margin-bottom: 1rem;">You have no active upcoming appointments.</p>
        <button class="btn btn-primary btn-sm" data-open-modal="appointmentModal">Book Service Now</button>
      </div>
    `;
    return;
  }

  container.innerHTML = appts.map((appt, idx) => {
    const dateObj = new Date(appt.date);
    const month = isNaN(dateObj) ? 'AUG' : dateObj.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const day = isNaN(dateObj) ? '24' : dateObj.getDate();

    return `
      <div class="appointment-item-card" data-appt-id="${appt.id || idx}">
        <div class="appt-date-box">
          <div class="appt-date-month">${month}</div>
          <div class="appt-date-day">${day}</div>
        </div>
        <div class="appt-details-group">
          <div class="appt-service-name">
            ${appt.service}
            <span class="badge ${appt.status === 'Confirmed' ? 'badge-confirmed' : 'badge-pending'}">${appt.status || 'Confirmed'}</span>
          </div>
          <div class="appt-meta-info">
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              ${appt.time || '10:00 AM'}
            </span>
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              ${appt.technician || 'Assigned Tech'}
            </span>
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/></svg>
              ${appt.car || 'BMW 330i'}
            </span>
          </div>
        </div>
        <div class="appt-actions">
          <button class="btn btn-outline btn-sm btn-reschedule" data-id="${appt.id || idx}">Reschedule</button>
          <button class="btn btn-outline btn-sm btn-cancel-appt" style="color:var(--status-alert); border-color:#FAD2CF;" data-id="${appt.id || idx}">Cancel</button>
        </div>
      </div>
    `;
  }).join('');
}

/* --------------------------------------------------------------------------
   2. VEHICLE EDIT MODAL
   -------------------------------------------------------------------------- */
function initVehicleEditModal() {
  const editBtn = document.getElementById('btnOpenEditVehicle');
  const modal = document.getElementById('editVehicleModal');
  const form = document.getElementById('editVehicleForm');

  if (!editBtn || !modal || !form) return;

  editBtn.addEventListener('click', () => {
    const v = JSON.parse(localStorage.getItem('apex_vehicle') || JSON.stringify(DEFAULT_VEHICLE));
    document.getElementById('editMake').value = v.make || '';
    document.getElementById('editModel').value = v.model || '';
    document.getElementById('editYear').value = v.year || '';
    document.getElementById('editLicense').value = v.license || '';
    document.getElementById('editMileage').value = v.mileage || '';
    document.getElementById('editVin').value = v.vin || '';
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const updatedVehicle = {
      make: document.getElementById('editMake').value.trim(),
      model: document.getElementById('editModel').value.trim(),
      year: document.getElementById('editYear').value.trim(),
      license: document.getElementById('editLicense').value.trim(),
      mileage: document.getElementById('editMileage').value.trim(),
      vin: document.getElementById('editVin').value.trim(),
      engine: '2.0L Turbo Inline-4',
      fuel: 'Petrol / Premium 98',
      transmission: '8-Speed Steptronic Sport',
      healthScore: '94/100'
    };

    localStorage.setItem('apex_vehicle', JSON.stringify(updatedVehicle));
    renderVehicleDetails(updatedVehicle);
    modal.classList.remove('active');
    document.body.style.overflow = '';
    showToast('Vehicle Updated!', 'Your vehicle specifications have been successfully saved.', 'success');
  });
}

/* --------------------------------------------------------------------------
   3. APPOINTMENT RESCHEDULE & CANCEL WORKFLOWS
   -------------------------------------------------------------------------- */
function initAppointmentActions() {
  const container = document.getElementById('dashAppointmentsList');
  const rescheduleModal = document.getElementById('rescheduleModal');
  const rescheduleForm = document.getElementById('rescheduleForm');
  let currentRescheduleId = null;

  if (!container) return;

  container.addEventListener('click', (e) => {
    // Reschedule Click
    if (e.target.classList.contains('btn-reschedule')) {
      currentRescheduleId = e.target.getAttribute('data-id');
      if (rescheduleModal) {
        rescheduleModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }

    // Cancel Click
    if (e.target.classList.contains('btn-cancel-appt')) {
      const apptId = e.target.getAttribute('data-id');
      if (confirm('Are you sure you want to cancel this service appointment?')) {
        let appts = JSON.parse(localStorage.getItem('apex_appointments') || '[]');
        appts = appts.filter(a => (a.id || '').toString() !== apptId.toString());
        localStorage.setItem('apex_appointments', JSON.stringify(appts));
        renderAppointments(appts);
        showToast('Appointment Cancelled', 'The scheduled service booking has been cancelled.', 'warning');
      }
    }
  });

  if (rescheduleForm) {
    rescheduleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const newDate = document.getElementById('rescheduleDate').value;
      const newTime = document.getElementById('rescheduleTime').value;

      if (!newDate) {
        showToast('Select Date', 'Please pick a new appointment date.', 'error');
        return;
      }

      let appts = JSON.parse(localStorage.getItem('apex_appointments') || '[]');
      appts = appts.map(a => {
        if ((a.id || '').toString() === (currentRescheduleId || '').toString()) {
          return { ...a, date: newDate, time: newTime, status: 'Confirmed' };
        }
        return a;
      });

      localStorage.setItem('apex_appointments', JSON.stringify(appts));
      renderAppointments(appts);
      if (rescheduleModal) rescheduleModal.classList.remove('active');
      document.body.style.overflow = '';
      showToast('Appointment Rescheduled!', `Your service is now booked for ${newDate} at ${newTime}.`, 'success');
    });
  }
}

/* --------------------------------------------------------------------------
   4. SERVICE HISTORY TABLE & FILTERING
   -------------------------------------------------------------------------- */
function initHistoryFilters() {
  const searchInput = document.getElementById('historySearchInput');
  const filterSelect = document.getElementById('historyCategoryFilter');

  if (searchInput) {
    searchInput.addEventListener('input', applyHistoryFilter);
  }
  if (filterSelect) {
    filterSelect.addEventListener('change', applyHistoryFilter);
  }

  function applyHistoryFilter() {
    const query = searchInput ? searchInput.value.toLowerCase() : '';
    const cat = filterSelect ? filterSelect.value : 'all';

    const filtered = DEFAULT_HISTORY.filter(item => {
      const matchCat = cat === 'all' || item.category === cat;
      const matchQuery = !query || 
        item.service.toLowerCase().includes(query) || 
        item.technician.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });

    renderHistoryTable(filtered);
  }
}

function renderHistoryTable(items) {
  const tbody = document.getElementById('historyTableBody');
  const sidebarHistoryBadge = document.getElementById('sidebarHistoryBadge');
  const kpiHistoryCount = document.getElementById('dashKpiHistoryCount');
  const statServicesCount = document.getElementById('dashStatServicesCount');

  if (sidebarHistoryBadge) sidebarHistoryBadge.innerText = items.length;
  if (kpiHistoryCount) kpiHistoryCount.innerText = `${items.length} Records`;
  if (statServicesCount) statServicesCount.innerText = items.length;

  if (!tbody) return;

  if (items.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 2rem; color: var(--text-muted);">
          No service records matched your filter criteria.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = items.map(item => `
    <tr>
      <td><strong>${item.date}</strong></td>
      <td>
        <div style="font-weight: 700; color: var(--text-primary);">${item.service}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">${item.id}</div>
      </td>
      <td>${item.mileage}</td>
      <td>${item.technician}</td>
      <td><strong style="color: var(--text-primary);">${item.cost}</strong></td>
      <td><span class="badge badge-completed">${item.status}</span></td>
      <td>
        <button class="btn btn-outline btn-sm btn-view-invoice" data-inv-id="${item.id}" style="padding: 0.35rem 0.75rem; font-size: 0.75rem;">
          View Invoice
        </button>
      </td>
    </tr>
  `).join('');
}

/* --------------------------------------------------------------------------
   5. INVOICE DETAILS MODAL
   -------------------------------------------------------------------------- */
function initInvoiceModal() {
  const modal = document.getElementById('invoiceModal');
  const tbody = document.getElementById('historyTableBody');

  if (!modal || !tbody) return;

  tbody.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-view-invoice')) {
      const invId = e.target.getAttribute('data-inv-id');
      const inv = DEFAULT_HISTORY.find(h => h.id === invId);

      if (inv) {
        document.getElementById('invModalId').innerText = inv.id;
        document.getElementById('invModalDate').innerText = inv.date;
        document.getElementById('invModalService').innerText = inv.service;
        document.getElementById('invModalTech').innerText = inv.technician;
        document.getElementById('invModalMileage').innerText = inv.mileage;
        document.getElementById('invModalCost').innerText = inv.cost;
        document.getElementById('invModalNotes').innerText = inv.notes;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }
  });
}

/* --------------------------------------------------------------------------
   6. QUICK ACTIONS MODALS & BUTTONS
   -------------------------------------------------------------------------- */
function initQuickActionModals() {
  const btnRoadside = document.getElementById('btnQuickRoadside');
  const btnHistoryPdf = document.getElementById('btnQuickHistoryPdf');

  if (btnRoadside) {
    btnRoadside.addEventListener('click', () => {
      showToast('Roadside Dispatch', 'Emergency dispatch unit notified. Priority hotline: 1-800-555-MOTORA.', 'warning');
    });
  }

  if (btnHistoryPdf) {
    btnHistoryPdf.addEventListener('click', () => {
      showToast('Generating Service PDF', 'Vehicle service history report downloaded successfully.', 'success');
    });
  }
}

/* --------------------------------------------------------------------------
   7. SIDEBAR NAVIGATION & RESPONSIVE DRAWER
   -------------------------------------------------------------------------- */
function initSidebarNavigation() {
  const sidebar = document.getElementById('dashSidebar');
  const overlay = document.getElementById('dashSidebarOverlay');
  const mobileToggle = document.getElementById('dashMobileToggle');
  const closeBtn = document.getElementById('dashSidebarCloseBtn');
  const navItems = document.querySelectorAll('.dash-nav-item[data-nav-target]');

  function openDrawer() {
    sidebar?.classList.add('open');
    overlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (window.innerWidth <= 991) {
      sidebar?.classList.remove('open');
      overlay?.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  mobileToggle?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  overlay?.addEventListener('click', closeDrawer);

  // Smooth scroll and active class assignment with topbar offset
  navItems.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('data-nav-target');
      const targetEl = document.getElementById(targetId);

      if (targetEl) {
        e.preventDefault();
        navItems.forEach(n => n.classList.remove('active'));
        link.classList.add('active');

        const topbarHeight = document.querySelector('.dash-topbar')?.offsetHeight || 68;
        const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - topbarHeight - 16;

        window.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: 'smooth'
        });

        closeDrawer();
      }
    });
  });

  // Scrollspy observer for active section tracking
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.id;
          navItems.forEach(item => {
            if (item.getAttribute('data-nav-target') === currentId) {
              navItems.forEach(n => n.classList.remove('active'));
              item.classList.add('active');
            }
          });
        }
      });
    }, observerOptions);

    navItems.forEach(item => {
      const targetId = item.getAttribute('data-nav-target');
      const sectionEl = document.getElementById(targetId);
      if (sectionEl) sectionObserver.observe(sectionEl);
    });
  }
}

/* --------------------------------------------------------------------------
   8. TOPBAR SEARCH FILTER INTEGRATION
   -------------------------------------------------------------------------- */
function initTopbarSearch() {
  const topbarSearch = document.getElementById('topbarSearchInput');
  const historySearch = document.getElementById('historySearchInput');

  if (!topbarSearch) return;

  topbarSearch.addEventListener('input', (e) => {
    const val = e.target.value;
    if (historySearch) {
      historySearch.value = val;
      historySearch.dispatchEvent(new Event('input'));
    }
  });

  // Pressing Enter in topbar search scrolls smoothly to history table
  topbarSearch.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const historySec = document.getElementById('dashHistorySection');
      if (historySec) {
        historySec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
}

