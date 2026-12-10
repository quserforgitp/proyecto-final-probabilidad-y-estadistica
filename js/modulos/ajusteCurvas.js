// Módulo 13: Ajuste de Curvas (Mínimos Cuadrados Ordinarios)
// Implementación propia para regresión lineal (grado 1) y polinomial cuadrática (grado 2) con eliminación gaussiana

import { calcularMedia } from "./media.js";
import { calcularVarianza } from "./varianza.js";
import { calcularCovarianza } from "./covarianza.js";

export const definicion = {
  id: "ajusteCurvas",
  nombre: "Ajuste de Curvas",
  archivo: "js/modulos/ajusteCurvas.js",
  formulaTexto: "Lineal: y = a + bx, b = s_xy / s_x², a = ȳ - b*x̄; R² = 1 - SS_res / SS_tot",
  formulaHTML:
    "<i>y</i> = <i>a</i> + <i>bx</i>, &nbsp; <i>b</i> = <i>s<sub>xy</sub></i> / <i>s<sub>x</sub></i><sup>2</sup>, &nbsp; <i>a</i> = <i>y&#772;</i> &minus; <i>b</i>&middot;<i>x&#772;</i> &nbsp;|&nbsp; <i>R</i><sup>2</sup> = 1 &minus; <i>SS</i><sub>res</sub> / <i>SS</i><sub>tot</sub>",
  texto:
    "Método de mínimos cuadrados ordinarios para hallar la función lineal o polinomial que minimiza la suma de los cuadrados de los residuos entre los valores observados y los predichos.",
  referencia: "Ref: Chapra & Canale, Métodos Numéricos para Ingenieros.",
  ejemploEntrada: "X: 1, 2, 3, 4, 5 | Y: 2.1, 3.9, 6.2, 8.1, 9.8 (Grado 1)",
  ejemploResultado: "y = 0.14 + 1.96x, R² = 0.9977",
};

// Resuelve un sistema de ecuaciones lineales A * c = b usando eliminación gaussiana con pivoteo parcial
function resolverSistemaLinealGauss(matrizA, vectorB) {
  const m = vectorB.length;

  // Construimos la matriz aumentada [A | b] copiando los datos para no mutar los originales
  const aumentada = matrizA.map((fila, i) => [...fila, vectorB[i]]);

  // Fase 1: Eliminación hacia adelante con pivoteo parcial por columna
  for (let col = 0; col < m; col += 1) {
    // Buscamos la fila con el mayor valor absoluto en la columna actual para mejorar estabilidad numérica
    let filaPivote = col;
    for (let fila = col + 1; fila < m; fila += 1) {
      if (Math.abs(aumentada[fila][col]) > Math.abs(aumentada[filaPivote][col])) {
        filaPivote = fila;
      }
    }

    if (Math.abs(aumentada[filaPivote][col]) < 1e-12) {
      throw new Error(
        "El sistema de ecuaciones normales es singular (revisa que existan suficientes valores distintos de X)."
      );
    }

    // Intercambiamos la fila actual con la fila pivote
    if (filaPivote !== col) {
      const temporal = aumentada[col];
      aumentada[col] = aumentada[filaPivote];
      aumentada[filaPivote] = temporal;
    }

    // Hacemos ceros debajo del pivote restando múltiplos de la fila pivote
    for (let fila = col + 1; fila < m; fila += 1) {
      const factor = aumentada[fila][col] / aumentada[col][col];
      for (let k = col; k <= m; k += 1) {
        aumentada[fila][k] -= factor * aumentada[col][k];
      }
    }
  }

  // Fase 2: Sustitución hacia atrás para despejar cada incógnita c_i
  const solucion = Array(m).fill(0);
  for (let i = m - 1; i >= 0; i -= 1) {
    let suma = aumentada[i][m];
    for (let j = i + 1; j < m; j += 1) {
      suma -= aumentada[i][j] * solucion[j];
    }
    solucion[i] = suma / aumentada[i][i];
  }

  return solucion;
}

// Evalúa un polinomio c[0] + c[1]*x + c[2]*x² + ... en un punto x dado
function evaluarPolinomio(coeficientes, xVal) {
  let resultado = 0;
  let potenciaX = 1;
  for (let i = 0; i < coeficientes.length; i += 1) {
    resultado += coeficientes[i] * potenciaX;
    potenciaX *= xVal;
  }
  return resultado;
}

