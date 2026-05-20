/* ===================================== */
/* AUDIO GLOBAL */
/* ===================================== */

const audio = document.querySelector("audio");

/* SI EXISTE AUDIO */

if(audio){

    /* LOOP */

    audio.loop = true;

    /* RECUPERAR TIEMPO */

    const tiempoGuardado =

    localStorage.getItem(
        "tiempoAudio"
    );

    if(tiempoGuardado){

        audio.currentTime =
        tiempoGuardado;
    }

    /* GUARDAR TIEMPO */

    setInterval(() => {

        localStorage.setItem(

            "tiempoAudio",

            audio.currentTime

        );

    }, 200);

    /* BOTON DEL INDEX */

    const boton =

    document.getElementById(
        "botonComenzar"
    );

    /* SI EXISTE EL BOTON */

    if(boton){

        boton.addEventListener(

            "click",

            () => {

                audio.play();

            }

        );

    }

    /* RESTO DE PAGINAS */

    else{

        audio.play().catch(() => {

            console.log(
                "Autoplay bloqueado"
            );

        });

    }

}
