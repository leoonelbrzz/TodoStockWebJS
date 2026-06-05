/* Layout compartido — Tienda mayorista */
const SiteLayout = {
  active: document.getElementById('site-header')?.dataset.active || '',

  navGroups: [
    {
      label: 'Tienda',
      id: 'tienda',
      items: [
        { href: 'index.html#catalogo', label: 'Catálogo completo', id: 'inicio' },
        { href: 'index.html#promociones', label: 'Promociones', id: 'promos' },
        { href: 'precios.html', label: 'Precios y pagos', id: 'precios' }
      ]
    },
    {
      label: 'Empresa',
      id: 'empresa-g',
      items: [
        { href: 'empresa.html', label: 'Sobre nosotros', id: 'empresa' },
        { href: 'servicios.html', label: 'Servicios logísticos', id: 'servicios' },
        { href: 'certificaciones.html', label: 'Certificaciones', id: 'certificaciones' }
      ]
    },
    {
      label: 'Ayuda',
      id: 'recursos',
      items: [
        { href: 'ayuda.html', label: 'Preguntas frecuentes', id: 'ayuda' },
        { href: 'opiniones.html', label: 'Opiniones de clientes', id: 'opiniones' },
        { href: 'contacto.html', label: 'Contacto comercial', id: 'contacto' }
      ]
    }
  ],

  sessionButtons() {
    const loggedIn = typeof Auth !== 'undefined' && Auth.isAuthenticated();
    if (loggedIn) {
      return this.logoutBtn();
    }
    return `<a href="login.html" class="pro-btn-login pro-btn-outline pro-btn-sm">Ingresar</a>`;
  },

  mobileSessionBtn() {
    const loggedIn = typeof Auth !== 'undefined' && Auth.isAuthenticated();
    if (loggedIn) {
      return `<button type="button" class="pro-mobile-logout" id="btnLogoutMobile">Cerrar sesión</button>`;
    }
    return `<a href="login.html" class="pro-mobile-login">Iniciar sesión</a>`;
  },

  logoutBtn() {
    return `<button type="button" class="pro-icon-btn pro-btn-logout" id="btnLogout" title="Cerrar sesión" aria-label="Cerrar sesión">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
    </button>`;
  },

  renderDropdowns() {
    return this.navGroups.map(g => {
      const hasActive = g.items.some(i => i.id === this.active);
      return `
        <div class="pro-nav-dropdown${hasActive ? ' activo' : ''}" data-dropdown>
          <button type="button" class="pro-nav-trigger" aria-expanded="false">
            ${g.label}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="pro-nav-menu">
            ${g.items.map(i => `<a href="${i.href}" class="${i.id === this.active ? 'activo' : ''}">${i.label}</a>`).join('')}
          </div>
        </div>`;
    }).join('');
  },

  renderMobileNav() {
    return this.navGroups.map(g => `
      <div class="pro-mobile-group" data-mobile-group>
        <button type="button" class="pro-mobile-group-btn" aria-expanded="false">
          <span>${g.label}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="pro-mobile-group-panel">
          <div class="pro-mobile-group-links">
            ${g.items.map(i => `<a href="${i.href}">${i.label}</a>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
  },

  topbar() {
    return `
    <div class="pro-topbar">
      <div class="container pro-topbar-inner">
        <span class="pro-topbar-pulse"></span>
        <span>🏭 Distribuidora mayorista · Envío gratis desde $150.000 · Factura A</span>
        <span class="pro-topbar-sep">|</span>
        <a href="tel:01144445555">011-4444-5555</a>
      </div>
    </div>`;
  },

  header(variant) {
    const shopTools = variant === 'shop' ? `
      <div class="pro-shop-tools" id="proShopTools">
        <button class="pro-icon-btn" id="btnAbrirFavoritos" aria-label="Favoritos">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <span class="pro-badge" id="badgeFavoritos">0</span>
        </button>
        <button class="pro-icon-btn" id="btnAbrirComparador" aria-label="Comparar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 3h5v5M4 20 21 3"/></svg>
          <span class="pro-badge" id="badgeComparador">0</span>
        </button>
        <button class="pro-icon-btn" id="btnAbrirCuenta" aria-label="Cuenta">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </button>
        <button id="btnAbrirCarrito" class="pro-btn-cart">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span>Carrito</span>
          <span class="pro-badge pro-badge--cart" id="badgeCarrito">0</span>
        </button>
        ${this.sessionButtons()}
      </div>` : `
      <div class="pro-shop-tools">
        <a href="index.html#catalogo" class="pro-btn-primary pro-btn-sm">Ver catálogo</a>
        ${this.sessionButtons()}
      </div>`;

    return `
    <header class="pro-header" id="proHeader">
      <div class="container pro-header-inner">
        <a href="index.html" class="pro-logo">
          <span class="pro-logo-mark">TS</span>
          <div>
            <span class="pro-logo-text">TodoStock<span class="pro-logo-accent">PRO</span></span>
            <small class="pro-logo-sub">Distribuidora Mayorista</small>
          </div>
        </a>
        <nav class="pro-nav" id="proNav">${this.renderDropdowns()}</nav>
        ${shopTools}
        <button class="pro-menu-toggle" id="proMenuToggle" aria-label="Menú" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div class="pro-mobile-nav" id="proMobileNav" aria-hidden="true">
        <div class="pro-mobile-nav-backdrop" id="proMobileBackdrop"></div>
        <div class="pro-mobile-nav-panel">
          <div class="pro-mobile-nav-inner">
            ${this.renderMobileNav()}
            ${this.mobileSessionBtn()}
          </div>
        </div>
      </div>
    </header>`;
  },

  promo() {
    return `
    <div class="pro-promo-ticker">
      <div class="pro-promo-track">
        <span>Mayorista · <strong>LIMPIEZA20</strong> 20% off en limpieza</span>
        <span>Mayorista · <strong>PAPELERIA15</strong> 15% off papelería</span>
        <span><strong>ENVIOGRATIS</strong> desde $150.000</span>
        <span>Transferencia <strong>-5%</strong> adicional</span>
        <span>Mayorista · <strong>LIMPIEZA20</strong> 20% off</span>
      </div>
    </div>`;
  },

  footer() {
    return `
    <footer class="pro-footer">
      <div class="container">
        <div class="pro-footer-grid">
          <div class="pro-footer-brand">
            <div class="pro-logo">
              <span class="pro-logo-mark">TS</span>
              <span class="pro-logo-text" style="color:#fff">TodoStock<span class="pro-logo-accent">PRO</span></span>
            </div>
            <p style="margin-top:12px;color:#94a3b8">Distribuidora mayorista de artículos de limpieza, papelería y equipamiento. +20 años abasteciendo comercios en Argentina.</p>
          </div>
          <div>
            <h4>Tienda mayorista</h4>
            <ul style="list-style:none">
              <li><a href="index.html">Catálogo</a></li>
              <li><a href="precios.html">Precios y pagos</a></li>
              <li><a href="login.html">Acceso clientes</a></li>
              <li><a href="login-dueno.html">Acceso dueño</a></li>
            </ul>
          </div>
          <div>
            <h4>Empresa</h4>
            <ul style="list-style:none">
              <li><a href="empresa.html">Nosotros</a></li>
              <li><a href="servicios.html">Servicios</a></li>
              <li><a href="contacto.html">Contacto</a></li>
            </ul>
          </div>
          <div>
            <h4>Ayuda</h4>
            <ul style="list-style:none">
              <li><a href="ayuda.html">FAQ</a></li>
              <li><a href="opiniones.html">Opiniones</a></li>
              <li><a href="blog.html">Blog</a></li>
            </ul>
          </div>
        </div>
        <div class="pro-footer-bottom">
          <p>&copy; 2026 TodoStock S.A. — Distribuidora Mayorista</p>
          <p>Av. Siempre Viva 742 · Buenos Aires</p>
        </div>
      </div>
    </footer>`;
  },

  init() {
    const topbar = document.getElementById('site-topbar');
    const header = document.getElementById('site-header');
    const promo = document.getElementById('site-promo');
    const footer = document.getElementById('site-footer');
    if (topbar) topbar.innerHTML = this.topbar();
    if (header) {
      header.innerHTML = this.header(header.dataset.variant || 'default');
      const mobileNav = document.getElementById('proMobileNav');
      if (mobileNav && mobileNav.parentElement?.closest('header')) {
        document.body.appendChild(mobileNav);
      }
    }
    if (promo) promo.innerHTML = this.promo();
    if (footer) footer.innerHTML = this.footer();
    if (typeof Auth !== 'undefined') Auth.bindLogoutControls();
    if (typeof SiteFX !== 'undefined') SiteFX.reinitAfterLayout();
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => SiteLayout.init());
} else {
  SiteLayout.init();
}