// Formatea la ecuación ajustada de manera legible para la interfaz y el PDF
function formatearEcuacion(coeficientes) {
  const redondear = (v) => Number((Math.abs(v) < 1e-12 ? 0 : v).toFixed(4));
  const c0 = redondear(coeficientes[0]);
  const c1 = redondear(coeficientes[1]);

  const signo = (val) => (val >= 0 ? "+" : "-");
  let texto = `y = ${c0} ${signo(c1)} ${Math.abs(c1)}x`;

  if (coeficientes.length === 3) {
    const c2 = redondear(coeficientes[2]);
    texto += ` ${signo(c2)} ${Math.abs(c2)}x²`;
  }

  return texto;
}

// Ejecuta el ajuste por mínimos cuadrados (grado 1 lineal o grado 2 cuadrático) y calcula R²
export function calcularAjusteCurvas(x, y, grado = 1) {
  if (!Array.isArray(x) || !Array.isArray(y) || x.length !== y.length) {
    throw new Error("Las variables X e Y deben tener la misma longitud.");
  }

  const minimoPuntos = grado + 1;
  if (x.length < minimoPuntos) {
    throw new Error(
      `Se requieren al menos ${minimoPuntos} pares (X, Y) para realizar un ajuste polinomial de grado ${grado}.`
    );
  }

  let coeficientes;

  if (grado === 1) {
    // Ajuste lineal: b = s_xy / s_x², a = ȳ - b * x̄
    const { media: mediaX } = calcularMedia(x);
    const { media: mediaY } = calcularMedia(y);
    const { varianzaMuestral: varianzaX } = calcularVarianza(x);
    const { covarianzaMuestral: covXY } = calcularCovarianza(x, y);

    if (varianzaX === 0) {
      throw new Error("Todos los valores de X son iguales; no es posible ajustar una recta.");
    }

    const b = covXY / varianzaX;
    const a = mediaY - b * mediaX;
    coeficientes = [a, b];
  } else if (grado === 2) {
    // Ajuste polinomial grado 2: armamos las ecuaciones normales (sistema 3 × 3)
    const m = 3;
    const matrizA = Array.from({ length: m }, () => Array(m).fill(0));
    const vectorB = Array(m).fill(0);

    // Calculamos las sumatorias de potencias de x hasta x^4
    const sumasPotenciasX = Array(2 * grado + 1).fill(0);
    for (let i = 0; i < x.length; i += 1) {
      let potencia = 1;
      for (let p = 0; p <= 2 * grado; p += 1) {
        sumasPotenciasX[p] += potencia;
        potencia *= x[i];
      }
    }

    // Llenamos la matriz de coeficientes A y el vector independiente b
    for (let fila = 0; fila < m; fila += 1) {
      for (let col = 0; col < m; col += 1) {
        matrizA[fila][col] = sumasPotenciasX[fila + col];
      }
      let sumaXY = 0;
      for (let i = 0; i < x.length; i += 1) {
        sumaXY += y[i] * Math.pow(x[i], fila);
      }
      vectorB[fila] = sumaXY;
    }

    // Resolvemos el sistema 3 × 3 mediante eliminación gaussiana propia
    coeficientes = resolverSistemaLinealGauss(matrizA, vectorB);
  } else {
    throw new Error("Solo se admiten ajustes de grado 1 (lineal) o grado 2 (cuadrático).");
  }

  // Calculamos el coeficiente de determinación R² y el error cuadrático medio (RMSE)
  const { media: mediaY } = calcularMedia(y);
  let ssRes = 0;
  let ssTot = 0;

  for (let i = 0; i < x.length; i += 1) {
    const yPred = evaluarPolinomio(coeficientes, x[i]);
    const residuo = y[i] - yPred;
    ssRes += residuo * residuo;
    const desvTotal = y[i] - mediaY;
    ssTot += desvTotal * desvTotal;
  }

  const rCuadrado = ssTot === 0 ? 1 : Math.max(0, 1 - ssRes / ssTot);
  const rmse = Math.sqrt(ssRes / x.length);

  // Generamos una malla suave de puntos sobre [minX, maxX] para dibujar la curva ajustada
  const minX = Math.min(...x);
  const maxX = Math.max(...x);
  const pasos = 80;
  const curvaX = [];
  const curvaY = [];

  for (let i = 0; i <= pasos; i += 1) {
    const xi = minX + ((maxX - minX) * i) / pasos;
    curvaX.push(xi);
    curvaY.push(evaluarPolinomio(coeficientes, xi));
  }

  return {
    grado,
    coeficientes,
    ecuacion: formatearEcuacion(coeficientes),
    rCuadrado,
    rmse,
    curvaX,
    curvaY,
    n: x.length,
  };
}
