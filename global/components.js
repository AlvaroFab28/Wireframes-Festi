/**
 * FestiPro · global/components.js
 * ─────────────────────────────────────────────────────────────────────────────
 * BASE_PATH: cada página declara  data-base="ruta/relativa/a/raiz/"  en <body>.
 *   Ejemplos:
 *     index.html            →  data-base=""
 *     pages/auth/login.html →  data-base="../../"
 *     pages/publico/catalogo/catalogo.html → data-base="../../../"
 *
 * Todas las rutas internas se construyen como  BASE + "pages/modulo/archivo.html"
 * ─────────────────────────────────────────────────────────────────────────────
 */

let BASE = '';   // se sobreescribe en DOMContentLoaded

// ── Rutas canónicas ────────────────────────────────────────────────────────────
const ROUTES = {
  home:               () => `${BASE}index.html`,
  login:              () => `${BASE}pages/auth/login.html`,
  catalogo:           () => `${BASE}pages/publico/catalogo/catalogo.html`,
  eventos:            () => `${BASE}pages/publico/eventos/eventos.html`,
  perfilTalento:      () => `${BASE}pages/talento/perfil/perfil-talento.html`,
  dashboardTalento:   () => `${BASE}pages/talento/dashboard/dashboard-talento.html`,
  dashboardAnfitrion: () => `${BASE}pages/anfitrion/dashboard/dashboard-anfitrion.html`,
  admin:              () => `${BASE}pages/admin/admin.html`,
};

// ── HEADER ────────────────────────────────────────────────────────────────────
function renderHeader(activePage = '') {
  return `
  <header class="site-header" id="site-header">
    <div class="header-inner">

      <a href="${ROUTES.home()}" class="header-logo" id="header-logo">
        <div class="logo-icon">🎵</div>
        <span class="logo-text">FestiPro</span>
      </a>

      <nav class="header-nav" aria-label="Menú principal">
        <a href="${ROUTES.catalogo()}" class="nav-link ${activePage === 'catalogo' ? 'active' : ''}" id="nav-catalogo">
          Catálogo de Artistas
        </a>
        <a href="${ROUTES.eventos()}" class="nav-link ${activePage === 'eventos' ? 'active' : ''}" id="nav-eventos">
          Tablón de Eventos
        </a>
      </nav>

      <div class="header-search">
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input type="search" class="search-input" id="global-search"
            placeholder="Busca artistas, eventos..." aria-label="Búsqueda global">
        </div>
      </div>

      <div class="header-actions" id="header-actions"></div>
    </div>
  </header>`;
}

// ── FOOTER ────────────────────────────────────────────────────────────────────
function renderFooter() {
  return `
  <footer class="site-footer" id="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${ROUTES.home()}" class="header-logo">
            <div class="logo-icon">🎵</div>
            <span class="logo-text" style="color:white;-webkit-text-fill-color:white;background:none;">FestiPro</span>
          </a>
          <p>Conectamos talento local boliviano con organizadores de eventos. Digitaliza tu fiesta con un clic.</p>
          <div class="footer-socials">
            <a href="#" class="social-btn" aria-label="Facebook">📘</a>
            <a href="#" class="social-btn" aria-label="Instagram">📷</a>
            <a href="#" class="social-btn" aria-label="TikTok">🎵</a>
            <a href="#" class="social-btn" aria-label="WhatsApp">💬</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Para Artistas</h4>
          <ul>
            <li><a href="${ROUTES.login()}">Registrarse como Talento</a></li>
            <li><a href="${ROUTES.dashboardTalento()}">Mi Dashboard</a></li>
            <li><a href="#">Cómo funciona</a></li>
            <li><a href="#">Consejos de perfil</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Para Anfitriones</h4>
          <ul>
            <li><a href="${ROUTES.catalogo()}">Explorar Artistas</a></li>
            <li><a href="${ROUTES.eventos()}">Publicar Evento</a></li>
            <li><a href="${ROUTES.dashboardAnfitrion()}">Mi Panel</a></li>
            <li><a href="#">Preguntas frecuentes</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Términos de Uso</a></li>
            <li><a href="#">Política de Privacidad</a></li>
            <li><a href="#">Política de Cookies</a></li>
            <li><a href="#">Contacto</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 FestiPro · Sucre, Bolivia · Todos los derechos reservados</p>
        <p>Hecho con ❤️ para el talento local boliviano</p>
      </div>
    </div>
  </footer>`;
}

