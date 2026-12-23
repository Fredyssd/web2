//menu perfil
const botonUsuario = document.querySelector(".usuario__boton");
const menuUsuario = document.querySelector(".usuario__menu");

function alternarMenuUsuario() {

    const abierto = menuUsuario.classList.toggle("usuario__menu--activo");
    botonUsuario.setAttribute("aria-expanded", abierto);
}

botonUsuario.addEventListener("click", alternarMenuUsuario);

document.addEventListener("click", function (eventoPerfil) {
    if (!eventoPerfil.target.closest(".usuario")) {
        menuUsuario.classList.remove("usuario__menu--activo");
        botonUsuario.setAttribute("aria-expanded", false);
    }
});

//Index 
if (document.querySelector(".exhibicion-juego__principal")) {
    const juegosIndex = [
        {
            nombre: "Fallout 76",
            precio: 39.99,
            descuento: 0,
            imagenes: [
                "images/juegos/fallout1.webp",
                "images/juegos/fallout2.webp",
                "images/juegos/fallout3.webp",
                "images/juegos/fallout4.webp",
                "images/juegos/fallout5.webp",
            ]
        },
        {
            nombre: "Palworld",
            precio: 49.99,
            descuento: 20,
            imagenes: [
                "images/juegos/palworld1.webp",
                "images/juegos/palworld2.webp",
                "images/juegos/palworld3.webp",
                "images/juegos/palworld4.webp",
                "images/juegos/palworld5.webp",
            ]
        },
        {
            nombre: "Forza Horizon 5",
            precio: 59.99,
            descuento: 0,
            imagenes: [
                "images/juegos/forza1.webp",
                "images/juegos/forza2.webp",
                "images/juegos/forza3.webp",
                "images/juegos/forza4.webp",
                "images/juegos/forza5.webp",
            ]
        },
        {
            nombre: "Red Dead Redemption 2",
            precio: 69.99,
            descuento: 0,
            imagenes: [
                "images/juegos/red1.webp",
                "images/juegos/red2.webp",
                "images/juegos/red3.webp",
                "images/juegos/red4.webp",
                "images/juegos/red5.webp",
            ]
        },
        {
            nombre: "Core Keeper",
            precio: 19.99,
            descuento: 0,
            imagenes: [
                "images/juegos/core1.webp",
                "images/juegos/core2.webp",
                "images/juegos/core3.webp",
                "images/juegos/core4.webp",
                "images/juegos/core5.webp",
            ]
        },
    ];

    const imagenPrincipalInd = document.querySelector(".exhibicion-juego__principal img");
    const botonImagenInd = document.querySelector(".exhibicion-juego__principal");
    const tituloJuegoInd = document.querySelector(".exhibicion-juego__titulo");
    const miniaturasInd = document.querySelector(".exhibicion-juego__miniaturas");
    const plantillaMiniatura = document.querySelector(".exhibicion-juego__plantilla");
    const precioOriginalInd = document.querySelector(".exhibicion-juego__precio-original");
    const precioFinalInd = document.querySelector(".exhibicion-juego__precio-final");
    const descuentoJuegoInd = document.querySelector(".exhibicion-juego__descuento");
    const botonAnteriorInd = document.querySelector(".control-juego--anterior");
    const botonSiguienteInd = document.querySelector(".control-juego--siguiente");
    const indicadoresInd = document.querySelector(".exhibicion-juego__indicadores");
    const contenedorCarruselInd = document.querySelector(".exhibicion-juego__contenido");

    let indiceJuegoInd = 0;
    let indiceImagenInd = 0;
    let temporizadorInd;
    let animacionImagenInd;
    let cambioImagenInd = false;

    //Función para animar desplazamiento
    function animarCarrusel() {
        if (!cambioImagenInd) return;

        cambioImagenInd = false;
        animacionImagenInd?.cancel();
        animacionImagenInd = imagenPrincipalInd.animate(
            [{ transform: "translateX(100%)" }, { transform: "translateX(0)" }], { duration: 500, easing: "ease-out" }
        );
    }

    // Actualiza la imagen
    function mostrarImagen() {
        const juego = juegosIndex[indiceJuegoInd];
        const rutaImagen = juego.imagenes[indiceImagenInd];
        const fuenteMovil = document.querySelector(".exhibicion-juego__principal source");
        const rutaMovil = rutaImagen.replace(".webp", "-movil.webp");

        if (imagenPrincipalInd.getAttribute("src") !== rutaImagen ||
            fuenteMovil.getAttribute("srcset") !== rutaMovil) {
            cambioImagenInd = true;
            fuenteMovil.srcset = rutaMovil;
            imagenPrincipalInd.src = rutaImagen;
        }

        imagenPrincipalInd.alt = `${juego.nombre} - Imagen ${indiceImagenInd + 1}`;
    }

    //Muestra las imagenes en miniatura
    function mostrarJuegoInd() {
        const juego = juegosIndex[indiceJuegoInd];
        const precioFinal = juego.precio * (1 - juego.descuento / 100);
        indiceImagenInd = 0;

        mostrarImagen();
        tituloJuegoInd.textContent = juego.nombre;
        precioOriginalInd.textContent = `${juego.precio.toFixed(2).replace(".", ",")} €`;
        precioFinalInd.textContent = `${precioFinal.toFixed(2).replace(".", ",")} €`;

        //visualización de precio 
        precioOriginalInd.hidden = juego.descuento <= 0;
        descuentoJuegoInd.hidden = juego.descuento <= 0;

        descuentoJuegoInd.textContent = `-${juego.descuento}%`;
        miniaturasInd.innerHTML = "";

        juego.imagenes.forEach((ruta, indice) => {
            if (indice === 0)
                return;

            const boton = plantillaMiniatura.content.firstElementChild.cloneNode(true);

            boton.type = "button";
            boton.ariaLabel = `Ver imagen ${indice + 1}`;
            boton.title = `Ver imagen ${indice + 1}`;

            const rutaMiniatura = ruta.replace(".webp", "-mini.webp");
            const fuente = boton.querySelector("source");
            const imagen = boton.querySelector("img");

            fuente.srcset = rutaMiniatura.replace(".webp", "-movil.webp");
            imagen.src = rutaMiniatura;
            imagen.alt = `${juego.nombre} - Imagen ${indice + 1}`;

            boton.addEventListener("click", () => {
                indiceImagenInd = indice;
                mostrarImagen();
            });
            miniaturasInd.appendChild(boton);
        });

        const puntos = indicadoresInd.querySelectorAll(".indicador");

        puntos.forEach((punto, indice) => {
            const actual = indice === indiceJuegoInd;

            punto.classList.toggle("indicador--activo", actual);
            punto.setAttribute("aria-pressed", actual);

        });
    }

    //Avanza de juego
    function siguienteJuegoInd() {
        indiceJuegoInd++;

        if (indiceJuegoInd >= juegosIndex.length) {
            indiceJuegoInd = 0;
        }
        mostrarJuegoInd();
    }
    //Retrocede al juego anterior
    function anteriorJuegoInd() {
        indiceJuegoInd--;

        if (indiceJuegoInd < 0) {
            indiceJuegoInd = juegosIndex.length - 1;
        }
        mostrarJuegoInd();
    }

    //Inicia el movimiento
    function iniciarCarrusel() {
        clearInterval(temporizadorInd);
        temporizadorInd = setInterval(siguienteJuegoInd, 6000);

    }
    //Pausa el movimiento del carrucel
    function pausarCarrusel() {

        clearInterval(temporizadorInd);
    }

    indicadoresInd.innerHTML = "";
    juegosIndex.forEach((juego, indice) => {
        const punto = document.createElement("button");

        punto.type = "button";
        punto.className = "indicador";
        punto.ariaLabel = `Ver ${juego.nombre}`;
        punto.title = `Ver ${juego.nombre}`;

        punto.addEventListener("click", () => {

            indiceJuegoInd = indice;
            mostrarJuegoInd();
        });
        indicadoresInd.appendChild(punto);
    });

    function avanzarImagen() {
        const totalImagenes = juegosIndex[indiceJuegoInd].imagenes.length;
        indiceImagenInd++;

        if (indiceImagenInd >= totalImagenes) {
            indiceImagenInd = 0;
        }
        mostrarImagen();
    }

    botonImagenInd.addEventListener("click", avanzarImagen);
    imagenPrincipalInd.addEventListener("load", animarCarrusel)
    botonSiguienteInd.addEventListener("click", siguienteJuegoInd);
    botonAnteriorInd.addEventListener("click", anteriorJuegoInd);
    contenedorCarruselInd.addEventListener("mouseenter", pausarCarrusel);
    contenedorCarruselInd.addEventListener("mouseleave", iniciarCarrusel);

    //añadir al carrito
    const botonAgregarCarrito = document.querySelector('.exhibicion-juego__boton');

    if (botonAgregarCarrito) {
        function agregarJuegoCarrito() {
            const juegoActual = juegosIndex[indiceJuegoInd];
            const carritoActual = obtenerCarrito();
            const juegoExistente = carritoActual.some(juego =>
                juego.nombre === juegoActual.nombre);

            if (!juegoExistente) {
                carritoActual.push(juegoActual);
                guardarCarrito(carritoActual);
                actualizarContador();
            }
        }
        botonAgregarCarrito.addEventListener('click', agregarJuegoCarrito);
    }
    mostrarJuegoInd();
    iniciarCarrusel();
}

