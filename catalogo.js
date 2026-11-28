/* Catálogo: buscar, filtrar, crear, editar y eliminar productos */
let busqueda = '';
let categoria = '';
let editandoId = null;     // null = nuevo producto
let formularioAbierto = false;

const contenido = document.getElementById('contenido');

function pintarCatalogo() {
  const cats = [...new Set(getProductos().map((p) => p.categoria))].sort();
  contenido.innerHTML = `
    <header class="encabezado">
      <h2>Catálogo de productos</h2>
      <button class="btn btn-primario" id="btn-nuevo">+ Nuevo producto</button>
    </header>
    <div id="zona-form"></div>
    <div class="filtros">
      <input type="search" id="buscar" placeholder="Buscar producto…" value="${esc(busqueda)}" aria-label="Buscar producto">
      <select id="filtro-cat" aria-label="Filtrar por categoría">
        <option value="">Todas las categorías</option>
        ${cats.map((c) => `<option ${c === categoria ? 'selected' : ''}>${esc(c)}</option>`).join('')}
      </select>
    </div>
    <div class="tabla-envoltura" id="zona-tabla"></div>
    <datalist id="cats">${cats.map((c) => `<option value="${esc(c)}">`).join('')}</datalist>`;

  document.getElementById('btn-nuevo').onclick = () => abrirFormulario(null);
  document.getElementById('buscar').oninput = (e) => { busqueda = e.target.value; pintarTabla(); };
  document.getElementById('filtro-cat').onchange = (e) => { categoria = e.target.value; pintarTabla(); };
  pintarTabla();
  pintarFormulario();
}

function pintarTabla() {
  const lista = getProductos().filter((p) => (!categoria || p.categoria === categoria) && p.nombre.toLowerCase().includes(busqueda.toLowerCase()));
  const margen = (p) => Math.round(((p.precio - p.costo) / p.precio) * 100);
  document.getElementById('zona-tabla').innerHTML = `
    <table class="tabla">
      <thead><tr><th>Producto</th><th>Categoría</th><th>Marca</th><th class="num">Costo</th><th class="num">Precio</th><th class="num">Margen</th><th class="num">Stock</th><th></th></tr></thead>
      <tbody>${lista.map((p) => `
        <tr>
          <td>${esc(p.nombre)}</td><td>${esc(p.categoria)}</td><td>${esc(p.marca)}</td>
          <td class="num">${pesos(p.costo)}</td><td class="num">${pesos(p.precio)}</td><td class="num">${margen(p)}%</td>
          <td class="num${p.stock <= 3 ? ' texto-alerta' : ''}">${p.stock}</td>
          <td class="acciones-fila">
            <button class="btn-link" data-editar="${p.id}">Editar</button>
            <button class="btn-link peligro" data-eliminar="${p.id}">Eliminar</button>
          </td>
        </tr>`).join('')}</tbody>
    </table>${lista.length ? '' : '<p class="vacio">No hay productos que coincidan.</p>'}`;
}

function abrirFormulario(id) { editandoId = id; formularioAbierto = true; pintarFormulario(); }

function pintarFormulario() {
  const zona = document.getElementById('zona-form');
  if (!formularioAbierto) { zona.innerHTML = ''; return; }
  const p = editandoId ? getProductos().find((x) => x.id === editandoId) : { nombre: '', categoria: '', marca: '', costo: '', precio: '', stock: '' };
  zona.innerHTML = `
    <form class="panel formulario" id="form-producto">
      <h3>${editandoId ? 'Editar producto' : 'Nuevo producto'}</h3>
      <div class="rejilla-form">
        <label>Nombre<input name="nombre" value="${esc(p.nombre)}" required></label>
        <label>Categoría<input name="categoria" value="${esc(p.categoria)}" list="cats" required></label>
        <label>Marca<input name="marca" value="${esc(p.marca)}" required></label>
        <label>Costo<input name="costo" type="number" min="1" value="${p.costo}" required></label>
        <label>Precio de venta<input name="precio" type="number" min="1" value="${p.precio}" required></label>
        <label>Stock<input name="stock" type="number" min="0" value="${p.stock}" required></label>
      </div>
      <div class="acciones">
        <button type="submit" class="btn btn-primario">Guardar</button>
        <button type="button" class="btn btn-sec" id="btn-cancelar">Cancelar</button>
      </div>
    </form>`;
  document.getElementById('btn-cancelar').onclick = () => { formularioAbierto = false; pintarFormulario(); };
  document.getElementById('form-producto').onsubmit = (e) => {
    e.preventDefault();
    const f = e.target;
    const datos = { nombre: f.nombre.value, categoria: f.categoria.value, marca: f.marca.value, costo: Number(f.costo.value), precio: Number(f.precio.value), stock: Number(f.stock.value) };
    if (intentar(() => guardarProducto(datos, editandoId), editandoId ? 'Producto actualizado' : 'Producto creado')) {
      formularioAbierto = false;
      pintarCatalogo();
    }
  };
}

// Delegación de eventos: un solo "escuchador" para todos los botones de la tabla
contenido.addEventListener('click', (e) => {
  const ed = e.target.dataset.editar, el = e.target.dataset.eliminar;
  if (ed) abrirFormulario(Number(ed));
  if (el) {
    const p = getProductos().find((x) => x.id === Number(el));
    if (confirm(`¿Eliminar "${p.nombre}"?`)) { eliminarProducto(p.id); avisar('Producto eliminado'); pintarCatalogo(); }
  }
});
pintarCatalogo();
