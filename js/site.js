/* Interactividad global — scroll, menú, contadores, sliders */
const SiteFX = {
  _navBound: false,

  init() {
    this.bindNavEvents();
    this.initHeaderScroll();
    this.initReveal();
    this.initCounters();
    this.initFaq();
    this.initTabs();
    this.initGalleryFilter();
    this.initBlogFilter();
    this.initPanelCharts();
    this.initSmoothAnchors();
  },

  bindNavEvents() {
    if (this._navBound) return;
    this._navBound = true;

    document.addEventListener('click', e => {
      const trigger = e.target.closest('.pro-nav-trigger');
      if (trigger && trigger.closest('.pro-nav')) {
        e.preventDefault();
        e.stopPropagation();
        const drop = trigger.closest('[data-dropdown]');
        if (!drop) return;
        const open = drop.classList.contains('abierto');
        document.querySelectorAll('[data-dropdown].abierto').forEach(d => {
          d.classList.remove('abierto');
          d.querySelector('.pro-nav-trigger')?.setAttribute('aria-expanded', 'false');
        });
        if (!open) {
          drop.classList.add('abierto');
          trigger.setAttribute('aria-expanded', 'true');
        }
        return;
      }

      if (e.target.closest('.pro-nav-menu')) return;

      document.querySelectorAll('[data-dropdown].abierto').forEach(d => {
        d.classList.remove('abierto');
        d.querySelector('.pro-nav-trigger')?.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', e => {
      const toggle = e.target.closest('#proMenuToggle');
      if (toggle) {
        e.preventDefault();
        this.toggleMobileNav();
        return;
      }

      if (e.target.closest('#proMobileBackdrop')) {
        this.closeMobileNav();
        return;
      }

      const groupBtn = e.target.closest('.pro-mobile-group-btn');
      if (groupBtn) {
        e.preventDefault();
        const group = groupBtn.closest('[data-mobile-group]');
        const open = group.classList.contains('abierto');
        document.querySelectorAll('[data-mobile-group].abierto').forEach(g => {
          g.classList.remove('abierto');
          g.querySelector('.pro-mobile-group-btn')?.setAttribute('aria-expanded', 'false');
        });
        if (!open) {
          group.classList.add('abierto');
          groupBtn.setAttribute('aria-expanded', 'true');
        }
        return;
      }

      if (e.target.closest('#proMobileNav a')) {
        this.closeMobileNav();
      }
    });
  },

  toggleMobileNav() {
    const nav = document.getElementById('proMobileNav');
    const toggle = document.getElementById('proMenuToggle');
    if (!nav || !toggle) return;
    const open = nav.classList.toggle('abierto');
    toggle.classList.toggle('activo', open);
    toggle.setAttribute('aria-expanded', open);
    nav.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('menu-abierto', open);
  },

  closeMobileNav() {
    const nav = document.getElementById('proMobileNav');
    const toggle = document.getElementById('proMenuToggle');
    nav?.classList.remove('abierto');
    nav?.setAttribute('aria-hidden', 'true');
    toggle?.classList.remove('activo');
    toggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-abierto');
    document.querySelectorAll('[data-mobile-group].abierto').forEach(g => {
      g.classList.remove('abierto');
      g.querySelector('.pro-mobile-group-btn')?.setAttribute('aria-expanded', 'false');
    });
  },

  reinitAfterLayout() {
    this.initHeaderScroll();
    this.initReveal();
    this.closeMobileNav();
  },

  initHeaderScroll() {
    const header = document.getElementById('proHeader');
    if (!header || header.dataset.scrollBound) return;
    header.dataset.scrollBound = '1';
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  },

  initReveal() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          if (e.target.dataset.delay) e.target.style.transitionDelay = e.target.dataset.delay;
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(el => obs.observe(el));
  },

  initCounters() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting || e.target.dataset.counted) return;
        e.target.dataset.counted = '1';
        const el = e.target;
        const end = Number(el.dataset.countTo) || 0;
        const suffix = el.dataset.countSuffix || '';
        const dur = 1800;
        const t0 = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - t0) / dur);
          const ease = 1 - Math.pow(1 - t, 4);
          el.textContent = Math.round(end * ease).toLocaleString('es-AR') + suffix;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count-to]:not([data-counted])').forEach(el => obs.observe(el));
  },

  initFaq() {
    document.querySelectorAll('.pro-faq-q:not([data-faq-bound])').forEach(q => {
      q.dataset.faqBound = '1';
      q.addEventListener('click', () => {
        const item = q.closest('.pro-faq-item');
        const wasOpen = item.classList.contains('abierto');
        document.querySelectorAll('.pro-faq-item.abierto').forEach(i => i.classList.remove('abierto'));
        if (!wasOpen) item.classList.add('abierto');
      });
    });
  },

  initTabs() {
    document.querySelectorAll('[data-tab-group]:not([data-tabs-bound])').forEach(group => {
      group.dataset.tabsBound = '1';
      const tabs = group.querySelectorAll('[data-tab]');
      const panels = group.querySelectorAll('[data-tab-panel]');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const id = tab.dataset.tab;
          tabs.forEach(t => t.classList.toggle('activo', t === tab));
          panels.forEach(p => p.classList.toggle('activo', p.dataset.tabPanel === id));
        });
      });
    });
  },

  initGalleryFilter() {
    const filters = document.querySelectorAll('[data-gallery-filter]:not([data-filter-bound])');
    const items = document.querySelectorAll('[data-gallery-cat]');
    if (!filters.length) return;
    filters.forEach(btn => {
      btn.dataset.filterBound = '1';
      btn.addEventListener('click', () => {
        filters.forEach(b => b.classList.remove('activo'));
        btn.classList.add('activo');
        const cat = btn.dataset.galleryFilter;
        items.forEach(item => {
          const show = cat === 'all' || item.dataset.galleryCat === cat;
          item.style.display = show ? '' : 'none';
          if (show) {
            item.classList.remove('is-visible');
            requestAnimationFrame(() => item.classList.add('is-visible'));
          }
        });
      });
    });
  },

  initBlogFilter() {
    document.querySelectorAll('[data-blog-cat]:not([data-blog-bound])').forEach(btn => {
      btn.dataset.blogBound = '1';
      btn.addEventListener('click', () => {
        const cat = btn.dataset.blogCat;
        document.querySelectorAll('[data-blog-cat]').forEach(b => b.classList.toggle('activo', b === btn));
        document.querySelectorAll('[data-blog-item]').forEach(card => {
          card.style.display = cat === 'all' || card.dataset.blogItem === cat ? '' : 'none';
        });
      });
    });
  },

  initPanelCharts() {
    document.querySelectorAll('.pro-bar-fill:not([data-bar-init])').forEach(bar => {
      bar.dataset.barInit = '1';
      const obs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          bar.style.width = bar.dataset.width || '0%';
          obs.unobserve(bar);
        }
      }, { threshold: 0.3 });
      obs.observe(bar);
    });
  },

  initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]:not([data-anchor-bound])').forEach(a => {
      a.dataset.anchorBound = '1';
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      a.addEventListener('click', e => {
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          this.closeMobileNav();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }
};

document.addEventListener('DOMContentLoaded', () => SiteFX.init());
