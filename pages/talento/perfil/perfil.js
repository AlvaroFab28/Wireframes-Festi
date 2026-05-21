/* perfil.js */
function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// Sticky nav active state on scroll
document.addEventListener('DOMContentLoaded', () => {
  const sections = ['about','gallery','services','reviews'];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.pnav-link').forEach(l => l.classList.remove('active'));
        const link = document.getElementById('pnav-' + entry.target.id);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
});
