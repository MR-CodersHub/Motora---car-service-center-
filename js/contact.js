/**
 * APEX AUTO - Contact Page Form Validation & Live Workshop Status
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
  initLiveHoursStatus();
  initDatePickerMin();
});

/* --------------------------------------------------------------------------
   1. CONTACT & APPOINTMENT FORM VALIDATION
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactAppointmentForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('contactName');
    const phone = document.getElementById('contactPhone');
    const email = document.getElementById('contactEmail');
    const vehicle = document.getElementById('contactVehicle');
    const service = document.getElementById('contactService');
    const date = document.getElementById('contactDate');
    const time = document.getElementById('contactTime');
    const message = document.getElementById('contactMessage');

    let isValid = true;

    // Validate Name
    if (!fullName.value.trim()) {
      showError(fullName, 'Please enter your full name');
      isValid = false;
    } else {
      clearError(fullName);
    }

    // Validate Phone
    if (!phone.value.trim() || phone.value.trim().length < 7) {
      showError(phone, 'Please enter a valid phone number');
      isValid = false;
    } else {
      clearError(phone);
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
      showError(email, 'Please enter a valid email address');
      isValid = false;
    } else {
      clearError(email);
    }

    // Validate Vehicle
    if (!vehicle.value.trim()) {
      showError(vehicle, 'Please provide vehicle make, model and year');
      isValid = false;
    } else {
      clearError(vehicle);
    }

    // Validate Service
    if (!service.value) {
      showError(service, 'Please select the required service');
      isValid = false;
    } else {
      clearError(service);
    }

    // Validate Date
    if (!date.value) {
      showError(date, 'Please select a preferred date');
      isValid = false;
    } else {
      clearError(date);
    }

    if (!isValid) {
      if (typeof showToast === 'function') {
        showToast('Form Incomplete', 'Please correct the highlighted errors before submitting.', 'error');
      }
      return;
    }

    // Store in localStorage for dashboard persistence
    const newBooking = {
      id: 'APX-' + Math.floor(1000 + Math.random() * 9000),
      name: fullName.value.trim(),
      phone: phone.value.trim(),
      email: email.value.trim(),
      car: vehicle.value.trim(),
      service: service.value,
      date: date.value,
      time: time ? time.value : '09:00 AM',
      status: 'Confirmed',
      technician: 'Marcus Vance',
      message: message ? message.value.trim() : ''
    };

    try {
      const stored = JSON.parse(localStorage.getItem('apex_appointments') || '[]');
      stored.unshift(newBooking);
      localStorage.setItem('apex_appointments', JSON.stringify(stored));
    } catch (err) {
      console.warn('Storage error:', err);
    }

    form.reset();

    if (typeof showToast === 'function') {
      showToast('Booking Request Received!', `Thank you ${newBooking.name}! We have confirmed your appointment for ${newBooking.service} on ${newBooking.date}.`, 'success');
    } else {
      alert(`Thank you ${newBooking.name}! Your appointment has been booked for ${newBooking.date}.`);
    }
  });

  function showError(input, msg) {
    input.classList.add('error');
    let errorEl = input.nextElementSibling;
    if (errorEl && errorEl.classList.contains('form-error-msg')) {
      errorEl.innerText = msg;
    }
  }

  function clearError(input) {
    input.classList.remove('error');
  }
}

/* --------------------------------------------------------------------------
   2. LIVE WORKSHOP OPENING HOURS STATUS
   -------------------------------------------------------------------------- */
function initLiveHoursStatus() {
  const statusBadge = document.getElementById('liveHoursBadge');
  const statusText = document.getElementById('liveHoursText');

  if (!statusBadge || !statusText) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat
  const hour = now.getHours();

  // Mon - Fri: 8:00 AM - 7:00 PM (8 - 19)
  // Sat: 8:30 AM - 5:00 PM (8.5 - 17)
  // Sun: 9:00 AM - 3:00 PM (9 - 15)

  let isOpen = false;
  let closesAt = '';

  if (day >= 1 && day <= 5) {
    if (hour >= 8 && hour < 19) {
      isOpen = true;
      closesAt = '7:00 PM';
    }
  } else if (day === 6) {
    if (hour >= 8 && hour < 17) {
      isOpen = true;
      closesAt = '5:00 PM';
    }
  } else if (day === 0) {
    if (hour >= 9 && hour < 15) {
      isOpen = true;
      closesAt = '3:00 PM';
    }
  }

  if (isOpen) {
    statusBadge.className = 'hours-status-badge open';
    statusBadge.innerHTML = `<span class="dot"></span> Open Now &bull; Closes at ${closesAt}`;
    statusText.innerText = 'Bays are active. Walk-ins and drop-offs welcomed.';
  } else {
    statusBadge.className = 'hours-status-badge closed';
    statusBadge.innerHTML = `<span class="dot"></span> Currently Closed &bull; Opens 8:00 AM`;
    statusText.innerText = 'Our digital appointment desk is open 24/7. Book your slot online.';
  }
}

/* --------------------------------------------------------------------------
   3. SET MINIMUM DATE PICKER TO TOMORROW
   -------------------------------------------------------------------------- */
function initDatePickerMin() {
  const dateInputs = document.querySelectorAll('input[type="date"]');
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateStr = tomorrow.toISOString().split('T')[0];

  dateInputs.forEach(input => {
    input.setAttribute('min', minDateStr);
  });
}

/* --------------------------------------------------------------------------
   4. COPY WORKSHOP ADDRESS HELPER
   -------------------------------------------------------------------------- */
function copyWorkshopAddress() {
  const address = '742 Motorway Way, Auto District, CA 90210';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(address).then(() => {
      if (typeof showToast === 'function') {
        showToast('Address Copied!', '742 Motorway Way, Auto District, CA 90210 copied to clipboard.', 'success');
      }
    }).catch(() => {
      fallbackCopyText(address);
    });
  } else {
    fallbackCopyText(address);
  }
}

function fallbackCopyText(text) {
  const el = document.createElement('textarea');
  el.value = text;
  document.body.appendChild(el);
  el.select();
  try {
    document.execCommand('copy');
    if (typeof showToast === 'function') {
      showToast('Address Copied!', text, 'success');
    }
  } catch (err) {}
  document.body.removeChild(el);
}
