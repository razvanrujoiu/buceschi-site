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
    'meta.description': 'Dr. Dan Buceschi — orthopedics & traumatology specialist in Bucharest, focused on regenerative medicine, PRP, ultrasound-guided joint infiltrations and interventional pain therapy.',
    'nav.skip': 'Skip to content',
    'nav.about': 'About Me',
    'nav.articles': 'Articles',
    'nav.colleagues': 'Clinics',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Orthopedics, Traumatology & Regenerative Medicine',
    'hero.title': 'Restoring movement, restoring lives.',
    'hero.lead': 'Dr. Dan Buceschi is an orthopedics & traumatology specialist focused on regenerative medicine, ultrasound-guided joint infiltrations and interventional pain therapy — combining modern, minimally invasive techniques with genuine respect for every patient.',
    'hero.ctaPrimary': 'Book a consultation',
    'hero.ctaSecondary': 'Learn more',
    'hero.stat1': 'Years of experience',
    'hero.stat2': 'Clinics & hospitals',
    'hero.stat3': 'Certifications & courses',
    'hero.cardRole': 'MD, Orthopedics & Traumatology',

    'about.kicker': 'About Me',
    'about.title': 'Medicine built on respect for the patient',
    'about.p1': 'An orthopedics and traumatology specialist with over 12 years in medicine, Dr. Dan Buceschi graduated from the "Grigore T. Popa" University of Medicine and Pharmacy in Iași and completed his orthopedics & traumatology residency at the Nicolina Clinical Recovery Hospital. He has since focused on regenerative medicine, orthobiologic therapies (PRP), ultrasound-guided joint infiltrations and interventional pain management.',
    'about.p2': "His approach is simple: do the work as well as it can be done, and put respect for the patient first — empathy, care, clear information, and attention to each person's individuality, dignity and needs. He currently coordinates regenerative medicine work and practices across several clinics in Bucharest, Ploiești and Târgoviște.",
    'about.li1': 'Regenerative medicine & orthobiologics (PRP)',
    'about.li2': 'Ultrasound-guided joint infiltrations',
    'about.li3': 'Interventional pain therapy',
    'about.li4': 'Sports injuries & trauma care',
    'about.cred1': 'MD, "Grigore T. Popa" University of Medicine & Pharmacy, Iași',
    'about.cred2': 'Residency in Orthopedics & Traumatology, Nicolina Recovery Hospital, Iași',
    'about.cred3': 'Certified in laser therapy (ISLA) & intra-articular infiltrations',
    'about.cred4': 'Orthobiologic Medicine (PRP), University of Leuven, Belgium',

    'articles.kicker': 'Articles',
    'articles.title': 'Insights & research',
    'articles.tag1': 'Regenerative Medicine',
    'articles.tag2': 'Pain Therapy',
    'articles.tag3': 'Sports Medicine',
    'articles.a1Title': 'PRP & orthobiologics: helping your body heal joints',
    'articles.a1Text': 'How platelet-rich plasma and regenerative therapies relieve joint pain and slow degeneration.',
    'articles.a2Title': 'Ultrasound-guided joint infiltrations explained',
    'articles.a2Text': 'Why image-guided injections are more precise — and what to expect during the procedure.',
    'articles.a3Title': 'Treating sports injuries without rushing to surgery',
    'articles.a3Text': 'Modern, minimally invasive options to get athletes safely back in motion.',
    'articles.read': 'Read article →',

    'colleagues.kicker': 'Where I Practice',
    'colleagues.title': 'Clinics & collaborations',
    'colleagues.role1': 'Consultations & regenerative medicine',
    'colleagues.role2': 'Surgical collaboration · Bucharest',
    'colleagues.role3': 'Regenerative Medicine Institute',
    'colleagues.role4': 'Specialty care · Târgoviște',

    'testimonials.kicker': 'Testimonials',
    'testimonials.title': 'What patients say',
    'testimonials.q1': '"After months of knee pain, a course of joint infiltrations got me moving again. Dr. Buceschi explained every option and never rushed me."',
    'testimonials.q2': '"The PRP treatment for my shoulder worked when nothing else had. Calm, precise and genuinely reassuring."',
    'testimonials.q3': '"He treats you as a person, not a case. I finally felt listened to, and the pain therapy made a real difference."',
    'testimonials.n1': 'Ioana M.',
    'testimonials.n2': 'Cristian D.',
    'testimonials.n3': 'Gabriela P.',

    'contact.kicker': 'Contact',
    'contact.title': 'Book a consultation',
    'contact.lead': "Tell us a little about what you're experiencing and we'll be in touch to find a time that works for you.",
    'contact.address': 'Bucharest · Ploiești · Târgoviște, Romania',
    'contact.name': 'Full name',
    'contact.email': 'Email',
    'contact.message': 'How can we help?',
    'contact.submit': 'Send request',
    'contact.success': 'Thank you — your request has been sent.',
    'contact.errName': 'Please enter your name.',
    'contact.errEmail': 'Please enter a valid email.',
    'contact.errMessage': 'Please add a short message.',

    'footer.copy': '© 2026 Dr. Dan Buceschi. All rights reserved.',
    'footer.privacy': 'Privacy Policy'
  },

  ro: {
    'meta.description': 'Dr. Dan Buceschi — medic specialist ortopedie și traumatologie în București, axat pe medicină regenerativă, PRP, infiltrații articulare ghidate ecografic și terapia intervențională a durerii.',
    'nav.skip': 'Sari la conținut',
    'nav.about': 'Despre mine',
    'nav.articles': 'Articole',
    'nav.colleagues': 'Clinici',
    'nav.testimonials': 'Testimoniale',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Ortopedie, Traumatologie & Medicină Regenerativă',
    'hero.title': 'Redăm mișcarea, redăm vieți.',
    'hero.lead': 'Dr. Dan Buceschi este medic specialist ortopedie și traumatologie, axat pe medicina regenerativă, infiltrații articulare ghidate ecografic și terapia intervențională a durerii — îmbinând tehnici moderne, minim invazive, cu respect autentic față de fiecare pacient.',
    'hero.ctaPrimary': 'Programează o consultație',
    'hero.ctaSecondary': 'Află mai multe',
    'hero.stat1': 'Ani de experiență',
    'hero.stat2': 'Clinici & spitale',
    'hero.stat3': 'Certificări & cursuri',
    'hero.cardRole': 'Medic specialist ortopedie și traumatologie',

    'about.kicker': 'Despre mine',
    'about.title': 'Medicină construită pe respectul față de pacient',
    'about.p1': 'Medic specialist în ortopedie și traumatologie, cu peste 12 ani în medicină, Dr. Dan Buceschi a absolvit Universitatea de Medicină și Farmacie „Grigore T. Popa” din Iași și a finalizat rezidențiatul de ortopedie și traumatologie la Spitalul Clinic de Recuperare Nicolina. De atunci s-a dedicat medicinei regenerative, terapiilor orthobiologice (PRP), infiltrațiilor articulare ghidate ecografic și managementului intervențional al durerii.',
    'about.p2': 'Abordarea lui este simplă: să își facă meseria cât mai bine și să pună pe primul loc respectul față de pacient — empatie, îngrijire, informare clară și atenție la individualitatea, demnitatea și nevoile fiecărei persoane. În prezent coordonează activitatea de medicină regenerativă și practică în mai multe clinici din București, Ploiești și Târgoviște.',
    'about.li1': 'Medicină regenerativă & orthobiologie (PRP)',
    'about.li2': 'Infiltrații articulare ghidate ecografic',
    'about.li3': 'Terapia intervențională a durerii',
    'about.li4': 'Leziuni sportive & traumatologie',
    'about.cred1': 'Doctor-medic, UMF „Grigore T. Popa”, Iași',
    'about.cred2': 'Rezidențiat Ortopedie & Traumatologie, Spitalul de Recuperare Nicolina, Iași',
    'about.cred3': 'Atestat terapie laser (ISLA) & infiltrații intraarticulare',
    'about.cred4': 'Medicină orthobiologică (PRP), Universitatea din Leuven, Belgia',

    'articles.kicker': 'Articole',
    'articles.title': 'Perspective & cercetare',
    'articles.tag1': 'Medicină Regenerativă',
    'articles.tag2': 'Terapia Durerii',
    'articles.tag3': 'Medicină Sportivă',
    'articles.a1Title': 'PRP și orthobiologie: cum își poate vindeca articulațiile corpul tău',
    'articles.a1Text': 'Cum plasma îmbogățită cu trombocite și terapiile regenerative reduc durerea articulară și încetinesc degenerarea.',
    'articles.a2Title': 'Infiltrațiile articulare ghidate ecografic, pe înțelesul tuturor',
    'articles.a2Text': 'De ce injecțiile ghidate imagistic sunt mai precise — și la ce să te aștepți în timpul procedurii.',
    'articles.a3Title': 'Tratarea leziunilor sportive fără a grăbi operația',
    'articles.a3Text': 'Opțiuni moderne, minim invazive, pentru a readuce sportivii în mișcare în siguranță.',
    'articles.read': 'Citește articolul →',

    'colleagues.kicker': 'Unde profesez',
    'colleagues.title': 'Clinici & colaborări',
    'colleagues.role1': 'Consultații & medicină regenerativă',
    'colleagues.role2': 'Colaborare chirurgicală · București',
    'colleagues.role3': 'Institut de Medicină Regenerativă',
    'colleagues.role4': 'Servicii de specialitate · Târgoviște',

    'testimonials.kicker': 'Testimoniale',
    'testimonials.title': 'Ce spun pacienții',
    'testimonials.q1': '„După luni de durere la genunchi, o serie de infiltrații articulare m-au pus din nou în mișcare. Dr. Buceschi mi-a explicat fiecare opțiune și nu m-a grăbit niciodată.”',
    'testimonials.q2': '„Tratamentul PRP pentru umăr a funcționat când nimic altceva nu mai mergea. Calm, precis și cu adevărat liniștitor.”',
    'testimonials.q3': '„Te tratează ca pe un om, nu ca pe un caz. M-am simțit în sfârșit ascultată, iar terapia durerii a făcut o diferență reală.”',
    'testimonials.n1': 'Ioana M.',
    'testimonials.n2': 'Cristian D.',
    'testimonials.n3': 'Gabriela P.',

    'contact.kicker': 'Contact',
    'contact.title': 'Programează o consultație',
    'contact.lead': 'Spune-ne pe scurt ce simptome ai, iar noi te vom contacta pentru a găsi un moment potrivit pentru tine.',
    'contact.address': 'București · Ploiești · Târgoviște, România',
    'contact.name': 'Nume complet',
    'contact.email': 'Email',
    'contact.message': 'Cum te putem ajuta?',
    'contact.submit': 'Trimite cererea',
    'contact.success': 'Mulțumim — cererea ta a fost trimisă.',
    'contact.errName': 'Te rugăm să introduci numele.',
    'contact.errEmail': 'Te rugăm să introduci un email valid.',
    'contact.errMessage': 'Te rugăm să adaugi un scurt mesaj.',

    'footer.copy': '© 2026 Dr. Dan Buceschi. Toate drepturile rezervate.',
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
