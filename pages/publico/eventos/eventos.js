/* eventos.js */
function filterEvents(status, btn) {
  document.querySelectorAll('.events-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.event-listing-card').forEach(card => {
    if (status === 'all' || card.dataset.status === status) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
  const visible = [...document.querySelectorAll('.event-listing-card')].filter(c => c.style.display !== 'none').length;
  document.getElementById('events-count').textContent = visible + ' eventos activos';
}
function saveEvent(btn) {
  btn.textContent = btn.textContent.includes('Guardar') ? '✅ Guardado' : '🔖 Guardar';
  showToast('Evento guardado en tu lista', 'success');
}
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('events-search')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') showToast('Buscando: ' + e.target.value, 'info');
  });
  document.getElementById('events-search-btn')?.addEventListener('click', () => {
    const val = document.getElementById('events-search')?.value;
    if (val) showToast('Buscando: ' + val, 'info');
  });
});
