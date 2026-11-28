/* =====================================================================
   ui.js · Utilidades de interfaz compartidas por todas las páginas
   ===================================================================== */

/* ---------- Formato ---------- */
function pesos(valor) {
  const n = Math.round(Number(valor) || 0);
  return (n < 0 ? '-$' : '$') + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
const NOMBRES_MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function nombreMes(aaaamm) {
  const n = NOMBRES_MES[Number(aaaamm.slice(5, 7)) - 1] || '';
  return n.charAt(0).toUpperCase() + n.slice(1);
}
const mesCorto = (aaaamm) => (NOMBRES_MES[Number(aaaamm.slice(5, 7)) - 1] || '').slice(0, 3);
function fechaCorta(f) { const [a, m, d] = f.split('-'); return `${d}/${m}/${a}`; }

/** Días de mora → texto y nivel de urgencia (positivo = vencido, 0 = hoy, negativo = faltan días). */
function etiquetaVencimiento(dias) {
  if (dias === null || dias === undefined) return { texto: '—', nivel: 'neutro' };
  if (dias === 0) return { texto: 'Hoy', nivel: 'hoy' };
  if (dias < 0) return { texto: `En ${-dias} días`, nivel: 'ok' };
  return { texto: `${dias} días`, nivel: dias >= 7 ? 'critico' : 'alerta' };
}

/** Escapa texto antes de insertarlo como HTML (evita inyección de código). */
function esc(t) {
  return String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- Componentes en HTML ---------- */
const kpi = (titulo, valor, destacado) =>
  `<div class="kpi${destacado ? ' kpi-destacado' : ''}"><span class="kpi-titulo">${esc(titulo)}</span><strong class="kpi-valor">${esc(valor)}</strong></div>`;

const insignia = (nivel, texto) => `<span class="insignia insignia-${nivel}">${esc(texto)}</span>`;

function graficoBarras(datos) {
  const max = Math.max(1, ...datos.flatMap((d) => [d.ingresos, d.costos]));
  const grupos = datos.map((d) => `
    <div class="grafico-grupo">
      <div class="grafico-barras">
        <div class="barra barra-ingreso" style="height:${(d.ingresos / max) * 100}%" title="Ingresos ${mesCorto(d.mes)}: ${pesos(d.ingresos)}"></div>
        <div class="barra barra-costo" style="height:${(d.costos / max) * 100}%" title="Costos ${mesCorto(d.mes)}: ${pesos(d.costos)}"></div>
      </div>
      <span class="grafico-mes">${mesCorto(d.mes)}</span>
    </div>`).join('');
  return `<div class="grafico" role="img" aria-label="Ingresos y costos de los últimos seis meses">${grupos}</div>
    <div class="leyenda"><span><i class="punto punto-ingreso"></i> Ingresos</span><span><i class="punto punto-costo"></i> Costos</span></div>`;
}

function barrasHorizontales(filas, formato = pesos) {
  if (!filas.length) return '<p class="vacio">Sin datos en el periodo</p>';
  const max = Math.max(1, ...filas.map((f) => f.valor));
  return `<div class="ranking">${filas.map((f) => `
    <div class="ranking-fila">
      <span class="ranking-nombre" title="${esc(f.etiqueta)}">${esc(f.etiqueta)}</span>
      <div class="ranking-pista"><div class="ranking-barra" style="width:${(f.valor / max) * 100}%"></div></div>
      <span class="ranking-valor">${formato(f.valor)}</span>
    </div>`).join('')}</div>`;
}

/* ---------- Aviso emergente ---------- */
let temporizadorAviso = null;
function avisar(texto, tipo = 'ok') {
  let t = document.getElementById('aviso');
  if (!t) { t = document.createElement('div'); t.id = 'aviso'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.className = `toast toast-${tipo}`;
  t.textContent = texto;
  t.style.display = 'block';
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => { t.style.display = 'none'; }, 3500);
}

/** Ejecuta una operación; si falla muestra el error en un aviso en lugar de romper la página. */
function intentar(operacion, mensajeOk) {
  try { const r = operacion(); if (mensajeOk) avisar(mensajeOk); return true; }
  catch (e) { avisar(e.message, 'error'); return false; }
}

/* ---------- Menú lateral (se dibuja igual en todas las páginas) ---------- */
const MENU = [
  { href: 'index.html', clave: 'resumen', texto: 'Resumen', icono: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
  { href: 'catalogo.html', clave: 'catalogo', texto: 'Catálogo', icono: 'M8 3 3 6l2 4 2-1v11h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0z' },
  { href: 'pedidos.html', clave: 'pedidos', texto: 'Pedidos', icono: 'M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0' },
  { href: 'cartera.html', clave: 'cartera', texto: 'Cartera', icono: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 2.7-5 6-5s6 2 6 5M17 11a3 3 0 1 0 0-6M21 20c0-2.5-1.6-4.2-4-4.8' },
  { href: 'ingresos.html', clave: 'ingresos', texto: 'Ingresos y Costos', icono: 'M4 7h16v10H4zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z' },
  { href: 'reportes.html', clave: 'reportes', texto: 'Reportes', icono: 'M5 20V11M12 20V4M19 20v-6' },
];

function dibujarMenu() {
  const activa = document.body.dataset.pagina;
  const nav = document.getElementById('menu');
  nav.innerHTML = '<h1 class="marca">Mi Negocio</h1>' + MENU.map((m) => `
    <a href="${m.href}" class="menu-item${m.clave === activa ? ' activo' : ''}">
      <svg class="icono" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${m.icono}"/></svg>
      <span>${m.texto}</span>
    </a>`).join('') + '<button class="btn-link menu-reinicio" id="btn-reiniciar" title="Borra los cambios y vuelve a los datos de ejemplo">Restaurar datos de ejemplo</button>';
  document.getElementById('btn-reiniciar').addEventListener('click', () => {
    if (confirm('¿Restaurar los datos de ejemplo? Se perderán los cambios hechos en este navegador.')) { reiniciarDatos(); location.reload(); }
  });
}
document.addEventListener('DOMContentLoaded', dibujarMenu);
