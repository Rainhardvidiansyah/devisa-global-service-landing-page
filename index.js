// ===== 1. HAMBURGER MENU (mobile) =====
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

hamburgerBtn.addEventListener('click', () => {
  const isHidden = navMenu.classList.contains('hidden');
  navMenu.classList.toggle('hidden');
  hamburgerBtn.setAttribute('aria-expanded', isHidden);
});

// ===== 2. LANGUAGE TOGGLE (EN / ID) =====
const htmlRoot = document.getElementById('htmlRoot');
const langToggle = document.getElementById('langToggle');
const langToggleMobile = document.getElementById('langToggleMobile');

// Ambil semua elemen yang punya versi teks EN dan ID
const translatableElements = document.querySelectorAll('[data-en][data-id]');

function applyLanguage(lang) {
  translatableElements.forEach(el => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });

  htmlRoot.setAttribute('lang', lang);
  langToggle.textContent = lang === 'en' ? 'ID' : 'EN';
  
  // langToggleMobile.textContent = lang === 'en'
  //   ? 'Switch to Bahasa Indonesia'
  //   : 'Switch to English';

  document.getElementById('langToggleMobileText').textContent = lang === 'en'
  ? 'Switch to Bahasa Indonesia'
  : 'Switch to English';

  localStorage.setItem('preferredLang', lang);
}

function toggleLanguage() {
  const currentLang = htmlRoot.getAttribute('lang');
  const nextLang = currentLang === 'en' ? 'id' : 'en';
  applyLanguage(nextLang);
}

langToggle.addEventListener('click', toggleLanguage);
langToggleMobile.addEventListener('click', toggleLanguage);

// ===== 3. LOAD BAHASA TERAKHIR SAAT HALAMAN DIBUKA =====
const savedLang = localStorage.getItem('preferredLang') || 'en';
applyLanguage(savedLang);


//===== untuk service
// ===== 4. DATA LAYANAN (untuk modal) =====
const services = [
  {
    title: { en: "Work Permit & Stay Permit for Foreign Nationals", id: "Izin Kerja & Izin Tinggal untuk Warga Negara Asing" },
    desc: { en: "We assist foreign nationals and Indonesia-based companies in obtaining work permits and stay permits for expatriate employees who will legally work in Indonesia.",
            id: "Kami membantu warga negara asing dan perusahaan di Indonesia dalam pengurusan izin kerja dan izin tinggal bagi karyawan ekspatriat." },
    requirements: {
      en: ["Passport Copy", "Company Documents", "Employment Contract", "Colored Photo"],
      id: ["Salinan Paspor", "Dokumen Perusahaan", "Kontrak Kerja", "Pas Foto Berwarna"]
    }
  },
  {
    title: { en: "Indonesian Immigration Services", id: "Layanan Imigrasi Indonesia" },
    desc: { en: "Comprehensive immigration services: visa applications, stay permits, extensions, exit permits, and document legalization.",
            id: "Layanan imigrasi lengkap: aplikasi visa, izin tinggal, perpanjangan, exit permit, dan legalisasi dokumen." },
    requirements: {
      en: ["Valid Passport", "Supporting Documents", "Application Form"],
      id: ["Paspor Berlaku", "Dokumen Pendukung", "Formulir Permohonan"]
    }
  },
  {
    title: { en: "Worldwide Visa Services", id: "Layanan Visa Dunia" },
    desc: { en: "Visa application assistance for destinations worldwide — tourist, business, work, student, and family visas.",
            id: "Bantuan pengajuan visa ke berbagai negara tujuan — wisata, bisnis, kerja, pelajar, dan keluarga." },
    requirements: {
      en: ["Passport", "Bank Statement", "Return Ticket"],
      id: ["Paspor", "Rekening Koran", "Tiket Pulang"]
    }
  }
];

// ===== 5. MODAL FUNCTIONS =====
const serviceModal = document.getElementById('serviceModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalRequirements = document.getElementById('modalRequirements');

function getCurrentLang() {
  return htmlRoot.getAttribute('lang');
}

function openServiceModal(index) {
  const lang = getCurrentLang();
  const service = services[index];

  modalTitle.textContent = service.title[lang];
  modalDesc.textContent = service.desc[lang];
  modalRequirements.innerHTML = service.requirements[lang]
    .map(item => `<li>${item}</li>`)
    .join('');

  serviceModal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeServiceModal() {
  serviceModal.classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
}