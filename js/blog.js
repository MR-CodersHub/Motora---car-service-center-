/**
 * APEX AUTO - Blog Search, Filtering, Symptom Diagnostic Quiz & Article Reader Modal
 */

document.addEventListener('DOMContentLoaded', () => {
  initBlogFilters();
  initDiagnosticQuiz();
  initArticleReader();
});

/* --------------------------------------------------------------------------
   0. COMPREHENSIVE ARTICLE DATABASE
   -------------------------------------------------------------------------- */
const articlesDatabase = {
  'oil-change-guide': {
    title: 'When Should You Change Your Engine Oil? Full Synthetic vs Conventional Breakdown',
    category: 'Fluid & Engine Care',
    readTime: '7 Min Read',
    date: 'August 12, 2026',
    author: 'Marcus Vance, ASE Master Diagnostic Tech',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1000&q=80',
    takeaway: 'Modern direct-injection turbocharged engines (GDI/TSI/EcoBoost) shear motor oil molecules at twice the rate of older naturally aspirated engines. While dealerships suggest 15,000 km intervals, laboratory oil analysis shows significant viscosity breakdown after 8,000 to 10,000 km.',
    content: `
      <h3>The Engineering Role of Full Synthetic Oil</h3>
      <p>Engine oil does far more than just lubricate spinning crankshaft journals. In modern high-compression engines, full synthetic motor oil acts as a primary internal hydraulic fluid for variable valve timing (VVT) solenoids, a cooling agent for red-hot turbocharger bearings (reaching over 800°C), and a chemical neutralizer for acidic blow-by combustion gases.</p>
      
      <p>Conventional mineral oils break down thermally at high temperatures, creating carbon varnish and sludge in microscopic oil feed passages. Full synthetic lubricants utilize engineered polyalphaolefin (PAO) and Group III/IV base stocks that retain uniform molecular structures under intense thermal shear.</p>

      <h3>Why Stop-and-Go Driving Requires Earlier Oil Changes</h3>
      <p>Vehicle owner manuals typically outline two service schedules: "Normal" and "Severe". What most motorists don't realize is that everyday urban commuting—short trips under 15 minutes, stop-and-go traffic, cold weather starts, and prolonged idling—falls strictly under the <strong>Severe Service Schedule</strong>.</p>

      <ul class="article-checklist">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Short Trips Prevent Moisture Evaporation:</strong> Engines running under 20 minutes never reach the 100°C oil sump temperature required to boil off internal condensation, leading to acidic acid sludge.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Fuel Dilution in Direct Injection Engines:</strong> High-pressure direct injectors spray fuel directly into cylinders, washing microscopic fuel droplets down cylinder walls into the oil pan.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Timing Chain Wear:</strong> Depleted anti-wear ZDDP additives accelerate timing chain link stretch, leading to expensive cam correlation DTC fault codes.</li>
      </ul>

      <h3>Recommended Service Interval Rule of Thumb</h3>
      <p>For maximum longevity of turbochargers and timing assemblies, Apex Auto master mechanics recommend changing <strong>Full Synthetic Oil & OEM Mahle/Mann filter every 8,000 to 10,000 km (or 6 months)</strong>, regardless of dashboard interval countdowns.</p>
    `,
    serviceTag: 'Full Synthetic Oil Change'
  },

  'brake-warning-signs': {
    title: '5 Brake Warning Signs You Should Never Ignore',
    category: 'Brake Safety',
    readTime: '5 Min Read',
    date: 'August 4, 2026',
    author: 'Darius Thorne, Senior Chassis & Suspension Lead',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
    takeaway: 'Your braking system converts kinetic vehicle energy directly into friction thermal heat. If you hear metallic high-pitched squealing, feel steering wheel pulsation, or notice a sponge-like pedal feel, friction material has fallen below safe mechanical thresholds.',
    content: `
      <h3>1. High-Pitched Metallic Squeal (Wear Indicator Contact)</h3>
      <p>Brake pad manufacturers install small spring-steel acoustic wear indicators onto pad backing plates. When friction pad thickness drops below 3.0mm, this metal tab rubs against the rotating steel rotor disc to produce a piercing acoustic squeal. This is an intentional acoustic alert indicating pads must be replaced before metal backing ruins your expensive brake rotors.</p>

      <h3>2. Steering Wheel Shudder or Brake Pedal Pulsation</h3>
      <p>If your steering wheel vibrates violently under moderate highway braking, your vehicle is experiencing <strong>Disc Thickness Variation (DTV)</strong> or brake rotor warping. This is caused by uneven heat dissipation, stuck caliper slider pins, or improper wheel lug torque causing microscopic run-out.</p>

      <h3>3. Spongy or Sinking Brake Pedal</h3>
      <p>A brake pedal that sinks slowly toward the floorboard indicates either moisture boiling in hydraulic brake fluid or internal seal bypassing inside the brake master cylinder. Glycol-based DOT4 brake fluid is hygroscopic—it absorbs water from humidity over time, dropping its boiling point from 260°C down to dangerously low levels.</p>

      <ul class="article-checklist">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Vehicle Pulling to One Side:</strong> Caused by a seized caliper guide pin or uneven hydraulic line pressure.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Chemical Burning Odour:</strong> Sign of dragging pads or overheated caliper pistons following steep downhill descents.</li>
      </ul>
    `,
    serviceTag: 'Brake Pad & Rotor Replacement'
  },

  'tyre-rotation-guide': {
    title: 'How Often Should You Rotate Your Tyres? (Maximizing Tread Life)',
    category: 'Tyre Care & Alignment',
    readTime: '4 Min Read',
    date: 'July 28, 2026',
    author: 'Darius Thorne, Senior Chassis & Suspension Lead',
    image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=800&q=80',
    takeaway: 'Because front tyres carry 60-70% of total braking force and 100% of steering directional friction, front tyre shoulders wear out up to 2.5x faster than rear tyres. Systematic cross-rotation balances tread wear across all 4 tyres and extends tyre life by up to 25,000 km.',
    content: `
      <h3>Why Uniform Tyre Wear Matters</h3>
      <p>Different axle positions subject rubber compounds to completely different dynamic forces. Front wheels endure severe scrubbing during tight turns, heavy weight transfer during emergency stops, and drivetrain torque on Front-Wheel-Drive (FWD) cars. Rear tyres, by contrast, maintain straight-line directional stability and carry lighter loads.</p>

      <h3>The Standard Rotation Schedule</h3>
      <p>We recommend performing tyre rotations every <strong>8,000 to 10,000 km</strong> or during every scheduled oil service. This prevents irregular "heel-toe" tread feathering and aggressive shoulder cupping that creates loud highway road droning.</p>

      <ul class="article-checklist">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Forward Cross (FWD Cars):</strong> Front tyres move straight back to the rear; rear tyres move forward to opposite sides.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Rearward Cross (RWD & AWD Cars):</strong> Rear tyres move straight forward to the front; front tyres move back to opposite sides.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Directional Tyres:</strong> Directional tread patterns must be swapped front-to-back on the same side only to maintain wet water channeling channels.</li>
      </ul>
    `,
    serviceTag: 'Wheel Alignment & Balancing'
  },

  'ac-maintenance-tips': {
    title: 'AC Maintenance Tips for Peak Summer Cooling',
    category: 'AC & Climate Control',
    readTime: '6 Min Read',
    date: 'July 15, 2026',
    author: 'Elena Rostova, High-Voltage & Climate Lead',
    image: 'assets/blog-ac-climate.jpg',
    takeaway: 'Car air conditioning systems are not hermetically sealed like home refrigerators. Flexible automotive rubber hoses allow natural permeation of 8% to 10% of refrigerant gas each year. An annual AC health check prevents expensive compressor clutch failure.',
    content: `
      <h3>How Automotive Air Conditioning Operates</h3>
      <p>Automotive climate systems circulate refrigerant (R134a or newer eco-friendly R1234yf) pressurized by a belt-driven or high-voltage electric compressor. As gas compresses and expands through the evaporator core behind your dashboard, it absorbs cabin cabin thermal heat, cooling incoming airflow to 4°C to 7°C.</p>

      <h3>Why AC Smells Musty (The Evaporator Mildew Issue)</h3>
      <p>When you turn off your car on a humid day, moisture condenses on the cold evaporator core fins. In dark dashboard ducting, this stagnant moisture breeds bacterial mold, mildew spores, and fungal growth that blow directly into your face upon startup.</p>

      <ul class="article-checklist">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Pro Tip - The 2-Minute Fan Blowout:</strong> Turn off your AC compressor 2 minutes before reaching your destination while leaving the blower fan on high to dry out the evaporator core.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Replace Cabin HEPA Filter Annually:</strong> A clogged cabin filter chokes condenser airflow, forcing the compressor to run under extreme head pressure.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>PAG Oil Lubrication:</strong> Refrigerant gas carries specialized synthetic PAG oil that lubricates compressor internal pistons and prevents shaft seal drying.</li>
      </ul>
    `,
    serviceTag: 'Climate & AC Service'
  },

  'battery-warning-signs': {
    title: 'Car Battery Warning Signs: Test Before It Dies',
    category: 'Electrical & Battery',
    readTime: '5 Min Read',
    date: 'June 30, 2026',
    author: 'Elena Rostova, High-Voltage & Climate Lead',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
    takeaway: 'Modern automotive batteries rarely fail without early subtle symptoms. Heat degrades internal lead plates in summer, and the first cold winter night drops remaining chemical cranking capacity by over 50%, leaving motorists stranded.',
    content: `
      <h3>Understanding Cold Cranking Amps (CCA) & State of Health</h3>
      <p>A battery rating of 12.6V only tells you static open-circuit voltage; it reveals nothing about whether the battery can deliver 600+ Amps of instant surge current to turn over a cold engine crankshaft. Over 3 to 5 years, lead-acid plates suffer irreversible lead sulfate crystallization (sulfation), choking internal chemical electron flow.</p>

      <h3>Key Warning Indicators</h3>
      <ul class="article-checklist">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Sluggish Starter Cranking:</strong> A laboured "rur-rur-rur" sound upon turning the ignition key.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Dim Headlights &amp; Flickering Infotainment:</strong> Accessories draw more current than the weakened battery reserve can support before the alternator engages.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Start-Stop System Disabled:</strong> Modern European vehicles automatically disable Auto Start-Stop when battery State of Charge (SoC) drops below 75%.</li>
      </ul>

      <h3>Battery Coding &amp; Registration on Modern Vehicles</h3>
      <p>On modern BMW, Mercedes, Audi, and Porsche models, replacing a battery requires software registration via diagnostic scan tool. The vehicle's Battery Management System (BMS) adjusts charging current over time; failing to register a new battery causes the alternator to overcharge and destroy the new unit within 6 to 12 months.</p>
    `,
    serviceTag: 'Battery Health Test & Replacement'
  },

  'warning-lights-decoded': {
    title: 'Understanding Dashboard Warning Lights: Yellow vs Red Codes',
    category: 'OBD-II Diagnostics',
    readTime: '8 Min Read',
    date: 'June 18, 2026',
    author: 'Marcus Vance, ASE Master Diagnostic Tech',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
    takeaway: 'Dashboard warning lights follow strict automotive safety color codes: Yellow/Amber signifies an advisory or emissions fault where you can safely drive to the garage, while a RED or FLASHING light requires immediately pulling over and shutting down the engine.',
    content: `
      <h3>The Universal Color Code Protocol</h3>
      <p>Your vehicle's Engine Control Unit (ECU) constantly monitors hundreds of sensor telemetry channels. When sensor data exceeds programmed engineering boundaries, it illuminates dashboard cluster icons.</p>

      <h3>1. Solid Yellow vs Flashing Check Engine Light</h3>
      <p><strong>Solid Yellow Light:</strong> Indicates an emissions-related or sensor performance fault (e.g. faulty O2 oxygen sensor, EVAP canister purge valve, or intake air leak). Your vehicle remains safe to drive home or to the workshop.</p>
      <p><strong>FLASHING Check Engine Light (CRITICAL):</strong> Signifies an active, severe engine cylinder misfire. Unburned fuel is being dumped directly into the red-hot exhaust manifold, which will melt and destroy your $2,000 catalytic converter within minutes. Safely pull over immediately.</p>

      <h3>2. Red Warning Lights: Immediate Danger</h3>
      <ul class="article-checklist">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Red Oil Can Light:</strong> Dangerously low oil hydraulic pressure (not just low level). Continuing to run the engine for even 60 seconds will cause catastrophic bearing seizure.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Red Coolant Thermometer:</strong> Engine overheating. Stop immediately before cylinder head gasket blows or engine block warps.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Red Battery Icon:</strong> Alternator charging failure or broken serpentine accessory belt.</li>
      </ul>
    `,
    serviceTag: 'Engine Diagnostics'
  },

  'transmission-fluid-guide': {
    title: 'The Myth of ‘Lifetime’ Transmission Fluid',
    category: 'Driveline & Gearbox',
    readTime: '6 Min Read',
    date: 'May 29, 2026',
    author: 'Carlos Mendez, Driveline & Transmission Master',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=800&q=80',
    takeaway: 'While car dealership sales brochures claim automatic transmission fluid (ATF) is "filled for life," transmission manufacturers like ZF, Aisin, and BorgWarner explicitly mandate fluid and filter changes every 60,000 to 80,000 km to prevent valve body failure.',
    content: `
      <h3>The Dealership Marketing Definition of "Lifetime"</h3>
      <p>When an automobile manufacturer labels transmission fluid "Lifetime", they define "lifetime" as the duration of the factory warranty period (typically 3 to 5 years or 100,000 km). Beyond that threshold, transmission failure represents profitable out-of-pocket repair revenue for dealerships.</p>

      <h3>How Transmission Fluid Degrades Under Heat</h3>
      <p>Automatic transmissions (traditional torque converters, dual-clutch DSGs, and CVTs) rely on specialized Automatic Transmission Fluid (ATF) containing complex friction modifiers and anti-foaming agents. Over time, friction material from clutch packs sheds microscopic silt into the fluid, turning bright translucent red fluid into burnt, gritty black liquid.</p>

      <ul class="article-checklist">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Clogged Mechatronic Solenoid Valves:</strong> Metallic particulate coats electromagnetic solenoids, causing delayed, harsh, or jerky gear shifts.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Torque Converter Clutch Shudder:</strong> Worn friction modifiers cause high-frequency shudder under moderate acceleration at 60-80 km/h.</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <strong>Overheating Gearboxes:</strong> Degraded fluid operates at higher friction temperatures, hardening rubber internal piston seals until pressure is lost.</li>
      </ul>

      <h3>Recommended Maintenance Protocol</h3>
      <p>Have your transmission fluid drained, pan cleaned of magnet debris, and internal micro-filter replaced every <strong>60,000 km (or 4 years)</strong> using strict OEM-specified fluid formulations (e.g. ZF Lifeguard 8, Pentosin FFL-4, Toyota WS).</p>
    `,
    serviceTag: 'Transmission Diagnostic & Service'
  }
};

