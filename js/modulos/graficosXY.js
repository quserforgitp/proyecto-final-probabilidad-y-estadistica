// Módulo 9: Gráficos XY (Diagrama de Dispersión)
// Validación de pares ordenados y cálculo manual de rangos en X e Y

export const definicion = {
  id: "graficosXY",
  nombre: "Gráficos XY",
  archivo: "js/modulos/graficosXY.js",
  formulaTexto: "Pares ordenados {(x₁, y₁), (x₂, y₂), ..., (xₙ, yₙ)}",
  formulaHTML: "Pares {(<i>x</i><sub>1</sub>, <i>y</i><sub>1</sub>), (<i>x</i><sub>2</sub>, <i>y</i><sub>2</sub>), &hellip;, (<i>x<sub>n</sub></i>, <i>y<sub>n</sub></i>)}",
  texto:
    "Diagrama de dispersión en el plano cartesiano que representa pares ordenados (xᵢ, yᵢ) para explorar visualmente tendencias, agrupamientos y relaciones entre dos variables cuantitativas.",
  referencia: "Ref: Montgomery & Runger, Probabilidad y Estadística.",
  ejemploEntrada: "X: 1, 2, 3, 4, 5, 6 | Y: 2.1, 3.9, 6.2, 7.8, 10.1, 11.9",
  ejemploResultado: "6 pares; Rango X: [1, 6], Rango Y: [2.1, 11.9]",
};

// Valida los pares ordenados (X, Y) y calcula los valores mínimo, máximo y amplitud de cada eje
export function calcularGraficoXY(x, y) {
  if (!Array.isArray(x) || !Array.isArray(y) || x.length === 0 || y.length === 0) {
    throw new Error("Debes ingresar valores numéricos en las variables X e Y.");
  }

  if (x.length !== y.length) {
    throw new Error(`Las variables X e Y deben tener la misma longitud (X: ${x.length}, Y: ${y.length}).`);
  }

  const n = x.length;
  let minX = x[0];
  let maxX = x[0];
  let minY = y[0];
  let maxY = y[0];

  // Recorremos ambos arreglos simultáneamente para hallar los extremos de cada eje
  for (let i = 1; i < n; i += 1) {
    if (x[i] < minX) minX = x[i];
    if (x[i] > maxX) maxX = x[i];
    if (y[i] < minY) minY = y[i];
    if (y[i] > maxY) maxY = y[i];
  }

  return {
    x: [...x],
    y: [...y],
    n,
    rangoX: { min: minX, max: maxX, amplitud: maxX - minX },
    rangoY: { min: minY, max: maxY, amplitud: maxY - minY },
  };
}
