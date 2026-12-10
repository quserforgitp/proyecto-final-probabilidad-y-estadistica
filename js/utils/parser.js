// Utilidades puras para interpretar y validar entradas numéricas del usuario

// Convierte una cadena de texto con números separados por comas, espacios o saltos de línea en un arreglo numérico
export function parsearListaNumerica(texto, minimo = 1, etiqueta = "los datos") {
  // Dividimos el texto usando espacios, comas o punto y coma y descartamos fragmentos vacíos
  const tokens = String(texto || "")
    .trim()
    .split(/[\s,;]+/)
    .filter((token) => token !== "");

  if (tokens.length === 0) {
    throw new Error(`Ingresa al menos ${minimo === 1 ? "un número" : `${minimo} números`} en ${etiqueta}.`);
  }

  // Convertimos cada elemento a número y comprobamos que sea un valor finito válido
  const numeros = tokens.map((token) => Number(token));
  if (numeros.some((n) => !Number.isFinite(n))) {
    throw new Error(`Asegúrate de ingresar solo valores numéricos válidos en ${etiqueta}.`);
  }

  if (numeros.length < minimo) {
    throw new Error(`Se requieren al menos ${minimo} valores numéricos en ${etiqueta}.`);
  }

  return numeros;
}

// Parsea dos listas numéricas X e Y verificando que ambas tengan exactamente la misma cantidad de observaciones
export function parsearParesXY(textoX, textoY, minimo = 2) {
  const x = parsearListaNumerica(textoX, minimo, "la variable X");
  const y = parsearListaNumerica(textoY, minimo, "la variable Y");

  if (x.length !== y.length) {
    throw new Error(
      `Las variables X e Y deben tener la misma longitud (X tiene ${x.length} datos y Y tiene ${y.length}).`
    );
  }

  return { x, y };
}

// Parsea una matriz multivariable en formato CSV o columnas separadas por comas/punto y coma/espacios
// Si la primera fila contiene etiquetas no numéricas, se utiliza como encabezados de las variables
export function parsearMatrizMultivariable(texto) {
  const lineas = String(texto || "")
    .trim()
    .split(/\r?\n/)
    .map((linea) => linea.trim())
    .filter((linea) => linea !== "");

  if (lineas.length < 2) {
    throw new Error("Ingresa al menos 2 filas de observaciones con 2 o más variables.");
  }

  // Separamos cada fila por comas, punto y coma, tabulaciones o espacios
  const filasTokens = lineas.map((linea) =>
    linea
      .split(/[,;\t\s]+/)
      .map((t) => t.trim())
      .filter((t) => t !== "")
  );

  const numColumnas = filasTokens[0].length;
  if (numColumnas < 2) {
    throw new Error("Debes ingresar al menos 2 variables (columnas) para construir la matriz.");
  }

  // Verificamos si la primera fila corresponde a nombres de variables (contiene algún texto no numérico)
  const primeraFilaEsEncabezado = filasTokens[0].some((token) => !Number.isFinite(Number(token)));
  const nombres = primeraFilaEsEncabezado
    ? filasTokens[0]
    : Array.from({ length: numColumnas }, (_, i) => `X${i + 1}`);

  const filasDatos = primeraFilaEsEncabezado ? filasTokens.slice(1) : filasTokens;

  if (filasDatos.length < 2) {
    throw new Error("Se necesitan al menos 2 filas numéricas de observaciones además de los encabezados.");
  }

  // Inicializamos una lista vacía por cada columna (variable)
  const columnas = Array.from({ length: numColumnas }, () => []);

  filasDatos.forEach((fila, indiceFila) => {
    if (fila.length !== numColumnas) {
      throw new Error(
        `La fila de datos #${indiceFila + 1} tiene ${fila.length} valores, pero se esperaban ${numColumnas}.`
      );
    }

    fila.forEach((token, indiceCol) => {
      const numero = Number(token);
      if (!Number.isFinite(numero)) {
        throw new Error(
          `El valor "${token}" en la fila #${indiceFila + 1}, columna "${nombres[indiceCol]}" no es un número válido.`
        );
      }
      columnas[indiceCol].push(numero);
    });
  });

  return {
    nombres,
    columnas,
    observaciones: filasDatos.length,
  };
}

// Valida un parámetro entero dentro de un rango cerrado [min, max]
export function parsearEnteroEnRango(valor, min, max, nombreParametro) {
  const texto = String(valor ?? "").trim();
  if (texto === "") {
    throw new Error(`Ingresa un valor para ${nombreParametro}.`);
  }

  const numero = Number(texto);
  if (!Number.isInteger(numero) || numero < min || numero > max) {
    throw new Error(`${nombreParametro} debe ser un número entero entre ${min} y ${max}.`);
  }

  return numero;
}

// Formatea un número reduciendo decimales innecesarios y evitando "-0"
export function formatearNumero(numero, decimales = 4) {
  if (!Number.isFinite(numero)) {
    return "Indefinido";
  }
  const limpio = Object.is(numero, -0) || Math.abs(numero) < 1e-12 ? 0 : numero;
  if (Number.isInteger(limpio)) {
    return limpio.toString();
  }
  return Number(limpio.toFixed(decimales)).toString();
}
