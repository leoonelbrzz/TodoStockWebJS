/**

 * TodoStock Pro — Autenticación y base de usuarios

 * Dueño: login-dueno.html → admin / admin

 */

(function () {

  const SESSION_KEY = 'todostock_session';

  const USERS_KEY = 'todostock_users';

  const EMPLEADOS_KEY = 'todostock_empleados';

  const STOCK_KEY = 'todostock_stock';

  const LOGINS_KEY = 'todostock_login_log';

  const RESET_KEY = 'todostock_reset_tokens';

  const OUTBOX_KEY = 'todostock_email_outbox';



  const Auth = {

    isLoginPage() {

      return document.documentElement.dataset.login === 'true'

        || document.documentElement.dataset.loginOwner === 'true'

        || document.documentElement.dataset.reset === 'true';

    },



    isClientLoginPage() {

      return document.documentElement.dataset.login === 'true';

    },



    isOwnerLoginPage() {

      return document.documentElement.dataset.loginOwner === 'true';

    },



    isResetPage() {

      return document.documentElement.dataset.reset === 'true';

    },



    isAdminPage() {

      return document.documentElement.dataset.admin === 'true';

    },



    _loadUsers() {

      try {

        return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');

      } catch { return []; }

    },



    _saveUsers(users) {

      localStorage.setItem(USERS_KEY, JSON.stringify(users));

    },



    _seedAdmin() {

      let users = this._loadUsers();

      if (!users.find(u => u.username === 'admin')) {

        users.unshift({

          id: 'owner-admin',

          username: 'admin',

          email: 'admin@todostock.com',

          password: 'admin',

          name: 'Dueño TodoStock',

          provider: 'local',

          role: 'owner',

          empresa: 'TodoStock S.A.',

          createdAt: new Date().toISOString(),

          lastLogin: null,

          loginCount: 0

        });

        this._saveUsers(users);

      }

    },



    _logLogin(user, method) {

      const logs = JSON.parse(localStorage.getItem(LOGINS_KEY) || '[]');

      logs.unshift({

        userId: user.id,

        email: user.email,

        name: user.name,

        role: user.role,

        method,

        fecha: new Date().toISOString()

      });

      localStorage.setItem(LOGINS_KEY, JSON.stringify(logs.slice(0, 500)));

    },



    _setSession(user, method) {

      const users = this._loadUsers();

      const idx = users.findIndex(u => u.id === user.id);

      if (idx >= 0) {

        users[idx].lastLogin = new Date().toISOString();

        users[idx].loginCount = (users[idx].loginCount || 0) + 1;

        this._saveUsers(users);

        user = users[idx];

      }

      sessionStorage.setItem(SESSION_KEY, JSON.stringify({

        userId: user.id,

        role: user.role,

        email: user.email,

        name: user.name,

        username: user.username || user.email

      }));

      this._logLogin(user, method);

    },



    getSession() {

      try {

        return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');

      } catch { return null; }

    },



    isAuthenticated() {

      return !!this.getSession();

    },



    isOwner() {

      const s = this.getSession();

      return s?.role === 'owner';

    },



    getCurrentUser() {

      const s = this.getSession();

      if (!s) return null;

      return this._loadUsers().find(u => u.id === s.userId) || s;

    },



    _findUserByIdentifier(identifier) {

      const id = String(identifier || '').trim().toLowerCase();

      return this._loadUsers().find(u =>

        u.email?.toLowerCase() === id || u.username?.toLowerCase() === id

      );

    },



    loginLocal(identifier, password) {

      this._seedAdmin();

      const pass = String(password || '');

      const user = this._findUserByIdentifier(identifier);

      if (!user || user.password !== pass) {

        return { ok: false, error: 'Correo/usuario o contraseña incorrectos' };

      }

      if (user.role === 'owner') {

        return { ok: false, error: 'Acceso de dueño: usá login-dueno.html' };

      }

      this._setSession(user, 'email');

      return { ok: true, user, isOwner: false };

    },



    loginOwner(identifier, password) {

      this._seedAdmin();

      const pass = String(password || '');

      const user = this._findUserByIdentifier(identifier);

      if (!user || user.password !== pass) {

        return { ok: false, error: 'Usuario o contraseña de dueño incorrectos' };

      }

      if (user.role !== 'owner') {

        return { ok: false, error: 'Esta cuenta no tiene permisos de dueño' };

      }

      this._setSession(user, 'owner');

      return { ok: true, user, isOwner: true };

    },



    signUp({ name, email, password, empresa }) {

      this._seedAdmin();

      const mail = String(email || '').trim().toLowerCase();

      if (!mail || !password || password.length < 4) {

        return { ok: false, error: 'Completá email y contraseña (mín. 4 caracteres)' };

      }

      const users = this._loadUsers();

      if (users.some(u => u.email?.toLowerCase() === mail)) {

        return { ok: false, error: 'Este correo ya está registrado' };

      }

      const user = {

        id: 'u-' + Date.now(),

        username: mail.split('@')[0],

        email: mail,

        password,

        name: String(name || mail.split('@')[0]).trim(),

        provider: 'local',

        role: 'cliente',

        empresa: String(empresa || '').trim(),

        createdAt: new Date().toISOString(),

        lastLogin: null,

        loginCount: 0

      };

      users.push(user);

      this._saveUsers(users);

      this._setSession(user, 'signup');

      return { ok: true, user };

    },



    loginSocial(provider) {

      this._seedAdmin();

      const providers = {

        google: { email: 'usuario@gmail.com', name: 'Usuario Google' },

        github: { email: 'dev@github.com', name: 'Usuario GitHub' }

      };

      const p = providers[provider];

      if (!p) return { ok: false, error: 'Proveedor no válido' };



      let users = this._loadUsers();

      let user = users.find(u => u.email === p.email && u.provider === provider);

      if (!user) {

        user = {

          id: 'u-' + provider + '-' + Date.now(),

          username: p.email.split('@')[0],

          email: p.email,

          password: null,

          name: p.name,

          provider,

          role: 'cliente',

          empresa: '',

          createdAt: new Date().toISOString(),

          lastLogin: null,

          loginCount: 0

        };

        users.push(user);

        this._saveUsers(users);

      }

      this._setSession(user, provider);

      return { ok: true, user };

    },



    _getResetLink(token) {

      const base = location.href.replace(/[^/]*$/, '');

      return `${base}reset-password.html?token=${encodeURIComponent(token)}`;

    },



    _saveOutboxEmail(entry) {

      const box = JSON.parse(localStorage.getItem(OUTBOX_KEY) || '[]');

      box.unshift(entry);

      localStorage.setItem(OUTBOX_KEY, JSON.stringify(box.slice(0, 50)));

    },



    async _sendResetEmail(user, resetLink) {

      const cfg = window.TodoStockEmail || {};

      const subject = 'Recuperá tu contraseña — TodoStock Pro';

      const body = `Hola ${user.name || user.email},\n\nRecibimos una solicitud para restablecer tu contraseña.\n\nHacé clic en este enlace (válido 1 hora):\n${resetLink}\n\nSi no solicitaste esto, ignorá este correo.\n\nTodoStock Pro — Distribuidora Mayorista`;



      this._saveOutboxEmail({

        to: user.email,

        subject,

        body,

        resetLink,

        fecha: new Date().toISOString()

      });



      if (!cfg.serviceId || !cfg.templateId || !cfg.publicKey) {

        return { ok: true, simulated: true };

      }



      try {

        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {

          method: 'POST',

          headers: { 'Content-Type': 'application/json' },

          body: JSON.stringify({

            service_id: cfg.serviceId,

            template_id: cfg.templateId,

            user_id: cfg.publicKey,

            template_params: {

              to_email: user.email,

              user_name: user.name || user.email,

              reset_link: resetLink,

              from_name: cfg.fromName || 'TodoStock Pro'

            }

          })

        });

        if (!res.ok) throw new Error('EmailJS error');

        return { ok: true, simulated: false };

      } catch {

        return { ok: true, simulated: true };

      }

    },



    async requestPasswordReset(email) {

      this._seedAdmin();

      const mail = String(email || '').trim().toLowerCase();

      if (!mail) return { ok: false, error: 'Ingresá tu correo electrónico' };



      const user = this._loadUsers().find(u => u.email?.toLowerCase() === mail);

      if (!user) {

        return { ok: false, error: 'No hay ninguna cuenta registrada con ese correo' };

      }

      if (!user.password) {

        return { ok: false, error: 'Esta cuenta usa Google/GitHub. Iniciá sesión con ese método.' };

      }

      if (user.role === 'owner') {

        return { ok: false, error: 'El dueño debe usar el acceso de dueño en login-dueno.html' };

      }



      const token = 'rst-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10);

      const tokens = JSON.parse(localStorage.getItem(RESET_KEY) || '[]');

      tokens.push({

        token,

        userId: user.id,

        email: user.email,

        expires: Date.now() + 3600000,

        used: false

      });

      localStorage.setItem(RESET_KEY, JSON.stringify(tokens.slice(-100)));



      const resetLink = this._getResetLink(token);

      const sent = await this._sendResetEmail(user, resetLink);



      return {

        ok: true,

        email: user.email,

        resetLink,

        simulated: sent.simulated

      };

    },



    resetPassword(token, newPassword) {

      const pass = String(newPassword || '');

      if (pass.length < 4) {

        return { ok: false, error: 'La contraseña debe tener al menos 4 caracteres' };

      }



      const tokens = JSON.parse(localStorage.getItem(RESET_KEY) || '[]');

      const entry = tokens.find(t => t.token === token && !t.used && t.expires > Date.now());

      if (!entry) {

        return { ok: false, error: 'El enlace expiró o no es válido. Solicitá uno nuevo.' };

      }



      const users = this._loadUsers();

      const idx = users.findIndex(u => u.id === entry.userId);

      if (idx < 0) return { ok: false, error: 'Usuario no encontrado' };



      users[idx].password = pass;

      this._saveUsers(users);

      entry.used = true;

      localStorage.setItem(RESET_KEY, JSON.stringify(tokens));



      return { ok: true, email: users[idx].email };

    },



    getResetTokenInfo(token) {

      const tokens = JSON.parse(localStorage.getItem(RESET_KEY) || '[]');

      const entry = tokens.find(t => t.token === token && !t.used && t.expires > Date.now());

      if (!entry) return null;

      const user = this._loadUsers().find(u => u.id === entry.userId);

      return { email: entry.email, name: user?.name || entry.email };

    },



    logout() {

      sessionStorage.removeItem(SESSION_KEY);

      location.href = 'login.html';

    },



    redirectAfterLogin(isOwner) {

      if (isOwner) {

        location.href = 'admin.html';

        return;

      }

      const params = new URLSearchParams(location.search);

      const target = params.get('redirect');

      const safe = target && !target.includes('://') && !target.startsWith('//')

        && !target.includes('login') && target !== 'admin.html';

      location.href = safe ? decodeURIComponent(target) : 'index.html';

    },



    guard() {

      if (this.isLoginPage()) return;

      if (this.isAdminPage()) {

        if (!this.isOwner()) {

          location.replace(this.isAuthenticated() ? 'index.html' : 'login-dueno.html');

        }

      }

    },



    requireLoginForPurchase() {

      if (this.isAuthenticated()) return true;

      const page = location.pathname.split('/').pop() || 'index.html';

      const redirect = page + location.search + location.hash;

      location.href = `login.html?redirect=${encodeURIComponent(redirect)}&msg=compra`;

      return false;

    },



    bindLogoutControls() {

      if (this._logoutBound) return;

      this._logoutBound = true;

      document.addEventListener('click', e => {

        const btn = e.target.closest('#btnLogout, #btnLogoutMobile, [data-logout]');

        if (!btn) return;

        e.preventDefault();

        e.stopPropagation();

        this.logout();

      });

    },



    getAllUsers() { return this._loadUsers(); },

    getLoginLog() { return JSON.parse(localStorage.getItem(LOGINS_KEY) || '[]'); },



    getEmpleados() {

      return JSON.parse(localStorage.getItem(EMPLEADOS_KEY) || '[]');

    },



    saveEmpleado(emp) {

      const list = this.getEmpleados();

      if (emp.id) {

        const i = list.findIndex(e => e.id === emp.id);

        if (i >= 0) list[i] = { ...list[i], ...emp };

      } else {

        emp.id = 'emp-' + Date.now();

        emp.createdAt = new Date().toISOString();

        list.push(emp);

      }

      localStorage.setItem(EMPLEADOS_KEY, JSON.stringify(list));

      return emp;

    },



    deleteEmpleado(id) {

      const list = this.getEmpleados().filter(e => e.id !== id);

      localStorage.setItem(EMPLEADOS_KEY, JSON.stringify(list));

    },



    getStockOverrides() {

      return JSON.parse(localStorage.getItem(STOCK_KEY) || '{}');

    },



    setStock(productId, stock) {

      const o = this.getStockOverrides();

      o[productId] = Math.max(0, Number(stock));

      localStorage.setItem(STOCK_KEY, JSON.stringify(o));

    },



    applyStockToCatalog() {

      if (typeof productos === 'undefined') return;

      const o = this.getStockOverrides();

      productos.forEach(p => {

        if (o[p.id] !== undefined) p.stock = o[p.id];

      });

    },



    _bindAuthTabs() {

      const tabs = document.querySelectorAll('[data-auth-tab]');

      const panels = document.querySelectorAll('[data-auth-panel]');

      tabs.forEach(tab => {

        tab.addEventListener('click', () => {

          const t = tab.dataset.authTab;

          tabs.forEach(x => x.classList.toggle('activo', x === tab));

          panels.forEach(p => p.classList.toggle('activo', p.dataset.authPanel === t));

          document.querySelectorAll('.login-error, .login-success').forEach(el => el.classList.add('oculto'));

        });

      });

    },



    initClientLoginPage() {

      if (this.isAuthenticated()) {

        this.redirectAfterLogin(this.isOwner());

        return;

      }



      this._bindAuthTabs();



      document.getElementById('loginForm')?.addEventListener('submit', e => {

        e.preventDefault();

        const f = e.target;

        const r = this.loginLocal(f.identifier.value, f.password.value);

        const err = document.getElementById('loginError');

        if (r.ok) {

          err?.classList.add('oculto');

          setTimeout(() => this.redirectAfterLogin(false), 300);

        } else if (err) {

          err.textContent = r.error;

          err.classList.remove('oculto');

        }

      });



      document.getElementById('signupForm')?.addEventListener('submit', e => {

        e.preventDefault();

        const f = e.target;

        const r = this.signUp({

          name: f.name.value,

          email: f.email.value,

          password: f.password.value,

          empresa: f.empresa.value

        });

        const err = document.getElementById('signupError');

        if (r.ok) {

          err?.classList.add('oculto');

          setTimeout(() => this.redirectAfterLogin(false), 300);

        } else if (err) {

          err.textContent = r.error;

          err.classList.remove('oculto');

        }

      });



      document.querySelectorAll('[data-social]').forEach(btn => {

        btn.addEventListener('click', () => {

          const r = this.loginSocial(btn.dataset.social);

          if (r.ok) setTimeout(() => this.redirectAfterLogin(false), 300);

        });

      });



      document.getElementById('btnShowForgot')?.addEventListener('click', e => {

        e.preventDefault();

        document.querySelectorAll('[data-auth-tab]').forEach(t => t.classList.remove('activo'));

        document.querySelectorAll('[data-auth-panel]').forEach(p =>

          p.classList.toggle('activo', p.dataset.authPanel === 'forgot'));

      });



      document.getElementById('btnBackSignin')?.addEventListener('click', e => {

        e.preventDefault();

        document.querySelector('[data-auth-tab="signin"]')?.click();

      });



      document.getElementById('forgotForm')?.addEventListener('submit', async e => {

        e.preventDefault();

        const f = e.target;

        const btn = f.querySelector('button[type="submit"]');

        const err = document.getElementById('forgotError');

        const ok = document.getElementById('forgotSuccess');

        err?.classList.add('oculto');

        ok?.classList.add('oculto');

        if (btn) { btn.disabled = true; btn.textContent = 'Enviando...'; }



        const r = await this.requestPasswordReset(f.email.value);



        if (btn) { btn.disabled = false; btn.textContent = 'Enviar enlace de recuperación'; }



        if (!r.ok) {

          if (err) { err.textContent = r.error; err.classList.remove('oculto'); }

          return;

        }



        if (ok) {

          let html = `Correo enviado a <strong>${r.email}</strong>. Revisá tu bandeja (y spam).`;

          if (r.simulated) {

            html += `<br><br><span class="login-demo-note">Modo demo: el correo se guardó localmente. `;

            html += `<a href="${r.resetLink}">Abrí el enlace de recuperación aquí</a></span>`;

          }

          ok.innerHTML = html;

          ok.classList.remove('oculto');

        }

        f.reset();

      });

    },



    initOwnerLoginPage() {

      if (this.isAuthenticated() && this.isOwner()) {

        location.href = 'admin.html';

        return;

      }



      document.getElementById('ownerLoginForm')?.addEventListener('submit', e => {

        e.preventDefault();

        const f = e.target;

        const r = this.loginOwner(f.username.value, f.password.value);

        const err = document.getElementById('ownerLoginError');

        if (r.ok) {

          err?.classList.add('oculto');

          setTimeout(() => this.redirectAfterLogin(true), 300);

        } else if (err) {

          err.textContent = r.error;

          err.classList.remove('oculto');

        }

      });

    },



    initResetPage() {

      const params = new URLSearchParams(location.search);

      const token = params.get('token');

      const info = token ? this.getResetTokenInfo(token) : null;

      const errEl = document.getElementById('resetError');

      const form = document.getElementById('resetForm');

      const invalid = document.getElementById('resetInvalid');



      if (!info) {

        form?.classList.add('oculto');

        invalid?.classList.remove('oculto');

        return;

      }



      document.getElementById('resetEmailHint').textContent = info.email;



      form?.addEventListener('submit', e => {

        e.preventDefault();

        const f = e.target;

        if (f.password.value !== f.password2.value) {

          if (errEl) { errEl.textContent = 'Las contraseñas no coinciden'; errEl.classList.remove('oculto'); }

          return;

        }

        const r = this.resetPassword(token, f.password.value);

        if (r.ok) {

          location.href = 'login.html?reset=ok';

        } else if (errEl) {

          errEl.textContent = r.error;

          errEl.classList.remove('oculto');

        }

      });

    },



    injectOwnerNav() {

      if (!this.isOwner()) return;

      const nav = document.getElementById('proNav');

      if (!nav || nav.querySelector('[data-owner-link]')) return;

      const a = document.createElement('a');

      a.href = 'admin.html';

      a.className = 'pro-nav-link pro-nav-owner';

      a.dataset.ownerLink = '1';

      a.innerHTML = 'Panel Dueño';

      nav.insertBefore(a, nav.firstChild);

      const mobile = document.querySelector('.pro-mobile-nav-inner');

      if (mobile && !mobile.querySelector('[data-owner-link]')) {

        mobile.insertBefore(a.cloneNode(true), mobile.firstChild);

      }

    }

  };



  Auth._seedAdmin();

  window.Auth = Auth;

  Auth.guard();

  Auth.bindLogoutControls();



  document.addEventListener('DOMContentLoaded', () => {

    Auth.injectOwnerNav();

    if (Auth.isClientLoginPage()) Auth.initClientLoginPage();

    if (Auth.isOwnerLoginPage()) Auth.initOwnerLoginPage();

    if (Auth.isResetPage()) Auth.initResetPage();



    if (Auth.isClientLoginPage() && new URLSearchParams(location.search).get('reset') === 'ok') {

      document.getElementById('resetOkBanner')?.classList.remove('oculto');

    }

    if (Auth.isClientLoginPage() && new URLSearchParams(location.search).get('msg') === 'compra') {

      document.getElementById('compraLoginBanner')?.classList.remove('oculto');

    }

  });

})();


