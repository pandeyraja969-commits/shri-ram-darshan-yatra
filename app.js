/* Shri Ram Darshan Yatra — Sacred Circuits Web App
   Covering: Ayodhya • Varanasi (Kashi) • Vindhyachal • Chitrakoot
*/

const DESTINATIONS = [
  {
    id: 'ayodhya',
    name: 'Ayodhya',
    subtitle: 'Shri Ram Janmabhoomi',
    tag: 'Janmabhoomi',
    days: '2–3 Days',
    image: 'assets/ayodhya.jpg',
    caption: 'Golden Sunrise at Shri Ram Mandir, Ayodhya',
    distanceFromPrev: 'Starting Point (Airport & Rail Hub)',
    bestTime: 'Oct – Mar • Ram Navami & Deepotsav',
    aarti: 'Saryu Aarti • 6:30 PM daily',
    summary:
      'The eternal birthplace of Maryada Purushottam Shri Ram. Experience serene morning darshan, ancient shrines, and glowing evening lamps along the sacred Saryu.',
    highlights: [
      'Shri Ram Janmabhoomi Mandir darshan assistance',
      'Hanuman Garhi, Kanak Bhawan & Dashrath Mahal',
      'Reserved seating for evening Saryu River Aarti',
      'Guptar Ghat, Bharat Kund & Nageshwarnath Temple',
    ],
    attractions: [
      { name: 'Shri Ram Janmabhoomi', note: 'Main darshan & parikrama complex' },
      { name: 'Hanuman Garhi', note: 'Hilltop fort shrine visited first' },
      { name: 'Kanak Bhawan', note: 'Golden temple gifted by Kaikeyi' },
      { name: 'Ram Ki Paidi & Saryu', note: 'Lamps, evening aarti & river view' },
      { name: 'Guptar Ghat', note: 'Peaceful ghat on the Saryu banks' },
      { name: 'Bharat Kund (Nandigram)', note: 'Sacred site of Bharat’s penance' },
    ],
    tip: 'Dress modestly in traditional wear; mobile phones are deposited in free lockers before temple security.',
    recommendedCircuit: 'ayodhya-classic',
  },
  {
    id: 'varanasi',
    name: 'Varanasi (Kashi)',
    subtitle: 'City of Light & Moksha',
    tag: 'Jyotirlinga & Ghats',
    days: '2–3 Days',
    image: 'assets/varanasi.jpg',
    caption: 'Dashashwamedh Ghat Ganga Aarti at Dusk, Varanasi',
    distanceFromPrev: 'From Ayodhya: ~210 km (4.5 hrs by road)',
    bestTime: 'Oct – Mar • Dev Deepawali & Mahashivratri',
    aarti: 'Ganga Aarti • 6:15 PM (Winter) / 7:00 PM (Summer)',
    summary:
      'One of the world’s oldest living cities. Seek blessings at Shri Kashi Vishwanath Jyotirlinga, drift past timeless stone ghats at dawn, and witness the radiant Ganga Aarti.',
    highlights: [
      'Shri Kashi Vishwanath Temple Corridor darshan',
      'Dashashwamedh Ghat Ganga Aarti & boat ride',
      'Sunrise Subah-e-Banaras boat cruise past Assi Ghat',
      'Kal Bhairav, Sankat Mochan Hanuman & Sarnath',
    ],
    attractions: [
      { name: 'Kashi Vishwanath Corridor', note: 'Sacred Jyotirlinga linked to Ganga' },
      { name: 'Dashashwamedh Ghat', note: 'Grand evening fire Ganga Aarti' },
      { name: 'Sankat Mochan Mandir', note: 'Revered shrine founded by Tulsidas' },
      { name: 'Kal Bhairav Temple', note: 'Guardian deity (Kotwal) of Kashi' },
      { name: 'Annapurna Devi Temple', note: 'Adjacent shrine of sacred abundance' },
      { name: 'Sarnath & Dhamek Stupa', note: 'Serene heritage excursion (10 km)' },
    ],
    tip: 'Early morning Mangala or Sugam Darshan at Kashi Vishwanath avoids long queues, especially for senior citizens.',
    recommendedCircuit: 'ayodhya-varanasi',
  },
  {
    id: 'vindhyachal',
    name: 'Vindhyachal',
    subtitle: 'Maa Vindhyavasini Shakti Peeth',
    tag: 'Shakti Peeth',
    days: '1 Day',
    image: 'assets/vindhyachal.jpg',
    caption: 'Maa Vindhyavasini Hill Temple, Vindhyachal',
    distanceFromPrev: 'From Varanasi: ~72 km (1.75 hrs by road)',
    bestTime: 'Oct – Mar • Chaitra & Shardiya Navratri',
    aarti: 'Mangala 4:00 AM • Shringar 7:30 PM',
    summary:
      'Nestled where the Vindhya hills meet the sacred Ganga, Vindhyachal is the revered abode of Maa Vindhyavasini—famous for the auspicious Trikona Parikrama linking three goddess shrines.',
    highlights: [
      'Maa Vindhyavasini Devi main temple darshan',
      'Complete Trikona Parikrama (Vindhyavasini, Kali Khoh, Ashtabhuja)',
      'Holy dip & prayer at Vindhyachal Ganga Ghat',
      'Sita Kund & tranquil Vindhya hill viewpoints',
    ],
    attractions: [
      { name: 'Maa Vindhyavasini Mandir', note: 'Heart of the Shakti Peeth circuit' },
      { name: 'Kali Khoh Temple', note: 'Ancient cave shrine of Maa Mahakali' },
      { name: 'Ashtabhuja Devi Temple', note: 'Hilltop abode of Maa Saraswati' },
      { name: 'Sita Kund', note: 'Sacred spring steeped in Ramayana lore' },
      { name: 'Diwan & Ganga Ghat', note: 'Quiet riverside morning rituals' },
      { name: 'Trikona Corridor Path', note: 'Chauffeur-assisted 3-temple loop' },
    ],
    tip: 'Start the Trikona Parikrama early (around 6 AM) to finish comfortably before midday sun with zero rush.',
    recommendedCircuit: 'grand-4dham',
  },
  {
    id: 'chitrakoot',
    name: 'Chitrakoot',
    subtitle: 'Sacred Hills of Ram Vanvas',
    tag: 'Vanvas Bhoomi',
    days: '2 Days',
    image: 'assets/chitrakoot.jpg',
    caption: 'Serene Mandakini River at Ramghat, Chitrakoot',
    distanceFromPrev: 'From Vindhyachal: ~195 km (4.5 hrs by road)',
    bestTime: 'Oct – Mar • Sharad Purnima & Deepawali',
    aarti: 'Mandakini Aarti • 6:00 PM at Ramghat',
    summary:
      'A forested sanctuary where Shri Ram, Mata Sita, and Lakshman spent eleven serene years of exile. Walk the sacred Kamadgiri hill and glide along the calm Mandakini at dusk.',
    highlights: [
      'Ramghat evening Mandakini Aarti & wooden boat ride',
      'Sacred Kamadgiri Hill Parikrama & Bharat Milap Mandir',
      'Gupt Godavari limestone caves & natural streams',
      'Hanuman Dhara, Sati Anusuya Ashram & Sphatik Shila',
    ],
    attractions: [
      { name: 'Ramghat (Mandakini)', note: 'Heritage steps, boats & twilight aarti' },
      { name: 'Kamadgiri Parikrama', note: '5 km wish-fulfilling sacred loop' },
      { name: 'Gupt Godavari Caves', note: 'Twin mystic caves with cool spring' },
      { name: 'Hanuman Dhara', note: 'Hilltop spring shrine (ropeway available)' },
      { name: 'Sati Anusuya Ashram', note: 'Lush riverside hermitage of sages' },
      { name: 'Sphatik Shila', note: 'Riverside rock overlooking Mandakini' },
    ],
    tip: 'A ropeway at Hanuman Dhara and e-rickshaws around Kamadgiri make Chitrakoot comfortable for senior pilgrims.',
    recommendedCircuit: 'chitrakoot-retreat',
  },
];

