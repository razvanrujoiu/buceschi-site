/* ============================================================
   Buceschi.ro — interactions
   - Bilingual EN/RO toggle (persisted)
   - Parallax on scroll (rAF, reduced-motion aware)
   - Scroll-reveal with stagger
   - Animated stat counters
   - Mobile nav + active link highlighting
   - Contact form validation
   ============================================================ */

/* ---------------- Translations ---------------- */
const I18N = {
  en: {
    'meta.description': 'Dr. Buceschi — orthopedic surgeon specializing in joint reconstruction, sports injuries and minimally invasive surgery.',
    'nav.skip': 'Skip to content',
    'nav.about': 'About Me',
    'nav.articles': 'Articles',
    'nav.colleagues': 'Colleagues',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Orthopedics & Trauma Surgery',
    'hero.title': 'Restoring movement, restoring lives.',
    'hero.lead': 'Dr. Buceschi is an orthopedic surgeon dedicated to joint reconstruction, sports injuries and minimally invasive techniques — combining precision with compassionate, patient-first care.',
    'hero.ctaPrimary': 'Book a consultation',
    'hero.ctaSecondary': 'Learn more',
    'hero.stat1': 'Years of practice',
    'hero.stat2': 'Surgeries performed',
    'hero.stat3': 'Published studies',
    'hero.cardRole': 'MD, Orthopedic Surgeon',

    'about.kicker': 'About Me',
    'about.title': 'A surgeon who listens before he operates',
    'about.p1': 'With nearly two decades of experience, Dr. Buceschi specializes in hip and knee replacement, arthroscopic surgery and the treatment of complex fractures. He trained across leading European centers and brings the latest minimally invasive protocols to every patient.',
    'about.p2': 'He believes recovery starts with understanding. Every treatment plan is built around your goals — whether that is returning to sport, walking pain-free, or simply moving with confidence again.',
    'about.li1': 'Joint reconstruction & replacement',
    'about.li2': 'Sports injury & arthroscopy',
    'about.li3': 'Trauma & fracture care',
    'about.li4': 'Minimally invasive surgery',
    'about.cred1': 'MD, University of Medicine & Pharmacy',
    'about.cred2': 'Fellowship in Joint Reconstruction',
    'about.cred3': 'Board-certified Orthopedic Surgeon',
    'about.cred4': 'Head of Orthopedics, Regional Hospital',

    'articles.kicker': 'Articles',
    'articles.title': 'Insights & research',
    'articles.tag1': 'Joint Health',
    'articles.tag2': 'Sports Medicine',
    'articles.tag3': 'Recovery',
    'articles.a1Title': 'When is a knee replacement the right choice?',
    'articles.a1Text': 'Understanding the signs, the timing, and what modern implants mean for your recovery.',
    'articles.a2Title': 'Returning to sport after an ACL injury',
    'articles.a2Text': 'A practical timeline for rehabilitation and how to avoid re-injury.',
    'articles.a3Title': 'Minimally invasive surgery: faster recovery, less pain',
    'articles.a3Text': 'How smaller incisions and modern technique change the patient experience.',
    'articles.read': 'Read article →',

    'colleagues.kicker': 'Colleagues',
    'colleagues.title': 'A trusted multidisciplinary team',
    'colleagues.role1': 'Anesthesiology',
    'colleagues.role2': 'Physical Therapy',
    'colleagues.role3': 'Radiology',
    'colleagues.role4': 'Sports Rehab',

    'testimonials.kicker': 'Testimonials',
    'testimonials.title': 'What patients say',
    'testimonials.q1': '"I walked again without pain three weeks after my hip surgery. Dr. Buceschi explained every step and I never felt rushed."',
    'testimonials.q2': '"After my ACL tear I thought my football days were over. A year later I\'m back on the pitch. Forever grateful."',
    'testimonials.q3': '"Calm, precise and genuinely kind. The whole team made a frightening time feel manageable."',
    'testimonials.n1': 'Ioana M.',
    'testimonials.n2': 'Cristian D.',
    'testimonials.n3': 'Gabriela P.',

    'contact.kicker': 'Contact',
    'contact.title': 'Book a consultation',
    'contact.lead': "Tell us a little about what you're experiencing and we'll be in touch to find a time that works for you.",
    'contact.address': 'Str. Sănătății 12, Bucharest, Romania',
    'contact.name': 'Full name',
    'contact.email': 'Email',
    'contact.message': 'How can we help?',
    'contact.submit': 'Send request',
    'contact.success': 'Thank you — your request has been sent.',
    'contact.errName': 'Please enter your name.',
    'contact.errEmail': 'Please enter a valid email.',
    'contact.errMessage': 'Please add a short message.',

    'footer.copy': '© 2026 Dr. Buceschi. All rights reserved.',
    'footer.privacy': 'Privacy Policy'
  },

  ro: {
    'meta.description': 'Dr. Buceschi — medic ortoped specializat în reconstrucția articulară, leziuni sportive și chirurgie minim invazivă.',
    'nav.skip': 'Sari la conținut',
    'nav.about': 'Despre mine',
    'nav.articles': 'Articole',
    'nav.colleagues': 'Colegi',
    'nav.testimonials': 'Testimoniale',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Ortopedie & Chirurgia Traumei',
    'hero.title': 'Redăm mișcarea, redăm vieți.',
    'hero.lead': 'Dr. Buceschi este medic ortoped dedicat reconstrucției articulare, leziunilor sportive și tehnicilor minim invazive — îmbinând precizia cu o îngrijire empatică, axată pe pacient.',
    'hero.ctaPrimary': 'Programează o consultație',
    'hero.ctaSecondary': 'Află mai multe',
    'hero.stat1': 'Ani de practică',
    'hero.stat2': 'Intervenții realizate',
    'hero.stat3': 'Studii publicate',
    'hero.cardRole': 'Dr., Medic Ortoped',

    'about.kicker': 'Despre mine',
    'about.title': 'Un chirurg care ascultă înainte să opereze',
    'about.p1': 'Cu aproape două decenii de experiență, Dr. Buceschi este specializat în proteze de șold și genunchi, chirurgie artroscopică și tratamentul fracturilor complexe. S-a format în centre europene de top și aduce fiecărui pacient cele mai noi protocoale minim invazive.',
    'about.p2': 'El crede că recuperarea începe cu înțelegerea. Fiecare plan de tratament este construit în jurul obiectivelor tale — fie că este vorba de revenirea în sport, mersul fără durere sau pur și simplu mișcarea cu încredere din nou.',
    'about.li1': 'Reconstrucție & protezare articulară',
    'about.li2': 'Leziuni sportive & artroscopie',
    'about.li3': 'Traumatologie & fracturi',
    'about.li4': 'Chirurgie minim invazivă',
    'about.cred1': 'Dr., Universitatea de Medicină și Farmacie',
    'about.cred2': 'Specializare în Reconstrucție Articulară',
    'about.cred3': 'Medic Ortoped Primar',
    'about.cred4': 'Șef Secție Ortopedie, Spitalul Regional',

    'articles.kicker': 'Articole',
    'articles.title': 'Perspective & cercetare',
    'articles.tag1': 'Sănătate Articulară',
    'articles.tag2': 'Medicină Sportivă',
    'articles.tag3': 'Recuperare',
    'articles.a1Title': 'Când este proteza de genunchi alegerea potrivită?',
    'articles.a1Text': 'Înțelegerea semnelor, a momentului potrivit și ce înseamnă implanturile moderne pentru recuperarea ta.',
    'articles.a2Title': 'Revenirea în sport după o ruptură de ligament încrucișat',
    'articles.a2Text': 'Un calendar practic de reabilitare și cum să eviți o nouă accidentare.',
    'articles.a3Title': 'Chirurgia minim invazivă: recuperare mai rapidă, durere mai mică',
    'articles.a3Text': 'Cum incizii mai mici și tehnica modernă schimbă experiența pacientului.',
    'articles.read': 'Citește articolul →',

    'colleagues.kicker': 'Colegi',
    'colleagues.title': 'O echipă multidisciplinară de încredere',
    'colleagues.role1': 'Anestezie',
    'colleagues.role2': 'Kinetoterapie',
    'colleagues.role3': 'Radiologie',
    'colleagues.role4': 'Recuperare Sportivă',

    'testimonials.kicker': 'Testimoniale',
    'testimonials.title': 'Ce spun pacienții',
    'testimonials.q1': '„Am mers din nou fără durere la trei săptămâni după operația de șold. Dr. Buceschi mi-a explicat fiecare pas și nu m-am simțit niciodată grăbită.”',
    'testimonials.q2': '„După ruptura de ligament credeam că s-a terminat cu fotbalul. Un an mai târziu sunt din nou pe teren. Îi voi fi mereu recunoscător.”',
    'testimonials.q3': '„Calm, precis și cu adevărat amabil. Toată echipa a făcut un moment înfricoșător să pară gestionabil.”',
    'testimonials.n1': 'Ioana M.',
    'testimonials.n2': 'Cristian D.',
    'testimonials.n3': 'Gabriela P.',

    'contact.kicker': 'Contact',
    'contact.title': 'Programează o consultație',
    'contact.lead': 'Spune-ne pe scurt ce simptome ai, iar noi te vom contacta pentru a găsi un moment potrivit pentru tine.',
    'contact.address': 'Str. Sănătății 12, București, România',
    'contact.name': 'Nume complet',
    'contact.email': 'Email',
    'contact.message': 'Cum te putem ajuta?',
    'contact.submit': 'Trimite cererea',
    'contact.success': 'Mulțumim — cererea ta a fost trimisă.',
    'contact.errName': 'Te rugăm să introduci numele.',
    'contact.errEmail': 'Te rugăm să introduci un email valid.',
    'contact.errMessage': 'Te rugăm să adaugi un scurt mesaj.',

    'footer.copy': '© 2026 Dr. Buceschi. Toate drepturile rezervate.',
    'footer.privacy': 'Politică de Confidențialitate'
  }
};

