/* Pedidos: listado con filtro por estado, detalle desplegable, entregar o cancelar */
let filtro = 'todos';
let abierto = null;
const NIVEL = { pendiente: 'alerta', entregado: 'ok', cancelado: 'neutro' };
const contenido = document.getElementById('contenido');

function pintarPedidos() {
  const todos = getPedidos();
  const lista = filtro === 'todos' ? todos : todos.filter((p) => p.estado === filtro);
  const chips = ['todos', 'pendiente', 'entregado', 'cancelado'].map((e) =>
    `<button class="chip${filtro === e ? ' chip-activo' : ''}" data-filtro="${e}">${e.charAt(0).toUpperCase() + e.slice(1)}</button>`).join('');

  const filas = lista.map((p) => `
    <tr>
      <td>${p.id}</td>
      <td><button class="btn-link" data-detalle="${p.id}">${esc(p.cliente)}</button></td>
      <td>${fechaCorta(p.fecha)}</td><td>${esc(p.medio)}</td>
      <td class="num">${pesos(p.total)}</td><td class="num">${pesos(p.saldo)}</td>
      <td>${insignia(NIVEL[p.estado], p.estado)}</td>
      <td class="acciones-fila">
        ${p.estado === 'pendiente' ? `<button class="btn-link" data-entregar="${p.id}">Marcar entregado</button>` : ''}
        ${p.estado !== 'cancelado' ? `<button class="btn-link peligro" data-cancelar="${p.id}">Cancelar</button>` : ''}
      </td>
    </tr>
    ${abierto === p.id ? `<tr class="detalle"><td colspan="8">
        ${p.items.map((i) => `<div>${i.cantidad} × ${esc(i.nombre)} — ${pesos(i.precio)} c/u</div>`).join('')}
        <div class="nota">Ganancia del pedido: ${pesos(p.ganancia)} · Vence: ${fechaCorta(p.vence)} · Abonos: ${p.abonos.length}</div>
      </td></tr>` : ''}`).join('');

  contenido.innerHTML = `
    <header class="encabezado"><h2>Pedidos</h2><a class="btn btn-primario" href="nuevo-pedido.html">+ Nuevo Pedido</a></header>
    <div class="filtros">${chips}</div>
    <div class="tabla-envoltura">
      <table class="tabla">
        <thead><tr><th>#</th><th>Cliente</th><th>Fecha</th><th>Medio</th><th class="num">Total</th><th class="num">Saldo</th><th>Estado</th><th></th></tr></thead>
        <tbody>${filas}</tbody>
      </table>${lista.length ? '' : '<p class="vacio">No hay pedidos en este estado.</p>'}
    </div>`;
}

contenido.addEventListener('click', (e) => {
  const d = e.target.dataset;
  if (d.filtro) { filtro = d.filtro; pintarPedidos(); }
  if (d.detalle) { abierto = abierto === Number(d.detalle) ? null : Number(d.detalle); pintarPedidos(); }
  if (d.entregar) { cambiarEstadoPedido(Number(d.entregar), 'entregado'); avisar('Pedido entregado'); pintarPedidos(); }
  if (d.cancelar && confirm(`¿Cancelar el pedido #${d.cancelar}? Se devolverá el stock.`)) {
    cambiarEstadoPedido(Number(d.cancelar), 'cancelado'); avisar('Pedido cancelado'); pintarPedidos();
  }
});
pintarPedidos();
