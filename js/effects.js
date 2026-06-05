const Efectos = {
  init() {
    this.initScrollReveal();
  },

  initContadores() {
    document.querySelectorAll('[data-contador]').forEach(el => {
      if (el.dataset.animado === '1') return;
      el.dataset.animado = '1';
      const fin = Number(el.dataset.contador) || 0;
      const dur = 1000;
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        const ease = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(fin * ease);
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = fin;
      };
      requestAnimationFrame(tick);
    });
  },

  initScrollReveal() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revelado');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

    const observe = () => {
      const selectors = '.tarjeta-producto, .beneficio, .catalogo-header, .reveal-item, .plan-card, .trust-item, .promo-card, .testimonio-card, .showcase-visual, .showcase-content, .pagos-wrapper, .seccion-encabezado, [data-reveal]';
      document.querySelectorAll(selectors).forEach(el => {
        if (el.hasAttribute('data-reveal')) return;
        if (!el.classList.contains('reveal-item')) {
          el.classList.add('reveal-item');
        }
        if (!el.dataset.revealObserved) {
          el.dataset.revealObserved = '1';
          obs.observe(el);
        }
      });
    };
    observe();
    this._observeReveal = observe;
  },

  refrescarReveal() {
    if (this._observeReveal) this._observeReveal();
  }
};
