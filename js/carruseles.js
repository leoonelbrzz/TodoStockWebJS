const Carruseles = {
  timers: [],

  init() {
    this.renderHero();
    this.renderCategorias();
    this.renderPromociones();
    this.renderDestacados();
    this.renderTestimonios();
    document.querySelectorAll('[data-carrusel]').forEach(el => this.mount(el));
  },

  renderPromociones() {
    const grid = document.getElementById('promocionesGrid');
    if (!grid || typeof PROMOCIONES === 'undefined') return;
    grid.innerHTML = PROMOCIONES.map(p => `
      <article class="promo-card">
        <div class="promo-card-img" style="background-image:url('${p.imagen}')">
          <span class="promo-card-badge">${p.badge}</span>
        </div>
        <div class="promo-card-body">
          <h3>${p.titulo}</h3>
          <p>${p.descripcion}</p>
          <div class="promo-card-precios">
            <span class="promo-precio">${formatearPrecio(p.precioCombo)}</span>
            <s>${formatearPrecio(p.precioOriginal)}</s>
          </div>
          <p class="promo-ahorro">Ahorrás ${formatearPrecio(p.ahorro)}</p>
          <button type="button" class="btn btn-principal btn-sm" data-promo="${p.id}">Ver combo</button>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-promo]').forEach(btn => {
      btn.addEventListener('click', () => {
        const promo = PROMOCIONES.find(x => x.id === btn.dataset.promo);
        if (!promo) return;
        promo.productosIds.forEach((id, i) => {
          const prod = productos.find(x => x.id === id);
          if (prod) Carrito.agregar(id, 1);
        });
        Toast.mostrar(`Combo agregado: ${promo.titulo}`, 'success');
        animarBadgeCarrito?.();
        abrirSidebar('carritoSidebar');
      });
    });
  },

  mount(root) {
    const track = root.querySelector('.carrusel-track');
    if (!track) return;
    const slides = [...track.children];
    if (slides.length <= 1) return;

    const prev = root.querySelector('.carrusel-prev');
    const next = root.querySelector('.carrusel-next');
    const dotsWrap = root.querySelector('.carrusel-dots');
    let idx = 0;
    const esHero = root.classList.contains('carrusel-hero');
    const intervalo = Number(root.dataset.interval) || 5500;

    const ir = (n) => {
      idx = (n + slides.length) % slides.length;
      if (esHero) {
        slides.forEach((s, i) => s.classList.toggle('activo', i === idx));
      } else {
        const ancho = slides[0].offsetWidth + parseInt(getComputedStyle(track).gap || 16);
        track.scrollTo({ left: idx * ancho, behavior: 'smooth' });
      }
      dotsWrap?.querySelectorAll('button').forEach((d, i) => d.classList.toggle('activo', i === idx));
    };

    if (dotsWrap) {
      dotsWrap.innerHTML = slides.map((_, i) =>
        `<button type="button" aria-label="Slide ${i + 1}" ${i === 0 ? 'class="activo"' : ''}></button>`
      ).join('');
      dotsWrap.querySelectorAll('button').forEach((btn, i) => {
        btn.addEventListener('click', () => { ir(i); resetAutoplay(); });
      });
    }

    prev?.addEventListener('click', () => { ir(idx - 1); resetAutoplay(); });
    next?.addEventListener('click', () => { ir(idx + 1); resetAutoplay(); });

    let autoplayTimer;
    const resetAutoplay = () => {
      clearInterval(autoplayTimer);
      if (root.dataset.autoplay !== 'false') {
        autoplayTimer = setInterval(() => ir(idx + 1), intervalo);
        this.timers.push(autoplayTimer);
      }
    };

    if (!esHero) {
      track.addEventListener('scroll', () => {
        const gap = parseInt(getComputedStyle(track).gap) || 16;
        const w = slides[0].offsetWidth + gap;
        idx = Math.round(track.scrollLeft / w);
        dotsWrap?.querySelectorAll('button').forEach((d, i) => d.classList.toggle('activo', i === idx));
      }, { passive: true });
    }

    resetAutoplay();
    root.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
    root.addEventListener('mouseleave', resetAutoplay);
  },

  renderHero() {
    const wrap = document.getElementById('heroCarrusel');
    if (!wrap || typeof HERO_SLIDES === 'undefined') return;

    wrap.innerHTML = `
      <div class="carrusel carrusel-hero" data-carrusel data-autoplay="true" data-interval="6000">
        <div class="carrusel-track carrusel-track-hero">
          ${HERO_SLIDES.map((s, i) => `
            <article class="carrusel-slide hero-slide ${i === 0 ? 'activo' : ''} acento-${s.acento}" style="--slide-img: url('${s.imagen}')">
              <div class="hero-slide-overlay"></div>
              <div class="container hero-slide-inner">
                <span class="hero-slide-tag">${s.etiqueta}</span>
                <h2 class="hero-slide-titulo">${s.titulo}</h2>
                <p class="hero-slide-texto">${s.texto}</p>
                <button type="button" class="btn btn-hero-cta" data-hero-cta>${s.cta}</button>
              </div>
            </article>
          `).join('')}
        </div>
        <button type="button" class="carrusel-btn carrusel-prev" aria-label="Anterior">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button type="button" class="carrusel-btn carrusel-next" aria-label="Siguiente">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </button>
        <div class="carrusel-dots carrusel-dots-hero"></div>
      </div>
    `;

    wrap.querySelectorAll('[data-hero-cta]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelector('main')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  },

  renderCategorias() {
    const wrap = document.getElementById('categoriasVisuales');
    if (!wrap || typeof IMG_CATEGORIA === 'undefined') return;
    const cats = Object.keys(IMG_CATEGORIA);
    wrap.innerHTML = cats.map(cat => `
      <a href="#" class="cat-visual" data-cat-link="${cat}">
        <img src="${IMG_CATEGORIA[cat]}" alt="${cat}" loading="lazy" />
        <div class="cat-visual-overlay">
          <span>${cat}</span>
          <small>Ver productos →</small>
        </div>
      </a>
    `).join('');
    wrap.querySelectorAll('[data-cat-link]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        Store.set('filtroCategoria', link.dataset.catLink);
        document.querySelectorAll('.chip-categoria').forEach(c => {
          c.classList.toggle('activa', c.dataset.cat === link.dataset.catLink);
        });
        renderizarCatalogo();
        document.querySelector('.filtros')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  },

  renderDestacados() {
    const track = document.getElementById('destacadosTrack');
    if (!track || typeof productos === 'undefined') return;
    const top = [...productos]
      .sort((a, b) => b.vendidos - a.vendidos)
      .slice(0, 8);

    track.innerHTML = top.map(p => {
      const desc = calcularDescuentoPct(p.precioOriginal, p.precio);
      return `
        <article class="carrusel-card-producto" data-id="${p.id}">
          <div class="ccp-imagen">
            <img src="${imagenProducto(p)}" alt="${p.nombre}" loading="lazy" />
            ${p.badges.includes('oferta') ? '<span class="ccp-badge">Oferta</span>' : ''}
          </div>
          <div class="ccp-body">
            <h4>${p.nombre}</h4>
            <p class="ccp-precio">${formatearPrecio(p.precio)}${desc > 0 ? ` <s>${formatearPrecio(p.precioOriginal)}</s>` : ''}</p>
            <button type="button" class="btn btn-principal btn-sm" data-quick-add="${p.id}">Agregar</button>
          </div>
        </article>
      `;
    }).join('');

    track.querySelectorAll('[data-quick-add]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const r = Carrito.agregar(Number(btn.dataset.quickAdd), 1);
        if (r.ok) {
          Toast.mostrar('Agregado al carrito', 'success');
          animarBadgeCarrito?.();
        } else Toast.mostrar(r.error, 'error');
      });
    });
    track.querySelectorAll('.carrusel-card-producto').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-quick-add]')) return;
        abrirDetalleProducto(Number(card.dataset.id));
      });
    });
  },

  renderTestimonios() {
    const track = document.getElementById('testimoniosTrack');
    if (!track || typeof TESTIMONIOS === 'undefined') return;
    track.innerHTML = TESTIMONIOS.map(t => `
      <blockquote class="testimonio-card">
        <div class="testimonio-stars">${'★'.repeat(t.rating)}${'☆'.repeat(5 - t.rating)}</div>
        <p>"${t.texto}"</p>
        <footer>
          <img src="${t.foto}" alt="" loading="lazy" />
          <div>
            <strong>${t.nombre}</strong>
            <span>${t.rol}</span>
          </div>
        </footer>
      </blockquote>
    `).join('');
  }
};
