// Módulo 11: Correlación Lineal de Pearson
// Implementación propia reutilizando Covarianza y Desviación Estándar

import { calcularCovarianza } from "./covarianza.js";
import { calcularDesviacionEstandar } from "./desviacionEstandar.js";

export const definicion = {
  id: "correlacion",
  nombre: "Correlación",
  archivo: "js/modulos/correlacion.js",
  formulaTexto: "r = s_xy / (s_x * s_y)",
  formulaHTML: "<i>r</i> = <i>s<sub>xy</sub></i> / (<i>s<sub>x</sub></i> &middot; <i>s<sub>y</sub></i>)",
  texto:
    "Coeficiente de correlación lineal de Pearson (r); estandariza la covarianza en el intervalo [-1, 1] para medir simultáneamente la fuerza y la dirección de la relación lineal entre X e Y.",
  referencia: "Ref: Walpole, Myers & Myers, Probabilidad y Estadística.",
  ejemploEntrada: "X: 2, 4, 6, 8, 10 | Y: 3, 7, 11, 14, 20",
  ejemploResultado: "r = 0.9927 (Fuerte positiva)",
};

// Interpreta en lenguaje natural la fuerza y el sentido del coeficiente r de Pearson
export function interpretarCorrelacion(r) {
  const magnitud = Math.abs(r);
  const sentido = r > 1e-12 ? "positiva" : r < -1e-12 ? "negativa" : "";

  if (magnitud < 0.1) return "Nula o despreciable";
  if (magnitud < 0.4) return `Débil ${sentido}`;
  if (magnitud < 0.7) return `Moderada ${sentido}`;
  if (magnitud < 0.9999) return `Fuerte ${sentido}`;
  return `Perfecta ${sentido}`;
}

// Calcula el coeficiente de correlación lineal de Pearson entre dos variables X e Y
export function calcularCorrelacion(x, y) {
  // Reutilizamos nuestra función de covarianza (que además valida longitud y n ≥ 2)
  const { covarianzaMuestral, n } = calcularCovarianza(x, y);

  // Obtenemos las desviaciones estándar muestrales de X y de Y
  const { desviacionMuestral: sx } = calcularDesviacionEstandar(x);
  const { desviacionMuestral: sy } = calcularDesviacionEstandar(y);

  // Si alguna variable es constante (desviación estándar cero), r queda matemáticamente indefinido
  if (sx === 0 || sy === 0) {
    throw new Error(
      "No se puede calcular la correlación de Pearson cuando una de las variables tiene desviación estándar igual a cero (todos sus valores son iguales)."
    );
  }

  // Estandarizamos la covarianza y acotamos a [-1, 1] para evitar desbordamientos por redondeo flotante
  const rCrudo = covarianzaMuestral / (sx * sy);
  const r = Math.max(-1, Math.min(1, rCrudo));

  return {
    r,
    rCuadrado: r * r,
    covarianzaMuestral,
    sx,
    sy,
    interpretacion: interpretarCorrelacion(r),
    n,
  };
}