const CIRCUITS = [
  {
    id: 'grand-4dham',
    name: 'Grand 4-Dham Sacred Circuit',
    shortName: 'Grand 4-Dham (7D/6N)',
    route: 'Ayodhya • Varanasi • Vindhyachal • Chitrakoot',
    days: 7,
    nights: 6,
    multiplier: 2.15,
    pickupOptions: ['Ayodhya', 'Varanasi', 'Lucknow', 'Prayagraj'],
    summary: 'Our signature all-in-one pilgrimage uniting Shri Ram Darshan, Kashi Vishwanath, Maa Vindhyavasini, and Chitrakoot Vanvas Bhoomi.',
  },
  {
    id: 'ayodhya-classic',
    name: 'Ayodhya Classic Retreat',
    shortName: 'Ayodhya (3D/2N)',
    route: 'Ayodhya Shri Ram Darshan',
    days: 3,
    nights: 2,
    multiplier: 1,
    pickupOptions: ['Ayodhya Airport', 'Ayodhya Dham Station', 'Lucknow'],
    summary: 'Focused 3-day Ayodhya spiritual journey designed for families, NRIs, and devotees seeking unhurried Ram Lalla darshan.',
  },
  {
    id: 'ayodhya-varanasi',
    name: 'Ayodhya + Varanasi Darshan',
    shortName: 'Ayodhya + Varanasi (5D/4N)',
    route: 'Ayodhya • Varanasi (Kashi)',
    days: 5,
    nights: 4,
    multiplier: 1.62,
    pickupOptions: ['Ayodhya', 'Varanasi', 'Lucknow'],
    summary: 'Combine Ram Janmabhoomi and Saryu Aarti with Kashi Vishwanath Jyotirlinga, sunrise boating, and Dashashwamedh Ganga Aarti.',
  },
  {
    id: 'varanasi-vindhyachal',
    name: 'Varanasi + Vindhyachal Shakti Tour',
    shortName: 'Varanasi + Vindhyachal (3D/2N)',
    route: 'Varanasi • Vindhyachal',
    days: 3,
    nights: 2,
    multiplier: 1.12,
    pickupOptions: ['Varanasi Airport', 'Varanasi Junction', 'Mirzapur'],
    summary: 'A powerful Shiva & Shakti pilgrimage linking Kashi Vishwanath, Ganga Aarti, and the complete Vindhyachal Trikona Parikrama.',
  },
  {
    id: 'chitrakoot-retreat',
    name: 'Chitrakoot Vanvas Retreat',
    shortName: 'Chitrakoot (2D/1N)',
    route: 'Chitrakoot Dham',
    days: 2,
    nights: 1,
    multiplier: 0.78,
    pickupOptions: ['Prayagraj', 'Satna', 'Chitrakoot Station'],
    summary: 'Serene immersion in Ramghat Mandakini Aarti, Kamadgiri Parikrama, Gupt Godavari, Hanuman Dhara, and Sati Anusuya Ashram.',
  },
];

const TIERS = [
  {
    id: 'silver',
    code: 'SILVER',
    name: 'Silver Retreat',
    badge: '',
    basePrice: 10500,
    guideOnly: false,
    desc: 'Premium 3-star comfort with private AC sedan for smooth temple transfers.',
    highlights: [
      'Clean 3-star double-occupancy stays',
      'Private AC sedan with local chauffeur',
      'Daily satvik breakfast + 1 welcome dinner',
      'Assisted darshan timing & temple coordination',
    ],
    inclusions: [
      '3-star hotel stays (double sharing)',
      'AC sedan for all transfers & sightseeing',
      'Daily vegetarian breakfast',
      'Temple darshan slot assistance',
      'Toll, parking & driver allowance',
    ],
    exclusions: [
      'Flights or train tickets',
      'Lunch, extra snacks & personal expenses',
      'Special VIP/puja samagri fees',
    ],
  },
  {
    id: 'gold',
    code: 'GOLD',
    name: 'Gold Retreat',
    badge: 'Most Chosen',
    basePrice: 14000,
    guideOnly: false,
    featured: true,
    desc: 'Luxury 4-star stays with private AC SUV, expert guide, and reserved aarti views.',
    highlights: [
      'Handpicked 4-star boutique hotel stays',
      'Private AC SUV (Innova/Ertiga) throughout',
      'Dedicated storyteller guide at each dham',
      'Reserved boat / prime aarti seating support',
    ],
    inclusions: [
      '4-star hotel stays with breakfast & dinner',
      'Private AC SUV with senior-friendly pacing',
      'Expert local heritage & temple guide',
      'Reserved Ganga / Saryu / Mandakini aarti slots',
      'Chilled water, prasad box & 24×7 helpline',
    ],
    exclusions: [
      'Flights or train tickets',
      'Personal shopping & donations',
      'Camera fees where applicable',
    ],
  },
  {
    id: 'platinum',
    code: 'PLATINUM',
    name: 'Platinum Retreat',
    badge: 'Signature',
    basePrice: 17000,
    guideOnly: false,
    desc: 'VIP suites, concierge host, priority darshan assistance & private river aarti.',
    highlights: [
      'Top-rated suite / heritage palace rooms',
      'Luxury AC Crysta + early check-in support',
      'Priority darshan assistance & private boat',
      'Dedicated family / senior citizen concierge host',
    ],
    inclusions: [
      'Suite accommodation with all satvik meals',
      'Innova Crysta / luxury chauffeur vehicle',
      'Priority Sugam darshan & private boat ride',
      'Personal concierge & keepsake photos',
      'Curated prasad hampers from all shrines',
    ],
    exclusions: [
      'Airfare or rail fare',
      'Personal offerings or custom havan charges',
      'Travel insurance (optional add-on)',
    ],
  },
  {
    id: 'guide',
    code: 'GUIDE',
    name: 'Guide Only',
    badge: 'Guide Only',
    basePrice: 999,
    guideOnly: true,
    desc: 'Knowledgeable local darshan guide support without hotel stay or transport.',
    highlights: [
      'Verified Hindi & English-speaking guide',
      'Optimized temple & aarti timing plan',
      'Authentic legends & spiritual history',
      'Ideal for self-drive & local pilgrims',
    ],
    inclusions: [
      'Dedicated local guide for 6–8 hours',
      'Queue-saving route & gate guidance',
    ],
    exclusions: [
      'Hotel stay & meals',
      'Vehicle, boat or ropeway tickets',
    ],
  },
];

const ITINERARIES = {
  'grand-4dham': [
    { day: 'Day 01', city: 'Ayodhya', title: 'The Golden Entrance & Saryu Aarti', desc: 'Private arrival pickup, hotel check-in, visit Hanuman Garhi and grand evening Saryu River Aarti with reserved seating.' },
    { day: 'Day 02', city: 'Ayodhya', title: 'Shri Ram Janmabhoomi & Ramayana Circuit', desc: 'Unhurried morning Shri Ram Lalla darshan, Kanak Bhawan, Dashrath Mahal, Guptar Ghat, and Bharat Kund (Nandigram).' },
    { day: 'Day 03', city: 'Varanasi', title: 'Journey to Kashi & Dashashwamedh Ganga Aarti', desc: 'Scenic drive to Varanasi (~210 km), check-in, evening wooden boat ride on the Ganga during the radiant Dashashwamedh Aarti.' },
    { day: 'Day 04', city: 'Varanasi', title: 'Kashi Vishwanath Jyotirlinga & Sacred Ghats', desc: 'Sunrise boat cruise at Assi Ghat, Shri Kashi Vishwanath Corridor, Annapurna Devi, Kal Bhairav, Sankat Mochan & optional Sarnath.' },
    { day: 'Day 05', city: 'Vindhyachal', title: 'Maa Vindhyavasini & Trikona Parikrama', desc: 'Morning drive to Vindhyachal (~72 km). Complete the sacred loop of Maa Vindhyavasini, Kali Khoh, Ashtabhuja Devi & Sita Kund, then continue toward Chitrakoot / Prayagraj stay.' },
    { day: 'Day 06', city: 'Chitrakoot', title: 'Ramghat Mandakini Aarti & Kamadgiri', desc: 'Arrive in serene Chitrakoot, visit Bharat Milap Mandir, walk or ride e-rickshaw around Kamadgiri Parikrama, and enjoy twilight Mandakini Aarti.' },
    { day: 'Day 07', city: 'Chitrakoot', title: 'Gupt Godavari, Hanuman Dhara & Farewell', desc: 'Morning visit to Gupt Godavari caves, Hanuman Dhara (ropeway optional), Sati Anusuya Ashram, prasad handover & drop-off at Prayagraj / Satna / Varanasi.' },
  ],
  'ayodhya-classic': [
    { day: 'Day 01', city: 'Ayodhya', title: 'The Golden Entrance', desc: 'Private pickup, Hanuman Garhi, serene Shri Ram Janmabhoomi darshan assistance, and reserved Saryu Aarti seating.' },
    { day: 'Day 02', city: 'Ayodhya', title: 'The Ramayana Circuit', desc: 'Guptar Ghat, Bharat Kund, Kanak Bhawan, Dashrath Mahal, and Nageshwarnath Temple with storyteller guide.' },
    { day: 'Day 03', city: 'Ayodhya', title: 'Hidden Gems & Farewell', desc: 'Mani Parvat, Tulsi Smarak Bhawan, peaceful personal prayer time, prasad hamper, and private departure transfer.' },
  ],
  'ayodhya-varanasi': [
    { day: 'Day 01', city: 'Ayodhya', title: 'Arrival, Hanuman Garhi & Saryu Aarti', desc: 'Warm welcome in Ayodhya, check-in, Hanuman Garhi visit, and glowing lamps at Ram Ki Paidi during evening Saryu Aarti.' },
    { day: 'Day 02', city: 'Ayodhya', title: 'Shri Ram Mandir & Sacred Circuit', desc: 'Early Ram Lalla darshan, Kanak Bhawan, Dashrath Mahal, and Guptar Ghat.' },
    { day: 'Day 03', city: 'Varanasi', title: 'Transfer to Kashi & Ganga Aarti', desc: 'Private AC drive to Varanasi, rest at your hotel, and sunset boat viewing of Dashashwamedh Ghat Ganga Aarti.' },
    { day: 'Day 04', city: 'Varanasi', title: 'Vishwanath Corridor & Morning Ghats', desc: 'Subah-e-Banaras boat ride, Kashi Vishwanath Jyotirlinga, Annapurna Devi, Kal Bhairav, and Sankat Mochan.' },
    { day: 'Day 05', city: 'Varanasi', title: 'Sarnath Heritage & Departure', desc: 'Morning excursion to Sarnath or local Banarasi silk market before seamless airport/station drop.' },
  ],
  'varanasi-vindhyachal': [
    { day: 'Day 01', city: 'Varanasi', title: 'Sacred Kashi & Evening Ganga Aarti', desc: 'Arrival, Kashi Vishwanath Corridor darshan, and mesmerizing Dashashwamedh Ghat Ganga Aarti from a river boat.' },
    { day: 'Day 02', city: 'Vindhyachal', title: 'Full Vindhyachal Trikona Parikrama', desc: 'Private morning drive to Vindhyachal (~72 km). Darshan at Maa Vindhyavasini, Kali Khoh, Ashtabhuja Devi, Sita Kund, and Ganga Ghat.' },
    { day: 'Day 03', city: 'Varanasi', title: 'Sunrise Ghats & Farewell', desc: 'Morning Assi Ghat boat cruise, Sankat Mochan Hanuman, Kal Bhairav, and comfortable onward drop-off.' },
  ],
  'chitrakoot-retreat': [
    { day: 'Day 01', city: 'Chitrakoot', title: 'Kamadgiri & Mandakini Evening Aarti', desc: 'Arrival transfer, Kamadgiri Parikrama & Bharat Milap Mandir, followed by boat ride and twilight aarti at Ramghat.' },
    { day: 'Day 02', city: 'Chitrakoot', title: 'Gupt Godavari, Hanuman Dhara & Farewell', desc: 'Morning caves of Gupt Godavari, Hanuman Dhara ropeway shrine, Sphatik Shila, Sati Anusuya Ashram & departure.' },
  ],
};