/* --------------------------------------------------------------------------
   1. ARTICLE READER MODAL LOGIC
   -------------------------------------------------------------------------- */
function initArticleReader() {
  const modal = document.getElementById('articleReaderModal');
  const modalBackdrop = document.querySelector('.article-modal-backdrop');
  const closeBtns = document.querySelectorAll('[data-close-article-modal]');
  const triggerElements = document.querySelectorAll('[data-open-article]');

  if (!triggerElements.length) return;

  triggerElements.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const articleId = trigger.getAttribute('data-open-article');
      openArticle(articleId);
    });
  });

  // Also make whole blog cards clickable if they have data-article-key
  document.querySelectorAll('.blog-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('a')) return;
      const readMore = card.querySelector('[data-open-article]');
      if (readMore) {
        const articleId = readMore.getAttribute('data-open-article');
        openArticle(articleId);
      }
    });
  });

  if (closeBtns.length) {
    closeBtns.forEach(btn => {
      btn.addEventListener('click', closeArticleModal);
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeArticleModal();
      }
    });
  }

  // Check URL hash on page load (e.g. #article-brake-warning-signs)
  const hash = window.location.hash.replace('#', '');
  if (hash.startsWith('article-')) {
    const articleId = hash.replace('article-', '');
    if (articlesDatabase[articleId]) {
      setTimeout(() => openArticle(articleId), 300);
    }
  }

  function openArticle(articleId) {
    const article = articlesDatabase[articleId];
    if (!article || !modal) return;

    // Populate modal elements
    const coverEl = document.getElementById('articleModalCover');
    const categoryEl = document.getElementById('articleModalCategory');
    const readTimeEl = document.getElementById('articleModalReadTime');
    const dateEl = document.getElementById('articleModalDate');
    const authorEl = document.getElementById('articleModalAuthor');
    const titleEl = document.getElementById('articleModalTitle');
    const takeawayEl = document.getElementById('articleModalTakeaway');
    const contentEl = document.getElementById('articleModalContent');
    const bookBtn = document.getElementById('articleModalBookBtn');

    if (coverEl) coverEl.src = article.image;
    if (categoryEl) categoryEl.innerText = article.category;
    if (readTimeEl) readTimeEl.innerText = article.readTime;
    if (dateEl) dateEl.innerText = article.date;
    if (authorEl) authorEl.innerText = article.author;
    if (titleEl) titleEl.innerText = article.title;
    if (takeawayEl) takeawayEl.innerText = article.takeaway;
    if (contentEl) contentEl.innerHTML = article.content;

    if (bookBtn) {
      bookBtn.setAttribute('data-service-name', article.serviceTag);
      bookBtn.onclick = () => {
        closeArticleModal();
        const apptModal = document.getElementById('appointmentModal');
        if (apptModal) {
          apptModal.classList.add('active');
          document.body.style.overflow = 'hidden';
          const serviceSelect = document.getElementById('modalServiceSelect');
          if (serviceSelect && article.serviceTag) {
            for (let option of serviceSelect.options) {
              if (option.text.includes(article.serviceTag) || option.value.includes(article.serviceTag)) {
                option.selected = true;
                break;
              }
            }
          }
        }
      };
    }

    // Open Modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    modal.scrollTop = 0;
  }

  function closeArticleModal() {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
}

