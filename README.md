# Mi Negocio · Gestión comercial y financiera básica para venta por catálogo

Páginas web (HTML, CSS y JavaScript) para administrar un negocio de venta de productos por catálogo: catálogo, pedidos, cartera (abonos y saldos), ingresos y costos, y reportes de rentabilidad.

## Archivos (todos en la misma carpeta, sin subcarpetas)

| Archivo | Contenido |
|---|---|
| `index.html` | Resumen del mes (indicadores, gráfico de 6 meses, cobros urgentes, top 3 de productos) |
| `catalogo.html` | Consultar, crear, editar y eliminar productos |
| `pedidos.html` | Lista de pedidos, marcar entregados o cancelar |
| `nuevo-pedido.html` | Formulario para registrar un pedido |
| `cartera.html` | Saldos pendientes y registro de abonos |
| `ingresos.html` | Libro de ingresos y costos del mes |
| `reportes.html` | Más vendidos, más rentables y rentabilidad por medio de venta |
| `styles.css` | Estilos (tema oscuro, adaptable a celular) |
| `datos.js` | Datos de ejemplo (noviembre de 2026) |
| `almacen.js` | Reglas del negocio, cálculos y guardado en el navegador (localStorage) |
| `ui.js` | Menú, formato de pesos y fechas, gráficos y avisos |
| `resumen.js`, `catalogo.js`, `pedidos.js`, `nuevo-pedido.js`, `cartera.js`, `ingresos.js`, `reportes.js` | Lógica de cada página |

## Cómo usarlo

- **En el computador:** abra `index.html` con doble clic. No requiere instalar nada.
- **En internet (GitHub Pages):** suba estos archivos a la raíz del repositorio y active *Settings → Pages → Deploy from a branch → main → /(root)*.

Los cambios que se hagan (pedidos, abonos, productos) se guardan en el navegador. El botón *Restaurar datos de ejemplo* del menú vuelve al estado inicial.
