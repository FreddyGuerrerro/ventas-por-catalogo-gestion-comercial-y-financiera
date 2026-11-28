/* =====================================================================
   almacen.js · Datos y reglas del negocio
   - Guarda la información en el navegador (localStorage).
   - Calcula totales, ganancia, saldos, cartera, resumen y reportes.
   ===================================================================== */

const HOY = '2026-11-27';                 // fecha de referencia de la demostración (AAAA-MM-DD)
const CLAVE_DATOS = 'mi-negocio-datos-v1';
const MEDIOS = ['Voz a voz', 'WhatsApp', 'Catálogo impreso', 'Campaña callejera'];

let db = null;

function cargarDatos() {
  try {
    const texto = localStorage.getItem(CLAVE_DATOS);
    db = texto ? JSON.parse(texto) : JSON.parse(JSON.stringify(DATOS_INICIALES));
  } catch (e) {
    db = JSON.parse(JSON.stringify(DATOS_INICIALES));
  }
}
function guardarDatos() {
  try { localStorage.setItem(CLAVE_DATOS, JSON.stringify(db)); } catch (e) { /* navegación privada: se trabaja en memoria */ }
}
function reiniciarDatos() {
  try { localStorage.removeItem(CLAVE_DATOS); } catch (e) { /* nada */ }
  cargarDatos();
}
const siguienteId = (lista) => lista.reduce((m, e) => Math.max(m, e.id), 0) + 1;
const exigir = (condicion, mensaje) => { if (!condicion) throw new Error(mensaje); };

/* ---------- Fechas ---------- */
const mesDe = (fecha) => fecha.slice(0, 7);
function diferenciaDias(a, b) {
  return Math.round((new Date(a + 'T00:00:00Z') - new Date(b + 'T00:00:00Z')) / 86400000);
}
function ultimosMeses(mes, n = 6) {
  const [anio, m] = mes.split('-').map(Number);
  const lista = [];
  for (let i = n - 1; i >= 0; i--) lista.push(new Date(Date.UTC(anio, m - 1 - i, 1)).toISOString().slice(0, 7));
  return lista;
}

/* ---------- Cálculos de un pedido ---------- */
const totalPedido = (p) => p.items.reduce((s, i) => s + i.precio * i.cantidad, 0);
const gananciaPedido = (p) => p.items.reduce((s, i) => s + (i.precio - i.costo) * i.cantidad, 0);
const pagadoPedido = (p) => p.abonos.reduce((s, a) => s + a.valor, 0);
const saldoPedido = (p) => totalPedido(p) - pagadoPedido(p);

function enriquecerPedido(p) {
  const cliente = db.clientes.find((c) => c.id === p.cliente_id);
  const saldo = saldoPedido(p);
  return {
    ...p,
    cliente: cliente ? cliente.nombre : 'Cliente eliminado',
    total: totalPedido(p), ganancia: gananciaPedido(p), pagado: pagadoPedido(p), saldo,
    dias_vencido: saldo > 0 && p.estado !== 'cancelado' ? diferenciaDias(HOY, p.vence) : null,
  };
}
const pedidosActivos = () => db.pedidos.filter((p) => p.estado !== 'cancelado');

/* ---------- Consultas ---------- */
const getProductos = () => db.productos;
const getClientes = () => db.clientes;
const getPedidos = () => db.pedidos.map(enriquecerPedido).sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id);
const getMovimientos = () => [...db.movimientos].sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id);

function getCartera() {
  return pedidosActivos().map(enriquecerPedido).filter((p) => p.saldo > 0).sort((a, b) => b.dias_vencido - a.dias_vencido);
}

function productosDelMes(mes) {
  const acum = {};
  for (const p of pedidosActivos().filter((x) => mesDe(x.fecha) === mes)) {
    for (const i of p.items) {
      const a = (acum[i.producto_id] = acum[i.producto_id] || { producto_id: i.producto_id, nombre: i.nombre, unidades: 0, ventas: 0, ganancia: 0 });
      a.unidades += i.cantidad;
      a.ventas += i.precio * i.cantidad;
      a.ganancia += (i.precio - i.costo) * i.cantidad;
    }
  }
  return Object.values(acum);
}

function serieIngresosCostos(mes) {
  return ultimosMeses(mes, 6).map((m) => {
    const delMes = db.movimientos.filter((x) => mesDe(x.fecha) === m);
    const suma = (tipo) => delMes.filter((x) => x.tipo === tipo).reduce((s, x) => s + x.valor, 0);
    return { mes: m, ingresos: suma('ingreso'), costos: suma('costo') };
  });
}

function getResumen() {
  const mes = mesDe(HOY);
  const delMes = pedidosActivos().filter((p) => mesDe(p.fecha) === mes).map(enriquecerPedido);
  const cartera = getCartera();
  return {
    mes, hoy: HOY,
    ventas_mes: delMes.reduce((s, p) => s + p.total, 0),
    ganancia_mes: delMes.reduce((s, p) => s + p.ganancia, 0),
    por_cobrar: cartera.reduce((s, p) => s + p.saldo, 0),
    pedidos_pendientes: db.pedidos.filter((p) => p.estado === 'pendiente').length,
    ingresos_costos: serieIngresosCostos(mes),
    cobros_urgentes: cartera.slice(0, 3),
    top_productos: productosDelMes(mes).sort((a, b) => b.ganancia - a.ganancia).slice(0, 3),
  };
}