/* --------------------------------------------------------------------------
   2. BLOG TOPIC FILTERING & SEARCH
   -------------------------------------------------------------------------- */
function initBlogFilters() {
  const filterBtns = document.querySelectorAll('.blog-filter-btn');
  const blogCards = document.querySelectorAll('.blog-grid-item');
  const searchInput = document.getElementById('blogSearchInput');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');
      filterBlog(category, searchInput ? searchInput.value.toLowerCase() : '');
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const activeBtn = document.querySelector('.blog-filter-btn.active');
      const category = activeBtn ? activeBtn.getAttribute('data-category') : 'all';
      filterBlog(category, e.target.value.toLowerCase());
    });
  }

  function filterBlog(category, query) {
    blogCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      const cardTitle = card.querySelector('.blog-title')?.innerText.toLowerCase() || '';
      const cardExcerpt = card.querySelector('.blog-excerpt')?.innerText.toLowerCase() || '';

      const matchesCategory = category === 'all' || cardCategory === category;
      const matchesQuery = !query || cardTitle.includes(query) || cardExcerpt.includes(query);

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
   3. INTERACTIVE CAR SYMPTOM TROUBLESHOOTING QUIZ
   -------------------------------------------------------------------------- */
const symptomDatabase = {
  squeak_brakes: {
    title: 'High-Pitched Squeal or Grinding When Braking',
    cause: 'Worn brake pads touching the rotor indicator clip or glazed brake discs.',
    recommendation: 'Brake Pad Replacement & Rotor Resurfacing',
    serviceKey: 'Brake System Overhaul',
    urgency: 'High (Inspect within 48 hours)'
  },
  engine_light: {
    title: 'Check Engine Warning Light Illuminated',
    cause: 'Potential O2 sensor fault, catalytic converter issue, loose fuel cap, or ignition misfire.',
    recommendation: 'Full OBD-II Computerized Diagnostics',
    serviceKey: 'Engine Diagnostics',
    urgency: 'Medium to High'
  },
  ac_warm: {
    title: 'AC Blows Luke-Warm or Musty Smelling Air',
    cause: 'Low refrigerant (R134a/R1234yf) levels, clogged cabin filter, or compressor clutch malfunction.',
    recommendation: 'AC Recharge, UV Leak Test & Evaporator Sanitization',
    serviceKey: 'AC Service & Recharge',
    urgency: 'Low (Comfort Issue)'
  },
  vibration: {
    title: 'Steering Wheel Shakes at High Speeds (80+ km/h)',
    cause: 'Unbalanced front tyres, misaligned wheels, or bent rim/suspension bushing wear.',
    recommendation: 'Laser Wheel Alignment & Dynamic Wheel Balancing',
    serviceKey: 'Wheel Alignment & Balancing',
    urgency: 'Medium (Causes uneven tyre wear)'
  },
  slow_start: {
    title: 'Engine Cranks Slowly / Dim Headlights',
    cause: 'Weakened 12V automotive battery cell, parasitic draw, or failing alternator.',
    recommendation: 'Battery Health Load Test & Alternator Output Check',
    serviceKey: 'Battery Replacement & Testing',
    urgency: 'High (Risk of getting stranded)'
  },
  oil_smoke: {
    title: 'Dark Smoke or Burning Oil Odour Under Bonnet',
    cause: 'Valve cover gasket leak, degraded engine oil, or worn piston rings.',
    recommendation: 'Full Synthetic Oil Change & Engine Seal Inspection',
    serviceKey: 'Synthetic Oil Change',
    urgency: 'High'
  }
};

function initDiagnosticQuiz() {
  const optionBtns = document.querySelectorAll('.quiz-option-btn');
  const resultBox = document.getElementById('quizResultBox');
  const resultTitle = document.getElementById('quizResultTitle');
  const resultCause = document.getElementById('quizResultCause');
  const resultRec = document.getElementById('quizResultRec');
  const resultUrgency = document.getElementById('quizResultUrgency');
  const bookBtn = document.getElementById('quizBookBtn');

  if (!optionBtns.length || !resultBox) return;

  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      optionBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      const symptomKey = btn.getAttribute('data-symptom');
      const data = symptomDatabase[symptomKey];

      if (data) {
        resultTitle.innerText = data.title;
        resultCause.innerText = data.cause;
        resultRec.innerText = data.recommendation;
        resultUrgency.innerText = data.urgency;

        if (bookBtn) {
          bookBtn.setAttribute('data-service-name', data.serviceKey);
        }

        resultBox.classList.add('active');
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}
