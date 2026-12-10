// Módulo 12: Matriz de Correlación
// Calcula la matriz simétrica m × m de correlaciones de Pearson reutilizando correlacion.js

import { calcularCorrelacion } from "./correlacion.js";

export const definicion = {
  id: "matrizCorrelacion",
  nombre: "Matriz de Correlación",
  archivo: "js/modulos/matrizCorrelacion.js",
  formulaTexto: "Rᵢⱼ = r(Xᵢ, Xⱼ), con Rᵢᵢ = 1 y Rᵢⱼ = Rⱼᵢ",
  formulaHTML:
    "<i>R<sub>ij</sub></i> = <i>r</i>(<i>X<sub>i</sub></i>, <i>X<sub>j</sub></i>), &nbsp; <i>R<sub>ii</sub></i> = 1, &nbsp; <i>R<sub>ij</sub></i> = <i>R<sub>ji</sub></i>",
  texto:
    "Matriz cuadrada simétrica m × m donde cada entrada Rᵢⱼ contiene el coeficiente de correlación lineal de Pearson entre las variables i y j, con diagonal principal igual a 1.",
  referencia:
    "Ref: Johnson & Wichern, Applied Multivariate Statistical Analysis.",
  ejemploEntrada: "Horas,Calif,Faltas / 2,65,5; 4,74,4; 6,82,2; 8,90,1; 10,96,0",
  ejemploResultado: "Matriz 3×3; mayor |r|: Horas-Calif (0.9963)",
};

// Construye la matriz de correlación m × m a partir de las columnas numéricas de cada variable
export function calcularMatrizCorrelacion(nombres, columnas) {
  if (!Array.isArray(columnas) || columnas.length < 2) {
    throw new Error("Se requieren al menos 2 variables para calcular la matriz de correlación.");
  }

  const m = columnas.length;
  const n = columnas[0].length;
  if (n < 2) {
    throw new Error("Cada variable debe contener al menos 2 observaciones.");
  }

  // Inicializamos la matriz cuadrada m × m rellena de ceros
  const matriz = Array.from({ length: m }, () => Array(m).fill(0));
  let parMasFuerte = null;

  // Como la matriz es simétrica, calculamos únicamente el triángulo superior y reflejamos
  for (let i = 0; i < m; i += 1) {
    // La correlación de una variable consigo misma es siempre 1
    matriz[i][i] = 1;

    for (let j = i + 1; j < m; j += 1) {
      const { r } = calcularCorrelacion(columnas[i], columnas[j]);
      matriz[i][j] = r;
      matriz[j][i] = r;

      // Guardamos el par de variables distintas con mayor correlación absoluta
      if (!parMasFuerte || Math.abs(r) > Math.abs(parMasFuerte.r)) {
        parMasFuerte = {
          varA: nombres[i],
          varB: nombres[j],
          r,
        };
      }
    }
  }

  return {
    nombres,
    matriz,
    numVariables: m,
    observaciones: n,
    parMasFuerte,
  };
}
