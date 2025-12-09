let paraula_secreta;

let Arrayparaula_secreta = [];
let Arrayparaula_guiones = [];
let arrayllistatlletres = [];

let NumErrades = 0;
let NumEncerts = 0;



function Inicialitzar() {
    var input = document.getElementById("input_lletra");
    input.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            document.getElementById("boto1").click();
        }
    });


    paraula_secreta = "sol";
    Arrayparaula_secreta = Array.from(paraula_secreta);
      
    // ******* reset para partida nueva  ******************

    document.getElementById("formulario").reset();
    document.getElementById("input_lletra").focus();
    
    
    document.getElementById("win").style.display = "none";
    document.getElementById("lose").style.display = "none";
    
    // reinici paraula guions
    Arrayparaula_guiones = [];

    document.getElementById("paraula").innerHTML = "";



    // imatge inicial
    document.getElementById("imagen").src = "./IMG/PENJAT/A0.png";

    // init var per a partides següents

    NumErrades=0;
    NumEncerts=0;

    // borrar listado de letras por pantalla
    
    // arrayllistatlletres = [];
    document.getElementById("output_llistat_lletres").innerHTML = "";

  // ***************************************************

 // crea paraula guions

    for (let i = 0; i < Arrayparaula_secreta.length; i++) {
        Arrayparaula_guiones[i] = "_";
    }

     for (let i = 0; i < Arrayparaula_secreta.length; i++) {
        document.getElementById("paraula").innerHTML += `${Arrayparaula_guiones[i]} `;
    }

    document.getElementById("paraula_secreta").innerHTML = paraula_secreta;

     document.getElementById("input_lletra").focus();

}

function Enviar() {
    let encerts = 0;
    let lletra_llegida = document.getElementById("input_lletra").value;
    arrayllistatlletres.push(lletra_llegida);
    document.getElementById("output_llistat_lletres").innerHTML += `${lletra_llegida}<br>`;

    for (let j = 0; j < Arrayparaula_secreta.length; j++) {
        if (Arrayparaula_secreta[j] == lletra_llegida) {
            Arrayparaula_guiones[j] = lletra_llegida;
            encerts++;
        }
    }

    if (encerts > 0) {
        NumEncerts++;

    }

    else {
        NumErrades++;

    }

    // borrar palabra guiones
    document.getElementById("paraula").innerHTML = "";

    // escribirla modificada
    for (let i = 0; i < Arrayparaula_secreta.length; i++) {
        document.getElementById("paraula").innerHTML += `${Arrayparaula_guiones[i]} `;

    }
    // borramos letra del formulario para que no se acumulen
    document.getElementById("formulario").reset();

    // ponemos el foco en la letra para escribir sin hacer click
    document.getElementById("input_lletra").focus();

   
    dibujar();
}

function dibujar() {
    let imag = document.getElementById("imagen");
    // alert("hay " + NumErrades + " fallos" );
    switch (NumErrades) {
        case 0:
            imag.src = "./IMG/PENJAT/A0.png";
            break;

        case 1:
            imag.src = "./IMG/PENJAT/A1.png"
            break;

        case 2:
            imag.src = "./IMG/PENJAT/A2.png"
            break;

        case 3:
            imag.src = "./IMG/PENJAT/A3.png"
            break;

        case 4:
            imag.src = "./IMG/PENJAT/A4.png"
            break;

        case 5:
            imag.src = "./IMG/PENJAT/A5.png"
            break;

        case 6:
            imag.src = "./IMG/PENJAT/A6.png"
            break;


    }

    // final de juego

    // si pierde
    
    if (NumErrades>=6) { 
        // muestra bloque "lose"
        document.getElementById("lose").style.display="block";
        // borra palabra
        document.getElementById("paraula").innerHTML ="";
        // muestra solución
        for (let i = 0; i < Arrayparaula_secreta.length; i++){
            document.getElementById("paraula").innerHTML += `${Arrayparaula_secreta[i]} `;
        }
        // foco en boto3
        document.getElementById("boto3").focus();
         
    } else if (!Arrayparaula_guiones.includes("_")) { 
        
        let intentos = NumEncerts + NumErrades;
        document.getElementById("win").style.display = "block";
        document.getElementById("guanyador").innerHTML = `en ${intentos} INTENTS`;
        document.getElementById("boto2").focus();


        }

    }
