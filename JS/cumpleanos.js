/* ===================================== */
/* ENTRAR AL PARQUE */
/* ===================================== */

const abrirParque = document.getElementById("abrirParque");

const entrada = document.getElementById("entrada");

const parque = document.getElementById("parque");

abrirParque.addEventListener("click", () => {

    entrada.style.transition = "1s";

    entrada.style.opacity = "0";

    entrada.style.transform = "scale(1.05)";

    setTimeout(() => {

        entrada.style.display = "none";

        parque.classList.remove("oculto");

        parque.style.animation =
        "aparecer 1.2s ease";

    }, 900);

});

/* ===================================== */
/* RULETA */
/* ===================================== */

const ruleta = document.getElementById("ruleta");

const girarRuleta =
document.getElementById("girarRuleta");

let grados = 0;

const premiosRuleta = [

    "💋 Premio: 100 besos",
    "🎬 Premio: cine juntos",
    "🍔 Premio: comer donde quieras",
    "💖 Premio: abrazos infinitos",
    "✨ Premio: un te amo eterno",
    "🎡 Premio: cita especial"

];

girarRuleta.addEventListener("click", () => {

    const extra =
    Math.floor(Math.random() * 360);

    grados += 2160 + extra;

    ruleta.style.transform =
    `rotate(${grados}deg)`;

    girarRuleta.disabled = true;

    setTimeout(() => {

        const premio =

        premiosRuleta[
            Math.floor(
                Math.random() *
                premiosRuleta.length
            )
        ];

        mostrarPremio(
            "Ruleta Del Amor",
            premio
        );

        girarRuleta.disabled = false;

    }, 5200);

});

/* ===================================== */
/* GLOBOS */
/* ===================================== */

const globos =
document.querySelectorAll(".globo");

globos.forEach(globo => {

    globo.addEventListener("click", () => {

        const mensaje =
        globo.dataset.msg;

        const rect =
        globo.getBoundingClientRect();

        crearExplosion(
            rect.left + 30,
            rect.top + 30
        );

        globo.style.transition =
        "0.3s";

        globo.style.transform =
        "scale(1.6)";

        globo.style.opacity = "0";

        setTimeout(() => {

            globo.remove();

        }, 300);

        mostrarPremio(
            "Globo Explorado 🎈",
            mensaje
        );

    });

});

/* ===================================== */
/* CORAZONES */
/* ===================================== */

const corazones =
document.querySelectorAll(".corazon");

let corazonesCapturados = 0;

corazones.forEach(corazon => {

    corazon.addEventListener("click", () => {

        corazonesCapturados++;

        corazon.style.transition =
        "0.3s";

        corazon.style.transform =
        "scale(1.8)";

        corazon.style.opacity = "0";

        setTimeout(() => {

            corazon.remove();

        }, 300);

        crearMensaje(

            `💘 ${corazonesCapturados}/5`

        );

        if(corazonesCapturados === 5){

            setTimeout(() => {

                mostrarPremio(

                    "Premio Especial 💖",

                    "Desbloqueaste amor infinito"

                );

            }, 600);

        }

    });

});

/* ===================================== */
/* FUEGOS ARTIFICIALES */
/* ===================================== */

const fuegosBtn =
document.getElementById("fuegosBtn");

fuegosBtn.addEventListener("click", () => {

    for(let i = 0; i < 14; i++){

        setTimeout(() => {

            lanzarFuegos();

        }, i * 350);

    }

    setTimeout(() => {

        mostrarPremio(

            "🎆 Feliz Cumpleaños",

            "Espero que esta noche\nte haga sonreír muchísimo 💗"

        );

    }, 5000);

});

/* ===================================== */
/* MENSAJES FLOTANTES */
/* ===================================== */

function crearMensaje(texto){

    const mensaje =
    document.createElement("div");

    mensaje.classList.add(
        "mensaje-flotante"
    );

    mensaje.innerHTML = texto;

    mensaje.style.left =

    Math.random() * 60 + 20 + "%";

    mensaje.style.top =

    Math.random() * 40 + 30 + "%";

    document.body.appendChild(mensaje);

    setTimeout(() => {

        mensaje.remove();

    }, 3500);

}

/* ===================================== */
/* POPUP PREMIO */
/* ===================================== */

function mostrarPremio(titulo, texto){

    const popup =
    document.createElement("div");

    popup.classList.add(
        "premio-popup"
    );

    popup.innerHTML = `

        <h3>${titulo}</h3>

        <p>${texto}</p>

    `;

    document.body.appendChild(popup);

    setTimeout(() => {

        popup.remove();

    }, 3600);

}

/* ===================================== */
/* EXPLOSIONES */
/* ===================================== */

function crearExplosion(x, y){

    for(let i = 0; i < 24; i++){

        const chispa =
        document.createElement("div");

        chispa.classList.add("chispa");

        const randomX =

        (Math.random() - 0.5) *
        260 + "px";

        const randomY =

        (Math.random() - 0.5) *
        260 + "px";

        chispa.style.setProperty(
            "--x",
            randomX
        );

        chispa.style.setProperty(
            "--y",
            randomY
        );

        chispa.style.left =
        x + "px";

        chispa.style.top =
        y + "px";

        chispa.style.background =

        `hsl(${Math.random()*360},
        100%,65%)`;

        document.body.appendChild(chispa);

        setTimeout(() => {

            chispa.remove();

        }, 1300);

    }

}

/* ===================================== */
/* FUEGOS */
/* ===================================== */

function lanzarFuegos(){

    const x =
    Math.random() * window.innerWidth;

    const y =
    Math.random() *
    window.innerHeight * 0.5;

    for(let i = 0; i < 65; i++){

        const fuego =
        document.createElement("div");

        fuego.classList.add(
            "firework"
        );

        fuego.style.left =
        x + "px";

        fuego.style.top =
        y + "px";

        const hue =
        Math.random() * 360;

        fuego.style.background =

        `hsl(${hue},100%,65%)`;

        fuego.style.boxShadow =

        `0 0 20px
        hsl(${hue},100%,65%)`;

        const moveX =

        (Math.random() - 0.5) *
        420 + "px";

        const moveY =

        (Math.random() - 0.5) *
        420 + "px";

        fuego.style.setProperty(
            "--x",
            moveX
        );

        fuego.style.setProperty(
            "--y",
            moveY
        );

        document.body.appendChild(fuego);

        setTimeout(() => {

            fuego.remove();

        }, 1400);

    }

}

/* ===================================== */
/* EFECTO 3D TICKET */
/* ===================================== */

const ticket =
document.querySelector(".ticket");

ticket.addEventListener("mousemove", (e) => {

    const rect =
    ticket.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    const rotateY =

    ((x / rect.width) - 0.5) * 12;

    const rotateX =

    ((y / rect.height) - 0.5) * -12;

    ticket.style.transform =

    `rotateX(${rotateX}deg)
     rotateY(${rotateY}deg)
     scale(1.02)`;

});

ticket.addEventListener("mouseleave", () => {

    ticket.style.transform =

    "rotateX(0deg) rotateY(0deg)";

});