const TESTIMONIALS = [
  {
    quote: '“Every single shrine felt unhurried—from Shri Ram Lalla in Ayodhya to watching hundreds of lamps at Varanasi’s Ganga Aarti and climbing Vindhyachal smoothly with our parents. Truly effortless devotion.”',
    author: 'RITIKA SHARMA • BENGALURU',
    trip: 'Grand 4-Dham Circuit • Gold Retreat',
  },
  {
    quote: '“Chitrakoot’s quiet evening at Ramghat was the highlight of our lives. The chauffeur knew every narrow lane, the boat was reserved before dusk, and our guide shared Ramayana stories that moved our whole family.”',
    author: 'ARJUN MEHTA • MUMBAI',
    trip: 'Ayodhya + Varanasi + Chitrakoot • Platinum Retreat',
  },
  {
    quote: '“We came from London for Navratri darshan at Maa Vindhyavasini and Kashi Vishwanath. Completing the Trikona Parikrama with clean cars, warm satvik meals, and honest pricing exceeded every expectation.”',
    author: 'NEHA & VIKRAM • DELHI NCR',
    trip: 'Varanasi + Vindhyachal • Gold Retreat',
  },
];

const MONTHS = [
  { name: 'January', prime: true },
  { name: 'February', prime: true },
  { name: 'March', prime: true },
  { name: 'April', prime: false },
  { name: 'May', prime: false },
  { name: 'June', prime: false },
  { name: 'July', prime: false },
  { name: 'August', prime: false },
  { name: 'September', prime: false },
  { name: 'October', prime: true },
  { name: 'November', prime: true },
  { name: 'December', prime: true },
];

const TERMS = [
  'Government-issued photo ID (Aadhaar / Passport / Voter ID) is required at temple entry and hotel check-in.',
  'Darshan timings and VIP/Sugam pass availability remain subject to official temple trust guidelines.',
  'Satvik pure vegetarian meals are arranged across all stays; Jain/no-onion-garlic meals available on request.',
  'Children below 5 years stay complimentary without extra bed; senior citizen wheelchair support is pre-arranged on notice.',
  'Vehicle AC runs throughout highways and stops; narrow temple-lane e-rickshaws or boats are coordinated locally.',
  'Festival weeks (Ram Navami, Navratri, Dev Deepawali, Deepotsav) carry limited inventory and advance confirmation.',
  'Booking holds confirm with a 10% stage-wise deposit; full ID verification is completed offline after confirmation.',
];

// Referral codes for booking step 5
const REFERRALS = {
  RAM10: { label: '10% Devotee Welcome Discount', pct: 0.1 },
  KASHI5: { label: '5% Kashi Yatra Special', pct: 0.05 },
  FAMILY10: { label: '10% Family Group Blessing', pct: 0.1 },
};

// App State
const state = {
  route: 'home',
  heroDestIndex: 0,
  selectedCircuitId: 'grand-4dham',
  itineraryCircuitId: 'grand-4dham',
  testimonialIndex: 0,
  enquiry: {
    circuitId: 'grand-4dham',
    tierId: 'gold',
    travelers: 2,
    name: '',
    phone: '',
    email: '',
    date: '',
    message: '',
    submitted: false,
  },
  booking: {
    step: 1,
    circuitId: 'grand-4dham',
    tierId: 'gold',
    arrivalDate: defaultArrivalDate(),
    travelers: 2,
    pickupCity: 'Ayodhya',
    fullName: '',
    email: '',
    phone: '',
    specialNotes: '',
    additionalVisitors: [''],
    referralInput: '',
    appliedReferral: null,
    confirmedRef: null,
  },
};

function defaultArrivalDate() {
  const d = new Date();
  d.setDate(d.getDate() + 21);
  return d.toISOString().slice(0, 10);
}

function getCircuit(id) {
  return CIRCUITS.find((c) => c.id === id) || CIRCUITS[0];
}

function getTier(id) {
  return TIERS.find((t) => t.id === id) || TIERS[1];
}

function formatINR(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

function calcTierPrice(tier, circuit) {
  if (tier.guideOnly) {
    return tier.basePrice * Math.max(1, Math.min(circuit.days, 4));
  }
  return Math.round((tier.basePrice * circuit.multiplier) / 100) * 100;
}

function calcDepartureDate(arrivalStr, days) {
  if (!arrivalStr) return '';
  const d = new Date(arrivalStr + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return '';
  d.setDate(d.getDate() + Math.max(0, days - 1));
  return d.toISOString().slice(0, 10);
}

function formatDateNice(str) {
  if (!str) return '—';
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

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3400);
}

// Parse route from hash
function syncRouteFromHash() {
  const raw = (window.location.hash || '#home').slice(1);
  const [routePart, queryPart] = raw.split('?');
  const allowed = ['home', 'destinations', 'packages', 'booking'];
  state.route = allowed.includes(routePart) ? routePart : 'home';

  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    const c = params.get('circuit');
    const t = params.get('package');
    if (c && CIRCUITS.some((x) => x.id === c)) {
      state.selectedCircuitId = c;
      state.itineraryCircuitId = c;
      state.booking.circuitId = c;
      state.enquiry.circuitId = c;
    }
    if (t && TIERS.some((x) => x.id === t)) {
      state.booking.tierId = t;
      state.enquiry.tierId = t;
    }
  }
}

function navigate(hash) {
  window.location.hash = hash;
}

// SVG Helper Icons
const ICONS = {
  crown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18l-2-10-4.5 4L12 5l-2.5 7L5 8l-2 10z"/></svg>`,
  hotel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14"/><path d="M3 14h18"/><path d="M7 10h2M15 10h2M7 18v2M17 18v2"/></svg>`,
  car: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14v-5l-2-5H7l-2 5v5z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/><path d="M5 12h14"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10 16 8"/></svg>`,
};

// Reusable Section Builders
function renderCircuitPills(activeId, actionAttr) {
  return `
    <div class="pill-bar" role="tablist" aria-label="Select Pilgrimage Circuit">
      ${CIRCUITS.map(
        (c) => `
          <button
            type="button"
            class="filter-pill ${c.id === activeId ? 'active' : ''}"
            data-${actionAttr}="${c.id}"
            role="tab"
            aria-selected="${c.id === activeId}"
          >
            ${escapeHtml(c.shortName)}
          </button>
        `
      ).join('')}
    </div>
  `;
}

function renderTimelineSection(circuitId) {
  const items = ITINERARIES[circuitId] || ITINERARIES['grand-4dham'];
  const circuit = getCircuit(circuitId);
  return `
    <section class="section" id="itinerary-section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="kicker">SIGNATURE ITINERARY</span>
            <h2 class="section-title">Day-wise <em>Sacred Flow</em></h2>
            <p class="section-subtitle">${escapeHtml(circuit.route)} — balanced mornings, restful afternoons, and unhurried evening aartis.</p>
          </div>
          <a href="#booking?circuit=${circuit.id}" class="text-link">Customize this route →</a>
        </div>

        ${renderCircuitPills(circuitId, 'itinerary-circuit')}

        <div class="timeline">
          ${items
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
      </div>
    </section>
  `;
}

