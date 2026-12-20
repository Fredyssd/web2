# DW-Octubre-2026 - Nexusstore

La págna Nexusstore es un proyecto práctico de desarrollo web que simula una tienda de videojuegos, se incluye un catálogo de juegos  con filtros, ofertas, reseña un carrito de compra y una página de registro.

El proyecto está desarrollado con HTML, CSS y JavaScrip, se comparte la hoja de estilos css/main.css y el archivo javascript js/main.js para todas las páginas.

### Interacciones

## Todas las páginas 

-Menú desplegable de usuario, el botón de perfil alterna la clase activo, al hacer clic afuera del meú esste se cierra

-Contador del carrito, lee el número de videojuegos añadidos desde el carrusel.

## Página de inicio - index.html

-El carrusel cambia de videojuego cada 4 segundos con la información de cada juego. Las flechas permiten seleccionar manualmente de un juego a otro.

-El carrito obtiene los juegos mediante el array que compone al carrusel.


## Página catálogo categoria.html

-En las opciones se puede seleccionar el orden, la visualización y aplicar filtros a los juegos.

-Los botones permiten aplicar y borrar los filtros.


## Página de ofertas ofertas.html

-Los tabs permiten visualizar las tres filas de juegos, Destacados,Más vendidos  y ofertas de la semana.

-El boton ver detalles despliega la descripción y la categoría del juego.

## Página de registro registro.html

-El formulario ejemplo de la página con un efecto parallax con un fondo y un GIFT los cuales mantienen una opacidad.

## Página del carrito

Se almacenan los juegos , genera sus tarjetas dinámicamente, tien el boton eliminar el juego del carrito y se obtiene un resumen de compra.

### Bloques terminados desde la PEC4 

-Correcciones del código donde se elimina código sin uso se hacen mejoras y se implementa nuevo código.

-Se ingresa toda la información de los juegos imágenes, precios, categorías, descuentos y descripción en cada una de las páginas.

-Adiciona todas las interacciones y las mejoras visuales de la página.

## Estructura de archivos

```text
web2/
├── index.html
├── categorias.html
├── ofertas.html
├── detalle.html
├── registro.html
├── carrito.html
├── css/
│   └── main.css
├── js/
│   └── main.js
├── images/
└── README.md
```
## Optimizaciones  

-Imagenes responsive y optimizadas en formato webp
-Carga diferida con loading=lazy  
-Tipografía añadida
-Diseño responsive

