// Módulo 8: Gráfica de Caja y Bigote (Boxplot)
// Cálculo propio del resumen de cinco números, rango intercuartílico (IQR), bigotes y valores atípicos

import { calcularPercentilOrdenado } from "./percentiles.js";

export const definicion = {
  id: "cajaBigote",
  nombre: "Gráfica de Caja y Bigote",
  archivo: "js/modulos/cajaBigote.js",
  formulaTexto: "IQR = Q₃ - Q₁; límites = [Q₁ - 1.5*IQR, Q₃ + 1.5*IQR]",
  formulaHTML:
    "<i>IQR</i> = <i>Q</i><sub>3</sub> &minus; <i>Q</i><sub>1</sub>; &nbsp; L&iacute;mites: [<i>Q</i><sub>1</sub> &minus; 1.5&middot;<i>IQR</i>, &nbsp; <i>Q</i><sub>3</sub> + 1.5&middot;<i>IQR</i>]",
  texto:
    "Resumen visual de cinco números (mínimo, Q₁, Q₂, Q₃ y máximo) que permite analizar la simetría, la dispersión central y detectar valores atípicos mediante el rango intercuartílico (IQR).",
  referencia:
    "Ref: Devore, Probabilidad y Estadística para Ingeniería y Ciencias.",
  ejemploEntrada: "10, 12, 13, 15, 16, 18, 19, 21, 22, 42",
  ejemploResultado: "Q1 = 13.5, Q2 = 17, Q3 = 20.5, IQR = 7, Atípicos: 42",
};

// Calcula manualmente el resumen de cinco números, cercas de Tukey, bigotes y valores atípicos
export function calcularCajaBigote(datos) {
  if (!Array.isArray(datos) || datos.length < 4) {
    throw new Error("Se requieren al menos 4 datos para construir una gráfica de caja y bigote.");
  }

  // Ordenamos una copia de las observaciones de forma ascendente
  const ordenados = [...datos].sort((a, b) => a - b);
  const n = ordenados.length;

  const min = ordenados[0];
  const max = ordenados[n - 1];

  // Calculamos los cuartiles reutilizando nuestra función de percentiles con interpolación lineal
  const q1 = calcularPercentilOrdenado(ordenados, 25);
  const q2 = calcularPercentilOrdenado(ordenados, 50);
  const q3 = calcularPercentilOrdenado(ordenados, 75);

  // Calculamos el rango intercuartílico (IQR) y las cercas de detección de atípicos
  const iqr = q3 - q1;
  const limiteInferior = q1 - 1.5 * iqr;
  const limiteSuperior = q3 + 1.5 * iqr;

  // Identificamos los valores atípicos (fuera de los límites) y los datos dentro de los bigotes
  const outliers = [];
  const dentroLimites = [];
  for (let i = 0; i < n; i += 1) {
    const valor = ordenados[i];
    if (valor < limiteInferior || valor > limiteSuperior) {
      outliers.push(valor);
    } else {
      dentroLimites.push(valor);
    }
  }

  // Los extremos de los bigotes corresponden al menor y mayor dato dentro de las cercas
  const bigoteInferior = dentroLimites.length > 0 ? dentroLimites[0] : min;
  const bigoteSuperior =
    dentroLimites.length > 0 ? dentroLimites[dentroLimites.length - 1] : max;

  return {
    min,
    q1,
    q2,
    q3,
    max,
    iqr,
    limiteInferior,
    limiteSuperior,
    bigoteInferior,
    bigoteSuperior,
    outliers,
    ordenados,
    n,
  };
}
