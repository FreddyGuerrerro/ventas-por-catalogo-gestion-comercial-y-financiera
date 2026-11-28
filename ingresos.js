/* Ingresos y costos: libro de movimientos del mes y saldo de caja */
let tipoFiltro = 'todos';
const contenido = document.getElementById('contenido');
const MES = mesDe(HOY);

function pintarIngresos() {
  const delMes = getMovimientos().filter((m) => m.fecha.startsWith(MES));
  const suma = (t) => delMes.filter((m) => m.tipo === t).reduce((s, m) => s + m.valor, 0);
  const ingresos = suma('ingreso'), costos = suma('costo');
  const lista = tipoFiltro === 'todos' ? delMes : delMes.filter((m) => m.tipo === tipoFiltro);
  const chip = (t, texto) => `<button class="chip${tipoFiltro === t ? ' chip-activo' : ''}" data-tipo="${t}">${texto}</button>`;

  contenido.innerHTML = `
    <header class="encabezado"><h2>Ingresos y costos de ${nombreMes(MES)}</h2></header>
    <section class="fila-kpi fila-kpi-3">
      ${kpi('Ingresos cobrados', pesos(ingresos))}${kpi('Costos y gastos', pesos(costos))}${kpi('Saldo de caja', pesos(ingresos - costos), true)}
    </section>

    <form class="panel formulario en-linea" id="form-mov">
      <h3>Registrar movimiento</h3>
      <div class="rejilla-form">
        <label>Tipo<select name="tipo"><option value="costo">Costo / gasto</option><option value="ingreso">Ingreso</option></select></label>
        <label>Concepto<input name="concepto" placeholder="Ej.: Compra catálogo" required></label>
        <label>Valor<input name="valor" type="number" min="1" required></label>
      </div>
      <button class="btn btn-primario" type="submit">Guardar</button>
    </form>

    <div class="filtros">${chip('todos', 'Todos')}${chip('ingreso', 'Ingresos')}${chip('costo', 'Costos')}</div>
    <div class="tabla-envoltura">
      <table class="tabla">
        <thead><tr><th>Fecha</th><th>Tipo</th><th>Concepto</th><th class="num">Valor</th><th></th></tr></thead>
        <tbody>${lista.map((m) => `
          <tr>
            <td>${fechaCorta(m.fecha)}</td>
            <td>${insignia(m.tipo === 'ingreso' ? 'ok' : 'alerta', m.tipo)}</td>
            <td>${esc(m.concepto)}</td><td class="num">${pesos(m.valor)}</td>
            <td>${m.pedido_id ? '' : `<button class="btn-link peligro" data-eliminar="${m.id}">Eliminar</button>`}</td>
          </tr>`).join('')}</tbody>
      </table>${lista.length ? '' : '<p class="vacio">No hay movimientos.</p>'}
    </div>`;

  document.getElementById('form-mov').onsubmit = (e) => {
    e.preventDefault();
    const f = e.target;
    if (intentar(() => crearMovimiento({ tipo: f.tipo.value, concepto: f.concepto.value, valor: Number(f.valor.value) }), 'Movimiento registrado')) pintarIngresos();
  };
}

contenido.addEventListener('click', (e) => {
  if (e.target.dataset.tipo) { tipoFiltro = e.target.dataset.tipo; pintarIngresos(); }
  if (e.target.dataset.eliminar && confirm('¿Eliminar este movimiento?')) {
    eliminarMovimiento(Number(e.target.dataset.eliminar)); avisar('Movimiento eliminado'); pintarIngresos();
  }
});
pintarIngresos();
