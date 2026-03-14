const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle?.addEventListener('click', () => {
  mainNav.classList.toggle('is-open');
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => mainNav.classList.remove('is-open'));
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// El Challao, Las Heras, Mendoza
const map = L.map('map').setView([-32.8566, -68.8872], 14);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

L.marker([-32.8566, -68.8872])
  .addTo(map)
  .bindPopup('<strong>DIEZ ECU</strong><br>El Challao · Las Heras, Mendoza')
  .openPopup();
