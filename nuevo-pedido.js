/* Nuevo pedido: cliente, medio, fecha de pago y lista de productos con total y ganancia */
let lineas = [];            // [{ producto_id, cantidad }]
let clienteId = '';
let medio = MEDIOS[0];
let vence = '';
const contenido = document.getElementById('contenido');

function pintarFormulario() {
  const productos = getProductos();
  const detalle = lineas.map((l) => ({ ...l, producto: productos.find((p) => p.id === l.producto_id) }));
  const total = detalle.reduce((s, l) => s + l.producto.precio * l.cantidad, 0);
  const ganancia = detalle.reduce((s, l) => s + (l.producto.precio - l.producto.costo) * l.cantidad, 0);

  contenido.innerHTML = `
    <header class="encabezado"><h2>Nuevo pedido</h2></header>
    <form class="panel formulario" id="form-pedido">
      <div class="rejilla-form">
        <label>Cliente
          <select id="cliente" required>
            <option value="">Seleccione…</option>
            ${getClientes().map((c) => `<option value="${c.id}" ${String(c.id) === clienteId ? 'selected' : ''}>${esc(c.nombre)}</option>`).join('')}
          </select>
        </label>
        <label>Medio de venta
          <select id="medio">${MEDIOS.map((m) => `<option ${m === medio ? 'selected' : ''}>${m}</option>`).join('')}</select>
        </label>
        <label>Fecha de pago acordada<input type="date" id="vence" min="${HOY}" value="${vence}" required></label>
      </div>
      <button type="button" class="btn-link" id="btn-cliente-nuevo">+ Registrar un cliente nuevo</button>

      <h3>Productos</h3>
      <div class="filtros">
        <select id="producto" aria-label="Producto">
          <option value="">Elija un producto…</option>
          ${productos.map((p) => `<option value="${p.id}" ${p.stock === 0 ? 'disabled' : ''}>${esc(p.nombre)} — ${pesos(p.precio)} (stock ${p.stock})</option>`).join('')}
        </select>
        <button type="button" class="btn btn-sec" id="btn-agregar">Agregar</button>
      </div>

      ${detalle.length ? `
      <table class="tabla">
        <thead><tr><th>Producto</th><th class="num">Precio</th><th class="num">Cantidad</th><th class="num">Subtotal</th><th></th></tr></thead>
        <tbody>${detalle.map((l) => `
          <tr>
            <td>${esc(l.producto.nombre)}</td><td class="num">${pesos(l.producto.precio)}</td>
            <td class="num"><input class="cant" type="number" min="1" max="${l.producto.stock}" value="${l.cantidad}" data-cantidad="${l.producto_id}"></td>
            <td class="num">${pesos(l.producto.precio * l.cantidad)}</td>
            <td><button type="button" class="btn-link peligro" data-quitar="${l.producto_id}">Quitar</button></td>
          </tr>`).join('')}</tbody>
      </table>` : ''}

      <div class="totales"><span>Total: <strong>${pesos(total)}</strong></span><span>Ganancia estimada: <strong>${pesos(ganancia)}</strong></span></div>
      <div class="acciones">
        <button type="submit" class="btn btn-primario">Registrar pedido</button>
        <a class="btn btn-sec" href="pedidos.html">Cancelar</a>
      </div>
    </form>
    <div id="zona-cliente"></div>`;

  document.getElementById('cliente').onchange = (e) => {
    clienteId = e.target.value;
    const c = getClientes().find((x) => x.id === Number(clienteId));
    if (c) { medio = c.medio; pintarFormulario(); }
  };
  document.getElementById('medio').onchange = (e) => { medio = e.target.value; };
  document.getElementById('vence').onchange = (e) => { vence = e.target.value; };

  document.getElementById('btn-agregar').onclick = () => {
    const id = Number(document.getElementById('producto').value);
    if (!id) return;
    const existente = lineas.find((l) => l.producto_id === id);
    if (existente) existente.cantidad += 1; else lineas.push({ producto_id: id, cantidad: 1 });
    pintarFormulario();
  };
  document.getElementById('btn-cliente-nuevo').onclick = pintarClienteNuevo;
  document.getElementById('form-pedido').onsubmit = (e) => {
    e.preventDefault();
    const ok = intentar(() => crearPedido({ cliente_id: Number(clienteId), medio, vence, items: lineas }), 'Pedido registrado');
    if (ok) setTimeout(() => { location.href = 'pedidos.html'; }, 700);
  };
}

function pintarClienteNuevo() {
  document.getElementById('zona-cliente').innerHTML = `
    <form class="panel formulario" id="form-cliente">
      <h3>Nuevo cliente</h3>
      <div class="rejilla-form">
        <label>Nombre<input name="nombre" required></label>
        <label>Teléfono<input name="telefono"></label>
        <label>¿Cómo llegó?<select name="medio">${MEDIOS.map((m) => `<option>${m}</option>`).join('')}</select></label>
      </div>
      <div class="acciones">
        <button type="submit" class="btn btn-primario">Guardar cliente</button>
        <button type="button" class="btn btn-sec" id="btn-cancelar-cliente">Cancelar</button>
      </div>
    </form>`;
  document.getElementById('btn-cancelar-cliente').onclick = () => { document.getElementById('zona-cliente').innerHTML = ''; };
  document.getElementById('form-cliente').onsubmit = (e) => {
    e.preventDefault();
    const f = e.target;
    try {
      const c = crearCliente({ nombre: f.nombre.value, telefono: f.telefono.value, medio: f.medio.value });
      clienteId = String(c.id); medio = c.medio;
      pintarFormulario(); avisar('Cliente registrado');
    } catch (err) { avisar(err.message, 'error'); }
  };
}

// Delegación de eventos para cantidades y botón "Quitar"
contenido.addEventListener('change', (e) => {
  if (e.target.dataset.cantidad) {
    const l = lineas.find((x) => x.producto_id === Number(e.target.dataset.cantidad));
    l.cantidad = Math.max(1, Number(e.target.value) || 1);
    pintarFormulario();
  }
});
contenido.addEventListener('click', (e) => {
  if (e.target.dataset.quitar) { lineas = lineas.filter((l) => l.producto_id !== Number(e.target.dataset.quitar)); pintarFormulario(); }
});
pintarFormulario();
