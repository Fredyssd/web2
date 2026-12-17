# Nexusstore

Nexusstore es un proyecto académico de desarrollo web que simula una tienda de videojuegos. Incluye un escaparate de juegos destacados, un catálogo con filtros, ofertas, reseñas, un carrito de compra y una página de registro.

El proyecto está desarrollado con HTML5, CSS3 y JavaScript nativo, sin librerías externas. Las seis páginas comparten la hoja de estilos `css/main.css` y el archivo `js/main.js`, cargado con `defer`.

## Páginas del proyecto

| Página | Contenido |
|---|---|
| [Inicio](index.html) | Carrusel de destacados, tarjetas de juegos y catálogo de categorías. |
| [Categorías](categorias.html) | Catálogo de videojuegos, filtros, ordenación y vistas de listado. |
| [Ofertas](ofertas.html) | Juegos con descuento, pestañas, detalles desplegables y juegos gratis. |
| [Reseña](detalle.html) | Información de un videojuego, vídeos y detalles. |
| [Registro](registro.html) | Formulario de creación de cuenta y fondo con efecto parallax. |
| [Carrito](carrito.html) | Juegos seleccionados y resumen de compra. |

## Interacciones implementadas con JavaScript

| Interacción | Página | Funcionamiento |
|---|---|---|
| Menú desplegable del usuario | Todas | El botón de perfil alterna la clase `activo`. Al pulsar fuera del menú, se cierra. También se actualiza `aria-expanded`. |
| Carrusel automático | `index.html` | Cambia de videojuego cada 4 segundos mediante `setInterval`, actualizando el título, las imágenes, los precios y el descuento. Se pausa al colocar el ratón sobre el carrusel y se reanuda al retirarlo. |
| Navegación manual del carrusel | `index.html` | Las flechas y los indicadores permiten seleccionar otro videojuego. El carrusel vuelve al inicio al llegar al último elemento. |
| Galería de imágenes | `index.html` | Las miniaturas generadas dinámicamente cambian la imagen principal. Pulsar la imagen principal permite recorrer las imágenes del juego seleccionado. |
| Lightbox | `index.html` | Al pulsar una imagen de las seis categorías del catálogo, se abre una imagen ampliada sobre una capa superpuesta con transición. Se copia la imagen visible mediante `currentSrc` y se añade la clase `estaActivo`. El botón X cierra el lightbox. |
| Añadir al carrito | `index.html` (carrusel) | Obtiene el juego seleccionado del array `juegosIndex`, comprueba si ya existe en el carrito por nombre y, si no está, lo guarda en `localStorage`. |
| Contador del carrito | Todas | Lee los juegos guardados y actualiza el texto «Ir al carrito (N)». |
| Pestañas (Tabs) | `ofertas.html` | Permiten alternar entre Destacados, Más vendidos y Oferta de la semana. Se cambia la clase `activo` tanto en el botón como en la lista correspondiente. |
| Acordeón | `ofertas.html` | El botón Ver detalles despliega u oculta la descripción del juego. Al abrir otro juego, se cierra el que estaba abierto. |
| Ordenación por precio | `categorias.html` | Permite ordenar de menor a mayor precio, de mayor a menor o recuperar el orden original. Se ordenan los elementos y se reinsertan en el DOM. |
| Vista cuadrícula o fila | `categorias.html` | Alterna la clase `vista-fila` para cambiar la distribución del catálogo. Actualiza el estado visual y el atributo `aria-pressed` de los botones. |
| Filtros del catálogo | `categorias.html` | Filtra videojuegos por categoría, rango de precio y disponibilidad de descuento. Las tarjetas que no coinciden se ocultan mediante la clase `oculto`. |
| Borrar filtros | `categorias.html` | Desmarca los filtros seleccionados y vuelve a mostrar todos los juegos. |
| Visualización del carrito | `carrito.html` | Recupera los juegos almacenados y genera tarjetas dinámicamente mediante una plantilla HTML `<template>`. Muestra un mensaje cuando el carrito está vacío. |
| Eliminar juegos | `carrito.html` | Retira el juego seleccionado del carrito, actualiza el almacenamiento, el contador y el resumen de compra. |
| Resumen de compra | `carrito.html` | Calcula subtotal, descuento y total a pagar. El botón Pagar permanece deshabilitado cuando el carrito está vacío. |
| Parallax | `registro.html` | El movimiento del ratón desplaza la imagen de fondo y el GIF en sentidos opuestos (hasta 15 px y 25 px por eje, respectivamente). Las capas tienen opacidad reducida y el formulario permanece estático. |

## Otras interacciones y diseño responsive

- **Cabecera responsive:** navegación, perfil, buscador y acceso al carrito adaptados mediante media queries de 1024 px y 600 px.
- **Validación básica del formulario:** campos obligatorios con `required`, comprobación del formato de correo con `type="email"` y longitud mínima de 8 caracteres en ambas contraseñas mediante `minlength`.
- **Vídeos de la reseña:** reproductores HTML con controles nativos, imágenes de portada (`poster`) y carga aplazada mediante `preload="none"`.
- **Juegos gratis:** el botón de descarga aparece al pasar el ratón o al recibir el foco; en dispositivos sin hover permanece visible. El efecto se realiza con CSS.

## Flujo del carrito de compra

```mermaid
flowchart TD
    A["Seleccionar juego del carrusel"] --> B["Pulsar Añadir al carrito"]
    B --> C["Obtener carrito de localStorage"]
    C --> D{"¿El juego ya existe?"}
    D -->|Sí| E["Mantener carrito sin duplicados"]
    D -->|No| F["Guardar el nuevo juego"]
    F --> G["Actualizar contador"]
    E --> H["Acceder a carrito.html"]
    G --> H
    H --> I["Generar tarjetas desde la plantilla HTML"]
    I --> J["Calcular subtotal, descuento y total"]
    J --> K["Eliminar un juego"]
    K --> L["Actualizar localStorage y contador"]
    L --> I
```

El carrito utiliza la clave `carrito` de `localStorage`. Los datos se conservan al recargar la página o navegar por el sitio dentro del mismo origen.

## Organización del JavaScript

El archivo `js/main.js` está dividido mediante comentarios en bloques de funcionalidad: menú de usuario, inicio y carrusel, lightbox, carrito, ofertas, catálogo y registro.

- Variables y funciones con nombres descriptivos, principalmente en español.
- Selección y manipulación del DOM mediante `querySelector`, `querySelectorAll`, `closest`, `classList` y creación de elementos.
- Eventos como `click`, `change`, `mouseenter`, `mouseleave` y `mousemove`.
- Comprobaciones de existencia de elementos en módulos específicos de una página, para compartir el mismo archivo JavaScript.
- Reutilización de funciones de almacenamiento, lectura y actualización del carrito.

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

## Cómo ejecutar el proyecto

1. Clonar o descargar el repositorio.
2. Abrir la carpeta en Visual Studio Code.
3. Iniciar un servidor local (por ejemplo, con la extensión Live Server) y acceder a `index.html`.
4. Navegar por las distintas páginas para comprobar las interacciones.

## Alcance actual

Nexusstore es un prototipo frontend. El carrito permite añadir juegos desde el carrusel de inicio; los botones de compra de las demás tarjetas y listas de ofertas todavía no tienen conectada esa acción en la versión publicada. El buscador, la descarga de juegos, el registro de usuarios y el pago real no están integrados con servicios externos. La validación del registro es nativa de HTML y no comprueba todavía la coincidencia entre contraseñas.

