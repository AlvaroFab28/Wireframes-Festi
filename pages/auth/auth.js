/* auth.js — pages/auth/ */
function switchTab(tab) {
  ['login','register'].forEach(t => {
    document.getElementById(`panel-${t}`).classList.toggle('hidden', t !== tab);
    document.getElementById(`tab-${t}`).classList.toggle('active', t === tab);
    document.getElementById(`tab-${t}`).setAttribute('aria-selected', t === tab);
  });
}
function setupPassToggle(toggleId, inputId) {
  document.getElementById(toggleId)?.addEventListener('click', () => {
    const input = document.getElementById(inputId);
    input.type = input.type === 'password' ? 'text' : 'password';
  });
}
function checkStrength(pass) {
  const el = document.getElementById('pass-strength');
  if (!el) return;
  el.className = 'password-strength';
  if (!pass) return;
  if (pass.length < 6) el.classList.add('weak');
  else if (pass.length < 10 || !/[0-9]/.test(pass)) el.classList.add('medium');
  else el.classList.add('strong');
}
document.addEventListener('DOMContentLoaded', () => {
  setupPassToggle('pass-toggle-login', 'login-pass');
  setupPassToggle('pass-toggle-reg', 'reg-pass');
  document.getElementById('reg-pass')?.addEventListener('input', e => checkStrength(e.target.value));

  document.getElementById('login-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const role  = document.querySelector('input[name="role"]:checked')?.value || 'host';
    AUTH.login({ name: 'Juan Mamani', email, role });
    showToast('Sesión iniciada correctamente ✓', 'success');
    const BASE = document.body.dataset.base || '';
    setTimeout(() => {
      window.location.href = role === 'talent'
        ? BASE + 'pages/talento/dashboard/dashboard-talento.html'
        : BASE + 'pages/anfitrion/dashboard/dashboard-anfitrion.html';
    }, 1200);
  });

  document.getElementById('register-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const name  = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const role  = document.querySelector('input[name="role"]:checked')?.value || 'host';
    AUTH.login({ name, email, role });
    showToast('¡Cuenta creada con éxito! 🎉', 'success');
    const BASE = document.body.dataset.base || '';
    setTimeout(() => {
      window.location.href = role === 'talent'
        ? BASE + 'pages/talento/dashboard/dashboard-talento.html'
        : BASE + 'pages/anfitrion/dashboard/dashboard-anfitrion.html';
    }, 1200);
  });

  document.getElementById('btn-google-login')?.addEventListener('click',    () => showToast('Conectando con Google...', 'info'));
  document.getElementById('btn-google-register')?.addEventListener('click', () => showToast('Conectando con Google...', 'info'));
});
