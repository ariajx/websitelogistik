const menuToggle = document.querySelector('.menu-toggle');
const desktopNav = document.querySelector('.desktop-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = desktopNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});

desktopNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    desktopNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

const trackingForm = document.querySelector('#tracking-form');
const trackingNumber = document.querySelector('#tracking-number');
const trackingResult = document.querySelector('#tracking-result');

trackingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = trackingNumber.value.trim();
  if (!value) {
    trackingResult.textContent = 'Masukkan nomor resi terlebih dahulu.';
    trackingNumber.focus();
    return;
  }
  trackingResult.textContent = `Resi ${value.toUpperCase()} ditemukan — sedang dalam perjalanan ke tujuan.`;
});
