//menu perfil
const botonUsuario = document.querySelector(".usuario__boton");
const menuUsuario = document.querySelector(".usuario__menu");

botonUsuario.addEventListener("click", function () {

    const abierto = menuUsuario.classList.toggle("activo");
    botonUsuario.setAttribute("aria-expanded", abierto);
});

document.addEventListener("click", function (eventoPerfil) {
    if (!eventoPerfil.target.closest(".usuario")) {
        menuUsuario.classList.remove("activo");
        botonUsuario.setAttribute("aria-expanded", false);

    }

});
//fin menu perfil
//Index 

const juegosIndex = [
    {
        nombre: "Fallout 76",
        precio: 39.99,
        descuento: 80,
        imagenes: [
            "images/juegos/fallout1.webp",
            "images/juegos/fallout2.webp",
            "images/juegos/fallout3.webp",
            "images/juegos/fallout4.webp",
            "images/juegos/fallout5.webp",
        ]
    },
    {
        nombre: "Fallout 76",
        precio: 39.99,
        descuento: 80,
        imagenes: [
            "images/juegos/fallout1.webp",
            "images/juegos/fallout2.webp",
            "images/juegos/fallout3.webp",
            "images/juegos/fallout4.webp",
            "images/juegos/fallout5.webp",
        ]
    },

    {
        nombre: "Fallout 76",
        precio: 39.99,
        descuento: 80,
        imagenes: [
            "images/juegos/fallout1.webp",
            "images/juegos/fallout2.webp",
            "images/juegos/fallout3.webp",
            "images/juegos/fallout4.webp",
            "images/juegos/fallout5.webp",
        ]
    },

    {
        nombre: "Fallout 76",
        precio: 39.99,
        descuento: 80,
        imagenes: [
            "images/juegos/fallout1.webp",
            "images/juegos/fallout2.webp",
            "images/juegos/fallout3.webp",
            "images/juegos/fallout4.webp",
            "images/juegos/fallout5.webp",
        ]
    },

    {
        nombre: "Fallout 76",
        precio: 39.99,
        descuento: 80,
        imagenes: [
            "images/juegos/fallout1.webp",
            "images/juegos/fallout2.webp",
            "images/juegos/fallout3.webp",
            "images/juegos/fallout4.webp",
            "images/juegos/fallout5.webp",
        ]
    },

    {
        nombre: "Fallout 76",
        precio: 39.99,
        descuento: 80,
        imagenes: [
            "images/juegos/fallout1.webp",
            "images/juegos/fallout2.webp",
            "images/juegos/fallout3.webp",
            "images/juegos/fallout4.webp",
            "images/juegos/fallout5.webp",
        ]
    },
    {
        nombre: "Fallout 76",
        precio: 39.99,
        descuento: 80,
        imagenes: [
            "images/juegos/fallout1.webp",
            "images/juegos/fallout2.webp",
            "images/juegos/fallout3.webp",
            "images/juegos/fallout4.webp",
            "images/juegos/fallout5.webp",
        ]
    },

];

const imagenPrincipalInd = document.querySelector(".exhibicion-juego__principal img");
const botonImagenInd = document.querySelector(".exhibicion-juego__principal");
const tituloJuegoInd = document.querySelector(".exhibicion-juego__titulo");
const miniaturasInd = document.querySelector(".exhibicion-juego__miniaturas");
const precioOriginalInd = document.querySelector(".exhibicion-juego__precio-original");
const precioFinalInd = document.querySelector(".exhibicion-juego__precio-final");
const descuentoJuegoInd = document.querySelector(".exhibicion-juego__descuento");
const botonAnteriorInd = document.querySelector(".control-juego--anterior");
const botonSiguienteInd = document.querySelector(".control-juego--siguiente");
const indicadoresInd = document.querySelector(".exhibicion-juego__indicadores");
const contenedorCarruselInd = document.querySelector(".contenedor__inicio");


let indiceJuegoInd = 0;
let indiceImagenInd = 0;
let temporizadorInd;

function mostrarImagen() {
    const juego = juegosIndex[indiceJuegoInd];
    imagenPrincipalInd.src = juego.imagenes[indiceImagenInd];
    imagenPrincipalInd.alt = `${juego.nombre} - Imagen ${indiceImagenInd + 1}`;
}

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

        const boton = document.createElement("button");

        boton.type = "button";
        boton.ariaLabel = `Ver imagen ${indice + 1}`;
        boton.innerHTML = `<img src="${ruta}" alt="${juego.nombre} - Imagen ${indice + 1}">`;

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

function siguienteJuegoInd() {

    indiceJuegoInd++;

    if (indiceJuegoInd >= juegosIndex.length) {
        indiceJuegoInd = 0;
    }

    mostrarJuegoInd();

}

function anteriorJuegoInd() {

    indiceJuegoInd--;

    if (indiceJuegoInd < 0) {

        indiceJuegoInd = juegosIndex.length - 1;

    }

    mostrarJuegoInd();

}

function iniciarCarrusel() {
    clearInterval(temporizadorInd);
    temporizadorInd = setInterval(siguienteJuegoInd, 6000);

}

function pausarCarrusel() {

    clearInterval(temporizadorInd);
}

indicadoresInd.innerHTML = "";

juegosIndex.forEach((juego, indice) => {

    const punto = document.createElement("button");

    punto.type = "button";
    punto.className = "indicador";
    punto.ariaLabel = `Ver ${juego.nombre}`;

    punto.addEventListener("click", () => {

        indiceJuegoInd = indice;
        mostrarJuegoInd();

    });

    indicadoresInd.appendChild(punto);

});

botonImagenInd.addEventListener("click", () => {

    const totalImagenes = juegosIndex[indiceJuegoInd].imagenes.length;


    indiceImagenInd++;

    if (indiceImagenInd >= totalImagenes) {

        indiceImagenInd = 0;

    }

    mostrarImagen();

});

botonSiguienteInd.addEventListener("click", siguienteJuegoInd);
botonAnteriorInd.addEventListener("click", anteriorJuegoInd);


contenedorCarruselInd.addEventListener("mouseenter", pausarCarrusel);
contenedorCarruselInd.addEventListener("mouseleave", iniciarCarrusel);

mostrarJuegoInd();
iniciarCarrusel();


//fin index