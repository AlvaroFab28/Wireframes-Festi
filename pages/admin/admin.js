/* admin.js */
function switchAdminTab(tab, el) {
  document.querySelectorAll('.dash-tab-panel').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.dash-nav-item').forEach(i => i.classList.remove('active'));
  document.getElementById('atab-' + tab).classList.remove('hidden');
  if (el) el.classList.add('active');
}
function filterUsers(role, btn) {
  document.querySelectorAll('.admin-filter-row .events-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#users-tbody tr').forEach(row => {
    if (role === 'all' || row.dataset.role === role || row.dataset.status === role) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}
function suspendUser(btn, rowId) {
  if (!confirm('¿Suspender a este usuario? Se le impedirá el acceso.')) return;
  const row = document.getElementById(rowId);
  row.style.opacity = '.6';
  row.dataset.status = 'suspended';
  const statusCell = row.querySelector('.badge-available');
  if (statusCell) { statusCell.className = 'badge badge-closed'; statusCell.textContent = '⛔ Suspendido'; }
  btn.className = 'btn-reactivate';
  btn.textContent = '✅ Reactivar';
  btn.onclick = function() { reactivateUser(btn, rowId); };
  showToast('Usuario suspendido correctamente', 'info');
}
function reactivateUser(btn, rowId) {
  const row = document.getElementById(rowId);
  row.style.opacity = '1';
  row.dataset.status = 'active';
  const statusCell = row.querySelector('.badge-closed');
  if (statusCell) { statusCell.className = 'badge badge-available'; statusCell.textContent = '● Activo'; }
  btn.className = 'btn-suspend';
  btn.textContent = '🚫 Suspender';
  btn.onclick = function() { suspendUser(btn, rowId); };
  showToast('Usuario reactivado correctamente ✓', 'success');
}
function toggleCategory(checkbox) {
  const row = checkbox.closest('.cat-row');
  const name = row.querySelector('.cat-row-name').textContent;
  const state = checkbox.checked ? 'Activa' : 'Inactiva';
  row.style.opacity = checkbox.checked ? '1' : '.5';
  showToast(`Categoría "${name}" → ${state}`, checkbox.checked ? 'success' : 'info');
}
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('new-category-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cat-name').value.trim();
    const icon = document.getElementById('cat-icon').value.trim() || '🏷️';
    if (!name) return showToast('Ingresa un nombre para la categoría', 'error');
    const list = document.getElementById('cats-list');
    const id = 'catrow-new-' + Date.now();
    const div = document.createElement('div');
    div.className = 'cat-row';
    div.id = id;
    div.innerHTML = `<div class="cat-row-left"><span class="cat-row-icon">${icon}</span><div><div class="cat-row-name">${name}</div><div class="cat-row-count">0 artistas</div></div></div><label class="toggle"><input type="checkbox" checked onchange="toggleCategory(this)"><span class="toggle-slider"></span></label>`;
    list.appendChild(div);
    e.target.reset();
    showToast(`Categoría "${name}" creada ✓`, 'success');
  });
  document.getElementById('admin-user-search')?.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('#users-tbody tr').forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });
});