function getReportes() {
  const mes = mesDe(HOY);
  const productos = productosDelMes(mes);
  const delMes = pedidosActivos().filter((p) => mesDe(p.fecha) === mes).map(enriquecerPedido);
  return {
    mes,
    mas_vendidos: [...productos].sort((a, b) => b.unidades - a.unidades || b.ventas - a.ventas).slice(0, 5),
    mas_rentables: [...productos].sort((a, b) => b.ganancia - a.ganancia).slice(0, 5),
    por_medio: MEDIOS.map((medio) => {
      const ps = delMes.filter((p) => p.medio === medio);
      return { medio, pedidos: ps.length, ventas: ps.reduce((s, p) => s + p.total, 0), ganancia: ps.reduce((s, p) => s + p.ganancia, 0) };
    }).sort((a, b) => b.ganancia - a.ganancia),
    ingresos_por_mes: serieIngresosCostos(mes),
    cartera_vencida: getCartera().filter((p) => p.dias_vencido > 0).reduce((s, p) => s + p.saldo, 0),
  };
}

/* ---------- Operaciones (validan y guardan) ---------- */
function validarProducto(p) {
  exigir(p.nombre && p.nombre.trim(), 'El nombre es obligatorio');
  exigir(p.categoria && p.categoria.trim(), 'La categoría es obligatoria');
  exigir(p.marca && p.marca.trim(), 'La marca es obligatoria');
  exigir(p.costo > 0, 'El costo debe ser mayor que cero');
  exigir(p.precio > 0, 'El precio debe ser mayor que cero');
  exigir(Number.isInteger(p.stock) && p.stock >= 0, 'El stock debe ser un entero mayor o igual a cero');
}
function guardarProducto(datos, id) {
  validarProducto(datos);
  const limpio = { nombre: datos.nombre.trim(), categoria: datos.categoria.trim(), marca: datos.marca.trim(), costo: datos.costo, precio: datos.precio, stock: datos.stock };
  if (id) Object.assign(db.productos.find((p) => p.id === id), limpio);
  else db.productos.push({ id: siguienteId(db.productos), ...limpio });
  guardarDatos();
}
function eliminarProducto(id) {
  db.productos = db.productos.filter((p) => p.id !== id);
  guardarDatos();
}

function crearCliente(datos) {
  exigir(datos.nombre && datos.nombre.trim(), 'El nombre del cliente es obligatorio');
  exigir(MEDIOS.includes(datos.medio), 'Elija un medio válido');
  const nuevo = { id: siguienteId(db.clientes), nombre: datos.nombre.trim(), telefono: (datos.telefono || '').trim(), medio: datos.medio };
  db.clientes.push(nuevo);
  guardarDatos();
  return nuevo;
}

function crearPedido({ cliente_id, medio, vence, items }) {
  exigir(db.clientes.some((c) => c.id === cliente_id), 'Seleccione un cliente');
  exigir(MEDIOS.includes(medio), 'Seleccione el medio de venta');
  exigir(vence && vence >= HOY, 'La fecha de pago debe ser hoy o posterior');
  exigir(items.length > 0, 'Agregue al menos un producto');
  // Se guardan precio y costo vigentes para que el histórico no cambie si el catálogo se actualiza
  const lineas = items.map((it) => {
    const prod = db.productos.find((p) => p.id === it.producto_id);
    exigir(prod, 'Producto inexistente');
    exigir(Number.isInteger(it.cantidad) && it.cantidad > 0, 'La cantidad debe ser un entero mayor que cero');
    exigir(prod.stock >= it.cantidad, `Stock insuficiente de "${prod.nombre}" (disponible: ${prod.stock})`);
    return { producto_id: prod.id, nombre: prod.nombre, cantidad: it.cantidad, precio: prod.precio, costo: prod.costo };
  });
  lineas.forEach((l) => { db.productos.find((p) => p.id === l.producto_id).stock -= l.cantidad; });
  db.pedidos.push({ id: siguienteId(db.pedidos), cliente_id, fecha: HOY, vence, medio, estado: 'pendiente', items: lineas, abonos: [] });
  guardarDatos();
}

function cambiarEstadoPedido(id, estado) {
  const p = db.pedidos.find((x) => x.id === id);
  if (estado === 'cancelado' && p.estado !== 'cancelado') {
    p.items.forEach((l) => { const prod = db.productos.find((x) => x.id === l.producto_id); if (prod) prod.stock += l.cantidad; });
  }
  p.estado = estado;
  guardarDatos();
}

function registrarAbono(id, valor) {
  const p = db.pedidos.find((x) => x.id === id);
  exigir(p.estado !== 'cancelado', 'No se registran abonos en un pedido cancelado');
  exigir(valor > 0, 'El valor del abono debe ser mayor que cero');
  const saldo = saldoPedido(p);
  exigir(valor <= saldo, `El abono supera el saldo pendiente (${pesos(saldo)})`);
  p.abonos.push({ fecha: HOY, valor });
  // Todo abono genera un ingreso en el libro de ingresos y costos
  db.movimientos.push({ id: siguienteId(db.movimientos), fecha: HOY, tipo: 'ingreso', concepto: `Abono pedido #${p.id}`, valor, pedido_id: p.id });
  guardarDatos();
}

function crearMovimiento({ tipo, concepto, valor }) {
  exigir(['ingreso', 'costo'].includes(tipo), 'Tipo inválido');
  exigir(concepto && concepto.trim(), 'El concepto es obligatorio');
  exigir(valor > 0, 'El valor debe ser mayor que cero');
  db.movimientos.push({ id: siguienteId(db.movimientos), fecha: HOY, tipo, concepto: concepto.trim(), valor });
  guardarDatos();
}
function eliminarMovimiento(id) {
  db.movimientos = db.movimientos.filter((m) => m.id !== id);
  guardarDatos();
}

cargarDatos();
