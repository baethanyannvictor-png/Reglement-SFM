// Apparition des cartes au scroll
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 90}ms`;
  io.observe(el);
});

// Surbrillance du lien actif dans le sommaire
const links = document.querySelectorAll('#nav a');
const sections = [...links].map((a) => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });
sections.forEach((s) => s && spy.observe(s));

// Bouton retour en haut
const totop = document.getElementById('totop');
window.addEventListener('scroll', () => {
  totop.classList.toggle('show', window.scrollY > 600);
}, { passive: true });
totop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Date de mise à jour (à remplacer par une date fixe si tu préfères)
const y = document.getElementById('year');
if (y) y.textContent = new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
