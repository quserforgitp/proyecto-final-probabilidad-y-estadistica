// Módulo 6: Percentiles, Cuartiles y Deciles
// Implementación propia en JavaScript puro usando interpolación lineal

export const definicion = {
  id: "percentiles",
  nombre: "Percentiles, Cuartiles y Deciles",
  archivo: "js/modulos/percentiles.js",
  formulaTexto: "L = (p / 100) * (n - 1), P_p = x[floor(L)] + (L - floor(L)) * (x[ceil(L)] - x[floor(L)])",
  formulaHTML:
    "<i>L</i> = (<i>p</i> / 100)(<i>n</i> &minus; 1), &nbsp; <i>P<sub>p</sub></i> = <i>x</i><sub>&lfloor;<i>L</i>&rfloor;</sub> + (<i>L</i> &minus; &lfloor;<i>L</i>&rfloor;)(<i>x</i><sub>&lceil;<i>L</i>&rceil;</sub> &minus; <i>x</i><sub>&lfloor;<i>L</i>&rfloor;</sub>)",
  texto:
    "Medidas de posición que dividen un conjunto ordenado de datos en 100 partes iguales (percentiles Pₖ), 4 partes iguales (cuartiles Q₁, Q₂, Q₃) o 10 partes iguales (deciles D₁…D₉).",
  referencia: "Ref: Triola, Estadística.",
  ejemploEntrada: "10, 15, 20, 25, 30, 35, 40, 45, 50 (p = 75)",
  ejemploResultado: "P75 = 40, Q1 = 20, Q2 = 30, Q3 = 40",
};

// Calcula un percentil específico p (en el rango [0, 100]) sobre un arreglo previamente ordenado
export function calcularPercentilOrdenado(ordenados, p) {
  const n = ordenados.length;
  // Calculamos la posición continua L en índice base 0
  const posicion = (p / 100) * (n - 1);
  const indiceInferior = Math.floor(posicion);
  const indiceSuperior = Math.ceil(posicion);

  // Si la posición cae exactamente en un índice entero, devolvemos ese elemento directamente
  if (indiceInferior === indiceSuperior) {
    return ordenados[indiceInferior];
  }

  // En caso contrario, realizamos interpolación lineal entre los dos valores vecinos
  const fraccion = posicion - indiceInferior;
  return ordenados[indiceInferior] + fraccion * (ordenados[indiceSuperior] - ordenados[indiceInferior]);
}

// Calcula el percentil p solicitado (1 a 99), los tres cuartiles (Q1, Q2, Q3) y los nueve deciles (D1..D9)
export function calcularMedidasPosicion(datos, percentil = 75) {
  if (!Array.isArray(datos) || datos.length === 0) {
    throw new Error("Se requiere al menos un dato para calcular medidas de posición.");
  }

  if (typeof percentil !== "number" || percentil < 1 || percentil > 99) {
    throw new Error("El percentil p debe ser un valor entre 1 y 99.");
  }

  // Ordenamos una copia de los datos de menor a mayor
  const ordenados = [...datos].sort((a, b) => a - b);

  // Evaluamos el percentil elegido por el usuario
  const valorPercentil = calcularPercentilOrdenado(ordenados, percentil);

  // Los cuartiles equivalen a los percentiles 25, 50 y 75
  const cuartiles = {
    Q1: calcularPercentilOrdenado(ordenados, 25),
    Q2: calcularPercentilOrdenado(ordenados, 50),
    Q3: calcularPercentilOrdenado(ordenados, 75),
  };

  // Los deciles D1..D9 equivalen a los percentiles 10, 20, ..., 90
  const deciles = [];
  for (let d = 1; d <= 9; d += 1) {
    deciles.push({
      etiqueta: `D${d}`,
      percentil: d * 10,
      valor: calcularPercentilOrdenado(ordenados, d * 10),
    });
  }

  return {
    percentil,
    valorPercentil,
    cuartiles,
    deciles,
    n: ordenados.length,
  };
}
