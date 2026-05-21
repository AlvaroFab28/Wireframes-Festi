/* catalogo.js */
function setPricePreset(val) {
  const range = document.getElementById('price-range-max');
  if (range) { range.value = val; document.getElementById('price-max-label').textContent = val + ' Bs'; }
  document.querySelectorAll('.price-preset').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
}
function toggleMobileFilters() {
  document.getElementById('catalog-sidebar').classList.toggle('open');
}
document.addEventListener('DOMContentLoaded', () => {
  const range = document.getElementById('price-range-max');
  range?.addEventListener('input', () => {
    document.getElementById('price-max-label').textContent = range.value + ' Bs';
  });
  document.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.page-btn').forEach(b => { b.classList.remove('active'); b.removeAttribute('aria-current'); });
      if (!btn.id.includes('prev') && !btn.id.includes('next')) { btn.classList.add('active'); btn.setAttribute('aria-current','page'); }
    });
  });
  document.getElementById('view-grid')?.addEventListener('click', () => {
    document.getElementById('view-grid').classList.add('active');
    document.getElementById('view-list').classList.remove('active');
    document.getElementById('talent-grid').style.gridTemplateColumns = '';
  });
  document.getElementById('view-list')?.addEventListener('click', () => {
    document.getElementById('view-list').classList.add('active');
    document.getElementById('view-grid').classList.remove('active');
    document.getElementById('talent-grid').style.gridTemplateColumns = '1fr';
  });
});
