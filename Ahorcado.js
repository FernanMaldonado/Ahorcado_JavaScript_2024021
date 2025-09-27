// Vector con 20 palabras
const PALABRAS = [
  "PROGRAMACION","JAVASCRIPT","AHORCADO","KINAL","INTERNET",
  "TECLADO","PANTALLA","CODIGO","VARIABLE","FUNCION",
  "OBJETO","CLASE","ESTUDIANTE","PROFESOR","JUEGO",
  "NAVEGADOR","SISTEMA","LENGUAJE","DATOS","ALGORITMO"
];

// Numero Maximo de Intentos 7
const MAX_INTENTOS = 7;

let palabraSeleccionada = "";
let palabraAdivinada = [];
let intentosFallidos = 0;
let letrasUsadas = new Set();

const contenedorPalabra = document.getElementById("wordContainer");
const contenedorLetras = document.getElementById("letters");
const mensajeElemento = document.getElementById("message");
const intentosElemento = document.getElementById("attempts");
const lienzo = document.getElementById("hangman");
const contexto = lienzo.getContext("2d");

function inicializarJuego() {
  palabraSeleccionada = PALABRAS[Math.floor(Math.random() * PALABRAS.length)];
  palabraAdivinada = Array(palabraSeleccionada.length).fill("_");
  intentosFallidos = 0;
  letrasUsadas.clear();
  mostrarPalabra();
  generarBotonesLetras();
  dibujarBaseAhorcado();
  actualizarIntentos();
  mensajeElemento.textContent = "";
}

// Si no Adivina en los 7 intentos, Mostrar La Palabra
function mostrarPalabra() {
  contenedorPalabra.textContent = palabraAdivinada.join(" ");
}

function generarBotonesLetras() {
  const alfabeto = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  contenedorLetras.innerHTML = "";
  for (let letra of alfabeto) {
    const boton = document.createElement("button");
    boton.textContent = letra;
    boton.addEventListener("click", () => manejarIntento(letra, boton));
    contenedorLetras.appendChild(boton);
  }
}

function manejarIntento(letra, boton) {
  if (letrasUsadas.has(letra)) return;
  letrasUsadas.add(letra);
  boton.disabled = true;

  if (palabraSeleccionada.includes(letra)) {
    for (let i = 0; i < palabraSeleccionada.length; i++) {
      if (palabraSeleccionada[i] === letra) {
        palabraAdivinada[i] = letra;
      }
    }
    mostrarPalabra();
    verificarVictoria();
  } else {
    intentosFallidos++;
    actualizarIntentos();
    dibujarSiguienteParte(intentosFallidos);
    if (intentosFallidos >= MAX_INTENTOS) {
      finalizarJuego(false);
    }
  }
}

// Mostrar que gano revelando la palabra y el numero de intentos
function verificarVictoria() {
  if (!palabraAdivinada.includes("_")) {
    mensajeElemento.textContent = `¡Ganaste! La palabra era: ${palabraSeleccionada} con ${intentosFallidos} fallos.`;
    deshabilitarTodosBotones();
  }
}

// Mostrar si perdio
function finalizarJuego(gano) {
  if (!gano) {
    mensajeElemento.textContent = `Perdiste. La palabra era: ${palabraSeleccionada}`;
  }
  deshabilitarTodosBotones();
}

// Desabilita La Letra que ya se uso
function deshabilitarTodosBotones() {
  const botones = contenedorLetras.querySelectorAll("button");
  botones.forEach(btn => btn.disabled = true);
}

function actualizarIntentos() {
  intentosElemento.textContent = `Intentos: ${intentosFallidos} / ${MAX_INTENTOS}`;
}

function dibujarBaseAhorcado() {
  contexto.clearRect(0, 0, lienzo.width, lienzo.height);
  contexto.strokeStyle = "black";
  contexto.lineWidth = 2;
  // base
  contexto.beginPath();
  contexto.moveTo(10, 190);
  contexto.lineTo(190, 190);
  contexto.moveTo(50, 190);
  contexto.lineTo(50, 20);
  contexto.lineTo(120, 20);
  contexto.lineTo(120, 40);
  contexto.stroke();
}

function dibujarSiguienteParte(paso) {
  switch (paso) {
    case 1: dibujarCabeza(); break;
    case 2: dibujarTorso(); break;
    case 3: dibujarPiernaIzquierda(); break;
    case 4: dibujarPiernaDerecha(); break;
    case 5: dibujarBrazoIzquierdo(); break;
    case 6: dibujarBrazoDerecho(); break;
    case 7: dibujarCuerpoColgado(); break;
  }
}

// Dibujar la Cbeza Intento 1
function dibujarCabeza() {
  contexto.beginPath();
  contexto.arc(120, 55, 15, 0, Math.PI * 2);
  contexto.stroke();
}
// Dibujar el Torso Intento 2
function dibujarTorso() {
  contexto.beginPath();
  contexto.moveTo(120, 70);
  contexto.lineTo(120, 120);
  contexto.stroke();
}

// Dibujar Pie
function dibujarPiernaIzquierda() {
  contexto.beginPath();
  contexto.moveTo(120, 120);
  contexto.lineTo(100, 150);
  contexto.stroke();
}

// Dibujar Pie
function dibujarPiernaDerecha() {
  contexto.beginPath();
  contexto.moveTo(120, 120);
  contexto.lineTo(140, 150);
  contexto.stroke();
}

// Dibujar Brazo
function dibujarBrazoIzquierdo() {
  contexto.beginPath();
  contexto.moveTo(120, 80);
  contexto.lineTo(90, 100);
  contexto.stroke();
}

// Dubujar Brazo
function dibujarBrazoDerecho() {
  contexto.beginPath();
  contexto.moveTo(120, 80);
  contexto.lineTo(150, 100);
  contexto.stroke();
}

// Intento 7 Ahorcadp
function dibujarCuerpoColgado() {
  contexto.beginPath();
  contexto.moveTo(115, 50);
  contexto.lineTo(125, 60);
  contexto.moveTo(125, 50);
  contexto.lineTo(115, 60);
  contexto.stroke();
}

window.onload = inicializarJuego;
