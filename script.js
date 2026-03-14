// version 1.0.0

// No borrar ni modificar las constantes y variables que ya están declaradas, ya que son necesarias para el funcionamiento del juego.
// Simplemente comenta las líneas indicadas más abajo una vez hagas las pruebas del funcionamiento del código inicial.

let username = "";

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ------------------- Ejemplo para pedir datos al usuario ----------------------

// Llama a la función getUserInput para obtener la entrada del usuario.
// De esta manera debes pedir datos al usuario durante el juego.
// Simplemente guardarás la respuesta en otra variable para el fin que corresponda.

// username = await getUserInput("What is your name?"); // COMENTA esta linea cuando empieces a programar.


// ------------------- Función para pedir datos al usuario ----------------------
// Esta función se encarga de obtener la entrada del usuario a través de la consola. 
// Toma una pregunta como argumento, la muestra al usuario y espera su respuesta. 
// Una vez que el usuario ingresa su respuesta, la función devuelve esa respuesta como una cadena de texto.
function getUserInput(question) {
    return new Promise((resolve) => {
        rl.question(question + " ", (answer) => {
            resolve(answer);
            
        });
    });
}


//-------------------- Fin del código Espacio Educa ----------------------

// Recuerda que debes seguir las instrucciones del proyecto para completar el juego.
// Y no borres el código que ya está escrito, ya que es necesario para el funcionamiento del juego.
// Solo comenta las líneas indicadas más arriba.

// Get ur coffee and Empieza a codear!!

// Declara las variables que necesitas para el juego antes de llamar a la función startGame.

// Luego llama a la función startGame para iniciar el juego.
let palabras = [ "abandonar", "abierto", "abogado", "aceituna", "acelerar", "acentuar", "acertar", "actitud", "activar", "adelante",
  "adivinar", "adjetivo", "admitir", "adoptar", "adultos", "afortunado", "agarrar", "agencia", "agradable", "agradecer",
  "agricultura", "aguacate", "agujero", "ajustar", "alcanzar", "alegria", "alfombra", "alimento", "almacen", "almohada",
  "alquiler", "aluminio", "ambiente", "ambulancia", "amistad", "analizar", "anaranjado", "animales", "anunciar", "apellido",
  "aprender", "apretar", "aprobado", "armario", "arreglar", "ascensor", "asustar", "atencion", "aterrizar", "atletismo",
  "autobus", "aventura", "ayudante", "bailarin", "baloncesto", "bandera", "banquete", "barbaro", "barrera", "bastante",
  "batalla", "bebedero", "belleza", "beneficio", "biblioteca", "bicicleta", "bienvenida", "billetera", "biologia", "bizcocho",
  "boligrafo", "bombero", "bondadoso", "borrador", "botella", "brazalete", "brillante", "burbuja", "busqueda", "caballero",
  "cabezazo", "cafeteria", "calabaza", "calcetin", "calculadora", "caliente", "caligrafia", "callejero", "camarero", "camarote",
  "caminar", "camioneta", "campamento", "campeon", "canalizar", "cancelar", "cancion", "candado", "cangrejo", "cantante"];

let palabraAleatoria;
let palabraSelec;

startGame();
   
async function startGame(){
    const  palabraAleatoria = Math.floor(Math.random() * palabras.length);
     const palabraSelec = palabras[ palabraAleatoria];
     console.log ("tu palabra es: "+ palabraSelec)
     
    return rl.close(); // Linea que hace que el programa se cierre una vez termine el juego. No la borres ni comentes.
}