//Lightbox
const imagenLig = document.querySelectorAll('.lightbox__abrir img');
const lightbox = document.querySelector('.lightbox');

if (lightbox) {
    const imagenGrande = lightbox.querySelector('.lightbox__imagen');
    const botonCerrarLig = lightbox.querySelector('.lightbox__cerrar');

    const cerrarLig = () => {
        lightbox.classList.remove('lightbox--activo');
    };

    const abrirLig = (indice) => {
        lightbox.classList.add('lightbox--activo');
        const rutaOriginal = imagenLig[indice].currentSrc.replace(/-tarjeta(-movil)?\.webp$/, ".webp");

        lightbox.querySelector('source').srcset = rutaOriginal.replace(".webp", "-lightbox-movil.webp");
        imagenGrande.src = rutaOriginal;
        imagenGrande.alt = imagenLig[indice].alt;
    };

    imagenLig.forEach((imagen, indice) => {
        imagen.closest('.lightbox__abrir').addEventListener('click', () => {
            abrirLig(indice);
        });
    });
    botonCerrarLig.addEventListener('click', cerrarLig);
}
//fin index
//Funcion carrito compra
function obtenerCarrito() {
    return JSON.parse(localStorage.getItem('carrito')) || [];
}

function guardarCarrito(carrito) {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function actualizarContador() {
    const enlaceCarrito = document.querySelector('.carrito-pago__boton');
    const carrito = obtenerCarrito();

    if (enlaceCarrito) {
        enlaceCarrito.textContent = `Ir al carrito (${carrito.length})`;
    }
}

actualizarContador();
// mostrar en el carrito de compra
const contenedorCarrito = document.querySelector('.carrito__juegos');

if (contenedorCarrito) {
    const plantillaTarjeta = document.querySelector('.carrito__plantilla');
    const mensajeVacio = document.querySelector('.carrito__vacio');
    const resumenSubtotal = document.querySelector('.resumen__subtotal');
    const resumenDescuento = document.querySelector('.resumen__descuento');
    const resumenTotal = document.querySelector('.resumen__total-precio');
    const botonPagar = document.querySelector('.resumen__pagar');

    function componerPrecio(cantidad) {
        return `${cantidad.toFixed(2)} €`;
    }

    //calcular pago
    function actualizarResumen() {
        const carritoActual = obtenerCarrito();
        let subtotal = 0;
        let total = 0;

        carritoActual.forEach(juego => {
            const precioFinal = Number(
                (juego.precio * (1 - juego.descuento / 100)).toFixed(2));

            subtotal += juego.precio;
            total += precioFinal;
        });

        const descuento = subtotal - total;

        resumenSubtotal.textContent = componerPrecio(subtotal);
        resumenDescuento.textContent = componerPrecio(descuento);
        resumenTotal.textContent = componerPrecio(total);
        botonPagar.disabled = carritoActual.length === 0;
    }

    //eliminar
    function eliminarJuego(nombreJuego) {
        const carritoActual = obtenerCarrito();
        const carritoActualizado = carritoActual.filter(juego =>
            juego.nombre !== nombreJuego
        );
        guardarCarrito(carritoActualizado);
        actualizarContador();
        mostrarCarrito();
    }

    function crearCarrito(juego, indice) {
        const tarjeta = plantillaTarjeta.content.cloneNode(true);
        const tieneDescuento = juego.descuento > 0;
        const precioFinal = juego.precio * (1 - juego.descuento / 100);

        //imagen 
        const imagen = tarjeta.querySelector('.juego-carrito__imagen');
        imagen.loading = indice === 0 ? "eager" : "lazy";
        imagen.src = juego.imagenes[0];
        imagen.alt = juego.nombre;
        tarjeta.querySelector('source').srcset = juego.imagenes[0].replace(".webp", "-movil.webp");
        tarjeta.querySelector('.juego-carrito__titulo').textContent = juego.nombre;

        //descuento
        const etiquetaDescuento = tarjeta.querySelector('.juego-carrito__descuento');
        etiquetaDescuento.textContent = `-${juego.descuento}%`;
        etiquetaDescuento.hidden = !tieneDescuento;

        const precioOriginal = tarjeta.querySelector('.tarjeta-juego__precio-original');
        precioOriginal.textContent = componerPrecio(juego.precio);
        precioOriginal.hidden = !tieneDescuento;

        //precio 
        tarjeta.querySelector('.juego-carrito__valor').textContent = componerPrecio(precioFinal);
        const botonEliminar = tarjeta.querySelector('.juego-carrito__eliminar');
        function eliminarJuegoCarrito() {
            eliminarJuego(juego.nombre);
        }
        botonEliminar.addEventListener('click', eliminarJuegoCarrito);
        return tarjeta;
    }

    function mostrarCarrito() {
        const listaJuegos = obtenerCarrito();
        contenedorCarrito.querySelectorAll('.juego-carrito').forEach(tarjeta => tarjeta.remove());
        mensajeVacio.hidden = listaJuegos.length > 0;
        const tarjetasCreadas = listaJuegos.map(crearCarrito);
        contenedorCarrito.append(...tarjetasCreadas);

        actualizarResumen();
    }
    mostrarCarrito();
}

//listado ofertas
const botonesOferta = document.querySelectorAll('.oferta__pestana');
const listaOferta = document.querySelectorAll('.oferta__lista');

botonesOferta.forEach((botonOferta, indice) => {

    botonOferta.addEventListener('click', () => {
        document.querySelector('.oferta__pestana--activa').classList.remove('oferta__pestana--activa');
        document.querySelector('.oferta__lista--activa').classList.remove('oferta__lista--activa');

        botonOferta.classList.add('oferta__pestana--activa');
        listaOferta[indice].classList.add('oferta__lista--activa')
    });
});

//despliegue
const botonesDetalles = document.querySelectorAll('.oferta__boton-ficha');
botonesDetalles.forEach((boton) => {
    function desplegarDetalles() {
        const juego = boton.closest('.oferta__juego');
        const juegoAbierto = document.querySelector('.oferta__juego--activo');

        if (juegoAbierto && juegoAbierto !== juego) {

            juegoAbierto.classList.remove('oferta__juego--activo');
            juegoAbierto.querySelector('.oferta__boton-ficha')
                .setAttribute('aria-expanded', 'false')
        }
        const abierto = juego.classList.toggle('oferta__juego--activo');
        boton.setAttribute('aria-expanded', abierto)
    }
    boton.addEventListener('click', desplegarDetalles);
});

//ordenar catálogo
const categoriaJuegos = document.querySelector('.catalogo-juegos');

if (categoriaJuegos) {
    const selectorOrden = document.querySelector('.ordenar-tienda__seleccion');
    const listaOriginalJuegos = Array.from(categoriaJuegos.querySelectorAll('.tarjeta-juego'));

    function obtenerPrecio(tarjetaJuego) {
        const textoPrecio = tarjetaJuego.querySelector('.tarjeta-juego__valor').textContent;
        return parseFloat(textoPrecio);
    }

    function ordenarJuegos() {
        const criterio = selectorOrden.value;
        const juegosOrdenados = [...listaOriginalJuegos];

        if (criterio === 'menor-precio') {
            juegosOrdenados.sort((juegoA, juegoB) => obtenerPrecio(juegoA) - obtenerPrecio(juegoB));
        } else if (criterio === 'mayor-precio') {
            juegosOrdenados.sort((juegoA, juegoB) => obtenerPrecio(juegoB) - obtenerPrecio(juegoA));
        }

        categoriaJuegos.append(...juegosOrdenados);
    }

    selectorOrden.addEventListener('change', ordenarJuegos);

    //visualizacion
    const botonCuadricula = document.querySelector('.visualizacion-tienda__cuadricula');
    const botonFila = document.querySelector('.visualizacion-tienda__fila');

    function cambiarVista(esVistaFila) {
        categoriaJuegos.classList.toggle('catalogo-juegos--vista-fila', esVistaFila);
        botonFila.classList.toggle('visualizacion-tienda__boton--activo', esVistaFila);
        botonCuadricula.classList.toggle('visualizacion-tienda__boton--activo', !esVistaFila);
        botonFila.setAttribute('aria-pressed', esVistaFila);
        botonCuadricula.setAttribute('aria-pressed', !esVistaFila);
    }
    function mostrarCuadricula() {
        cambiarVista(false);
    }
    function mostrarFila() {
        cambiarVista(true);
    }

    botonCuadricula.addEventListener('click', mostrarCuadricula);
    botonFila.addEventListener('click', mostrarFila);

    //filtro catálogo
    const checkCategoria = document.querySelectorAll('.filtros__categoria');
    const checkPrecio = document.querySelectorAll('.filtros__precio');
    const checkOferta = document.querySelector('.filtros__ofertas');
    const botonAplicar = document.querySelector('.filtros__aplicar');
    const botonBorrar = document.querySelector('.filtros__borrar');

    function obtenerValoresMarcados(listaCheckboxes) {
        return Array.from(listaCheckboxes)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value)
    }

    function cumpleRangoPrecio(precio, rango) {

        if (rango === '0-25') {
            return precio >= 0 && precio < 25;
        }
        if (rango === '25-50') {
            return precio >= 25 && precio < 50;
        }
        if (rango === '50-100') {
            return precio >= 50 && precio <= 100;
        }
        if (rango === '100') {
            return precio > 100;
        }
        return false;
    }

    function aplicarFiltros() {
        const categoriasActivas = obtenerValoresMarcados(checkCategoria);
        const rangosPrecioActivos = obtenerValoresMarcados(checkPrecio);
        const soloOfertas = checkOferta.checked;

        listaOriginalJuegos.forEach(tarjetaJuego => {

            const precioJuego = obtenerPrecio(tarjetaJuego);
            const pasaCategoria = categoriasActivas.length === 0 ||
                categoriasActivas.some(categoria =>
                    tarjetaJuego.querySelector(`.etiqueta-categoria--${categoria}`)
                );

            const pasaPrecio = rangosPrecioActivos.length === 0 ||
                rangosPrecioActivos.some(rango => cumpleRangoPrecio(precioJuego, rango));

            const pasaOferta = !soloOfertas ||
                tarjetaJuego.querySelector('.tarjeta-juego__descuento') !== null;

            const debeMostrarse = pasaCategoria && pasaPrecio && pasaOferta;
            tarjetaJuego.classList.toggle('tarjeta-juego--oculta', !debeMostrarse);
        });
    }

    botonAplicar.addEventListener('click', aplicarFiltros);

    function borrarFiltros() {
        const seleccionados = [...checkCategoria, ...checkPrecio, checkOferta];

        seleccionados.forEach(checkbox => checkbox.checked = false);
        aplicarFiltros();
    }
    botonBorrar.addEventListener('click', borrarFiltros);
};

//Registro
const fondo = document.querySelector(".registro__fondo");
const frente = document.querySelector(".registro__frente");
const animacionesParallax = new WeakMap();

function animarCapa(capa, x, y) {
    const transformacion = getComputedStyle(capa).transform;
    animacionesParallax.get(capa)?.cancel();

    const animacion = capa.animate(
        [
            { transform: transformacion },
            { transform: `translate(${x}px, ${y}px)` }
        ],
        {
            duration: 200,
            easing: "ease-out",
            fill: "forwards"
        }
    );
    animacionesParallax.set(capa, animacion);
}

function moverParallax(evento) {
    const posX = (evento.clientX / window.innerWidth) * 2 - 1;
    const posY = (evento.clientY / window.innerHeight) * 2 - 1;

    animarCapa(fondo, posX * -15, posY * -15);
    animarCapa(frente, posX * 25, posY * 25);
}

if (fondo && frente) {
    document.addEventListener("mousemove", moverParallax);
}