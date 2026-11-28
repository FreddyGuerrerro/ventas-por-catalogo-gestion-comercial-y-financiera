/* Reportes: rankings, rentabilidad por medio de venta y evolución de ingresos y costos */
const r = getReportes();
document.getElementById('contenido').innerHTML = `
  <header class="encabezado"><h2>Reportes de ${nombreMes(r.mes)}</h2></header>
  <section class="fila-kpi fila-kpi-3">
    ${kpi('Cartera vencida', pesos(r.cartera_vencida))}
    ${kpi('Medio más rentable', r.por_medio[0] ? r.por_medio[0].medio : '—')}
    ${kpi('Producto más vendido', r.mas_vendidos[0] ? r.mas_vendidos[0].nombre : '—')}
  </section>

  <section class="fila-2 iguales">
    <article class="panel"><h3>Productos más vendidos (unidades)</h3>
      ${barrasHorizontales(r.mas_vendidos.map((p) => ({ etiqueta: p.nombre, valor: p.unidades })), (v) => v + ' uds')}
    </article>
    <article class="panel"><h3>Productos más rentables</h3>
      ${barrasHorizontales(r.mas_rentables.map((p) => ({ etiqueta: p.nombre, valor: p.ganancia })))}
    </article>
  </section>

  <section class="panel">
    <h3>Rentabilidad por medio de venta</h3>
    <div class="tabla-envoltura">
      <table class="tabla">
        <thead><tr><th>Medio</th><th class="num">Pedidos</th><th class="num">Ventas</th><th class="num">Ganancia</th><th class="num">Margen</th></tr></thead>
        <tbody>${r.por_medio.map((m) => `
          <tr><td>${esc(m.medio)}</td><td class="num">${m.pedidos}</td><td class="num">${pesos(m.ventas)}</td>
          <td class="num">${pesos(m.ganancia)}</td><td class="num">${m.ventas ? Math.round((m.ganancia / m.ventas) * 100) : 0}%</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  </section>

  <section class="panel"><h3>Ingresos y costos por periodo</h3>${graficoBarras(r.ingresos_por_mes)}</section>`;
