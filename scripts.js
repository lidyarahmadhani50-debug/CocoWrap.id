// Ambil semua link navbar
const navItems = document.querymeJsserAll(".nav-item");
const pages = document.querySelectorAll(".page");

// Saat klik menu navbar
navItems.forEach(item => {
  item.addEventListener("click", () => {
    const pageName = item.getAttribute("data-page");

    // Sembunyikan semua halaman
    pages.forEach(p => p.classList.remove("active"));

    // Tampilkan halaman sesuai data-page
    document.getElementById(pageName).classList.add("active");
  });
});

// Form Kontak
const contactForm = document.getElementById('contact-form');
const statusText = document.querySelector('.form-status');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  statusText.textContent = 'Mengirim pesan... 🌿';

  // Simulasi kirim data (pakai timeout biar kelihatan real)
  setTimeout(() => {
    statusText.textContent = 'Pesan berhasil dikirim! Terima kasih 💌';
    contactForm.reset();
  }, 1500);
});

const navLinks = document.querySelectorAll('.nav-link');

function updateScrollLock(target) {
  document.body.classList.remove('lock-scroll');

  // Kalau di Home atau Kontak, kunci scroll
  if (target === '#home' || target === '#contact') {
    document.body.classList.add('lock-scroll');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

// Ketika navigasi diklik
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const target = link.getAttribute('href');
    updateScrollLock(target);
  });
});

// Saat pertama kali buka halaman (biar langsung terkunci di Home)
window.addEventListener('load', () => {
  const current = window.location.hash || '#home';
  updateScrollLock(current);
});