function renderPoliciesSection() {
  return `
    <section class="section">
      <div class="container">
        <div class="policy-grid">
          <div class="surface-card">
            <span class="kicker">BEST TIME TO VISIT</span>
            <h2 class="card-title" style="font-size:1.65rem;">Plan Darshan Around <em>Comfortable Travel Months</em></h2>
            <p style="margin:0;color:var(--text-body);font-size:0.92rem;">
              October through March brings pleasant mornings ideal for walking Ayodhya’s corridors, Varanasi’s ghats, Vindhyachal’s hilltop steps, and Chitrakoot’s Kamadgiri Parikrama.
            </p>
            <div class="months-grid">
              ${MONTHS.map(
                (m) => `<span class="month-pill ${m.prime ? 'prime' : ''}">${m.name}${m.prime ? ' ★' : ''}</span>`
              ).join('')}
            </div>
            <div class="festival-notes">
              <div class="festival-note">
                <strong>Ayodhya</strong>
                Ram Navami (Mar–Apr) &amp; Deepotsav (Oct–Nov)
              </div>
              <div class="festival-note">
                <strong>Varanasi</strong>
                Dev Deepawali (Nov) &amp; Mahashivratri (Feb–Mar)
              </div>
              <div class="festival-note">
                <strong>Vindhyachal</strong>
                Chaitra &amp; Shardiya Navratri Melas
              </div>
              <div class="festival-note">
                <strong>Chitrakoot</strong>
                Sharad Purnima &amp; Deepawali Amavasya
              </div>
            </div>
          </div>

          <div class="policy-stack">
            <div class="surface-card">
              <span class="kicker">PAYMENT POLICY</span>
              <h3 class="card-title">Simple Stage-Wise Payment</h3>
              <ul class="policy-list">
                <li><span>At booking (up to 120 days prior)</span><span class="policy-val">10% deposit</span></li>
                <li><span>60 days before departure</span><span class="policy-val">+20% milestone</span></li>
                <li><span>30 days before departure</span><span class="policy-val">+50% milestone</span></li>
                <li><span>15 days before departure</span><span class="policy-val">Remaining 20%</span></li>
              </ul>
            </div>

            <div class="surface-card">
              <span class="kicker">CANCELLATION POLICY</span>
              <h3 class="card-title">Clear Refund Timeline</h3>
              <ul class="policy-list">
                <li><span>45+ days before departure</span><span class="policy-val">25% fee</span></li>
                <li><span>15 to 44 days before departure</span><span class="policy-val">50% fee</span></li>
                <li><span>Within 14 days / no-show</span><span class="policy-val">100% fee</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderContactBanner() {
  return `
    <div class="contact-banner">
      <div>
        <span class="kicker">PLAN YOUR SACRED JOURNEY TODAY</span>
        <h3 class="contact-banner-title">Don’t just visit sacred cities. Experience them.</h3>
        <p class="contact-banner-note">
          1/1212 Jankipuram Sector J, Lucknow 226021 • Limited VIP slots open for upcoming festival dates.
        </p>
      </div>
      <div class="contact-pills">
        <a href="tel:+919839288228" class="btn btn-primary btn-sm">+91 9839288228</a>
        <a href="https://wa.me/919839288228?text=Namaste!%20I%20would%20like%20to%20plan%20a%20Shri%20Ram%20Darshan%20Yatra." target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">WhatsApp</a>
        <a href="mailto:purushottampandey74@gmail.com" class="btn btn-outline btn-sm">purushottampandey74@gmail.com</a>
      </div>
    </div>
  `;
}

// View: Home
function renderHome() {
  const heroDest = DESTINATIONS[state.heroDestIndex];
  const circuit = getCircuit(state.selectedCircuitId);
  const testimonial = TESTIMONIALS[state.testimonialIndex];

  return `
    <!-- Hero -->
    <section class="hero-wrap">
      <div class="container">
        <div class="hero-card">
          <div>
            <span class="kicker kicker-light">PREMIUM SPIRITUAL RETREAT</span>
            <h1 class="hero-title">Experience Ayodhya, Varanasi, <em>Vindhyachal &amp; Chitrakoot</em></h1>
            <p class="hero-desc">
              Curated pilgrimage journeys from 2-day serene retreats to our signature 7-day Grand 4-Dham circuit — crafted for families, senior citizens, NRIs, and devotees who seek comfort alongside devotion.
            </p>
            <div class="hero-actions">
              <a href="#booking?circuit=${circuit.id}" class="btn btn-primary">Book Your Divine Journey</a>
              <a href="#packages" class="btn btn-ivory">Explore Packages</a>
            </div>
            <div class="hero-route-strip">
              <span>Ayodhya</span><span class="hero-route-dot">•</span>
              <span>Varanasi (Kashi)</span><span class="hero-route-dot">•</span>
              <span>Vindhyachal</span><span class="hero-route-dot">•</span>
              <span>Chitrakoot</span>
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
                <a href="#destinations" class="btn btn-ivory btn-sm">Explore →</a>
              </div>
            </div>
            <div class="hero-thumbs" role="tablist" aria-label="Preview sacred destinations">
              ${DESTINATIONS.map(
                (d, i) => `
                  <button
                    type="button"
                    class="hero-thumb ${i === state.heroDestIndex ? 'active' : ''}"
                    data-hero-dest="${i}"
                  >${escapeHtml(d.name.replace(' (Kashi)', ''))}</button>
                `
              ).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sacred Destinations 4-Card Showcase -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="kicker">SACRED DESTINATIONS</span>
            <h2 class="section-title">Four Timeless Pillars of <em>Sanatan Faith</em></h2>
          </div>
          <a href="#destinations" class="text-link">View full destination guides →</a>
        </div>

        <div class="dest-grid">
          ${DESTINATIONS.map(
            (d) => `
              <article class="dest-card">
                <div class="dest-media">
                  <img src="${d.image}" alt="${escapeHtml(d.caption)}" loading="lazy" />
                  <span class="dest-tag">${escapeHtml(d.tag)}</span>
                </div>
                <div class="dest-body">
                  <div class="dest-top">
                    <h3 class="dest-name">${escapeHtml(d.name)}</h3>
                    <span class="dest-days">${escapeHtml(d.days)}</span>
                  </div>
                  <p class="dest-summary">${escapeHtml(d.summary)}</p>
                  <ul class="dest-list">
                    ${d.highlights.slice(0, 3).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                  </ul>
                  <a href="#destinations" class="btn btn-secondary btn-sm btn-full">Explore ${escapeHtml(d.name.replace(' (Kashi)', ''))}</a>
                </div>
              </article>
            `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- Retreat Packages -->
    <section class="section" id="retreat-packages">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="kicker">RETREAT PACKAGES</span>
            <h2 class="section-title">Choose Your <em>Darshan Tier</em></h2>
            <p class="section-subtitle">Switch circuits below to preview live per-person estimates for ${escapeHtml(circuit.name)} (${circuit.days}D/${circuit.nights}N).</p>
          </div>
          <a href="#packages" class="text-link">Compare inclusions, exclusions, and terms →</a>
        </div>

        ${renderCircuitPills(state.selectedCircuitId, 'home-circuit')}

        <div class="package-grid">
          ${TIERS.map((tier) => {
            const price = calcTierPrice(tier, circuit);
            return `
              <article class="pkg-card ${tier.featured ? 'featured' : ''}">
                <div class="pkg-top-row">
                  <span class="pkg-tier-code">${tier.code}</span>
                  ${tier.badge ? `<span class="pkg-badge">${escapeHtml(tier.badge)}</span>` : ''}
                </div>
                <h3 class="pkg-name">${escapeHtml(tier.name)}</h3>
                <p class="pkg-desc">${escapeHtml(tier.desc)}</p>
                <div class="pkg-price-wrap">
                  <div class="pkg-price">${formatINR(price)}</div>
                  <div class="pkg-price-unit">per person • ${tier.guideOnly ? `${Math.min(circuit.days, 4)} day guide` : `${circuit.days}D/${circuit.nights}N`}</div>
                </div>
                <ul class="pkg-features">
                  ${tier.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                </ul>
                <a href="#booking?circuit=${circuit.id}&package=${tier.id}" class="btn ${tier.featured ? 'btn-primary' : 'btn-secondary'} btn-full">
                  Select Package
                </a>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    <!-- Signature Itinerary -->
    ${renderTimelineSection(state.itineraryCircuitId)}

    <!-- Experience Highlights -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="kicker">EXPERIENCE HIGHLIGHTS</span>
            <h2 class="section-title">Designed for Comfort <em>and Devotion</em></h2>
          </div>
        </div>
        <div class="highlights-grid">
          <div class="highlight-card">
            <div class="highlight-icon">${ICONS.crown}</div>
            <h3 class="highlight-title">VIP Darshan</h3>
            <p class="highlight-desc">Smooth slot guidance and assistance at Shri Ram Mandir, Kashi Vishwanath, and Vindhyavasini Devi.</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">${ICONS.hotel}</div>
            <h3 class="highlight-title">Premium Stays</h3>
            <p class="highlight-desc">Sanitized, family-friendly 3-star, 4-star, and heritage suite hotels near major ghats and temples.</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">${ICONS.car}</div>
            <h3 class="highlight-title">Private Chauffeur</h3>
            <p class="highlight-desc">Dedicated AC sedan or SUV linking Ayodhya, Varanasi, Vindhyachal, and Chitrakoot at your own pace.</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">${ICONS.compass}</div>
            <h3 class="highlight-title">Expert Guide</h3>
            <p class="highlight-desc">Local scholars bringing Ramayana lore, Shakti Peeth history, and Kashi’s living traditions to life.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Retreat Essentials & Contact Banner -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="kicker">RETREAT ESSENTIALS</span>
            <h2 class="section-title">Seamless Multi-Dham <em>Pilgrimage Logistics</em></h2>
          </div>
        </div>

        <div class="essentials-grid">
          <div class="surface-card">
            <div class="highlight-icon">${ICONS.hotel}</div>
            <h3 class="card-title">Luxury Accommodations</h3>
            <p style="margin:0;color:var(--text-body);font-size:0.9rem;">
              Handpicked clean rooms across Ayodhya, Varanasi, Vindhyachal, and Chitrakoot with elevator access on request, early check-in options, and pure satvik dining.
            </p>
          </div>

          <div class="surface-card">
            <h3 class="card-title">Core Inclusions</h3>
            <ul class="icon-list">
              <li><span class="icon-circle icon-check">✓</span><span>Double-occupancy stays &amp; daily breakfast</span></li>
              <li><span class="icon-circle icon-check">✓</span><span>Private AC vehicle with tolls &amp; parking</span></li>
              <li><span class="icon-circle icon-check">✓</span><span>Darshan &amp; evening aarti coordination</span></li>
              <li><span class="icon-circle icon-check">✓</span><span>24×7 pilgrim concierge helpline</span></li>
            </ul>
          </div>

          <div class="surface-card">
            <h3 class="card-title">Exclusions</h3>
            <ul class="icon-list">
              <li><span class="icon-circle icon-x">✕</span><span>Airfare or railway tickets to pickup hub</span></li>
              <li><span class="icon-circle icon-x">✕</span><span>Personal puja samagri &amp; temple offerings</span></li>
              <li><span class="icon-circle icon-x">✕</span><span>Lunch, shopping &amp; optional ropeway fees</span></li>
            </ul>
          </div>
        </div>

        ${renderContactBanner()}
      </div>
    </section>

    <!-- Policies -->
    ${renderPoliciesSection()}

    <!-- Guest Voices -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="kicker">GUEST VOICES</span>
            <h2 class="section-title">Stories of <em>Transformative Journeys</em></h2>
          </div>
        </div>

        <div class="testimonial-card">
          <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote class="testimonial-quote">${escapeHtml(testimonial.quote)}</blockquote>
          <div class="testimonial-footer">
            <div>
              <div class="testimonial-author">${escapeHtml(testimonial.author)}</div>
              <div class="testimonial-trip">${escapeHtml(testimonial.trip)}</div>
            </div>
            <div class="carousel-controls">
              <div class="carousel-dots">
                ${TESTIMONIALS.map(
                  (_, i) => `
                    <button
                      type="button"
                      class="carousel-dot ${i === state.testimonialIndex ? 'active' : ''}"
                      data-testimonial="${i}"
                      aria-label="Show review ${i + 1}"
                    ></button>
                  `
                ).join('')}
              </div>
              <button type="button" class="circle-btn" id="prev-testimonial" aria-label="Previous review">‹</button>
              <button type="button" class="circle-btn" id="next-testimonial" aria-label="Next review">›</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// View: Destinations
function renderDestinations() {
  return `
    <div class="container">
      <section class="page-hero">
        <span class="kicker kicker-light">FOUR SACRED DHAMS</span>
        <h1 class="page-hero-title">Ayodhya, Varanasi, Vindhyachal &amp; Chitrakoot</h1>
        <p class="page-hero-desc">
          Explore the complete spiritual geography of our pilgrimage circuits—distances, darshan &amp; aarti timings, must-visit temples, and senior-friendly travel notes for each sacred city.
        </p>
        <div class="hero-actions" style="margin-bottom:0;">
          <a href="#booking?circuit=grand-4dham" class="btn btn-primary">Book Grand 4-Dham Circuit</a>
          <a href="#packages" class="btn btn-ivory">Compare Packages</a>
        </div>
      </section>

      <div class="route-bar">
        ${DESTINATIONS.map(
          (d, i) => `
            <div class="route-stop">
              <div class="route-stop-num">Stop 0${i + 1} • ${escapeHtml(d.tag)}</div>
              <div class="route-stop-name">${escapeHtml(d.name)}</div>
              <div class="route-stop-meta">${escapeHtml(d.distanceFromPrev)}</div>
            </div>
          `
        ).join('')}
      </div>

      <section class="section">
        ${DESTINATIONS.map(
          (d, i) => `
            <article class="dest-detail-card ${i % 2 === 1 ? 'reverse' : ''}" id="dest-${d.id}">
              <div class="dest-detail-media">
                <img src="${d.image}" alt="${escapeHtml(d.caption)}" />
                <span class="dest-tag">${escapeHtml(d.tag)} • ${escapeHtml(d.days)}</span>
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
                </div>

                <div class="notice-box">
                  <strong>Pilgrim Tip:</strong> ${escapeHtml(d.tip)}
                </div>

                <div class="form-actions" style="margin-top:4px;">
                  <a href="#booking?circuit=${d.recommendedCircuit}" class="btn btn-primary btn-sm">Plan ${escapeHtml(d.name.replace(' (Kashi)', ''))} Tour</a>
                  <a href="#booking?circuit=grand-4dham" class="btn btn-secondary btn-sm">Include in 4-Dham Circuit</a>
                </div>
              </div>
            </article>
          `
        ).join('')}
      </section>
    </div>
  `;
}

// View: Packages
function renderPackages() {
  const circuit = getCircuit(state.selectedCircuitId);
  const enqCircuit = getCircuit(state.enquiry.circuitId);
  const enqTier = getTier(state.enquiry.tierId);
  const enqEst = calcTierPrice(enqTier, enqCircuit) * Math.max(1, Number(state.enquiry.travelers) || 1);
  const guideTier = getTier('guide');

  const mailSubject = encodeURIComponent(`Pilgrimage Enquiry — ${enqCircuit.name} (${enqTier.name})`);
  const mailBody = encodeURIComponent(
    `Namaste,\n\nI would like details for:\n- Circuit: ${enqCircuit.name} (${enqCircuit.days}D/${enqCircuit.nights}N)\n- Tier: ${enqTier.name}\n- Travelers: ${state.enquiry.travelers}\n- Preferred Date: ${state.enquiry.date || 'Flexible'}\n- Name: ${state.enquiry.name}\n- Phone: ${state.enquiry.phone}\n\n${state.enquiry.message}`
  );

  return `
    <div class="container">
      <section class="page-hero">
        <span class="kicker kicker-light">PACKAGES &amp; ENQUIRY</span>
        <h1 class="page-hero-title">Pilgrimage Packages with Complete Travel Details</h1>
        <p class="page-hero-desc">
          Compare Silver, Gold, and Platinum retreats across Ayodhya, Varanasi, Vindhyachal, and Chitrakoot—complete with transparent inclusions, exclusions, and stage-wise payment terms.
        </p>
        <div class="hero-actions" style="margin-bottom:0;">
          <button type="button" class="btn btn-primary" id="scroll-enquiry-btn">Enquire Now</button>
          <a href="#booking?circuit=${circuit.id}" class="btn btn-ivory">Start Booking</a>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <span class="kicker">SELECT CIRCUIT</span>
            <h2 class="section-title">Compare Tiers for <em>${escapeHtml(circuit.shortName)}</em></h2>
          </div>
        </div>

        ${renderCircuitPills(state.selectedCircuitId, 'home-circuit')}

        <div class="compare-grid">
          ${TIERS.filter((t) => !t.guideOnly)
            .map((tier) => {
              const price = calcTierPrice(tier, circuit);
              return `
                <article class="compare-card ${tier.featured ? 'featured' : ''}">
                  <div>
                    <div class="pkg-top-row">
                      <span class="pkg-tier-code">${tier.code}</span>
                      ${tier.badge ? `<span class="pkg-badge">${escapeHtml(tier.badge)}</span>` : ''}
                    </div>
                    <h3 class="pkg-name">${escapeHtml(tier.name)}</h3>
                    <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.88rem;">${escapeHtml(tier.desc)}</p>
                    <div class="pkg-price">${formatINR(price)}</div>
                    <div class="pkg-price-unit">per person • ${circuit.days}D/${circuit.nights}N • ${escapeHtml(circuit.route)}</div>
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
                    <a href="#booking?circuit=${circuit.id}&package=${tier.id}" class="btn ${tier.featured ? 'btn-primary' : 'btn-secondary'} btn-sm" style="flex:1;">Select Package</a>
                    <button type="button" class="btn btn-outline btn-sm" data-prefill-enquiry="${tier.id}">Enquire</button>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>

        <div class="guide-strip-card">
          <div>
            <span class="kicker" style="margin-bottom:4px;">GUIDE ONLY OPTION</span>
            <h3 class="card-title" style="margin:0 0 4px;">Need Just an Expert Local Temple Guide?</h3>
            <p style="margin:0;color:var(--text-body);font-size:0.9rem;">
              Book our verified Hindi/English storyteller guide for ${escapeHtml(circuit.name)} — <strong>${formatINR(calcTierPrice(guideTier, circuit))} / person</strong> (excludes stay &amp; transport).
            </p>
          </div>
          <a href="#booking?circuit=${circuit.id}&package=guide" class="btn btn-secondary btn-sm">Reserve Guide Only</a>
        </div>
      </section>

      <section class="section-compact">
        <div class="surface-card">
          <span class="kicker">IMPORTANT NOTES</span>
          <h2 class="card-title" style="font-size:1.5rem;">Common Terms &amp; Conditions</h2>
          <ul class="dest-list" style="margin-bottom:0;gap:8px;">
            ${TERMS.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
          </ul>
        </div>
      </section>

      ${renderPoliciesSection()}

      <!-- Enquiry Form -->
      <section class="section" id="enquire-now">
        <div class="section-head">
          <div>
            <span class="kicker">ENQUIRE NOW</span>
            <h2 class="section-title">Plan Your <em>Shri Ram Darshan Yatra</em></h2>
            <p class="section-subtitle">Share your travel dates and group size. This demo form validates locally and pre-fills an email or WhatsApp message.</p>
          </div>
        </div>

        <div class="two-col-form">
          <form class="surface-card" id="enquiry-form">
            <div class="form-grid">
              <div class="field">
                <label for="enq-circuit">Select Circuit</label>
                <select id="enq-circuit" name="circuitId">
                  ${CIRCUITS.map(
                    (c) => `<option value="${c.id}" ${c.id === state.enquiry.circuitId ? 'selected' : ''}>${escapeHtml(c.shortName)}</option>`
                  ).join('')}
                </select>
              </div>

              <div class="field">
                <label for="enq-tier">Select Package Tier</label>
                <select id="enq-tier" name="tierId">
                  ${TIERS.map(
                    (t) => `<option value="${t.id}" ${t.id === state.enquiry.tierId ? 'selected' : ''}>${escapeHtml(t.name)}</option>`
                  ).join('')}
                </select>
              </div>

              <div class="field">
                <label for="enq-travelers">Travelers</label>
                <input id="enq-travelers" name="travelers" type="number" min="1" max="40" value="${escapeHtml(state.enquiry.travelers)}" required />
              </div>

              <div class="field">
                <label for="enq-date">Preferred Travel Date</label>
                <input id="enq-date" name="date" type="date" value="${escapeHtml(state.enquiry.date)}" />
              </div>

              <div class="field">
                <label for="enq-name">Full Name</label>
                <input id="enq-name" name="name" type="text" placeholder="e.g., Ramesh Sharma" value="${escapeHtml(state.enquiry.name)}" required />
              </div>

              <div class="field">
                <label for="enq-phone">Phone Number</label>
                <input id="enq-phone" name="phone" type="tel" placeholder="+91 98XXX XXXXX" value="${escapeHtml(state.enquiry.phone)}" required />
              </div>

              <div class="field field-full">
                <label for="enq-email">Email Address</label>
                <input id="enq-email" name="email" type="email" placeholder="you@example.com" value="${escapeHtml(state.enquiry.email)}" required />
              </div>

              <div class="field field-full">
                <label for="enq-message">Special Requests (Senior citizens, Jain food, custom pickup...)</label>
                <textarea id="enq-message" name="message" placeholder="Tell us if you need wheelchair assistance, extra nights in Varanasi, or Navratri dates.">${escapeHtml(state.enquiry.message)}</textarea>
              </div>
            </div>

            ${
              state.enquiry.submitted
                ? `<div class="notice-box notice-success" style="margin-top:16px;"><strong>Enquiry ready!</strong> Your details for ${escapeHtml(enqCircuit.name)} (${escapeHtml(enqTier.name)}) are prepared. Tap <strong>Open WhatsApp</strong> or <strong>Use Your Mail App</strong> below to send directly to our concierge.</div>`
                : ''
            }

            <div class="form-actions">
              <button type="submit" class="btn btn-primary">Send Enquiry</button>
              <button type="button" class="btn btn-secondary" id="copy-whatsapp-btn">Open WhatsApp</button>
              <a href="mailto:purushottampandey74@gmail.com?subject=${mailSubject}&body=${mailBody}" class="btn btn-outline">Use Your Mail App</a>
            </div>
          </form>

          <aside class="surface-card">
            <span class="kicker">SELECTED PACKAGE</span>
            <h3 class="card-title" style="font-size:1.5rem;">${escapeHtml(enqTier.name)}</h3>
            <p style="margin:0 0 12px;color:var(--text-body);font-size:0.9rem;">${escapeHtml(enqCircuit.name)}<br /><span style="color:var(--text-muted);font-size:0.83rem;">${escapeHtml(enqCircuit.route)}</span></p>
            <div class="summary-row"><span>Duration</span><strong>${enqCircuit.days}D / ${enqCircuit.nights}N</strong></div>
            <div class="summary-row"><span>Rate / traveler</span><strong>${formatINR(calcTierPrice(enqTier, enqCircuit))}</strong></div>
            <div class="summary-row"><span>Travelers</span><strong>${escapeHtml(state.enquiry.travelers)}</strong></div>
            <div class="summary-row"><span>Estimated Total</span><span class="summary-total">${formatINR(enqEst)}</span></div>
            <div class="summary-row"><span>10% Hold Deposit</span><strong>${formatINR(enqEst * 0.1)}</strong></div>
            <div class="notice-box" style="margin-top:14px;">
              <strong>Booking Note:</strong> Custom multi-city pickups from Ayodhya, Varanasi, Prayagraj, Lucknow, or Satna are happily arranged.
            </div>
          </aside>
        </div>
      </section>
    </div>
  `;
}

// View: Booking Wizard (5 Steps)
function renderBooking() {
  const b = state.booking;
  const circuit = getCircuit(b.circuitId);
  const tier = getTier(b.tierId);
  const departureDate = calcDepartureDate(b.arrivalDate, circuit.days);
  const unitPrice = calcTierPrice(tier, circuit);
  const travelers = Math.max(1, Math.min(20, Number(b.travelers) || 1));
  const subtotal = unitPrice * travelers;
  const discount = b.appliedReferral ? Math.round(subtotal * b.appliedReferral.pct) : 0;
  const grandTotal = subtotal - discount;
  const depositNow = Math.round(grandTotal * 0.1);

  const steps = [
    { num: 1, title: 'Select package' },
    { num: 2, title: 'Choose dates' },
    { num: 3, title: 'Booker details' },
    { num: 4, title: 'Visitor details' },
    { num: 5, title: 'Review and pay' },
  ];

  // Keep additionalVisitors array aligned with travelers - 1
  const neededExtra = Math.max(0, travelers - 1);
  while (b.additionalVisitors.length < neededExtra) b.additionalVisitors.push('');
  if (b.additionalVisitors.length > neededExtra) b.additionalVisitors = b.additionalVisitors.slice(0, neededExtra);

  let stepContent = '';
  if (b.confirmedRef) {
    stepContent = `
      <div class="surface-card confirm-card">
        <div class="confirm-icon">✓</div>
        <span class="kicker">RESERVATION CONFIRMED (DEMO)</span>
        <h2 class="section-title" style="font-size:2rem;">Jai Shri Ram! Your Yatra Hold Is Ready</h2>
        <div class="ref-code-badge">${escapeHtml(b.confirmedRef)}</div>
        <p style="max-width:540px;margin:0 auto 22px;color:var(--text-body);">
          Thank you, <strong>${escapeHtml(b.fullName || 'Pilgrim Guest')}</strong>. Your tentative reservation for <strong>${escapeHtml(circuit.name)}</strong> (${escapeHtml(tier.name)}) for <strong>${travelers} traveler${travelers > 1 ? 's' : ''}</strong> is recorded locally for demonstration.
        </p>
        <div class="surface-card" style="max-width:520px;margin:0 auto 24px;text-align:left;background:var(--bg-ivory-soft);">
          <div class="summary-row"><span>Travel Dates</span><strong>${formatDateNice(b.arrivalDate)} → ${formatDateNice(departureDate)}</strong></div>
          <div class="summary-row"><span>Pickup Hub</span><strong>${escapeHtml(b.pickupCity)}</strong></div>
          <div class="summary-row"><span>Total Estimate</span><strong>${formatINR(grandTotal)}</strong></div>
          <div class="summary-row"><span>10% Booking Deposit</span><span class="summary-total">${formatINR(depositNow)}</span></div>
        </div>
        <div class="form-actions" style="justify-content:center;">
          <button type="button" class="btn btn-primary" id="new-booking-btn">Start Another Booking</button>
          <a href="#home" class="btn btn-secondary">Back to Home</a>
        </div>
      </div>
    `;
  } else if (b.step === 1) {
    stepContent = `
      <div class="surface-card">
        <span class="kicker">STEP 1 OF 5</span>
        <h2 class="card-title" style="font-size:1.55rem;">Select Circuit &amp; Darshan Tier</h2>
        <div class="field" style="margin-bottom:16px;">
          <label for="bk-circuit">Pilgrimage Circuit</label>
          <select id="bk-circuit">
            ${CIRCUITS.map(
              (c) => `<option value="${c.id}" ${c.id === b.circuitId ? 'selected' : ''}>${escapeHtml(c.name)} — ${c.days}D/${c.nights}N (${escapeHtml(c.route)})</option>`
            ).join('')}
          </select>
        </div>

        <div class="tier-select-grid">
          ${TIERS.map((t) => {
            const p = calcTierPrice(t, circuit);
            return `
              <button type="button" class="tier-option ${t.id === b.tierId ? 'selected' : ''}" data-select-tier="${t.id}">
                <div class="pkg-top-row" style="margin-bottom:6px;">
                  <span class="pkg-tier-code">${t.code}</span>
                  ${t.badge ? `<span class="pkg-badge">${escapeHtml(t.badge)}</span>` : ''}
                </div>
                <div style="font-family:var(--font-display);font-size:1.25rem;font-weight:600;color:var(--text-charcoal);">${escapeHtml(t.name)}</div>
                <div style="font-size:0.83rem;color:var(--text-muted);margin:4px 0 10px;">${escapeHtml(t.desc)}</div>
                <div style="font-family:var(--font-display);font-size:1.35rem;font-weight:700;color:var(--saffron);">${formatINR(p)} <span style="font-family:var(--font-body);font-size:0.78rem;color:var(--text-muted);font-weight:500;">/ person</span></div>
              </button>
            `;
          }).join('')}
        </div>

        <div class="wizard-nav">
          <a href="#packages" class="btn btn-secondary btn-sm">Compare Details</a>
          <button type="button" class="btn btn-primary" data-goto-step="2">Continue to Dates →</button>
        </div>
      </div>
    `;
  } else if (b.step === 2) {
    stepContent = `
      <div class="surface-card">
        <span class="kicker">STEP 2 OF 5</span>
        <h2 class="card-title" style="font-size:1.55rem;">Choose Travel Dates &amp; Pickup</h2>
        <p style="margin:0 0 16px;color:var(--text-body);font-size:0.9rem;">
          Departure date auto-calculates for your <strong>${escapeHtml(circuit.name)} (${circuit.days}D/${circuit.nights}N)</strong> itinerary.
        </p>
        <div class="form-grid">
          <div class="field">
            <label for="bk-arrival">Arrival Date</label>
            <input id="bk-arrival" type="date" value="${escapeHtml(b.arrivalDate)}" required />
          </div>
          <div class="field">
            <label for="bk-departure">Departure Date (Auto-calculated)</label>
            <input id="bk-departure" type="date" value="${escapeHtml(departureDate)}" readonly style="background:var(--bg-ivory-soft);" />
          </div>
          <div class="field field-full">
            <label for="bk-pickup">Preferred Pickup City / Station</label>
            <select id="bk-pickup">
              ${circuit.pickupOptions
                .map((opt) => `<option value="${escapeHtml(opt)}" ${b.pickupCity === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`)
                .join('')}
            </select>
          </div>
        </div>
        <div class="notice-box" style="margin-top:16px;">
          <strong>Festival Tip:</strong> If traveling around Ram Navami, Navratri, or Dev Deepawali, we recommend booking at least 45 days in advance for priority hotel allocation.
        </div>
        <div class="wizard-nav">
          <button type="button" class="btn btn-secondary" data-goto-step="1">← Back</button>
          <button type="button" class="btn btn-primary" data-goto-step="3">Continue to Booker Details →</button>
        </div>
      </div>
    `;
  } else if (b.step === 3) {
    stepContent = `
      <div class="surface-card">
        <span class="kicker">STEP 3 OF 5</span>
        <h2 class="card-title" style="font-size:1.55rem;">Booker Details</h2>
        <div class="form-grid">
          <div class="field">
            <label for="bk-name">Full Name</label>
            <input id="bk-name" type="text" placeholder="e.g., Ananya Verma" value="${escapeHtml(b.fullName)}" />
          </div>
          <div class="field">
            <label for="bk-travelers">Total Travelers</label>
            <input id="bk-travelers" type="number" min="1" max="20" value="${travelers}" />
          </div>
          <div class="field">
            <label for="bk-email">Email Address</label>
            <input id="bk-email" type="email" placeholder="you@example.com" value="${escapeHtml(b.email)}" />
          </div>
          <div class="field">
            <label for="bk-phone">Phone Number (+91)</label>
            <input id="bk-phone" type="tel" placeholder="+91 98XXX XXXXX" value="${escapeHtml(b.phone)}" />
          </div>
          <div class="field field-full">
            <label for="bk-notes">Special Notes (Optional)</label>
            <textarea id="bk-notes" placeholder="Wheelchair support, Jain meals, senior pacing, extra Varanasi night...">${escapeHtml(b.specialNotes)}</textarea>
          </div>
        </div>
        <div class="wizard-nav">
          <button type="button" class="btn btn-secondary" data-goto-step="2">← Back</button>
          <button type="button" class="btn btn-primary" id="step3-next-btn">Continue to Visitors →</button>
        </div>
      </div>
    `;
  } else if (b.step === 4) {
    stepContent = `
      <div class="surface-card">
        <span class="kicker">STEP 4 OF 5</span>
        <h2 class="card-title" style="font-size:1.55rem;">Visitor Details</h2>
        <div class="notice-box" style="margin-bottom:16px;">
          <strong>Privacy Note:</strong> Aadhaar / Passport numbers are <em>not</em> collected online. Our concierge collects verified ID details offline after confirmation.
        </div>
        <div class="surface-card" style="background:var(--bg-ivory-soft);padding:16px;margin-bottom:14px;">
          <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.15em;color:var(--text-kicker);text-transform:uppercase;">Primary Pilgrim (Traveler 1)</div>
          <div style="font-weight:600;margin-top:4px;">${escapeHtml(b.fullName || 'Primary Guest')}</div>
          <div style="font-size:0.84rem;color:var(--text-muted);">${escapeHtml(b.email || 'Email pending')} • ${escapeHtml(b.phone || 'Phone pending')}</div>
        </div>

        ${
          neededExtra === 0
            ? `<p style="color:var(--text-body);font-size:0.9rem;">Solo traveler selected — no additional pilgrim names needed.</p>`
            : `<div class="form-grid">
                ${b.additionalVisitors
                  .map(
                    (name, idx) => `
                      <div class="field">
                        <label for="visitor-${idx}">Traveler ${idx + 2} Full Name</label>
                        <input id="visitor-${idx}" data-visitor-idx="${idx}" type="text" placeholder="Full name as on ID" value="${escapeHtml(name)}" />
                      </div>
                    `
                  )
                  .join('')}
              </div>`
        }

        <div class="wizard-nav">
          <button type="button" class="btn btn-secondary" data-goto-step="3">← Back</button>
          <button type="button" class="btn btn-primary" data-goto-step="5">Review &amp; Pay 10% →</button>
        </div>
      </div>
    `;
  } else {
    stepContent = `
      <div class="surface-card">
        <span class="kicker">STEP 5 OF 5</span>
        <h2 class="card-title" style="font-size:1.55rem;">Review &amp; Pay 10% Deposit</h2>
        <div class="surface-card" style="background:var(--bg-ivory-soft);padding:18px;margin-bottom:18px;">
          <div class="summary-row"><span>Circuit</span><strong>${escapeHtml(circuit.name)}</strong></div>
          <div class="summary-row"><span>Route</span><strong>${escapeHtml(circuit.route)}</strong></div>
          <div class="summary-row"><span>Tier</span><strong>${escapeHtml(tier.name)}</strong></div>
          <div class="summary-row"><span>Dates</span><strong>${formatDateNice(b.arrivalDate)} → ${formatDateNice(departureDate)}</strong></div>
          <div class="summary-row"><span>Pickup Hub</span><strong>${escapeHtml(b.pickupCity)}</strong></div>
          <div class="summary-row"><span>Booker</span><strong>${escapeHtml(b.fullName || 'Guest')} (${travelers} pax)</strong></div>
        </div>

        <div class="field" style="margin-bottom:16px;">
          <label for="bk-referral">Referral / Blessing Code (Try <code>RAM10</code> or <code>KASHI5</code>)</label>
          <div class="referral-row">
            <input id="bk-referral" type="text" placeholder="Enter code e.g. RAM10" value="${escapeHtml(b.referralInput)}" style="text-transform:uppercase;" />
            <button type="button" class="btn btn-secondary" id="apply-referral-btn">Apply</button>
          </div>
          ${
            b.appliedReferral
              ? `<span style="font-size:0.82rem;color:var(--success);font-weight:600;">Applied: ${escapeHtml(b.appliedReferral.label)} (-${formatINR(discount)})</span>`
              : ''
          }
        </div>

        <div class="summary-row"><span>Subtotal (${travelers} × ${formatINR(unitPrice)})</span><strong>${formatINR(subtotal)}</strong></div>
        ${discount > 0 ? `<div class="summary-row"><span>Referral Discount</span><strong style="color:var(--success);">-${formatINR(discount)}</strong></div>` : ''}
        <div class="summary-row"><span>Total Package Value</span><strong>${formatINR(grandTotal)}</strong></div>
        <div class="summary-row"><span>Payable Today (10% Hold Deposit)</span><span class="summary-total">${formatINR(depositNow)}</span></div>
        <p style="font-size:0.8rem;color:var(--text-muted);margin:10px 0 0;">
          No real payment is charged in this preview site. Confirming creates an instant reservation reference ID.
        </p>

        <div class="wizard-nav">
          <button type="button" class="btn btn-secondary" data-goto-step="4">← Back</button>
          <button type="button" class="btn btn-primary" id="confirm-booking-btn">Confirm Hold (${formatINR(depositNow)} Demo)</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="container">
      <section class="page-hero">
        <span class="kicker kicker-light">RESERVATION WIZARD</span>
        <h1 class="page-hero-title">Reserve Your Shri Ram Darshan Yatra</h1>
        <p class="page-hero-desc">
          Build your personalized itinerary across Ayodhya, Varanasi, Vindhyachal, and Chitrakoot in five simple steps and hold dates with a 10% stage-wise deposit.
        </p>
      </section>

      <div class="booking-layout">
        <aside class="sidebar-sticky">
          <div class="surface-card" style="padding:18px;">
            <span class="kicker" style="margin-bottom:8px;">BOOKING STEPS</span>
            <ul class="step-list">
              ${steps
                .map((s) => {
                  const active = !b.confirmedRef && b.step === s.num;
                  const done = b.confirmedRef || b.step > s.num;
                  return `
                    <li>
                      <button type="button" class="step-btn ${active ? 'active' : ''} ${done ? 'done' : ''}" data-goto-step="${s.num}">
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
            <span class="kicker" style="margin-bottom:6px;">SELECTED SUMMARY</span>
            <div style="font-family:var(--font-display);font-size:1.22rem;font-weight:600;">${escapeHtml(tier.name)}</div>
            <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px;">${escapeHtml(circuit.shortName)}</div>
            <div class="summary-row"><span>Rate / traveler</span><strong>${formatINR(unitPrice)}</strong></div>
            <div class="summary-row"><span>Travelers</span><strong>${travelers}</strong></div>
            ${discount > 0 ? `<div class="summary-row"><span>Discount</span><strong style="color:var(--success);">-${formatINR(discount)}</strong></div>` : ''}
            <div class="summary-row"><span>10% Today</span><span class="summary-total" style="font-size:1.15rem;">${formatINR(depositNow)}</span></div>
          </div>
        </aside>

        <div>${stepContent}</div>
      </div>
    </div>
  `;
}

// Render & Bind
function render() {
  const root = document.getElementById('app-root');
  if (!root) return;

  // Update active nav links
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === state.route);
  });

  if (state.route === 'home') {
    root.innerHTML = renderHome();
  } else if (state.route === 'destinations') {
    root.innerHTML = renderDestinations();
  } else if (state.route === 'packages') {
    root.innerHTML = renderPackages();
  } else {
    root.innerHTML = renderBooking();
  }

  bindViewEvents();
}

function bindViewEvents() {
  // Hero destination preview switcher
  document.querySelectorAll('[data-hero-dest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.heroDestIndex = Number(btn.dataset.heroDest) || 0;
      render();
    });
  });

  // Circuit selector pills on Home & Packages
  document.querySelectorAll('[data-home-circuit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedCircuitId = btn.dataset.homeCircuit;
      state.itineraryCircuitId = btn.dataset.homeCircuit;
      render();
    });
  });

  // Itinerary circuit pills
  document.querySelectorAll('[data-itinerary-circuit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.itineraryCircuitId = btn.dataset.itineraryCircuit;
      render();
    });
  });

  // Testimonial carousel
  document.querySelectorAll('[data-testimonial]').forEach((dot) => {
    dot.addEventListener('click', () => {
      state.testimonialIndex = Number(dot.dataset.testimonial) || 0;
      render();
    });
  });
  const prevT = document.getElementById('prev-testimonial');
  if (prevT) {
    prevT.addEventListener('click', () => {
      state.testimonialIndex = (state.testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      render();
    });
  }
  const nextT = document.getElementById('next-testimonial');
  if (nextT) {
    nextT.addEventListener('click', () => {
      state.testimonialIndex = (state.testimonialIndex + 1) % TESTIMONIALS.length;
      render();
    });
  }

  // Packages page events
  const scrollEnq = document.getElementById('scroll-enquiry-btn');
  if (scrollEnq) {
    scrollEnq.addEventListener('click', () => {
      document.getElementById('enquire-now')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
  document.querySelectorAll('[data-prefill-enquiry]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.enquiry.circuitId = state.selectedCircuitId;
      state.enquiry.tierId = btn.dataset.prefillEnquiry;
      state.enquiry.submitted = false;
      render();
      setTimeout(() => document.getElementById('enquire-now')?.scrollIntoView({ behavior: 'smooth' }), 30);
    });
  });

  const enqForm = document.getElementById('enquiry-form');
  if (enqForm) {
    const syncEnquiry = (rerender = false) => {
      state.enquiry.circuitId = document.getElementById('enq-circuit').value;
      state.enquiry.tierId = document.getElementById('enq-tier').value;
      state.enquiry.travelers = Math.max(1, Number(document.getElementById('enq-travelers').value) || 1);
      state.enquiry.date = document.getElementById('enq-date').value;
      state.enquiry.name = document.getElementById('enq-name').value;
      state.enquiry.phone = document.getElementById('enq-phone').value;
      state.enquiry.email = document.getElementById('enq-email').value;
      state.enquiry.message = document.getElementById('enq-message').value;
      if (rerender) render();
    };
    ['enq-circuit', 'enq-tier', 'enq-travelers', 'enq-date'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', () => syncEnquiry(true));
    });
    ['enq-name', 'enq-phone', 'enq-email', 'enq-message'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', () => syncEnquiry(false));
    });
    enqForm.addEventListener('submit', (e) => {
      e.preventDefault();
      syncEnquiry(false);
      state.enquiry.submitted = true;
      render();
      showToast('Enquiry recorded! Check the summary card or open your email app.');
    });
    document.getElementById('copy-whatsapp-btn')?.addEventListener('click', () => {
      syncEnquiry(false);
      const c = getCircuit(state.enquiry.circuitId);
      const t = getTier(state.enquiry.tierId);
      const text = `Namaste! I would like to book ${c.name} (${t.name}) for ${state.enquiry.travelers} traveler(s)${state.enquiry.date ? ` starting ${state.enquiry.date}` : ''}.\nName: ${state.enquiry.name || 'Guest'}\nPhone: ${state.enquiry.phone || 'Not provided'}\nEmail: ${state.enquiry.email || 'Not provided'}${state.enquiry.message ? `\nNotes: ${state.enquiry.message}` : ''}`;
      const waUrl = `https://wa.me/919839288228?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      navigator.clipboard?.writeText(text).catch(() => {});
      showToast('Opening WhatsApp concierge (+91 9839288228)...');
    });
  }

  // Booking Wizard Events
  document.querySelectorAll('[data-goto-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.booking.confirmedRef = null;
      state.booking.step = Number(btn.dataset.gotoStep) || 1;
      render();
      window.scrollTo({ top: 180, behavior: 'smooth' });
    });
  });

  document.getElementById('bk-circuit')?.addEventListener('change', (e) => {
    state.booking.circuitId = e.target.value;
    const c = getCircuit(state.booking.circuitId);
    state.booking.pickupCity = c.pickupOptions[0];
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
    render();
  });
  document.getElementById('bk-pickup')?.addEventListener('change', (e) => {
    state.booking.pickupCity = e.target.value;
  });

  const syncStep3 = () => {
    const n = document.getElementById('bk-name');
    if (n) state.booking.fullName = n.value.trim();
    const tr = document.getElementById('bk-travelers');
    if (tr) state.booking.travelers = Math.max(1, Math.min(20, Number(tr.value) || 1));
    const em = document.getElementById('bk-email');
    if (em) state.booking.email = em.value.trim();
    const ph = document.getElementById('bk-phone');
    if (ph) state.booking.phone = ph.value.trim();
    const nt = document.getElementById('bk-notes');
    if (nt) state.booking.specialNotes = nt.value.trim();
  };
  document.getElementById('bk-travelers')?.addEventListener('change', () => {
    syncStep3();
    render();
  });
  ['bk-name', 'bk-email', 'bk-phone', 'bk-notes'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', syncStep3);
  });
  document.getElementById('step3-next-btn')?.addEventListener('click', () => {
    syncStep3();
    if (!state.booking.fullName) {
      showToast('Please enter the primary booker’s name to continue.');
      document.getElementById('bk-name')?.focus();
      return;
    }
    state.booking.step = 4;
    render();
  });

  document.querySelectorAll('[data-visitor-idx]').forEach((input) => {
    input.addEventListener('input', () => {
      const idx = Number(input.dataset.visitorIdx);
      state.booking.additionalVisitors[idx] = input.value;
    });
  });

  document.getElementById('apply-referral-btn')?.addEventListener('click', () => {
    const raw = (document.getElementById('bk-referral')?.value || '').trim().toUpperCase();
    state.booking.referralInput = raw;
    if (REFERRALS[raw]) {
      state.booking.appliedReferral = { code: raw, ...REFERRALS[raw] };
      showToast(`Code ${raw} applied — ${REFERRALS[raw].label}!`);
    } else {
      state.booking.appliedReferral = null;
      showToast('Code not found. Try RAM10, KASHI5, or FAMILY10.');
    }
    render();
  });

  document.getElementById('confirm-booking-btn')?.addEventListener('click', async () => {
    const b = state.booking;
    const circuit = getCircuit(b.circuitId);
    const tier = getTier(b.tierId);
    const unitPrice = calcTierPrice(tier, circuit);
    const travelers = Math.max(1, Math.min(20, Number(b.travelers) || 1));
    const subtotal = unitPrice * travelers;
    const discount = b.appliedReferral ? Math.round(subtotal * b.appliedReferral.pct) : 0;
    const grandTotal = subtotal - discount;
    const depositNow = Math.round(grandTotal * 0.1);

    const btn = document.getElementById('confirm-booking-btn');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Submitting...';
    }

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          circuitId: circuit.id,
          circuitName: circuit.name,
          tierId: tier.id,
          tierName: tier.name,
          arrivalDate: b.arrivalDate,
          departureDate: calcDepartureDate(b.arrivalDate, circuit.days),
          pickupCity: b.pickupCity,
          travelers,
          fullName: b.fullName,
          email: b.email,
          phone: b.phone,
          specialNotes: b.specialNotes,
          additionalVisitors: b.additionalVisitors,
          referralCode: b.appliedReferral?.code || '',
          totalAmount: grandTotal,
          depositAmount: depositNow,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit booking.');
      }
      state.booking.confirmedRef = data.refCode;
      render();
      showToast('Booking request saved! Pending owner approval.');
    } catch (err) {
      if (btn) {
        btn.disabled = false;
        btn.textContent = `Confirm Hold (${formatINR(depositNow)} Demo)`;
      }
      showToast(err.message || 'Backend unavailable. Please use WhatsApp Concierge (+91 9839288228).');
    }
  });

  document.getElementById('new-booking-btn')?.addEventListener('click', () => {
    state.booking.confirmedRef = null;
    state.booking.step = 1;
    state.booking.appliedReferral = null;
    state.booking.referralInput = '';
    render();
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
}

// Init
window.addEventListener('hashchange', () => {
  syncRouteFromHash();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('DOMContentLoaded', () => {
  setupHeader();
  syncRouteFromHash();
  render();
});
