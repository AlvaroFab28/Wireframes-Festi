# ARQUITECTURA.md — FestiPro Frontend

> Documento de referencia para desarrolladores, agentes de IA u otros colaboradores. Explica la estructura de carpetas, el sistema de navegación, los estilos y las convenciones clave.

---

## 1. Estructura de carpetas

```
Diseño UX UI FestiPro/
│
├── index.html                          ← Landing Page (punto de entrada)
├── landing.css                         ← Estilos exclusivos de la landing
├── landing.js                          ← JS exclusivo de la landing (carruseles)
├── ARQUITECTURA.md                     ← Este documento
│
├── global/                             ← ARCHIVOS COMPARTIDOS (no modificar por módulo)
│   ├── styles.css                      ← Design system: tokens CSS, reset, componentes base
│   ├── components.js                   ← Header + Footer + Auth + Toast + Favoritos + ROUTES
│   └── dashboard.css                   ← Layout de dashboard. Usado por talento y anfitrión
│
└── pages/                              ← MÓDULOS — cada subcarpeta es autónoma
    │
    ├── auth/                           ← Módulo de Autenticación
    │   ├── login.html                  ← Login + Registro + Selector de rol
    │   ├── auth.css                    ← Estilos: split layout, role-selector, form
    │   └── auth.js                     ← Lógica: tabs, validación, redirección por rol
    │
    ├── publico/                        ← Módulo Público (no requiere sesión)
    │   ├── catalogo/
    │   │   ├── catalogo.html           ← Marketplace con filtros y grid de artistas
    │   │   ├── catalogo.css            ← Estilos: sidebar, talent-grid, pagination
    │   │   └── catalogo.js             ← Lógica: filtros, precio slider, vista grid/lista
    │   └── eventos/
    │       ├── eventos.html            ← Tablón de anuncios de eventos
    │       ├── eventos.css             ← Estilos: event-listing-card, search bar, sidebar
    │       └── eventos.js              ← Lógica: filtros por estado, guardar evento
    │
    ├── talento/                        ← Módulo del Artista
    │   ├── perfil/
    │   │   ├── perfil-talento.html     ← Perfil público: banner, galería, servicios, reseñas
    │   │   ├── perfil.css              ← Estilos: profile-hero, gallery-grid, lightbox
    │   │   └── perfil.js               ← Lógica: lightbox, scroll-spy sticky nav
    │   └── dashboard/
    │       ├── dashboard-talento.html  ← Oficina privada: toggle disponibilidad, métricas, CRUD perfil
    │       └── dashboard-talento.js    ← Lógica: toggleAvailability, switchDashTab, gallery
    │
    ├── anfitrion/                      ← Módulo del Organizador
    │   └── dashboard/
    │       ├── dashboard-anfitrion.html ← Panel: eventos propios, artistas guardados
    │       ├── dashboard-anfitrion.css  ← Estilos extra: badge-coral
    │       └── dashboard-anfitrion.js  ← Lógica: switchHostTab, removeSaved, deleteEvent
    │
    └── admin/                          ← Módulo de Administración
        ├── admin.html                  ← Tabla de usuarios + categorías + reportes
        ├── admin.css                   ← Estilos: admin-table, btn-suspend, cat-row
        └── admin.js                    ← Lógica: suspendUser, filterUsers, nueva categoría
```

---

## 2. Sistema de navegación (MPA con rutas relativas)

Este es un **MPA (Multi-Page Application)** en HTML/CSS/JS puro, sin framework ni bundler.

### 2.1 El problema de las rutas

Cuando un archivo HTML está anidado en subdirectorios, la profundidad cambia las rutas relativas:

| Archivo | Ruta para llegar a `global/` |
|---------|------------------------------|
| `index.html` (raíz) | `global/` |
| `pages/auth/login.html` | `../../global/` |
| `pages/publico/catalogo/catalogo.html` | `../../../global/` |
| `pages/admin/admin.html` | `../../global/` |

### 2.2 Solución: atributo `data-base` en `<body>`

Cada página declara su profundidad respecto a la raíz en el atributo `data-base`:

```html
<!-- index.html (raíz, depth 0) -->
<body data-base="">

<!-- pages/auth/login.html (depth 2) -->
<body data-base="../../">

<!-- pages/publico/catalogo/catalogo.html (depth 3) -->
<body data-base="../../../">
```

`global/components.js` lo lee en `DOMContentLoaded`:

```js
BASE = document.body.dataset.base ?? '';
```

Y lo usa en el objeto `ROUTES`:

```js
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
```

Así el **header y footer generados dinámicamente** siempre tienen los links correctos independientemente de la página en la que estés.

### 2.3 Tabla de profundidades (data-base)

| Página | data-base |
|--------|-----------|
| `index.html` | `""` |
| `pages/auth/login.html` | `"../../"` |
| `pages/publico/catalogo/catalogo.html` | `"../../../"` |
| `pages/publico/eventos/eventos.html` | `"../../../"` |
| `pages/talento/perfil/perfil-talento.html` | `"../../../"` |
| `pages/talento/dashboard/dashboard-talento.html` | `"../../../"` |
| `pages/anfitrion/dashboard/dashboard-anfitrion.html` | `"../../../"` |
| `pages/admin/admin.html` | `"../../"` |

### 2.4 Mapa de flujo de navegación

```
index.html
 ├──→ pages/auth/login.html              (CTA "Soy Artista", header login)
 ├──→ pages/publico/catalogo/catalogo.html (CTA "Explorar Artistas", nav)
 └──→ pages/publico/eventos/eventos.html  (nav "Tablón de Eventos")

pages/auth/login.html  (post-login)
 ├──→ pages/talento/dashboard/           (rol: talent)
 └──→ pages/anfitrion/dashboard/         (rol: host)

pages/publico/catalogo/catalogo.html
 └──→ pages/talento/perfil/perfil-talento.html  ("Ver perfil")

pages/talento/perfil/perfil-talento.html
 └──→ wa.me/591XXXXXXX                   (CTA WhatsApp — externo)

pages/talento/dashboard/dashboard-talento.html
 └──→ pages/talento/perfil/perfil-talento.html  ("Vista Previa Pública")

pages/anfitrion/dashboard/dashboard-anfitrion.html
 └──→ pages/publico/eventos/eventos.html  ("+ Nuevo Evento")
```

---

## 3. Estilos — Design System

### 3.1 Jerarquía de carga de CSS

```html
<!-- SIEMPRE primero: Design System base -->
<link rel="stylesheet" href="[BASE]global/styles.css">

<!-- Solo en dashboards: layout compartido -->
<link rel="stylesheet" href="[BASE]global/dashboard.css">

<!-- Al final: CSS exclusivo del módulo -->
<link rel="stylesheet" href="modulo.css">
```

### 3.2 Paleta 60 / 30 / 10

| % | Variable CSS | Hex | Uso |
|---|-------------|-----|-----|
| **60%** | `--white`, `--gray-50` | `#FFF`, `#F8F9FA` | Fondos de página, tarjetas, espacios en blanco |
| **30%** | `--purple` | `#6C5CE7` | Nav activa, íconos, bordes activos, badges |
| **10%** | `--coral` | `#FF7675` | **Únicamente** botones CTA críticos |

> ⚠️ **Regla estricta**: El coral `#FF7675` **solo** se usa en botones de acción primaria (`btn-primary`). Nunca en textos, fondos decorativos ni bordes.

### 3.3 Tokens CSS principales (`global/styles.css`)

```css
/* Colores */
--purple: #6C5CE7;       --purple-light: #8B7FF0;    --purple-subtle: #F0EEFF;
--coral: #FF7675;        --coral-hover: #FF5E5B;      --coral-light: #FFF0F0;
--success: #00B894;      --gray-50: #F8F9FA;

/* Radios */
--r-sm: 8px;   --r-md: 14px;   --r-lg: 20px;   --r-full: 9999px;

/* Sombras */
--shadow-sm: 0 2px 8px rgba(0,0,0,.08);
--shadow-md: 0 4px 20px rgba(0,0,0,.10);
--shadow-purple: 0 4px 20px rgba(108,92,231,.25);
--shadow-coral: 0 4px 20px rgba(255,118,117,.30);

/* Transiciones */
--transition: all .2s cubic-bezier(.4,0,.2,1);
```

