/* Página de resumen (index.html): indicadores, gráfico, cobros urgentes y top 3 de productos */
function pintarResumen() {
  const r = getResumen();
  const cobros = r.cobros_urgentes.map((c) => {
    const e = etiquetaVencimiento(c.dias_vencido);
    return `<li><span>${esc(c.cliente)}</span><span class="monto">${pesos(c.saldo)}</span>${insignia(e.nivel, e.texto)}</li>`;
  }).join('') || '<li class="vacio">No hay cobros pendientes 🎉</li>';

  document.getElementById('contenido').innerHTML = `
    <header class="encabezado">
      <h2>Resumen de ${nombreMes(r.mes)}</h2>
      <a class="btn btn-primario" href="nuevo-pedido.html">+ Nuevo Pedido</a>
    </header>

    <section class="fila-kpi">
      ${kpi('Ventas del mes', pesos(r.ventas_mes))}
      ${kpi('Ganancia', pesos(r.ganancia_mes))}
      ${kpi('Por cobrar', pesos(r.por_cobrar))}
      ${kpi('Pedidos pendientes', r.pedidos_pendientes)}
    </section>

    <section class="fila-2">
      <article class="panel">
        <h3>Ingresos y costos, últimos 6 meses</h3>
        ${graficoBarras(r.ingresos_costos)}
      </article>
      <article class="panel">
        <h3 class="subrayado">Cobros más urgentes</h3>
        <ul class="lista-cobros">${cobros}</ul>
      </article>
    </section>

    <section class="panel">
      <h3>Top 3 Productos más rentables del mes</h3>
      ${barrasHorizontales(r.top_productos.map((p) => ({ etiqueta: p.nombre, valor: p.ganancia })))}
    </section>`;
}
pintarResumen();