const LANG_NAMES = { en: 'English', ro: 'Română' };

/* ---------------- Language switching ---------------- */
function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.en;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = dict[key];
    if (val === undefined) return;
    if (el.tagName === 'META') {
      el.setAttribute('content', val);
    } else {
      el.textContent = val;
    }
  });

  document.documentElement.lang = lang;

  // Update toggle buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  try { localStorage.setItem('buceschi-lang', lang); } catch (e) { /* ignore */ }
}

function initLanguage() {
  let saved = 'en';
  try { saved = localStorage.getItem('buceschi-lang') || ''; } catch (e) { /* ignore */ }
  if (!saved) {
    const nav = (navigator.language || 'en').toLowerCase();
    saved = nav.startsWith('ro') ? 'ro' : 'en';
  }
  applyLanguage(saved);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });
}

/* ---------------- Header scroll state ---------------- */
function initHeader() {
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------------- Mobile nav ---------------- */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  links.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

/* ---------------- Scroll reveal + stagger ---------------- */
function initReveal() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');

  // Assign stagger index within grids
  document.querySelectorAll('.card-grid, .team-grid, .quote-grid').forEach((grid) => {
    grid.querySelectorAll('.reveal').forEach((el, i) => el.style.setProperty('--i', i));
  });

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
  );

  items.forEach((el) => io.observe(el));
}

