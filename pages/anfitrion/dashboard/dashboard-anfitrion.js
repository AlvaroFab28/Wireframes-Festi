/* dashboard-anfitrion.js */
function switchHostTab(tab, el) {
  document.querySelectorAll('.dash-tab-panel').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.dash-nav-item').forEach(i => i.classList.remove('active'));
  document.getElementById('htab-' + tab).classList.remove('hidden');
  if (el) el.classList.add('active');
}
function removeSaved(btn) {
  btn.textContent = '🤍';
  showToast('Artista eliminado de favoritos', 'info');
}
function deleteEvent(btn) {
  if (confirm('¿Eliminar este evento?')) { btn.closest('.event-row').remove(); showToast('Evento eliminado', 'info'); }
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[id^="ev-edit"]').forEach(btn => {
    btn.addEventListener('click', () => showToast('Abriendo editor de evento...', 'info'));
  });
});
