/* ============================================================
   privacy.js — language toggle + scroll reveal for Privacy page
   ============================================================ */

const I18N = {
  en: {
    'pp.back': '← Back to site',
    'pp.kicker': 'Legal',
    'pp.title': 'Privacy Policy',
    'pp.updated': 'Last updated: June 2026',

    'pp.s1Title': '1. Data Controller',
    'pp.s1Intro': 'The data controller responsible for the processing of your personal data through this website is:',
    'pp.s1Phone': 'Phone:',

    'pp.s2Title': '2. What Data We Collect',
    'pp.s2Intro': 'We only collect information that is necessary to respond to your consultation request. This includes:',
    'pp.s2Li1': 'Full name — to address you correctly in our response.',
    'pp.s2Li2': 'Email address — to send you a reply.',
    'pp.s2Li3': 'Message content — to understand your enquiry and provide appropriate guidance.',
    'pp.s2Footer': 'We do not collect sensitive health data through the contact form. Please do not include detailed medical information in your message.',

    'pp.s3Title': '3. Legal Basis for Processing',
    'pp.s3Text1': 'Your data is processed on the basis of your explicit consent (Article 6(1)(a) GDPR), given when you submit the contact form.',
    'pp.s3Text2': 'You may withdraw your consent at any time by contacting us at dan_buceschi@yahoo.com. Withdrawal of consent does not affect the lawfulness of processing carried out before withdrawal.',

    'pp.s4Title': '4. How We Use Your Data',
    'pp.s4Intro': 'Your personal data is used exclusively to:',
    'pp.s4Li1': 'Respond to your consultation or appointment request.',
    'pp.s4Li2': 'Schedule and confirm appointments.',
    'pp.s4Li3': 'Communicate any information relevant to your enquiry.',
    'pp.s4Footer': 'We will never use your data for marketing purposes without your separate and explicit consent.',

    'pp.s5Title': '5. Data Sharing',
    'pp.s5Text': 'We do not sell, trade, or transfer your personal data to third parties. Your data may be shared only with our form processing service provider (used solely to deliver your message to us), who is bound by a data processing agreement and GDPR-compliant practices. No data is shared with insurance companies, advertisers, or any other third party.',

    'pp.s6Title': '6. Data Retention',
    'pp.s6Text': 'Contact form submissions are retained for a maximum of 12 months, after which they are permanently deleted. If your enquiry results in an appointment or medical relationship, relevant records are retained in accordance with Romanian medical record-keeping law (minimum 10 years).',

    'pp.s7Title': '7. Cookies & Analytics',
    'pp.s7Text': 'This website does not currently use tracking cookies, advertising cookies, or third-party analytics. The only data stored in your browser is your language preference (buceschi-lang), which is saved locally on your device and never transmitted to our servers.',

    'pp.s8Title': '8. Your Rights (GDPR)',
    'pp.s8Intro': 'Under the General Data Protection Regulation, you have the following rights:',
    'pp.s8Li1': 'Right of access — request a copy of the personal data we hold about you.',
    'pp.s8Li2': 'Right to rectification — ask us to correct inaccurate or incomplete data.',
    'pp.s8Li3': 'Right to erasure ("right to be forgotten") — request deletion of your data.',
    'pp.s8Li4': 'Right to restriction — ask us to limit how we use your data.',
    'pp.s8Li5': 'Right to data portability — receive your data in a structured, machine-readable format.',
    'pp.s8Li6': 'Right to object — object to processing based on legitimate interests.',
    'pp.s8Li7': 'Right to withdraw consent — at any time, without affecting prior lawful processing.',
    'pp.s8Footer': 'To exercise any of these rights, please contact us at dan_buceschi@yahoo.com. We will respond within 30 days.',

    'pp.s9Title': '9. Right to Lodge a Complaint',
    'pp.s9Intro': 'If you believe we have not handled your data correctly, you have the right to lodge a complaint with the Romanian National Supervisory Authority for Personal Data Processing (ANSPDCP):',
    'pp.s9Website': 'Website:',
    'pp.s9Address': 'Address:',

    'pp.s10Title': '10. Security',
    'pp.s10Text': 'We take appropriate technical and organisational measures to protect your personal data against accidental or unlawful destruction, loss, alteration, and unauthorised disclosure or access. All data is transmitted over HTTPS encrypted connections.',

    'pp.s11Title': '11. Changes to This Policy',
    'pp.s11Text': 'We may update this Privacy Policy from time to time. Any changes will be published on this page with an updated date. We encourage you to review this page periodically. Continued use of the website after changes constitutes acceptance of the updated policy.',

    'pp.s12Title': '12. Contact',
    'pp.s12Intro': 'For any questions regarding this Privacy Policy or the processing of your personal data, please contact us:',

    'footer.copy': '© 2026 Dr. Dan Buceschi. All rights reserved.',
    'footer.privacy': 'Privacy Policy'
  },

  ro: {
    'pp.back': '← Înapoi la site',
    'pp.kicker': 'Legal',
    'pp.title': 'Politică de Confidențialitate',
    'pp.updated': 'Ultima actualizare: Iunie 2026',

    'pp.s1Title': '1. Operatorul de Date',
    'pp.s1Intro': 'Operatorul responsabil cu prelucrarea datelor tale cu caracter personal prin intermediul acestui site este:',
    'pp.s1Phone': 'Telefon:',

    'pp.s2Title': '2. Ce Date Colectăm',
    'pp.s2Intro': 'Colectăm exclusiv informațiile necesare pentru a răspunde cererii tale de consultație. Acestea includ:',
    'pp.s2Li1': 'Nume complet — pentru a ne adresa corect în răspunsul nostru.',
    'pp.s2Li2': 'Adresă de email — pentru a-ți trimite un răspuns.',
    'pp.s2Li3': 'Conținutul mesajului — pentru a înțelege solicitarea ta și a oferi îndrumare adecvată.',
    'pp.s2Footer': 'Nu colectăm date de sănătate sensibile prin formularul de contact. Te rugăm să nu incluzi informații medicale detaliate în mesajul tău.',

    'pp.s3Title': '3. Temeiul Legal al Prelucrării',
    'pp.s3Text1': 'Datele tale sunt prelucrate pe baza consimțământului tău explicit (Art. 6 alin. (1) lit. (a) GDPR), acordat la momentul trimiterii formularului de contact.',
    'pp.s3Text2': 'Îți poți retrage consimțământul oricând, contactându-ne la dan_buceschi@yahoo.com. Retragerea consimțământului nu afectează legalitatea prelucrării efectuate anterior.',

    'pp.s4Title': '4. Cum Utilizăm Datele Tale',
    'pp.s4Intro': 'Datele tale cu caracter personal sunt utilizate exclusiv pentru:',
    'pp.s4Li1': 'Răspunderea la cererea ta de consultație sau programare.',
    'pp.s4Li2': 'Programarea și confirmarea întâlnirilor.',
    'pp.s4Li3': 'Comunicarea oricăror informații relevante pentru solicitarea ta.',
    'pp.s4Footer': 'Nu vom utiliza niciodată datele tale în scopuri de marketing fără consimțământul tău separat și explicit.',

    'pp.s5Title': '5. Partajarea Datelor',
    'pp.s5Text': 'Nu vindem, nu schimbăm și nu transferăm datele tale cu caracter personal către terți. Datele tale pot fi partajate exclusiv cu furnizorul nostru de procesare a formularelor (utilizat doar pentru a ne livra mesajul tău), care este obligat printr-un acord de procesare a datelor și practici conforme GDPR. Nicio dată nu este partajată cu companii de asigurări, agenți de publicitate sau orice altă terță parte.',

    'pp.s6Title': '6. Retenția Datelor',
    'pp.s6Text': 'Trimiterile prin formularul de contact sunt păstrate maximum 12 luni, după care sunt șterse definitiv. Dacă solicitarea ta rezultă într-o programare sau relație medicală, înregistrările relevante sunt păstrate conform legislației române privind dosarele medicale (minimum 10 ani).',

    'pp.s7Title': '7. Cookie-uri și Analiză',
    'pp.s7Text': 'Acest site nu utilizează în prezent cookie-uri de urmărire, cookie-uri publicitare sau analize de la terți. Singurul date stocate în browser-ul tău sunt preferința de limbă (buceschi-lang), salvată local pe dispozitivul tău și netransmisă niciodată serverelor noastre.',

    'pp.s8Title': '8. Drepturile Tale (GDPR)',
    'pp.s8Intro': 'În temeiul Regulamentului General privind Protecția Datelor, ai următoarele drepturi:',
    'pp.s8Li1': 'Dreptul de acces — solicită o copie a datelor cu caracter personal pe care le deținem despre tine.',
    'pp.s8Li2': 'Dreptul la rectificare — cere-ne să corectăm datele inexacte sau incomplete.',
    'pp.s8Li3': 'Dreptul la ștergere („dreptul de a fi uitat") — solicită ștergerea datelor tale.',
    'pp.s8Li4': 'Dreptul la restricționarea prelucrării — cere-ne să limităm modul în care utilizăm datele tale.',
    'pp.s8Li5': 'Dreptul la portabilitatea datelor — primește datele tale într-un format structurat, lizibil de mașină.',
    'pp.s8Li6': 'Dreptul la opoziție — opune-te prelucrării bazate pe interese legitime.',
    'pp.s8Li7': 'Dreptul de a retrage consimțământul — oricând, fără a afecta legalitatea prelucrării anterioare.',
    'pp.s8Footer': 'Pentru a exercita oricare dintre aceste drepturi, contactează-ne la dan_buceschi@yahoo.com. Vom răspunde în termen de 30 de zile.',

    'pp.s9Title': '9. Dreptul de a Depune o Plângere',
    'pp.s9Intro': 'Dacă consideri că nu am gestionat corect datele tale, ai dreptul de a depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP):',
    'pp.s9Website': 'Site:',
    'pp.s9Address': 'Adresă:',

    'pp.s10Title': '10. Securitate',
    'pp.s10Text': 'Luăm măsuri tehnice și organizatorice adecvate pentru a proteja datele tale cu caracter personal împotriva distrugerii accidentale sau ilegale, pierderii, modificării și accesului sau divulgării neautorizate. Toate datele sunt transmise prin conexiuni criptate HTTPS.',

    'pp.s11Title': '11. Modificări ale Acestei Politici',
    'pp.s11Text': 'Putem actualiza această Politică de Confidențialitate periodic. Orice modificări vor fi publicate pe această pagină cu o dată actualizată. Te încurajăm să consulți periodic această pagină. Utilizarea continuă a site-ului după modificări constituie acceptarea politicii actualizate.',

    'pp.s12Title': '12. Contact',
    'pp.s12Intro': 'Pentru orice întrebări privind această Politică de Confidențialitate sau prelucrarea datelor tale cu caracter personal, contactează-ne:',

    'footer.copy': '© 2026 Dr. Dan Buceschi. Toate drepturile rezervate.',
    'footer.privacy': 'Politică de Confidențialitate'
  }
};

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = dict[key];
    if (val !== undefined) el.textContent = val;
  });
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  try { localStorage.setItem('buceschi-lang', lang); } catch (e) { /* ignore */ }
}

function initLanguage() {
  let saved = 'en';
  try { saved = localStorage.getItem('buceschi-lang') || 'en'; } catch (e) { /* ignore */ }
  applyLanguage(saved);
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });
}

function initReveal() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in-view'));
    return;
  }
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); obs.unobserve(entry.target); }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
  );
  items.forEach((el) => io.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initReveal();
});