/* ---------------- Animated counters ---------------- */
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10) || 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.textContent = formatCount(target); return; }

  const duration = 1400;
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
    el.textContent = formatCount(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function formatCount(n) {
  return n >= 1000 ? n.toLocaleString('en-US').replace(/,/g, ' ') + '+' : String(n);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCount);
    return;
  }
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => io.observe(c));
}

/* ---------------- Parallax (rAF-driven) ---------------- */
function initParallax() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const layers = Array.from(document.querySelectorAll('[data-parallax]'));
  if (reduce || !layers.length) return;

  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    for (const layer of layers) {
      const speed = parseFloat(layer.dataset.parallax) || 0;
      layer.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
    }
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------------- Active nav link on scroll ---------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.nav-links a');
  if (!sections.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((a) =>
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`)
          );
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => io.observe(s));
}

/* ---------------- Contact form ---------------- */
function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const success = document.getElementById('formSuccess');

  const validators = {
    name: (v) => v.trim().length >= 2,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: (v) => v.trim().length >= 5
  };

  const validateField = (input) => {
    const ok = validators[input.name] ? validators[input.name](input.value) : true;
    input.closest('.field').classList.toggle('invalid', !ok);
    return ok;
  };

  form.querySelectorAll('input, textarea').forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('invalid')) validateField(input);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstInvalid = null;
    form.querySelectorAll('input, textarea').forEach((input) => {
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      success.classList.remove('show');
      return;
    }

    // Simulated submission (no backend in this static prototype)
    success.classList.add('show');
    form.reset();
  });
}

/* ---------------- Boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initHeader();
  initMobileNav();
  initReveal();
  initCounters();
  initParallax();
  initScrollSpy();
  initForm();
});