---

## 4. Componentes globales — `global/components.js`

### 4.1 API disponible globalmente

| Función / Objeto | Descripción |
|-----------------|-------------|
| `BASE` | String con la ruta relativa a la raíz (leído de `data-base`) |
| `ROUTES.home()` | Devuelve ruta a `index.html` |
| `ROUTES.catalogo()` | Devuelve ruta a `catalogo.html` |
| `renderHeader(activePage)` | Genera HTML del header. `activePage`: `'catalogo'` o `'eventos'` |
| `renderFooter()` | Genera HTML del footer |
| `AUTH.login(userData)` | Inicia sesión. `userData: { name, email, role }` |
| `AUTH.logout()` | Cierra sesión |
| `AUTH.init()` | Restaura sesión desde `localStorage` |
| `showToast(msg, type)` | Toast flotante. `type`: `success`, `error`, `info`, `warning` |
| `toggleFavorite(btn, id)` | Alterna corazón ❤️/🤍 con animación y toast |

### 4.2 Inyección de header y footer

Los HTML deben incluir estos placeholders:

```html
<body data-base="../../" data-active-page="catalogo">

  <div id="header-placeholder"></div>

  <main>...</main>

  <div id="footer-placeholder"></div>

  <script src="../../global/components.js"></script>
</body>
```

`components.js` reemplaza automáticamente ambos divs en `DOMContentLoaded`.

---

## 5. Convenciones de IDs

Todos los elementos interactivos tienen IDs únicos y descriptivos:

```
hero-cta-explore        → Botón "Explorar Artistas" en hero
profile-wa-main         → Botón WhatsApp principal del perfil
ev-cta-1                → Botón contactar del evento #1
catalog-card-1          → Tarjeta de artista #1 en catálogo
login-form              → Formulario de login
btn-login-submit        → Botón de submit del login
nav-catalogo            → Link de navegación a catálogo
tab-login               → Tab de login en auth
dnav-overview           → Ítem de nav "Resumen" del dashboard talento
htab-events             → Panel de eventos del dashboard anfitrión
atab-categories         → Panel de categorías del admin
admin-user-search       → Input de búsqueda de usuarios en admin
```

---

## 6. Cómo trabajar en un módulo específico

### Ejemplo: modificar `pages/publico/catalogo/`

**Archivos propios** (los que puedes editar libremente):
- `catalogo.html` — Estructura visual
- `catalogo.css` — Estilos exclusivos
- `catalogo.js` — Lógica exclusiva

**Dependencias globales** (leer pero no modificar sin coordinación):
- `../../../global/styles.css`
- `../../../global/components.js`

**Para previsualizar localmente**:
```bash
# Desde la carpeta raíz del proyecto
python -m http.server 8765
# Navegar a: http://localhost:8765/pages/publico/catalogo/catalogo.html
```

---

## 7. Integración futura con API REST (Laravel)

> Informativo — no implementado aún en este frontend.

El flujo previsto cuando se conecte el backend:

```
Vista (HTML) → módulo.js → api-client.js → fetch(VITE_API_URL + endpoint, { token }) → Laravel API
```

| Módulo | Endpoints previstos |
|--------|-------------------|
| `auth` | `POST /api/auth/login`, `POST /api/auth/register` |
| `publico/catalogo` | `GET /api/talents?category=&price_max=&location=` |
| `publico/eventos` | `GET /api/events`, `POST /api/events` |
| `talento/perfil` | `GET /api/talents/{id}` |
| `talento/dashboard` | `PUT /api/talents/{id}`, `PATCH /api/talents/{id}/availability` |
| `anfitrion/dashboard` | `GET /api/hosts/{id}/events`, `DELETE /api/events/{id}` |
| `admin` | `GET /api/admin/users`, `PATCH /api/admin/users/{id}/suspend` |

---

*FestiPro Frontend v1.0 · Sucre, Bolivia · Mayo 2026*
