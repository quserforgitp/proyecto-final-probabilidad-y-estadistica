// --- Funciones matemáticas ---

function parsearDatos(texto) {
  const tokens = texto
    .trim()
    .split(/[\s,;]+/)
    .filter((t) => t !== "");

  if (tokens.length === 0) {
    throw new Error("Ingresa al menos un número.");
  }

  const numeros = tokens.map((t) => Number(t));
  if (numeros.some((n) => Number.isNaN(n))) {
    throw new Error("Asegúrate de ingresar solo valores numéricos válidos.");
  }

  return numeros;
}

function calcularMedia(datos) {
  const suma = datos.reduce((acc, val) => acc + val, 0);
  return suma / datos.length;
}

function calcularMediana(datos) {
  const ordenados = [...datos].sort((a, b) => a - b);
  const mitad = Math.floor(ordenados.length / 2);

  if (ordenados.length % 2 !== 0) {
    return ordenados[mitad];
  }
  return (ordenados[mitad - 1] + ordenados[mitad]) / 2;
}

function formatear(numero) {
  return Number.isInteger(numero) ? numero.toString() : numero.toFixed(4);
}

// --- Control de interfaz ---

const inputDatos = document.getElementById("data-input");
const errorMsg = document.getElementById("error-msg");
const resMedia = document.getElementById("res-media");
const resMediana = document.getElementById("res-mediana");
const resN = document.getElementById("res-n");
const btnCalcular = document.getElementById("btn-calcular");
const btnLimpiar = document.getElementById("btn-limpiar");

btnCalcular.addEventListener("click", () => {
  try {
    errorMsg.classList.add("hidden");
    const datos = parsearDatos(inputDatos.value);

    const media = calcularMedia(datos);
    const mediana = calcularMediana(datos);

    resMedia.textContent = formatear(media);
    resMediana.textContent = formatear(mediana);
    resN.textContent = datos.length;
  } catch (err) {
    errorMsg.textContent = err.message;
    errorMsg.classList.remove("hidden");
  }
});

btnLimpiar.addEventListener("click", () => {
  inputDatos.value = "";
  errorMsg.classList.add("hidden");
  resMedia.textContent = "—";
  resMediana.textContent = "—";
  resN.textContent = "—";
  inputDatos.focus();
});