// ── AUTH STATE ────────────────────────────────────────────────────────────────
const AUTH = {
  isLoggedIn: false,
  user: null,

  login(userData) {
    this.isLoggedIn = true;
    this.user = userData;
    localStorage.setItem('fp_user', JSON.stringify(userData));
    this.updateHeaderActions();
  },

  logout() {
    this.isLoggedIn = false;
    this.user = null;
    localStorage.removeItem('fp_user');
    this.updateHeaderActions();
  },

  init() {
    const saved = localStorage.getItem('fp_user');
    if (saved) { this.isLoggedIn = true; this.user = JSON.parse(saved); }
    this.updateHeaderActions();
  },

  updateHeaderActions() {
    const container = document.getElementById('header-actions');
    if (!container) return;
    if (this.isLoggedIn && this.user) {
      const initials = this.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);
      container.innerHTML = `
        <div class="user-avatar" id="user-avatar-btn" title="${this.user.name}"
          onclick="AUTH.showUserMenu(this)">${initials}</div>`;
    } else {
      container.innerHTML = `
        <a href="${ROUTES.login()}" class="nav-link" id="header-register-link"
          style="font-weight:600;font-size:.88rem;">Registrarse</a>
        <a href="${ROUTES.login()}" class="btn btn-ghost btn-sm" id="header-login-btn">Iniciar sesión</a>`;
    }
  },

  showUserMenu(btn) {
    let menu = document.getElementById('user-dropdown');
    if (menu) { menu.remove(); return; }
    const role = this.user?.role;
    const dashLink = role === 'talent'  ? ROUTES.dashboardTalento()
                   : role === 'host'    ? ROUTES.dashboardAnfitrion()
                   : ROUTES.admin();
    menu = document.createElement('div');
    menu.id = 'user-dropdown';
    menu.style.cssText = `position:fixed;top:72px;right:20px;background:white;border-radius:14px;
      box-shadow:0 8px 40px rgba(0,0,0,.15);padding:8px;min-width:200px;z-index:1001;animation:fadeInUp .2s ease`;
    menu.innerHTML = `
      <div style="padding:12px 16px;border-bottom:1px solid var(--gray-100);margin-bottom:6px;">
        <div style="font-weight:700;font-size:.9rem;">${this.user.name}</div>
        <div style="font-size:.8rem;color:var(--gray-600);">${this.user.email}</div>
      </div>
      <a href="${dashLink}" style="display:flex;align-items:center;gap:10px;padding:10px 16px;border-radius:10px;font-size:.88rem;font-weight:600;transition:all .2s;"
        onmouseover="this.style.background='var(--gray-50)'" onmouseout="this.style.background=''">
        📊 Mi Dashboard
      </a>
      <a href="#" onclick="AUTH.logout();location.reload();"
        style="display:flex;align-items:center;gap:10px;padding:10px 16px;border-radius:10px;font-size:.88rem;font-weight:600;color:var(--coral);transition:all .2s;"
        onmouseover="this.style.background='var(--coral-light)'" onmouseout="this.style.background=''">
        🚪 Cerrar sesión
      </a>`;
    document.body.appendChild(menu);
    setTimeout(() => {
      document.addEventListener('click', function h(e) {
        if (!menu.contains(e.target) && e.target !== btn) { menu.remove(); document.removeEventListener('click', h); }
      });
    }, 100);
  }
};

// ── TOAST ─────────────────────────────────────────────────────────────────────
function showToast(message, type = 'success', duration = 3000) {
  const existing = document.getElementById('fp-toast');
  if (existing) existing.remove();
  const icons  = { success:'✅', error:'❌', info:'ℹ️', warning:'⚠️' };
  const colors = { success:'var(--success)', error:'var(--error)', info:'var(--purple)', warning:'var(--warning)' };
  const toast = document.createElement('div');
  toast.id = 'fp-toast';
  toast.className = 'toast';
  toast.style.borderLeft = `4px solid ${colors[type]}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.animation = 'slideIn .3s ease reverse'; setTimeout(() => toast.remove(), 300); }, duration);
}

// ── FAVORITOS ─────────────────────────────────────────────────────────────────
function toggleFavorite(btn, artistId) {
  const isFav = btn.classList.toggle('active');
  btn.textContent = isFav ? '❤️' : '🤍';
  btn.style.transform = 'scale(1.3)';
  setTimeout(() => btn.style.transform = 'scale(1)', 200);
  showToast(isFav ? 'Artista guardado en favoritos' : 'Eliminado de favoritos', isFav ? 'success' : 'info');
}

// ── INIT ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Leer BASE del body
  BASE = document.body.dataset.base ?? '';

  // Inyectar header
  const hp = document.getElementById('header-placeholder');
  if (hp) hp.outerHTML = renderHeader(document.body.dataset.activePage || '');

  // Inyectar footer
  const fp = document.getElementById('footer-placeholder');
  if (fp) fp.outerHTML = renderFooter();

  // Init auth
  AUTH.init();

  // Búsqueda global
  document.getElementById('global-search')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.value.trim())
      window.location.href = ROUTES.catalogo() + '?q=' + encodeURIComponent(e.target.value.trim());
  });
});
