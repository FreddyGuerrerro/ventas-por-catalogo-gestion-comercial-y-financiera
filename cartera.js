/* Cartera: saldos pendientes ordenados por mora y registro de abonos */
const contenido = document.getElementById('contenido');

function pintarCartera() {
  const cartera = getCartera();
  const total = cartera.reduce((s, p) => s + p.saldo, 0);
  const vencida = cartera.filter((p) => p.dias_vencido > 0).reduce((s, p) => s + p.saldo, 0);
  const clientesConSaldo = new Set(cartera.map((p) => p.cliente_id)).size;

  const filas = cartera.map((p) => {
    const e = etiquetaVencimiento(p.dias_vencido);
    const texto = p.dias_vencido > 0 ? `Vencido ${e.texto}` : e.texto;
    return `<tr>
      <td>${esc(p.cliente)} <span class="nota">#${p.id}</span></td>
      <td>${fechaCorta(p.vence)}</td>
      <td>${insignia(e.nivel, texto)}</td>
      <td class="num">${pesos(p.total)}</td>
      <td class="num"><strong>${pesos(p.saldo)}</strong></td>
      <td class="abono">
        <input type="number" min="1" max="${p.saldo}" placeholder="Valor" id="abono-${p.id}" aria-label="Abono del pedido ${p.id}">
        <button class="btn btn-sec" data-abonar="${p.id}">Abonar</button>
        <button class="btn-link" data-todo="${p.id}">Pagó todo</button>
      </td>
    </tr>`;
  }).join('');

  contenido.innerHTML = `
    <header class="encabezado"><h2>Cartera</h2></header>
    <section class="fila-kpi fila-kpi-3">
      ${kpi('Total por cobrar', pesos(total))}${kpi('Cartera vencida', pesos(vencida))}${kpi('Clientes con saldo', clientesConSaldo)}
    </section>
    <div class="tabla-envoltura">
      <table class="tabla">
        <thead><tr><th>Cliente</th><th>Vence</th><th>Estado de cobro</th><th class="num">Total</th><th class="num">Saldo</th><th>Registrar abono</th></tr></thead>
        <tbody>${filas}</tbody>
      </table>${cartera.length ? '' : '<p class="vacio">No hay saldos pendientes.</p>'}
    </div>`;
}

contenido.addEventListener('click', (e) => {
  const d = e.target.dataset;
  if (d.abonar) {
    const valor = Number(document.getElementById('abono-' + d.abonar).value);
    if (intentar(() => registrarAbono(Number(d.abonar), valor), 'Abono registrado')) pintarCartera();
  }
  if (d.todo) {
    const p = getCartera().find((x) => x.id === Number(d.todo));
    if (intentar(() => registrarAbono(p.id, p.saldo), 'Pedido pagado por completo')) pintarCartera();
  }
});
pintarCartera();
