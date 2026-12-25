/* Shri Ram Darshan Yatra — Application Logic
   Reads business info, packages, pricing, itineraries, and FAQs from window.SITE_CONFIG (config.js).
   English only. No backend credentials or real customer PII belong here.
*/

const CFG = window.SITE_CONFIG;
const STORAGE_KEY = 'srdy_demo_booking_requests_v1';

// App State
const state = {
  route: 'home', // home | destinations | packages | package | booking | owner
  activePackageId: 'ayodhya-darshan',
  heroDestIndex: 0,
  comparePackageId: 'ayodhya-darshan',
  compareTravelers: 2,
  openFaqIndex: 0,
  ownerFilter: 'All',
  ownerSearch: '',
  ownerExpandedRef: null,
  booking: {
    step: 1,
    packageId: 'ayodhya-darshan',
    tierId: 'gold',
    arrivalDate: defaultArrivalDate(),
    travelers: 2,
    pickupCity: 'Ayodhya Dham Airport',
    fullName: '',
    mobile: '',
    whatsappSame: true,
    whatsapp: '',
    email: '',
    specialNotes: '',
    errors: {},
    submittedRequest: null,
  },
};

function defaultArrivalDate() {
  const d = new Date();
  d.setDate(d.getDate() + 21);
  return d.toISOString().slice(0, 10);
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function getPackage(id) {
  return CFG.packages.find((p) => p.id === id) || CFG.packages[0];
}

function getDestination(id) {
  return CFG.destinations.find((d) => d.id === id) || CFG.destinations[0];
}

function getTier(id) {
  return CFG.tiers.find((t) => t.id === id) || CFG.tiers[1];
}

function formatINR(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

/* Preserved existing pricing logic:
   - Guide Only: basePrice * min(days, 4)
   - Full packages with approvedPricing === true: round(basePrice * multiplier / 100) * 100
   - New unapproved individual tours: returns null ("Request a Quote")
*/
function calcTierUnitPrice(tier, pkg) {
  if (tier.guideOnly) {
    return tier.basePrice * Math.max(1, Math.min(pkg.days, 4));
  }
  if (!pkg.approvedPricing || typeof pkg.multiplier !== 'number') {
    return null;
  }
  return Math.round((tier.basePrice * pkg.multiplier) / 100) * 100;
}

function isQuoteOnly(tier, pkg) {
  return !tier.guideOnly && (!pkg.approvedPricing || typeof pkg.multiplier !== 'number');
}

function calcDepartureDate(arrivalStr, days) {
  if (!arrivalStr) return '';
  const d = new Date(arrivalStr + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return '';
  d.setDate(d.getDate() + Math.max(0, days - 1));
  return d.toISOString().slice(0, 10);
}

function formatDateNice(str) {
  if (!str) return 'Flexible';
  const d = new Date(str + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return str;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function escapeHtml(val) {
  return String(val ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${CFG.business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function buildPackageWhatsAppMsg(pkg, tier, travelers, arrivalDate, extraNote) {
  const lines = [
    `Hello ${CFG.business.name}!`,
    `I would like to enquire about: ${pkg.name} (${pkg.days}D/${pkg.nights}N).`,
  ];
  if (tier) {
    const unit = calcTierUnitPrice(tier, pkg);
    lines.push(`Selected Option: ${tier.name}${unit !== null ? ` (Est. ${formatINR(unit)}/person)` : ' (Request a Quote)'}`);
  }
  if (travelers) {
    lines.push(`Travellers: ${travelers}`);
  }
  if (arrivalDate) {
    lines.push(`Preferred Arrival Date: ${formatDateNice(arrivalDate)}`);
  }
  if (extraNote) {
    lines.push(extraNote);
  }
  lines.push('Please share availability and final quotation.');
  return lines.join('\n');
}

function generateRequestRef() {
  const datePart = new Date().toISOString().slice(0, 10).replaceAll('-', '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SRDY-REQ-${datePart}-${rand}`;
}

/* Demo LocalStorage persistence for Owner Portal */
function loadRequests() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [...CFG.demoSampleRequests];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...CFG.demoSampleRequests];
  } catch {
    return [...CFG.demoSampleRequests];
  }
}

function saveRequests(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors in restricted contexts
  }
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3600);
}

/* SVG Icons */
const ICONS = {
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>`,
  hotel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14"/><path d="M3 14h18"/><path d="M7 10h2M15 10h2M7 18v2M17 18v2"/></svg>`,
  car: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14v-5l-2-5H7l-2 5v5z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/><path d="M5 12h14"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10 16 8"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
};

/* Hash Router */
function syncRouteFromHash() {
  const raw = (window.location.hash || '#home').slice(1);
  const [pathPart, queryPart] = raw.split('?');

  if (pathPart.startsWith('package/')) {
    const pkgId = pathPart.slice('package/'.length);
    const matched = CFG.packages.find((p) => p.id === pkgId);
    if (matched) {
      state.route = 'package';
      state.activePackageId = matched.id;
      state.comparePackageId = matched.id;
      state.booking.packageId = matched.id;
      state.booking.pickupCity = matched.pickupOptions[0];
    } else {
      state.route = 'packages';
    }
  } else {
    const allowed = ['home', 'destinations', 'packages', 'booking', 'owner'];
    state.route = allowed.includes(pathPart) ? pathPart : 'home';
  }

  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    const pkgParam = params.get('package') || params.get('circuit');
    const tierParam = params.get('tier');
    const stepParam = params.get('step');
    if (pkgParam && CFG.packages.some((p) => p.id === pkgParam)) {
      const p = getPackage(pkgParam);
      state.booking.packageId = p.id;
      state.comparePackageId = p.id;
      state.activePackageId = p.id;
      if (!p.pickupOptions.includes(state.booking.pickupCity)) {
        state.booking.pickupCity = p.pickupOptions[0];
      }
    }
    if (tierParam && CFG.tiers.some((t) => t.id === tierParam)) {
      state.booking.tierId = tierParam;
    }
    if (stepParam) {
      const s = Number(stepParam);
      if (s >= 1 && s <= 7) state.booking.step = s;
    }
  }
}

function updateDocumentMeta() {
  let title = `${CFG.business.name} — Ayodhya, Varanasi, Vindhyachal, Chitrakoot & Prayagraj Tours`;
  if (state.route === 'destinations') {
    title = `Pilgrimage Destinations | ${CFG.business.name}`;
  } else if (state.route === 'packages') {
    title = `Tour Packages & Comparison | ${CFG.business.name}`;
  } else if (state.route === 'package') {
    const pkg = getPackage(state.activePackageId);
    title = `${pkg.name} (${pkg.days}D/${pkg.nights}N) | ${CFG.business.name}`;
  } else if (state.route === 'booking') {
    title = `Request a Booking | ${CFG.business.name}`;
  } else if (state.route === 'owner') {
    title = `Owner Portal (Demo) | ${CFG.business.name}`;
  }
  document.title = title;
}

/* Shared Section Components */
function renderPackagePriceLabel(pkg) {
  if (!pkg.approvedPricing) {
    return `<span class="price-quote-tag">Request a Quote</span>`;
  }
  const silver = getTier('silver');
  const starting = calcTierUnitPrice(silver, pkg);
  return `<span class="pkg-price-inline">${formatINR(starting)}</span> <span class="pkg-price-unit-inline">starting / person</span>`;
}

function renderPackageCard(pkg) {
  const isIndividual = pkg.type === 'individual';
  const waMsg = buildPackageWhatsAppMsg(pkg, null, 2, null, '');
  return `
    <article class="tour-card">
      <div class="dest-media">
        <img src="${pkg.image}" alt="${escapeHtml(pkg.name)} — ${escapeHtml(pkg.destination)}" loading="lazy" />
        <span class="dest-tag">${isIndividual ? 'Individual Tour' : 'Combined Circuit'}</span>
        <span class="dest-duration-badge">${pkg.days}D / ${pkg.nights}N</span>
      </div>
      <div class="dest-body">
        <div class="dest-top">
          <h3 class="dest-name">${escapeHtml(pkg.name)}</h3>
        </div>
        <p class="tour-route">${escapeHtml(pkg.destination)}</p>
        <p class="dest-summary">${escapeHtml(pkg.summary)}</p>
        <div class="tour-price-bar">
          ${renderPackagePriceLabel(pkg)}
        </div>
        <div class="tour-card-actions">
          <a href="#package/${pkg.id}" class="btn btn-primary btn-sm" style="flex:1;">View Details</a>
          <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" aria-label="WhatsApp enquiry for ${escapeHtml(pkg.name)}">WhatsApp</a>
        </div>
      </div>
    </article>
  `;
}

function renderContactSection() {
  const waUrl = buildWhatsAppUrl(
    `Hello ${CFG.business.name}! I would like to enquire about planning a pilgrimage tour.`
  );
  return `
    <section class="section" id="contact-section">
      <div class="container">
        <div class="contact-banner">
          <div>
            <span class="kicker">PERSONAL ENQUIRY &amp; WHATSAPP</span>
            <h2 class="contact-banner-title">Plan your pilgrimage directly with Shri Ram Darshan Yatra.</h2>
            <p class="contact-banner-note">
              ${escapeHtml(CFG.business.address)} • All travel arrangements are personally coordinated and confirmed only after owner approval.
            </p>
          </div>
          <div class="contact-pills">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${ICONS.whatsapp}<span>WhatsApp ${escapeHtml(CFG.business.phoneDisplay)}</span></a>
            <a href="tel:${CFG.business.phoneRaw}" class="btn btn-secondary btn-sm">Call ${escapeHtml(CFG.business.phoneDisplay)}</a>
            <a href="mailto:${CFG.business.email}" class="btn btn-outline btn-sm">${escapeHtml(CFG.business.email)}</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderFaqSection() {
  return `
    <section class="section" id="faq-section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="kicker">FREQUENTLY ASKED QUESTIONS</span>
            <h2 class="section-title">Clear Answers Before <em>You Request a Tour</em></h2>
          </div>
        </div>
        <div class="faq-list">
          ${CFG.faqs
            .map((item, idx) => {
              const isOpen = state.openFaqIndex === idx;
              return `
                <article class="faq-item ${isOpen ? 'open' : ''}">
                  <button type="button" class="faq-trigger" data-faq-idx="${idx}" aria-expanded="${isOpen}">
                    <span>${escapeHtml(item.q)}</span>
                    <span class="faq-plus" aria-hidden="true">${isOpen ? '−' : '+'}</span>
                  </button>
                  <div class="faq-answer" ${isOpen ? '' : 'hidden'}>
                    <p>${escapeHtml(item.a)}</p>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    </section>
  `;
}

/* ============================================================
   VIEW 1: HOME (Follows exact 11-section structure requested)
   ============================================================ */
function renderHome() {
  const heroDest = CFG.destinations[state.heroDestIndex];
  const individualPkgs = CFG.packages.filter((p) => p.type === 'individual');
  const grandCircuit = getPackage('grand-4dham');
  const grandWaUrl = buildWhatsAppUrl(buildPackageWhatsAppMsg(grandCircuit, null, 2, null, ''));

  return `
    <!-- 1. Hero Section -->
    <section class="hero-wrap">
      <div class="container">
        <div class="hero-card">
          <div>
            <span class="kicker kicker-light">PILGRIMAGE TOURS &amp; TRAVEL</span>
            <h1 class="hero-title">Sacred Journeys to <em>Ayodhya, Varanasi, Vindhyachal, Chitrakoot &amp; Prayagraj</em></h1>
            <p class="hero-desc">
              Choose an individual destination tour or a combined pilgrimage circuit. Personally managed for Indian and international devotees, families, and senior citizens — with honest quotes and owner-approved bookings.
            </p>
            <div class="hero-actions">
              <a href="#package/ayodhya-darshan" class="btn btn-primary">Explore Ayodhya Tour</a>
              <a href="#packages" class="btn btn-ivory">View All Packages</a>
            </div>
            <div class="hero-route-strip">
              ${CFG.destinations
                .map((d) => `<a href="#package/${d.packageId}" class="hero-route-link">${escapeHtml(d.name.replace(' (Kashi)', ''))}</a>`)
                .join('<span class="hero-route-dot">•</span>')}
            </div>
          </div>

          <div class="hero-visual">
            <div class="hero-image-frame">
              <img src="${heroDest.image}" alt="${escapeHtml(heroDest.caption)}" />
              <div class="hero-image-caption">
                <div>
                  <div class="hero-cap-title">${escapeHtml(heroDest.name)}</div>
                  <div class="hero-cap-sub">${escapeHtml(heroDest.subtitle)}</div>
                </div>
                <a href="#package/${heroDest.packageId}" class="btn btn-ivory btn-sm">View Tour →</a>
              </div>
            </div>
            <div class="hero-thumbs hero-thumbs-5" role="tablist" aria-label="Preview sacred destinations">
              ${CFG.destinations
                .map(
                  (d, i) => `
                    <button
                      type="button"
                      class="hero-thumb ${i === state.heroDestIndex ? 'active' : ''}"
                      data-hero-dest="${i}"
                      role="tab"
                      aria-selected="${i === state.heroDestIndex}"
                    >${escapeHtml(d.name.replace(' (Kashi)', ''))}</button>
                  `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Short Introduction -->
    <section class="section-compact">
      <div class="container">
        <div class="intro-band">
          <div>
            <span class="kicker">WELCOME TO SHRI RAM DARSHAN YATRA</span>
            <h2 class="section-title" style="font-size:1.95rem;">Dedicated Pilgrimage Planning, <em>Personally Managed</em></h2>
          </div>
          <p class="intro-text">
            Based in Lucknow, Shri Ram Darshan Yatra assists Indian and international pilgrims visiting Uttar Pradesh’s most revered spiritual cities. Whether you wish to visit Ayodhya alone, explore Kashi or Prayagraj independently, or complete the combined Grand Four-Dham Sacred Circuit, every booking request is personally reviewed and confirmed by the owner before travel arrangements are finalized.
          </p>
        </div>
      </div>
    </section>

    <!-- 3. Individual Pilgrimage Destinations -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="kicker">PILGRIMAGE DESTINATIONS</span>
            <h2 class="section-title">Five Sacred Destinations — <em>Explore Independently</em></h2>
            <p class="section-subtitle">Each destination can be planned as its own standalone tour without booking a compulsory circuit.</p>
          </div>
          <a href="#destinations" class="text-link">View all destination guides →</a>
        </div>

        <div class="dest-grid dest-grid-5">
          ${CFG.destinations
            .map(
              (d) => `
                <article class="dest-card">
                  <div class="dest-media">
                    <img src="${d.image}" alt="${escapeHtml(d.caption)}" loading="lazy" />
                    <span class="dest-tag">${escapeHtml(d.tag)}</span>
                  </div>
                  <div class="dest-body">
                    <div class="dest-top">
                      <h3 class="dest-name">${escapeHtml(d.name)}</h3>
                      <span class="dest-days">${escapeHtml(d.suggestedDuration)}</span>
                    </div>
                    <p class="dest-summary">${escapeHtml(d.summary)}</p>
                    <ul class="dest-list">
                      ${d.highlights.slice(0, 3).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                    </ul>
                    <a href="#package/${d.packageId}" class="btn btn-secondary btn-sm btn-full">Explore ${escapeHtml(d.name.replace(' (Kashi)', ''))} Tour</a>
                  </div>
                </article>
              `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 4. Popular Individual Tour Packages -->
    <section class="section" id="individual-tours">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="kicker">INDIVIDUAL TOUR PACKAGES</span>
            <h2 class="section-title">Dedicated Tours for <em>Every Destination</em></h2>
            <p class="section-subtitle">Transparent pricing on approved packages. New individual tours show “Request a Quote” until pricing is approved by the owner.</p>
          </div>
          <a href="#packages" class="text-link">Compare Silver, Gold, Platinum &amp; Guide Only →</a>
        </div>

        <div class="tours-grid">
          ${individualPkgs.map(renderPackageCard).join('')}
        </div>
      </div>
    </section>

    <!-- 5. Grand Four-Dham Sacred Circuit Spotlight -->
    <section class="section">
      <div class="container">
        <div class="circuit-spotlight">
          <div class="circuit-spotlight-media">
            <img src="${grandCircuit.image}" alt="Grand Four-Dham Sacred Circuit covering Ayodhya, Varanasi, Vindhyachal and Chitrakoot" loading="lazy" />
          </div>
          <div class="circuit-spotlight-content">
            <span class="kicker kicker-light">SIGNATURE COMBINED CIRCUIT</span>
            <h2 class="circuit-spotlight-title">Grand Four-Dham Sacred Circuit</h2>
            <p class="circuit-spotlight-desc">
              Prefer a single combined pilgrimage? Our 7-day / 6-night Grand Four-Dham Sacred Circuit unites <strong>Ayodhya</strong>, <strong>Varanasi (Kashi)</strong>, <strong>Vindhyachal</strong>, and <strong>Chitrakoot</strong> with paced road transfers and comfortable rest windows.
            </p>
            <div class="circuit-meta-row">
              <span><strong>Duration:</strong> 7 Days / 6 Nights</span>
              <span><strong>Starting from:</strong> ${formatINR(calcTierUnitPrice(getTier('silver'), grandCircuit))} / person (Silver)</span>
            </div>
            <div class="hero-actions" style="margin-bottom:0;">
              <a href="#package/grand-4dham" class="btn btn-primary">View Full Itinerary</a>
              <a href="${grandWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ivory">Enquire on WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Why Choose Us -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="kicker">WHY CHOOSE US</span>
            <h2 class="section-title">Practical, Transparent &amp; <em>Personally Coordinated</em></h2>
          </div>
        </div>
        <div class="highlights-grid">
          <div class="highlight-card">
            <div class="highlight-icon">${ICONS.shield}</div>
            <h3 class="highlight-title">Owner-Approved Bookings</h3>
            <p class="highlight-desc">Every request is personally reviewed for real availability, dates, and travel logistics before confirmation.</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">${ICONS.compass}</div>
            <h3 class="highlight-title">Independent Tour Options</h3>
            <p class="highlight-desc">Visit Ayodhya, Varanasi, Vindhyachal, Chitrakoot, or Prayagraj separately—or combine destinations to match your schedule.</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">${ICONS.users}</div>
            <h3 class="highlight-title">Senior-Friendly Pacing</h3>
            <p class="highlight-desc">Itineraries plan calmer morning temple visits, afternoon breaks, and road drop-offs near accessible entry points.</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">${ICONS.car}</div>
            <h3 class="highlight-title">Direct Communication</h3>
            <p class="highlight-desc">Speak directly via WhatsApp, phone, or email—no misleading automated claims or hidden online checkout charges.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. How Booking Works -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="kicker">HOW BOOKING WORKS</span>
            <h2 class="section-title">Simple Enquiry to <em>Owner Approval</em></h2>
          </div>
          <a href="#booking" class="btn btn-primary btn-sm">Start Booking Request</a>
        </div>
        <div class="how-grid">
          <div class="how-card">
            <div class="how-num">01</div>
            <h3 class="how-title">Choose Tour &amp; Dates</h3>
            <p class="how-desc">Pick an individual destination tour or combined circuit, travel dates, group size, and pickup hub.</p>
          </div>
          <div class="how-card">
            <div class="how-num">02</div>
            <h3 class="how-title">Submit Booking Request</h3>
            <p class="how-desc">Share your contact details and any senior-citizen or meal requests. Receive a unique reference number immediately.</p>
          </div>
          <div class="how-card">
            <div class="how-num">03</div>
            <h3 class="how-title">Owner Reviews Details</h3>
            <p class="how-desc">The owner personally checks hotel options, transport availability, and final pricing—and contacts you on WhatsApp or phone.</p>
          </div>
          <div class="how-card">
            <div class="how-num">04</div>
            <h3 class="how-title">Confirmed After Approval</h3>
            <p class="how-desc">Your booking and travel services are treated as confirmed only after written owner approval and agreed terms.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. Customer Testimonials Policy Note (No invented reviews) -->
    <section class="section-compact">
      <div class="container">
        <div class="surface-card honest-note-card">
          <div>
            <span class="kicker">GUEST FEEDBACK</span>
            <h2 class="card-title" style="font-size:1.55rem;margin-bottom:8px;">Authentic Pilgrim Reviews Only</h2>
            <p style="margin:0;color:var(--text-body);max-width:680px;">
              We do not display fabricated ratings, invented customer counts, or unauthorized testimonials. Verified guest reviews will be published here only after genuine feedback and written customer permission.
            </p>
          </div>
          <a href="${buildWhatsAppUrl('Hello Shri Ram Darshan Yatra! I travelled with you recently and would like to share my genuine feedback.')}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Share Your Feedback</a>
        </div>
      </div>
    </section>

    <!-- 9. Frequently Asked Questions -->
    ${renderFaqSection()}

    <!-- 10 & 11. WhatsApp Enquiry & Contact Section -->
    ${renderContactSection()}
  `;
}

/* ============================================================
   VIEW 2: DESTINATIONS (All 5 Sacred Destinations)
   ============================================================ */
function renderDestinations() {
  return `
    <div class="container">
      <section class="page-hero">
        <span class="kicker kicker-light">FIVE SACRED DESTINATIONS</span>
        <h1 class="page-hero-title">Ayodhya, Varanasi, Vindhyachal, Chitrakoot &amp; Prayagraj</h1>
        <p class="page-hero-desc">
          Explore each pilgrimage destination independently—must-visit temples, seasonal aarti guidance, connectivity notes, and senior-citizen travel information.
        </p>
        <div class="hero-actions" style="margin-bottom:0;">
          <a href="#packages" class="btn btn-primary">Compare Tour Packages</a>
          <a href="#booking" class="btn btn-ivory">Request Custom Itinerary</a>
        </div>
      </section>

      <section class="section">
        ${CFG.destinations
          .map(
            (d, i) => `
              <article class="dest-detail-card ${i % 2 === 1 ? 'reverse' : ''}" id="dest-${d.id}">
                <div class="dest-detail-media">
                  <img src="${d.image}" alt="${escapeHtml(d.caption)}" loading="lazy" />
                  <span class="dest-tag">${escapeHtml(d.tag)} • ${escapeHtml(d.suggestedDuration)}</span>
                </div>
                <div class="dest-detail-content">
                  <div>
                    <span class="kicker">${escapeHtml(d.subtitle)}</span>
                    <h2 class="section-title" style="font-size:2rem;">${escapeHtml(d.name)}</h2>
                    <p style="margin:8px 0 0;color:var(--text-body);">${escapeHtml(d.summary)}</p>
                  </div>

                  <div class="dest-attractions-grid">
                    ${d.attractions
                      .map(
                        (a) => `
                          <div class="attraction-item">
                            <strong>${escapeHtml(a.name)}</strong>
                            <span>${escapeHtml(a.note)}</span>
                          </div>
                        `
                      )
                      .join('')}
                  </div>

                  <div class="dest-info-row">
                    <span><strong>Aarti:</strong> ${escapeHtml(d.aarti)}</span>
                    <span><strong>Best Season:</strong> ${escapeHtml(d.bestTime)}</span>
                    <span><strong>Access:</strong> ${escapeHtml(d.distanceInfo)}</span>
                  </div>

                  <div class="notice-box">
                    <strong>Senior Citizen Info:</strong> ${escapeHtml(d.seniorInfo)}<br />
                    <strong>Pilgrim Tip:</strong> ${escapeHtml(d.tip)}
                  </div>

                  <div class="form-actions" style="margin-top:4px;">
                    <a href="#package/${d.packageId}" class="btn btn-primary btn-sm">View ${escapeHtml(d.name.replace(' (Kashi)', ''))} Tour Details</a>
                    <a href="#booking?package=${d.packageId}" class="btn btn-secondary btn-sm">Request Booking</a>
                    <a href="${buildWhatsAppUrl(buildPackageWhatsAppMsg(getPackage(d.packageId), null, 2, null, ''))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">WhatsApp</a>
                  </div>
                </div>
              </article>
            `
          )
          .join('')}
      </section>
    </div>
    ${renderContactSection()}
  `;
}

/* ============================================================
   VIEW 3: PACKAGES & COMPARISON
   (All individual tours + circuits + Silver/Gold/Platinum vs Guide Only)
   ============================================================ */
function renderPackages() {
  const pkg = getPackage(state.comparePackageId);
  const travelers = Math.max(1, Math.min(30, Number(state.compareTravelers) || 2));
  const fullTiers = CFG.tiers.filter((t) => !t.guideOnly);
  const guideTier = getTier('guide');
  const guideUnit = calcTierUnitPrice(guideTier, pkg);
  const individualPkgs = CFG.packages.filter((p) => p.type === 'individual');
  const circuitPkgs = CFG.packages.filter((p) => p.type === 'circuit');

  return `
    <div class="container">
      <section class="page-hero">
        <span class="kicker kicker-light">TOUR PACKAGES &amp; COMPARISON</span>
        <h1 class="page-hero-title">Individual Destination Tours &amp; Combined Circuits</h1>
        <p class="page-hero-desc">
          Browse each pilgrimage tour independently, then compare Silver, Gold, and Platinum full packages side by side. The Guide Only option is shown separately so it is never confused with a full travel package.
        </p>
      </section>

      <!-- Individual Packages Directory -->
      <section class="section">
        <div class="section-head">
          <div>
            <span class="kicker">INDIVIDUAL DESTINATION TOURS</span>
            <h2 class="section-title">Explore One Sacred City <em>at Your Pace</em></h2>
          </div>
        </div>
        <div class="tours-grid">
          ${individualPkgs.map(renderPackageCard).join('')}
        </div>
      </section>

      <!-- Combined Circuits Directory -->
      <section class="section-compact">
        <div class="section-head">
          <div>
            <span class="kicker">COMBINED PILGRIMAGE CIRCUITS</span>
            <h2 class="section-title">Multi-Destination <em>Sacred Circuits</em></h2>
          </div>
        </div>
        <div class="tours-grid">
          ${circuitPkgs.map(renderPackageCard).join('')}
        </div>
      </section>

      <!-- Interactive Package Comparison -->
      <section class="section" id="compare-tiers">
        <div class="section-head">
          <div>
            <span class="kicker">PACKAGE COMPARISON</span>
            <h2 class="section-title">Compare <em>Silver, Gold &amp; Platinum</em></h2>
            <p class="section-subtitle">Select any tour and adjust the number of travellers to view per-person and total estimated cost.</p>
          </div>
        </div>

        <div class="compare-controls surface-card">
          <div class="field" style="flex:2;min-width:240px;">
            <label for="cmp-package">Select Tour / Circuit</label>
            <select id="cmp-package">
              <optgroup label="Individual Destination Tours">
                ${individualPkgs
                  .map((p) => `<option value="${p.id}" ${p.id === pkg.id ? 'selected' : ''}>${escapeHtml(p.name)} (${p.days}D/${p.nights}N)${p.approvedPricing ? '' : ' — Request a Quote'}</option>`)
                  .join('')}
              </optgroup>
              <optgroup label="Combined Circuits">
                ${circuitPkgs
                  .map((p) => `<option value="${p.id}" ${p.id === pkg.id ? 'selected' : ''}>${escapeHtml(p.name)} (${p.days}D/${p.nights}N)</option>`)
                  .join('')}
              </optgroup>
            </select>
          </div>
          <div class="field" style="flex:1;min-width:160px;">
            <label for="cmp-travelers">Number of Travellers</label>
            <div class="stepper-input">
              <button type="button" class="stepper-btn" id="cmp-dec" aria-label="Decrease travellers">−</button>
              <input id="cmp-travelers" type="number" min="1" max="30" value="${travelers}" />
              <button type="button" class="stepper-btn" id="cmp-inc" aria-label="Increase travellers">+</button>
            </div>
          </div>
        </div>

        <div class="compare-grid" style="margin-top:22px;">
          ${fullTiers
            .map((tier) => {
              const unit = calcTierUnitPrice(tier, pkg);
              const total = unit !== null ? unit * travelers : null;
              const waUrl = buildWhatsAppUrl(buildPackageWhatsAppMsg(pkg, tier, travelers, null, ''));
              return `
                <article class="compare-card ${tier.featured ? 'featured' : ''}">
                  <div>
                    <div class="pkg-top-row">
                      <span class="pkg-tier-code">${escapeHtml(tier.code)}</span>
                      ${tier.badge ? `<span class="pkg-badge">${escapeHtml(tier.badge)}</span>` : ''}
                    </div>
                    <h3 class="pkg-name">${escapeHtml(tier.name)}</h3>
                    <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.88rem;">${escapeHtml(tier.desc)}</p>

                    <div class="compare-price-box">
                      ${
                        unit !== null
                          ? `
                            <div class="pkg-price">${formatINR(unit)}</div>
                            <div class="pkg-price-unit">estimated per person • ${pkg.days}D/${pkg.nights}N</div>
                            <div class="compare-total-line">
                              <span>Estimated Total (${travelers} ${travelers === 1 ? 'traveller' : 'travellers'}):</span>
                              <strong>${formatINR(total)}</strong>
                            </div>
                          `
                          : `
                            <div class="pkg-price quote-price">Request a Quote</div>
                            <div class="pkg-price-unit">Approved pricing pending owner confirmation</div>
                            <div class="compare-total-line">
                              <span>Group size:</span>
                              <strong>${travelers} ${travelers === 1 ? 'traveller' : 'travellers'}</strong>
                            </div>
                          `
                      }
                    </div>
                  </div>

                  <div class="compare-specs">
                    <div><strong>Stay:</strong> ${escapeHtml(tier.accommodation)}</div>
                    <div><strong>Transport:</strong> ${escapeHtml(tier.transport)}</div>
                    <div><strong>Meals:</strong> ${escapeHtml(tier.meals)}</div>
                    <div><strong>Guide:</strong> ${escapeHtml(tier.guide)}</div>
                  </div>

                  <div class="inc-exc-split">
                    <div>
                      <h4 class="mini-heading">Inclusions</h4>
                      <ul class="icon-list">
                        ${tier.inclusions.map((inc) => `<li><span class="icon-circle icon-check">✓</span><span>${escapeHtml(inc)}</span></li>`).join('')}
                      </ul>
                    </div>
                    <div>
                      <h4 class="mini-heading">Exclusions</h4>
                      <ul class="icon-list">
                        ${tier.exclusions.map((exc) => `<li><span class="icon-circle icon-x">✕</span><span>${escapeHtml(exc)}</span></li>`).join('')}
                      </ul>
                    </div>
                  </div>

                  <div class="compare-actions">
                    <a href="#booking?package=${pkg.id}&tier=${tier.id}" class="btn ${tier.featured ? 'btn-primary' : 'btn-secondary'} btn-sm" style="flex:1;">Request Booking</a>
                    <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">WhatsApp</a>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>

        <!-- Separate Comparison Table -->
        <div class="table-wrap surface-card" style="margin-top:24px;">
          <h3 class="card-title" style="margin-bottom:14px;">Quick Side-by-Side Overview (${escapeHtml(pkg.shortName)})</h3>
          <table class="comparison-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Silver Package</th>
                <th>Gold Package</th>
                <th>Platinum Package</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Per Person</strong></td>
                ${fullTiers.map((t) => { const u = calcTierUnitPrice(t, pkg); return `<td>${u !== null ? formatINR(u) : 'Request a Quote'}</td>`; }).join('')}
              </tr>
              <tr>
                <td><strong>Total (${travelers} pax)</strong></td>
                ${fullTiers.map((t) => { const u = calcTierUnitPrice(t, pkg); return `<td><strong>${u !== null ? formatINR(u * travelers) : 'Request a Quote'}</strong></td>`; }).join('')}
              </tr>
              <tr>
                <td><strong>Accommodation</strong></td>
                <td>3-star style (post-approval)</td>
                <td>4-star style (post-approval)</td>
                <td>Suite / Heritage (post-approval)</td>
              </tr>
              <tr>
                <td><strong>Transport</strong></td>
                <td>Private AC Sedan</td>
                <td>Private AC SUV</td>
                <td>Luxury AC SUV (Crysta eq.)</td>
              </tr>
              <tr>
                <td><strong>Meals</strong></td>
                <td>Daily vegetarian breakfast</td>
                <td>Breakfast &amp; dinner</td>
                <td>All vegetarian meals</td>
              </tr>
              <tr>
                <td><strong>Local Guide</strong></td>
                <td>Timing coordination</td>
                <td>Dedicated local guide</td>
                <td>Dedicated guide + concierge</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Clearly Separated Guide Only Service -->
        <div class="guide-only-section">
          <div class="guide-strip-card">
            <div>
              <span class="kicker" style="margin-bottom:6px;">SEPARATE SERVICE — NOT A FULL TRAVEL PACKAGE</span>
              <h3 class="card-title" style="margin:0 0 6px;">Guide Only Service (No Hotel, Meals, or Transport)</h3>
              <p style="margin:0 0 8px;color:var(--text-body);font-size:0.92rem;max-width:680px;">
                For self-drive visitors or travellers arranging their own hotels and transport, you can request a local English-speaking pilgrimage guide only.
              </p>
              <div class="guide-price-row">
                <span><strong>Per Person Estimate (${Math.max(1, Math.min(pkg.days, 4))} day guide):</strong> ${formatINR(guideUnit)}</span>
                <span><strong>Total (${travelers} pax):</strong> ${formatINR(guideUnit * travelers)}</span>
              </div>
              <p style="margin:6px 0 0;font-size:0.8rem;color:var(--text-muted);">
                Excludes hotel stay, meals, vehicle, e-rickshaw, boat, ropeway, and temple trust fees.
              </p>
            </div>
            <div class="guide-actions">
              <a href="#booking?package=${pkg.id}&tier=guide" class="btn btn-secondary btn-sm">Request Guide Only</a>
              <a href="${buildWhatsAppUrl(buildPackageWhatsAppMsg(pkg, guideTier, travelers, null, ''))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Terms -->
      <section class="section-compact">
        <div class="surface-card">
          <span class="kicker">IMPORTANT NOTES</span>
          <h2 class="card-title" style="font-size:1.5rem;">Common Booking Terms</h2>
          <ul class="dest-list" style="margin-bottom:0;gap:8px;">
            ${CFG.terms.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
          </ul>
        </div>
      </section>
    </div>
    ${renderContactSection()}
  `;
}

/* ============================================================
   VIEW 4: DEDICATED PACKAGE DETAIL PAGE (#package/<id>)
   Shows every required field clearly.
   ============================================================ */
function renderPackageDetail() {
  const pkg = getPackage(state.activePackageId);
  const fullTiers = CFG.tiers.filter((t) => !t.guideOnly);
  const guideTier = getTier('guide');
  const waUrl = buildWhatsAppUrl(buildPackageWhatsAppMsg(pkg, null, 2, null, ''));

  return `
    <div class="container">
      <div class="breadcrumb">
        <a href="#home">Home</a> <span>/</span>
        <a href="#packages">Packages</a> <span>/</span>
        <span>${escapeHtml(pkg.name)}</span>
      </div>

      <section class="pkg-detail-hero">
        <div class="pkg-detail-hero-media">
          <img src="${pkg.image}" alt="${escapeHtml(pkg.name)} — ${escapeHtml(pkg.destination)}" />
          <span class="dest-tag">${pkg.type === 'individual' ? 'Individual Tour' : 'Combined Circuit'}</span>
        </div>
        <div class="pkg-detail-hero-body">
          <span class="kicker">${escapeHtml(pkg.destination)}</span>
          <h1 class="pkg-detail-title">${escapeHtml(pkg.name)}</h1>
          <p class="pkg-detail-summary">${escapeHtml(pkg.summary)}</p>

          <div class="pkg-fact-grid">
            <div class="pkg-fact">
              <span>Duration</span>
              <strong>${pkg.days} Days / ${pkg.nights} Nights</strong>
            </div>
            <div class="pkg-fact">
              <span>Starting Price</span>
              <strong>${pkg.approvedPricing ? `${formatINR(calcTierUnitPrice(getTier('silver'), pkg))} / person` : 'Request a Quote'}</strong>
            </div>
            <div class="pkg-fact">
              <span>Pickup Options</span>
              <strong>${escapeHtml(pkg.pickupOptions.slice(0, 2).join(', '))}${pkg.pickupOptions.length > 2 ? ' +' : ''}</strong>
            </div>
            <div class="pkg-fact">
              <span>Booking Status</span>
              <strong>Owner Approval Required</strong>
            </div>
          </div>

          <div class="hero-actions" style="margin-bottom:0;margin-top:20px;">
            <a href="#booking?package=${pkg.id}" class="btn btn-primary">Request Booking Enquiry</a>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${ICONS.whatsapp}<span>Enquire on WhatsApp</span></a>
          </div>
        </div>
      </section>

      <!-- Places Covered -->
      <section class="section">
        <div class="detail-two-col">
          <div class="surface-card">
            <span class="kicker">PLACES COVERED</span>
            <h2 class="card-title" style="font-size:1.55rem;">Sacred Attractions Included</h2>
            <ul class="icon-list" style="margin-top:12px;">
              ${pkg.placesCovered
                .map((place) => `<li><span class="icon-circle icon-check">✓</span><span>${escapeHtml(place)}</span></li>`)
                .join('')}
            </ul>
          </div>

          <div class="surface-card">
            <span class="kicker">TRAVEL &amp; COMFORT DETAILS</span>
            <h2 class="card-title" style="font-size:1.55rem;">What to Expect</h2>
            <div class="expect-list">
              <div><strong>Accommodation:</strong> Depends on selected tier (Silver / Gold / Platinum). Specific hotel properties are confirmed only after owner approval.</div>
              <div><strong>Transportation:</strong> Private AC sedan (Silver), AC SUV (Gold), or luxury SUV (Platinum) for planned routes.</div>
              <div><strong>Meals:</strong> Vegetarian meal plan confirmed according to selected package tier.</div>
              <div><strong>Guide Availability:</strong> Local English-speaking guide included in Gold &amp; Platinum, or available separately via Guide Only.</div>
              <div><strong>Pickup Locations:</strong> ${escapeHtml(pkg.pickupOptions.join(' • '))}</div>
              <div><strong>Customer Suitability:</strong> ${escapeHtml(pkg.suitability)}</div>
              <div><strong>Senior Citizen Info:</strong> ${escapeHtml(pkg.seniorInfo)}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Suggested Itinerary -->
      <section class="section-compact">
        <div class="section-head">
          <div>
            <span class="kicker">SUGGESTED ITINERARY</span>
            <h2 class="section-title">Day-by-Day <em>Plan (${pkg.days}D / ${pkg.nights}N)</em></h2>
            <p class="section-subtitle">Timings can be adjusted after owner review based on your arrival time, weather, and temple schedules.</p>
          </div>
        </div>
        <div class="timeline">
          ${pkg.itinerary
            .map(
              (item, idx) => `
                <article class="timeline-item">
                  <div class="timeline-badge">0${idx + 1}</div>
                  <div class="timeline-meta">
                    <span class="timeline-day">${escapeHtml(item.day)}</span>
                    <span class="timeline-city">${escapeHtml(item.city)}</span>
                  </div>
                  <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
                  <p class="timeline-desc">${escapeHtml(item.desc)}</p>
                </article>
              `
            )
            .join('')}
        </div>
      </section>

      <!-- Pricing / Tiers for this package -->
      <section class="section">
        <div class="section-head">
          <div>
            <span class="kicker">PACKAGE OPTIONS</span>
            <h2 class="section-title">Choose Your Tier for <em>${escapeHtml(pkg.name)}</em></h2>
            ${
              !pkg.approvedPricing
                ? `<p class="section-subtitle">${escapeHtml(pkg.quoteNote || 'Prices for this individual tour are shared as a custom quote after owner review.')}</p>`
                : `<p class="section-subtitle">Per-person estimates below use the existing approved pricing configuration.</p>`
            }
          </div>
          <a href="#packages" class="text-link">Full tier comparison →</a>
        </div>

        <div class="compare-grid">
          ${fullTiers
            .map((tier) => {
              const unit = calcTierUnitPrice(tier, pkg);
              const tWa = buildWhatsAppUrl(buildPackageWhatsAppMsg(pkg, tier, 2, null, ''));
              return `
                <article class="compare-card ${tier.featured ? 'featured' : ''}">
                  <div>
                    <div class="pkg-top-row">
                      <span class="pkg-tier-code">${escapeHtml(tier.code)}</span>
                      ${tier.badge ? `<span class="pkg-badge">${escapeHtml(tier.badge)}</span>` : ''}
                    </div>
                    <h3 class="pkg-name">${escapeHtml(tier.name)}</h3>
                    <div class="pkg-price">${unit !== null ? formatINR(unit) : 'Request a Quote'}</div>
                    <div class="pkg-price-unit">${unit !== null ? `est. per person • ${pkg.days}D/${pkg.nights}N` : 'Custom quote after review'}</div>
                    <ul class="pkg-features" style="margin-top:14px;">
                      ${tier.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                    </ul>
                  </div>
                  <div class="compare-actions">
                    <a href="#booking?package=${pkg.id}&tier=${tier.id}" class="btn ${tier.featured ? 'btn-primary' : 'btn-secondary'} btn-sm" style="flex:1;">Request Enquiry</a>
                    <a href="${tWa}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">WhatsApp</a>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>

        <div class="guide-only-section">
          <div class="guide-strip-card">
            <div>
              <span class="kicker" style="margin-bottom:4px;">SEPARATE OPTION — GUIDE ONLY</span>
              <h3 class="card-title" style="margin:0 0 4px;">Need Only a Local Guide?</h3>
              <p style="margin:0;color:var(--text-body);font-size:0.9rem;">
                Estimated guide-only fee: <strong>${formatINR(calcTierUnitPrice(guideTier, pkg))} / person</strong> (${Math.max(1, Math.min(pkg.days, 4))} day guide). Does not include hotel stay, meals, or transport.
              </p>
            </div>
            <a href="#booking?package=${pkg.id}&tier=guide" class="btn btn-secondary btn-sm">Request Guide Only</a>
          </div>
        </div>
      </section>
    </div>
    ${renderContactSection()}
  `;
}

/* ============================================================
   VIEW 5: 7-STEP BOOKING REQUEST FLOW
   - Never confirms booking automatically
   - Never collects payment online
   - Generates unique SRDY-REQ reference
   - Clearly marks Demo Mode vs Live Backend
   ============================================================ */
function renderBooking() {
  const b = state.booking;
  const pkg = getPackage(b.packageId);
  const tier = getTier(b.tierId);
  const travelers = Math.max(1, Math.min(30, Number(b.travelers) || 1));
  const departureDate = calcDepartureDate(b.arrivalDate, pkg.days);
  const unitPrice = calcTierUnitPrice(tier, pkg);
  const totalEstimate = unitPrice !== null ? unitPrice * travelers : null;
  const quoteMode = unitPrice === null;

  const steps = [
    { num: 1, title: 'Select tour' },
    { num: 2, title: 'Travel dates' },
    { num: 3, title: 'Travellers' },
    { num: 4, title: 'Pickup hub' },
    { num: 5, title: 'Your details' },
    { num: 6, title: 'Price summary' },
    { num: 7, title: 'Request status' },
  ];

  let stepHtml = '';

  if (b.submittedRequest) {
    const req = b.submittedRequest;
    const confirmWa = buildWhatsAppUrl(
      `Hello ${CFG.business.name}! I have submitted a booking request.\n` +
      `Reference: ${req.ref}\n` +
      `Package: ${req.packageName} (${req.tierName})\n` +
      `Dates: ${formatDateNice(req.arrivalDate)} to ${formatDateNice(req.departureDate)}\n` +
      `Travellers: ${req.travelers}\n` +
      `Pickup: ${req.pickupCity}\n` +
      `Name: ${req.fullName}\n` +
      `Mobile: ${req.phone}\n` +
      `Status: Awaiting Owner Approval\n` +
      (req.isQuote ? 'Price: Request a Quote' : `Estimated Total: ${formatINR(req.estimatedTotal)}`)
    );
    stepHtml = `
      <div class="surface-card confirm-card">
        <div class="confirm-icon confirm-icon-pending">⏳</div>
        <span class="kicker">DEMO MODE • NOT YET CONFIRMED</span>
        <h2 class="section-title" style="font-size:1.95rem;">Booking Request Received — <em>Awaiting Owner Approval</em></h2>
        <div class="ref-code-badge">${escapeHtml(req.ref)}</div>
        <p style="max-width:580px;margin:0 auto 18px;color:var(--text-body);">
          Thank you, <strong>${escapeHtml(req.fullName)}</strong>. Your enquiry for <strong>${escapeHtml(req.packageName)}</strong> (${escapeHtml(req.tierName)}) has been saved locally in this browser for demonstration.
        </p>

        <div class="notice-box notice-warn" style="max-width:580px;margin:0 auto 20px;text-align:left;">
          <strong>Important:</strong> Submitting this form does <strong>not</strong> confirm a booking. No hotel, vehicle, boat, or darshan slot has been reserved, and no payment has been collected. To send this request directly to the owner, click <strong>Send Request via WhatsApp</strong> below.
        </div>

        <div class="surface-card" style="max-width:540px;margin:0 auto 22px;text-align:left;background:var(--bg-ivory-soft);">
          <div class="summary-row"><span>Reference ID</span><strong>${escapeHtml(req.ref)}</strong></div>
          <div class="summary-row"><span>Status</span><span class="status-pill status-pending">Awaiting Owner Approval</span></div>
          <div class="summary-row"><span>Tour Package</span><strong>${escapeHtml(req.packageName)}</strong></div>
          <div class="summary-row"><span>Tier / Service</span><strong>${escapeHtml(req.tierName)}</strong></div>
          <div class="summary-row"><span>Travel Dates</span><strong>${formatDateNice(req.arrivalDate)} → ${formatDateNice(req.departureDate)}</strong></div>
          <div class="summary-row"><span>Travellers</span><strong>${req.travelers}</strong></div>
          <div class="summary-row"><span>Pickup Location</span><strong>${escapeHtml(req.pickupCity)}</strong></div>
          <div class="summary-row"><span>Estimated Total</span><strong>${req.isQuote ? 'Request a Quote' : formatINR(req.estimatedTotal)}</strong></div>
        </div>

        <div class="form-actions" style="justify-content:center;">
          <a href="${confirmWa}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${ICONS.whatsapp}<span>Send Request via WhatsApp</span></a>
          <a href="#owner" class="btn btn-secondary">View in Owner Portal (Demo)</a>
          <button type="button" class="btn btn-outline" id="new-booking-btn">New Request</button>
        </div>
      </div>
    `;
  } else if (b.step === 1) {
    stepHtml = `
      <div class="surface-card">
        <span class="kicker">STEP 1 OF 7</span>
        <h2 class="card-title" style="font-size:1.55rem;">Select Destination or Tour Package</h2>
        <div class="field" style="margin-bottom:18px;">
          <label for="bk-package">Tour Package or Circuit</label>
          <select id="bk-package">
            <optgroup label="Individual Destination Tours">
              ${CFG.packages
                .filter((p) => p.type === 'individual')
                .map((p) => `<option value="${p.id}" ${p.id === b.packageId ? 'selected' : ''}>${escapeHtml(p.name)} — ${p.days}D/${p.nights}N${p.approvedPricing ? '' : ' (Request a Quote)'}</option>`)
                .join('')}
            </optgroup>
            <optgroup label="Combined Circuits">
              ${CFG.packages
                .filter((p) => p.type === 'circuit')
                .map((p) => `<option value="${p.id}" ${p.id === b.packageId ? 'selected' : ''}>${escapeHtml(p.name)} — ${p.days}D/${p.nights}N</option>`)
                .join('')}
            </optgroup>
          </select>
        </div>

        <div class="tier-select-grid">
          ${CFG.tiers
            .map((t) => {
              const p = calcTierUnitPrice(t, pkg);
              return `
                <button type="button" class="tier-option ${t.id === b.tierId ? 'selected' : ''}" data-select-tier="${t.id}">
                  <div class="pkg-top-row" style="margin-bottom:6px;">
                    <span class="pkg-tier-code">${escapeHtml(t.code)}</span>
                    ${t.guideOnly ? `<span class="pkg-badge badge-muted">Separate Service</span>` : t.badge ? `<span class="pkg-badge">${escapeHtml(t.badge)}</span>` : ''}
                  </div>
                  <div style="font-family:var(--font-display);font-size:1.2rem;font-weight:600;color:var(--text-charcoal);">${escapeHtml(t.name)}</div>
                  <div style="font-size:0.82rem;color:var(--text-muted);margin:4px 0 10px;">${escapeHtml(t.desc)}</div>
                  <div style="font-family:var(--font-display);font-size:1.25rem;font-weight:700;color:var(--saffron);">
                    ${p !== null ? `${formatINR(p)} <span style="font-family:var(--font-body);font-size:0.78rem;color:var(--text-muted);font-weight:500;">/ person</span>` : 'Request a Quote'}
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="wizard-nav">
          <a href="#packages" class="btn btn-secondary btn-sm">Compare Packages</a>
          <button type="button" class="btn btn-primary" data-goto-step="2">Continue to Dates →</button>
        </div>
      </div>
    `;
  } else if (b.step === 2) {
    stepHtml = `
      <div class="surface-card">
        <span class="kicker">STEP 2 OF 7</span>
        <h2 class="card-title" style="font-size:1.55rem;">Select Travel Dates</h2>
        <p style="margin:0 0 16px;color:var(--text-body);font-size:0.9rem;">
          Departure date is calculated automatically for <strong>${escapeHtml(pkg.name)} (${pkg.days}D/${pkg.nights}N)</strong>. Dates can be adjusted later during owner confirmation.
        </p>
        <div class="form-grid">
          <div class="field">
            <label for="bk-arrival">Preferred Arrival Date</label>
            <input id="bk-arrival" type="date" min="${todayISO()}" value="${escapeHtml(b.arrivalDate)}" required />
            ${b.errors.arrivalDate ? `<span class="field-error">${escapeHtml(b.errors.arrivalDate)}</span>` : ''}
          </div>
          <div class="field">
            <label for="bk-departure">Estimated Departure Date</label>
            <input id="bk-departure" type="date" value="${escapeHtml(departureDate)}" readonly style="background:var(--bg-ivory-soft);" />
          </div>
        </div>
        <div class="wizard-nav">
          <button type="button" class="btn btn-secondary" data-goto-step="1">← Back</button>
          <button type="button" class="btn btn-primary" id="step2-next-btn">Continue to Travellers →</button>
        </div>
      </div>
    `;
  } else if (b.step === 3) {
    stepHtml = `
      <div class="surface-card">
        <span class="kicker">STEP 3 OF 7</span>
        <h2 class="card-title" style="font-size:1.55rem;">Enter Number of Travellers</h2>
        <p style="margin:0 0 16px;color:var(--text-body);font-size:0.9rem;">
          Let us know how many adults/children are travelling so we can calculate an accurate estimate or prepare the right vehicle size.
        </p>
        <div class="field" style="max-width:260px;">
          <label for="bk-travelers">Total Travellers (1–30)</label>
          <div class="stepper-input">
            <button type="button" class="stepper-btn" id="bk-dec" aria-label="Decrease travellers">−</button>
            <input id="bk-travelers" type="number" min="1" max="30" value="${travelers}" />
            <button type="button" class="stepper-btn" id="bk-inc" aria-label="Increase travellers">+</button>
          </div>
        </div>
        <div class="surface-card" style="background:var(--bg-ivory-soft);margin-top:18px;padding:16px;">
          <div class="summary-row"><span>Selected Option</span><strong>${escapeHtml(tier.name)}</strong></div>
          <div class="summary-row"><span>Rate / person</span><strong>${unitPrice !== null ? formatINR(unitPrice) : 'Request a Quote'}</strong></div>
          <div class="summary-row"><span>Estimated Total (${travelers} pax)</span><span class="summary-total" style="font-size:1.25rem;">${totalEstimate !== null ? formatINR(totalEstimate) : 'Request a Quote'}</span></div>
        </div>
        <div class="wizard-nav">
          <button type="button" class="btn btn-secondary" data-goto-step="2">← Back</button>
          <button type="button" class="btn btn-primary" data-goto-step="4">Continue to Pickup →</button>
        </div>
      </div>
    `;
  } else if (b.step === 4) {
    stepHtml = `
      <div class="surface-card">
        <span class="kicker">STEP 4 OF 7</span>
        <h2 class="card-title" style="font-size:1.55rem;">Select Pickup Location</h2>
        <div class="field" style="max-width:440px;">
          <label for="bk-pickup">Preferred Pickup City / Station / Airport</label>
          <select id="bk-pickup">
            ${pkg.pickupOptions
              .map((opt) => `<option value="${escapeHtml(opt)}" ${b.pickupCity === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`)
              .join('')}
          </select>
        </div>
        <div class="notice-box" style="margin-top:16px;">
          <strong>Note:</strong> Exact pickup time and chauffeur details are shared only after owner approval and booking confirmation.
        </div>
        <div class="wizard-nav">
          <button type="button" class="btn btn-secondary" data-goto-step="3">← Back</button>
          <button type="button" class="btn btn-primary" data-goto-step="5">Continue to Your Details →</button>
        </div>
      </div>
    `;
  } else if (b.step === 5) {
    stepHtml = `
      <div class="surface-card">
        <span class="kicker">STEP 5 OF 7</span>
        <h2 class="card-title" style="font-size:1.55rem;">Enter Customer Details</h2>
        <div class="form-grid">
          <div class="field field-full">
            <label for="bk-name">Full Name *</label>
            <input id="bk-name" type="text" placeholder="e.g., Ramesh Sharma" value="${escapeHtml(b.fullName)}" />
            ${b.errors.fullName ? `<span class="field-error">${escapeHtml(b.errors.fullName)}</span>` : ''}
          </div>
          <div class="field">
            <label for="bk-mobile">Mobile Number *</label>
            <input id="bk-mobile" type="tel" placeholder="+91 98XXX XXXXX" value="${escapeHtml(b.mobile)}" />
            ${b.errors.mobile ? `<span class="field-error">${escapeHtml(b.errors.mobile)}</span>` : ''}
          </div>
          <div class="field">
            <label for="bk-whatsapp">WhatsApp Number *</label>
            <input id="bk-whatsapp" type="tel" placeholder="+91 98XXX XXXXX" value="${escapeHtml(b.whatsappSame ? b.mobile : b.whatsapp)}" ${b.whatsappSame ? 'disabled' : ''} />
            <label class="checkbox-inline"><input type="checkbox" id="bk-wa-same" ${b.whatsappSame ? 'checked' : ''} /> Same as mobile number</label>
          </div>
          <div class="field field-full">
            <label for="bk-email">Email Address *</label>
            <input id="bk-email" type="email" placeholder="you@example.com" value="${escapeHtml(b.email)}" />
            ${b.errors.email ? `<span class="field-error">${escapeHtml(b.errors.email)}</span>` : ''}
          </div>
          <div class="field field-full">
            <label for="bk-notes">Special Requirements (Optional)</label>
            <textarea id="bk-notes" placeholder="Senior citizen pacing, wheelchair request, dietary preference, hotel preference, extra nights...">${escapeHtml(b.specialNotes)}</textarea>
          </div>
        </div>
        <div class="wizard-nav">
          <button type="button" class="btn btn-secondary" data-goto-step="4">← Back</button>
          <button type="button" class="btn btn-primary" id="step5-next-btn">Review Price Summary →</button>
        </div>
      </div>
    `;
  } else {
    // Step 6: Complete Price Summary & Submit
    stepHtml = `
      <div class="surface-card">
        <span class="kicker">STEP 6 OF 7 — REVIEW &amp; SUBMIT</span>
        <h2 class="card-title" style="font-size:1.55rem;">Review Complete Summary</h2>

        <div class="surface-card" style="background:var(--bg-ivory-soft);padding:18px;margin-bottom:18px;">
          <div class="summary-row"><span>Package</span><strong>${escapeHtml(pkg.name)}</strong></div>
          <div class="summary-row"><span>Destination</span><strong>${escapeHtml(pkg.destination)}</strong></div>
          <div class="summary-row"><span>Selected Tier / Service</span><strong>${escapeHtml(tier.name)}</strong></div>
          <div class="summary-row"><span>Duration</span><strong>${pkg.days} Days / ${pkg.nights} Nights</strong></div>
          <div class="summary-row"><span>Travel Dates</span><strong>${formatDateNice(b.arrivalDate)} → ${formatDateNice(departureDate)}</strong></div>
          <div class="summary-row"><span>Pickup Hub</span><strong>${escapeHtml(b.pickupCity)}</strong></div>
          <div class="summary-row"><span>Travellers</span><strong>${travelers}</strong></div>
          <div class="summary-row"><span>Customer</span><strong>${escapeHtml(b.fullName)} • ${escapeHtml(b.mobile)}</strong></div>
          <div class="summary-row"><span>Email</span><strong>${escapeHtml(b.email)}</strong></div>
          ${b.specialNotes ? `<div class="summary-row"><span>Special Requirements</span><strong>${escapeHtml(b.specialNotes)}</strong></div>` : ''}
        </div>

        <div class="price-summary-box">
          <div class="summary-row"><span>Estimated Rate / person</span><strong>${unitPrice !== null ? formatINR(unitPrice) : 'Request a Quote'}</strong></div>
          <div class="summary-row"><span>Estimated Total (${travelers} pax)</span><span class="summary-total">${totalEstimate !== null ? formatINR(totalEstimate) : 'Request a Quote'}</span></div>
          <div class="summary-row"><span>Online Payment Due Now</span><strong>₹0 (No online payment collected)</strong></div>
        </div>

        <div class="notice-box" style="margin-top:16px;">
          <strong>Demo Mode Notice:</strong> Submitting this request records it locally in your browser for demonstration and shows your WhatsApp enquiry button. No hotel, vehicle, or darshan slot is reserved until the owner personally reviews and approves your request.
        </div>

        <div class="wizard-nav">
          <button type="button" class="btn btn-secondary" data-goto-step="5">← Edit Details</button>
          <button type="button" class="btn btn-primary" id="submit-request-btn">Submit Booking Request</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="container">
      <section class="page-hero">
        <span class="kicker kicker-light">ENQUIRY-BASED BOOKING • DEMO MODE</span>
        <h1 class="page-hero-title">Request Your Pilgrimage Tour</h1>
        <p class="page-hero-desc">
          Submit your booking request in seven clear steps. No payment is collected online — every booking is confirmed only after personal review and approval by the owner.
        </p>
      </section>

      <div class="booking-layout">
        <aside class="sidebar-sticky">
          <div class="surface-card" style="padding:18px;">
            <span class="kicker" style="margin-bottom:8px;">BOOKING STEPS</span>
            <ul class="step-list">
              ${steps
                .map((s) => {
                  const active = !b.submittedRequest && b.step === s.num;
                  const done = !!b.submittedRequest || b.step > s.num;
                  return `
                    <li>
                      <button type="button" class="step-btn ${active ? 'active' : ''} ${done ? 'done' : ''}" data-goto-step="${s.num}" ${s.num === 7 && !b.submittedRequest ? 'disabled' : ''}>
                        <span class="step-num">${done ? '✓' : s.num}</span>
                        <span>${escapeHtml(s.title)}</span>
                      </button>
                    </li>
                  `;
                })
                .join('')}
            </ul>
          </div>

          <div class="surface-card" style="padding:20px;">
            <span class="kicker" style="margin-bottom:6px;">LIVE ESTIMATE</span>
            <div style="font-family:var(--font-display);font-size:1.18rem;font-weight:600;">${escapeHtml(pkg.name)}</div>
            <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px;">${escapeHtml(tier.name)} • ${pkg.days}D/${pkg.nights}N</div>
            <div class="summary-row"><span>Rate / person</span><strong>${unitPrice !== null ? formatINR(unitPrice) : 'Request a Quote'}</strong></div>
            <div class="summary-row"><span>Travellers</span><strong>${travelers}</strong></div>
            <div class="summary-row"><span>Estimated Total</span><span class="summary-total" style="font-size:1.15rem;">${quoteMode ? 'Quote' : formatINR(totalEstimate)}</span></div>
          </div>
        </aside>

        <div>${stepHtml}</div>
      </div>
    </div>
  `;
}

/* ============================================================
   VIEW 6: OWNER APPROVAL & BOOKING MANAGEMENT PORTAL (DEMO)
   - Explicitly marked local browser demo (no exposed credentials)
   - Shows pending/approved/rejected counts, filter, search,
     status updates, and WhatsApp follow-up links.
   ============================================================ */
function renderOwnerPortal() {
  const all = loadRequests();
  const pendingCount = all.filter((r) => r.status === 'Pending').length;
  const approvedCount = all.filter((r) => r.status === 'Approved').length;
  const rejectedCount = all.filter((r) => r.status === 'Rejected').length;

  const q = state.ownerSearch.trim().toLowerCase();
  const filtered = all.filter((r) => {
    const matchStatus = state.ownerFilter === 'All' || r.status === state.ownerFilter;
    const matchQuery =
      !q ||
      r.ref.toLowerCase().includes(q) ||
      r.fullName.toLowerCase().includes(q) ||
      r.packageName.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  return `
    <div class="container">
      <section class="page-hero">
        <span class="kicker kicker-light">OWNER PORTAL — DEMO MODE</span>
        <h1 class="page-hero-title">Booking Request Management</h1>
        <p class="page-hero-desc">
          Preview how Shri Ram Darshan Yatra tracks incoming enquiries, reviews customer requirements, approves or rejects requests, and replies directly via WhatsApp.
        </p>
      </section>

      <div class="notice-box notice-warn" style="margin-top:24px;">
        <strong>Demo Notice (No Live Backend Connected):</strong> Because this site is hosted on static GitHub Pages, requests shown below are stored only in <strong>this browser’s localStorage</strong>. No administrative passwords or real customer records are included in the frontend code. See the setup checklist below to activate live database storage and secure owner login.
      </div>

      <section class="section-compact">
        <div class="owner-stats-grid">
          <div class="owner-stat-card">
            <span class="owner-stat-label">Total Enquiries</span>
            <span class="owner-stat-val">${all.length}</span>
          </div>
          <div class="owner-stat-card">
            <span class="owner-stat-label">Pending Approval</span>
            <span class="owner-stat-val status-text-pending">${pendingCount}</span>
          </div>
          <div class="owner-stat-card">
            <span class="owner-stat-label">Approved</span>
            <span class="owner-stat-val status-text-approved">${approvedCount}</span>
          </div>
          <div class="owner-stat-card">
            <span class="owner-stat-label">Rejected</span>
            <span class="owner-stat-val status-text-rejected">${rejectedCount}</span>
          </div>
        </div>

        <div class="owner-toolbar surface-card">
          <div class="pill-bar" style="margin:0;">
            ${['All', 'Pending', 'Approved', 'Rejected']
              .map(
                (st) => `<button type="button" class="filter-pill ${state.ownerFilter === st ? 'active' : ''}" data-owner-filter="${st}">${st}</button>`
              )
              .join('')}
          </div>
          <div class="owner-search-wrap">
            <input id="owner-search" type="search" placeholder="Search name, ref, or package..." value="${escapeHtml(state.ownerSearch)}" />
          </div>
        </div>

        <div class="owner-list">
          ${
            filtered.length === 0
              ? `<div class="surface-card" style="text-align:center;color:var(--text-muted);">No matching booking requests found in this browser.</div>`
              : filtered
                  .map((r) => {
                    const cleanWa = String(r.whatsapp || r.phone || '').replace(/[^\d]/g, '');
                    const customerWaUrl = cleanWa
                      ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
                          `Hello ${r.fullName}, thank you for your booking request (${r.ref}) for ${r.packageName} (${r.tierName}) with ${CFG.business.name}. Current status: ${r.status}.`
                        )}`
                      : null;
                    const pillClass =
                      r.status === 'Approved'
                        ? 'status-approved'
                        : r.status === 'Rejected'
                        ? 'status-rejected'
                        : 'status-pending';
                    return `
                      <article class="surface-card owner-req-card">
                        <div class="owner-req-head">
                          <div>
                            <div class="owner-ref-line">
                              <strong>${escapeHtml(r.ref)}</strong>
                              <span class="status-pill ${pillClass}">${escapeHtml(r.status)}</span>
                              ${r.isSample ? `<span class="sample-tag">Sample Demo</span>` : ''}
                            </div>
                            <h3 class="card-title" style="margin:4px 0 2px;">${escapeHtml(r.packageName)} — ${escapeHtml(r.tierName)}</h3>
                            <p style="margin:0;font-size:0.86rem;color:var(--text-muted);">
                              ${escapeHtml(r.fullName)} • ${escapeHtml(r.phone)} • ${escapeHtml(r.email)}
                            </p>
                          </div>
                          <div class="owner-req-price">
                            <span style="font-size:0.76rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.12em;">Estimate</span>
                            <strong>${r.isQuote ? 'Request a Quote' : formatINR(r.estimatedTotal)}</strong>
                          </div>
                        </div>

                        <div class="owner-req-meta">
                          <span><strong>Dates:</strong> ${formatDateNice(r.arrivalDate)} → ${formatDateNice(r.departureDate)}</span>
                          <span><strong>Travellers:</strong> ${r.travelers}</span>
                          <span><strong>Pickup:</strong> ${escapeHtml(r.pickupCity)}</span>
                          <span><strong>Submitted:</strong> ${escapeHtml(r.createdAt || 'Today')}</span>
                        </div>
                        ${r.specialNotes ? `<p class="owner-req-notes"><strong>Notes:</strong> ${escapeHtml(r.specialNotes)}</p>` : ''}

                        <div class="owner-req-actions">
                          <button type="button" class="btn btn-primary btn-sm" data-owner-status="Approved" data-ref="${escapeHtml(r.ref)}">Approve</button>
                          <button type="button" class="btn btn-secondary btn-sm" data-owner-status="Pending" data-ref="${escapeHtml(r.ref)}">Mark Pending</button>
                          <button type="button" class="btn btn-outline btn-sm" data-owner-status="Rejected" data-ref="${escapeHtml(r.ref)}">Reject</button>
                          ${
                            customerWaUrl
                              ? `<a href="${customerWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">WhatsApp Customer</a>`
                              : ''
                          }
                          <button type="button" class="btn-link-danger" data-owner-delete="${escapeHtml(r.ref)}">Delete</button>
                        </div>
                      </article>
                    `;
                  })
                  .join('')
          }
        </div>
      </section>

      <!-- Live Backend Checklist -->
      <section class="section">
        <div class="surface-card">
          <span class="kicker">REQUIRED FOR LIVE PRODUCTION</span>
          <h2 class="card-title" style="font-size:1.5rem;">How to Activate Live Booking Storage &amp; Secure Owner Login</h2>
          <p style="color:var(--text-body);margin-top:0;">
            GitHub Pages only serves static files. To store real customer requests securely across devices and restrict the Owner Portal to you only, connect one of these backend options:
          </p>
          <ul class="dest-list" style="margin-bottom:0;gap:8px;">
            <li><strong>Database + Auth:</strong> Set up Supabase or Firebase (PostgreSQL/Firestore + Email/Password Auth with row-level security) so only the authenticated owner can read or approve requests.</li>
            <li><strong>Email / WhatsApp Alerts:</strong> Connect a serverless function or Formspree/Resend endpoint to notify you immediately when a new enquiry is submitted.</li>
            <li><strong>Separate Admin URL:</strong> Host the private admin dashboard behind authentication rather than storing customer data in the public browser.</li>
            <li><strong>Online Payments (Optional):</strong> Only add payment collection after setting up a verified gateway (e.g., Razorpay) with server-side webhook verification.</li>
          </ul>
        </div>
      </section>
    </div>
  `;
}

/* ============================================================
   RENDER & EVENT BINDINGS
   ============================================================ */
function render() {
  const root = document.getElementById('app-root');
  if (!root) return;

  updateDocumentMeta();

  // Update active nav links
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
    const r = link.dataset.route;
    const isActive =
      r === state.route ||
      (state.route === 'package' && r === state.activePackageId) ||
      (state.route === 'package' && r === 'packages' && state.activePackageId !== 'grand-4dham');
    link.classList.toggle('active', isActive);
  });

  if (state.route === 'home') {
    root.innerHTML = renderHome();
  } else if (state.route === 'destinations') {
    root.innerHTML = renderDestinations();
  } else if (state.route === 'packages') {
    root.innerHTML = renderPackages();
  } else if (state.route === 'package') {
    root.innerHTML = renderPackageDetail();
  } else if (state.route === 'owner') {
    root.innerHTML = renderOwnerPortal();
  } else {
    root.innerHTML = renderBooking();
  }

  bindViewEvents();
}

function bindViewEvents() {
  // Hero destination switcher
  document.querySelectorAll('[data-hero-dest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.heroDestIndex = Number(btn.dataset.heroDest) || 0;
      render();
    });
  });

  // FAQ accordion
  document.querySelectorAll('[data-faq-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.faqIdx);
      state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
      render();
    });
  });

  // Package comparison controls
  document.getElementById('cmp-package')?.addEventListener('change', (e) => {
    state.comparePackageId = e.target.value;
    render();
  });
  const updateCmpTravelers = (next) => {
    state.compareTravelers = Math.max(1, Math.min(30, next));
    render();
  };
  document.getElementById('cmp-dec')?.addEventListener('click', () => updateCmpTravelers(state.compareTravelers - 1));
  document.getElementById('cmp-inc')?.addEventListener('click', () => updateCmpTravelers(state.compareTravelers + 1));
  document.getElementById('cmp-travelers')?.addEventListener('change', (e) => updateCmpTravelers(Number(e.target.value) || 1));

  // Booking wizard events
  document.querySelectorAll('[data-goto-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.gotoStep) || 1;
      if (target === 7 && !state.booking.submittedRequest) return;
      state.booking.errors = {};
      state.booking.step = target;
      render();
      window.scrollTo({ top: 180, behavior: 'smooth' });
    });
  });

  document.getElementById('bk-package')?.addEventListener('change', (e) => {
    state.booking.packageId = e.target.value;
    const p = getPackage(state.booking.packageId);
    state.booking.pickupCity = p.pickupOptions[0];
    render();
  });

  document.querySelectorAll('[data-select-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.booking.tierId = btn.dataset.selectTier;
      render();
    });
  });

  document.getElementById('bk-arrival')?.addEventListener('change', (e) => {
    state.booking.arrivalDate = e.target.value;
    state.booking.errors.arrivalDate = '';
    render();
  });

  document.getElementById('step2-next-btn')?.addEventListener('click', () => {
    if (!state.booking.arrivalDate) {
      state.booking.errors = { arrivalDate: 'Please choose a preferred arrival date.' };
      render();
      return;
    }
    state.booking.errors = {};
    state.booking.step = 3;
    render();
  });

  const updateBkTravelers = (next) => {
    state.booking.travelers = Math.max(1, Math.min(30, next));
    render();
  };
  document.getElementById('bk-dec')?.addEventListener('click', () => updateBkTravelers(state.booking.travelers - 1));
  document.getElementById('bk-inc')?.addEventListener('click', () => updateBkTravelers(state.booking.travelers + 1));
  document.getElementById('bk-travelers')?.addEventListener('change', (e) => updateBkTravelers(Number(e.target.value) || 1));

  document.getElementById('bk-pickup')?.addEventListener('change', (e) => {
    state.booking.pickupCity = e.target.value;
  });

  const syncStep5 = () => {
    const n = document.getElementById('bk-name');
    if (n) state.booking.fullName = n.value.trim();
    const m = document.getElementById('bk-mobile');
    if (m) state.booking.mobile = m.value.trim();
    const wa = document.getElementById('bk-whatsapp');
    if (wa && !state.booking.whatsappSame) state.booking.whatsapp = wa.value.trim();
    const em = document.getElementById('bk-email');
    if (em) state.booking.email = em.value.trim();
    const nt = document.getElementById('bk-notes');
    if (nt) state.booking.specialNotes = nt.value.trim();
  };

  ['bk-name', 'bk-mobile', 'bk-whatsapp', 'bk-email', 'bk-notes'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', syncStep5);
  });

  document.getElementById('bk-wa-same')?.addEventListener('change', (e) => {
    syncStep5();
    state.booking.whatsappSame = e.target.checked;
    if (state.booking.whatsappSame) state.booking.whatsapp = state.booking.mobile;
    render();
  });

  document.getElementById('step5-next-btn')?.addEventListener('click', () => {
    syncStep5();
    const errs = {};
    if (!state.booking.fullName || state.booking.fullName.length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    const mobileDigits = state.booking.mobile.replace(/[^\d]/g, '');
    if (mobileDigits.length < 8) {
      errs.mobile = 'Please enter a valid mobile number.';
    }
    if (!state.booking.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.booking.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (Object.keys(errs).length > 0) {
      state.booking.errors = errs;
      render();
      showToast('Please correct the highlighted fields to continue.');
      return;
    }
    state.booking.errors = {};
    state.booking.step = 6;
    render();
    window.scrollTo({ top: 180, behavior: 'smooth' });
  });

  document.getElementById('submit-request-btn')?.addEventListener('click', () => {
    const b = state.booking;
    const pkg = getPackage(b.packageId);
    const tier = getTier(b.tierId);
    const travelers = Math.max(1, Math.min(30, Number(b.travelers) || 1));
    const unitPrice = calcTierUnitPrice(tier, pkg);
    const isQuote = unitPrice === null;
    const req = {
      ref: generateRequestRef(),
      status: 'Pending',
      createdAt: todayISO(),
      packageId: pkg.id,
      packageName: pkg.name,
      tierId: tier.id,
      tierName: tier.name,
      travelers,
      arrivalDate: b.arrivalDate,
      departureDate: calcDepartureDate(b.arrivalDate, pkg.days),
      pickupCity: b.pickupCity,
      fullName: b.fullName,
      phone: b.mobile,
      whatsapp: b.whatsappSame ? b.mobile : (b.whatsapp || b.mobile),
      email: b.email,
      specialNotes: b.specialNotes,
      estimatedTotal: isQuote ? null : unitPrice * travelers,
      isQuote,
      isSample: false,
    };
    const existing = loadRequests();
    saveRequests([req, ...existing]);
    b.submittedRequest = req;
    b.step = 7;
    render();
    window.scrollTo({ top: 140, behavior: 'smooth' });
    showToast('Booking request received — awaiting owner approval (Demo).');
  });

  document.getElementById('new-booking-btn')?.addEventListener('click', () => {
    state.booking.submittedRequest = null;
    state.booking.step = 1;
    state.booking.errors = {};
    render();
  });

  // Owner Portal events
  document.querySelectorAll('[data-owner-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.ownerFilter = btn.dataset.ownerFilter;
      render();
    });
  });

  document.getElementById('owner-search')?.addEventListener('input', (e) => {
    state.ownerSearch = e.target.value;
    render();
  });

  document.querySelectorAll('[data-owner-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ref = btn.dataset.ref;
      const nextStatus = btn.dataset.ownerStatus;
      const updated = loadRequests().map((r) => (r.ref === ref ? { ...r, status: nextStatus } : r));
      saveRequests(updated);
      render();
      showToast(`Request ${ref} marked as ${nextStatus}.`);
    });
  });

  document.querySelectorAll('[data-owner-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ref = btn.dataset.ownerDelete;
      const updated = loadRequests().filter((r) => r.ref !== ref);
      saveRequests(updated);
      render();
      showToast(`Removed demo request ${ref}.`);
    });
  });
}

// Header Mobile Drawer
function setupHeader() {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const open = !drawer.hidden;
    drawer.hidden = open;
    toggle.setAttribute('aria-expanded', String(!open));
  });

  drawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      drawer.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 720 && !drawer.hidden) {
      drawer.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Init
window.addEventListener('hashchange', () => {
  syncRouteFromHash();
  render();
  window.scrollTo({ top: 0, behavior: 'auto' });
});

document.addEventListener('DOMContentLoaded', () => {
  setupHeader();
  syncRouteFromHash();
  render();
});
