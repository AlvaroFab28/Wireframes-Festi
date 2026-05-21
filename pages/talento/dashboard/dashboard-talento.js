/* dashboard-talento.js */
function toggleAvailability(checkbox) {
  const banner = document.getElementById('avail-banner');
  const icon = document.getElementById('avail-icon');
  const title = document.getElementById('avail-title');
  const sub = document.getElementById('avail-subtitle');
  if (checkbox.checked) {
    banner.classList.remove('unavailable');
    icon.textContent = '🟢';
    title.textContent = 'Estás Disponible';
    sub.textContent = 'Los anfitriones pueden ver tu perfil y contactarte.';
    showToast('Estado actualizado: Disponible ✓', 'success');
  } else {
    banner.classList.add('unavailable');
    icon.textContent = '⚫';
    title.textContent = 'No Disponible';
    sub.textContent = 'Tu perfil está oculto para nuevas contrataciones.';
    showToast('Estado actualizado: No disponible', 'info');
  }
}
function switchDashTab(tab, el) {
  document.querySelectorAll('.dash-tab-panel').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.dash-nav-item').forEach(i => i.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.remove('hidden');
  el.classList.add('active');
}
function deleteGalleryItem(btn) {
  btn.closest('.gm-item').remove();
  showToast('Foto eliminada', 'info');
}
function previewUpload(input) {
  if (input.files && input.files[0]) {
    showToast('Foto seleccionada: ' + input.files[0].name, 'success');
  }
}
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('profile-edit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Perfil actualizado correctamente ✓', 'success');
  });
});
