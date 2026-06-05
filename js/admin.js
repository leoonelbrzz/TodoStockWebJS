/**
 * Panel del dueño — solo admin/admin
 */
const AdminPanel = {
  tab: 'resumen',

  init() {
    if (!Auth.isOwner()) {
      location.replace('index.html');
      return;
    }
    Auth.applyStockToCatalog();
    this.bindTabs();
    this.render();
  },

  bindTabs() {
    document.querySelectorAll('[data-admin-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.tab = btn.dataset.adminTab;
        document.querySelectorAll('[data-admin-tab]').forEach(b =>
          b.classList.toggle('activo', b.dataset.adminTab === this.tab));
        document.querySelectorAll('[data-admin-panel]').forEach(p =>
          p.classList.toggle('activo', p.dataset.adminPanel === this.tab));
        this.render();
      });
    });
  },

  render() {
    this.renderResumen();
    this.renderStock();
    this.renderUsuarios();
    this.renderEmpleados();
    this.renderCompras();
  },

  renderResumen() {
    const el = document.getElementById('adminResumen');
    if (!el) return;
    const users = Auth.getAllUsers();
    const pedidos = typeof Pedidos !== 'undefined' ? Pedidos.obtener() : [];
    const empleados = Auth.getEmpleados();
    const totalVentas = pedidos.reduce((s, p) => s + (p.total || 0), 0);
    const stockBajo = typeof productos !== 'undefined'
      ? productos.filter(p => p.stock < 20).length : 0;

    el.innerHTML = `
      <div class="admin-metrics">
        <div class="admin-metric"><span>Usuarios registrados</span><strong>${users.length}</strong></div>
        <div class="admin-metric"><span>Compras totales</span><strong>${pedidos.length}</strong></div>
        <div class="admin-metric"><span>Facturación</span><strong>${typeof formatearPrecio === 'function' ? formatearPrecio(totalVentas) : '$' + totalVentas}</strong></div>
        <div class="admin-metric"><span>Empleados</span><strong>${empleados.length}</strong></div>
        <div class="admin-metric admin-metric--warn"><span>Stock bajo (&lt;20)</span><strong>${stockBajo}</strong></div>
        <div class="admin-metric"><span>Productos catálogo</span><strong>${typeof productos !== 'undefined' ? productos.length : 0}</strong></div>
      </div>
      <h3 class="admin-subtitle">Últimas compras</h3>
      <div class="admin-table-wrap">${this.tablaPedidos(pedidos.slice(0, 5))}</div>
    `;
  },

  renderStock() {
    const el = document.getElementById('adminStock');
    if (!el || typeof productos === 'undefined') return;
    el.innerHTML = `
      <p class="admin-hint">Editá el stock de cada producto. Los cambios se guardan automáticamente.</p>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead><tr><th>Código</th><th>Producto</th><th>Categoría</th><th>Precio</th><th>Stock</th></tr></thead>
          <tbody>
            ${productos.map(p => `
              <tr>
                <td>${p.codigo}</td>
                <td>${p.nombre}</td>
                <td>${p.categoria}</td>
                <td>${typeof formatearPrecio === 'function' ? formatearPrecio(p.precio) : p.precio}</td>
                <td>
                  <input type="number" class="admin-stock-input" data-stock-id="${p.id}" value="${p.stock}" min="0" />
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>`;
    el.querySelectorAll('[data-stock-id]').forEach(input => {
      input.addEventListener('change', () => {
        const id = Number(input.dataset.stockId);
        Auth.setStock(id, input.value);
        const p = productos.find(x => x.id === id);
        if (p) p.stock = Number(input.value);
      });
    });
  },

  renderUsuarios() {
    const el = document.getElementById('adminUsuarios');
    if (!el) return;
    const users = Auth.getAllUsers();
    const logs = Auth.getLoginLog().slice(0, 30);
    el.innerHTML = `
      <h3 class="admin-subtitle">Usuarios registrados (${users.length})</h3>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead><tr><th>Nombre</th><th>Email</th><th>Proveedor</th><th>Rol</th><th>Empresa</th><th>Logins</th><th>Último acceso</th></tr></thead>
          <tbody>
            ${users.map(u => `
              <tr>
                <td>${u.name || '—'}</td>
                <td>${u.email}</td>
                <td><span class="admin-badge">${u.provider || 'local'}</span></td>
                <td><span class="admin-badge admin-badge--${u.role}">${u.role}</span></td>
                <td>${u.empresa || '—'}</td>
                <td>${u.loginCount || 0}</td>
                <td>${u.lastLogin ? new Date(u.lastLogin).toLocaleString('es-AR') : '—'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <h3 class="admin-subtitle" style="margin-top:32px">Historial de ingresos recientes</h3>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead><tr><th>Fecha</th><th>Usuario</th><th>Email</th><th>Método</th><th>Rol</th></tr></thead>
          <tbody>
            ${logs.map(l => `
              <tr>
                <td>${new Date(l.fecha).toLocaleString('es-AR')}</td>
                <td>${l.name}</td>
                <td>${l.email}</td>
                <td>${l.method}</td>
                <td>${l.role}</td>
              </tr>
            `).join('') || '<tr><td colspan="5">Sin registros</td></tr>'}
          </tbody>
        </table>
      </div>`;
  },

  renderEmpleados() {
    const el = document.getElementById('adminEmpleados');
    if (!el) return;
    const list = Auth.getEmpleados();
    el.innerHTML = `
      <form id="formEmpleado" class="admin-form-inline">
        <input name="nombre" placeholder="Nombre completo" required />
        <input name="cargo" placeholder="Cargo" required />
        <input name="email" type="email" placeholder="Email" />
        <input name="telefono" placeholder="Teléfono" />
        <button type="submit" class="pro-btn-primary pro-btn-sm">Agregar empleado</button>
      </form>
      <div class="admin-table-wrap" style="margin-top:24px">
        <table class="admin-table">
          <thead><tr><th>Nombre</th><th>Cargo</th><th>Email</th><th>Teléfono</th><th></th></tr></thead>
          <tbody>
            ${list.map(e => `
              <tr>
                <td>${e.nombre}</td>
                <td>${e.cargo}</td>
                <td>${e.email || '—'}</td>
                <td>${e.telefono || '—'}</td>
                <td><button type="button" class="admin-btn-del" data-del-emp="${e.id}">Eliminar</button></td>
              </tr>
            `).join('') || '<tr><td colspan="5">No hay empleados cargados</td></tr>'}
          </tbody>
        </table>
      </div>`;

    document.getElementById('formEmpleado')?.addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target;
      Auth.saveEmpleado({
        nombre: f.nombre.value,
        cargo: f.cargo.value,
        email: f.email.value,
        telefono: f.telefono.value
      });
      f.reset();
      this.renderEmpleados();
    });

    el.querySelectorAll('[data-del-emp]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (confirm('¿Eliminar empleado?')) {
          Auth.deleteEmpleado(btn.dataset.delEmp);
          this.renderEmpleados();
        }
      });
    });
  },

  renderCompras() {
    const el = document.getElementById('adminCompras');
    if (!el) return;
    const pedidos = typeof Pedidos !== 'undefined' ? Pedidos.obtener() : [];
    el.innerHTML = `
      <p class="admin-hint">${pedidos.length} pedidos registrados en el sistema</p>
      <div class="admin-table-wrap">${this.tablaPedidos(pedidos)}</div>`;
  },

  tablaPedidos(pedidos) {
    if (!pedidos.length) return '<p class="admin-empty">No hay compras registradas aún.</p>';
    return `
      <table class="admin-table">
        <thead><tr><th>Nº Pedido</th><th>Fecha</th><th>Cliente</th><th>Email</th><th>Items</th><th>Total</th><th>Pago</th></tr></thead>
        <tbody>
          ${pedidos.map(p => `
            <tr>
              <td><strong>${p.numeroPedido}</strong></td>
              <td>${new Date(p.fecha).toLocaleDateString('es-AR')}</td>
              <td>${p.razonSocial || p.clienteNombre || '—'}</td>
              <td>${p.email || '—'}</td>
              <td>${p.items?.length || 0}</td>
              <td>${typeof formatearPrecio === 'function' ? formatearPrecio(p.total) : p.total}</td>
              <td>${p.formaPago || '—'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>`;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.documentElement.dataset.admin === 'true') AdminPanel.init();
});
