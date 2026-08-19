# Paradise Nursery Shopping Application

Paradise Nursery es una aplicación web de comercio electrónico interactiva desarrollada con React y Redux Toolkit para amantes de las plantas de interior.

## Descripción del Proyecto
La aplicación permite a los usuarios explorar distintas categorías de plantas de interior, ver sus detalles principales (imagen, nombre y precio), agregarlas a un carrito de compras y gestionar su pedido en tiempo real.

## Características Principales
- **Página de Inicio (Landing Page):** Presentación elegante de la empresa con imagen de fondo y botón de acceso directo "Comenzar".
- **Información de la Empresa (About Us):** Sección detallada sobre la misión de Paradise Nursery.
- **Catálogo de Productos (ProductList):** Organizado en 3 categorías con al menos 6 plantas por categoría.
  - Botón "Agregar al Carrito" que se desactiva una vez añadido el producto.
  - Contador dinámico en la barra de navegación que muestra la cantidad de productos en el carrito.
- **Gestión de Carrito (CartItem & CartSlice):** 
  - Cálculo dinámico del costo total del carrito y subtotal por planta.
  - Botones para incrementar `+` y decrementar `-` cantidades.
  - Botón para eliminar productos del carrito.
  - Botones para continuar comprando o proceder al pago (Checkout).

## Tecnologías Utilizadas
- React.js
- Redux Toolkit (para la gestión del estado global del carrito)
- CSS3 / HTML5
