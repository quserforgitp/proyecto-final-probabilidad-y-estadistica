// Módulo 10: Covarianza
// Implementación propia reutilizando la función calcularMedia

import { calcularMedia } from "./media.js";

export const definicion = {
  id: "covarianza",
  nombre: "Covarianza",
  archivo: "js/modulos/covarianza.js",
  formulaTexto: "s_xy = [1 / (n - 1)] * Σ (xᵢ - x̄)(yᵢ - ȳ)",
  formulaHTML:
    "<i>s<sub>xy</sub></i> = [1 / (<i>n</i> &minus; 1)] &Sigma; (<i>x<sub>i</sub></i> &minus; <i>x&#772;</i>)(<i>y<sub>i</sub></i> &minus; <i>y&#772;</i>)",
  texto:
    "Primer momento producto alrededor de las medias; mide el grado y la dirección de la variación conjunta lineal entre dos variables aleatorias o muestras X e Y.",
  referencia:
    "Ref: Miller & Freund, Estadística matemática con aplicaciones (Cap. 4, Def. 4.7).",
  ejemploEntrada: "X: 2, 4, 6, 8, 10 | Y: 3, 7, 11, 14, 20",
  ejemploResultado: "s_xy = 20.5, σ_xy = 16.4 (Relación positiva)",
};

// Calcula la covarianza muestral (s_xy) y poblacional (σ_xy) entre dos arreglos X e Y
export function calcularCovarianza(x, y) {
  if (!Array.isArray(x) || !Array.isArray(y) || x.length !== y.length) {
    throw new Error("Las variables X e Y deben tener la misma cantidad de observaciones.");
  }

  if (x.length < 2) {
    throw new Error("Se requieren al menos 2 pares de observaciones (n ≥ 2) para calcular la covarianza.");
  }

  const n = x.length;
  // Calculamos las medias aritméticas de X y de Y con nuestro módulo propio
  const { media: mediaX } = calcularMedia(x);
  const { media: mediaY } = calcularMedia(y);

  // Acumulamos la suma de los productos cruzados de desviaciones: Σ (x_i - x̄)(y_i - ȳ)
  let sumaProductos = 0;
  for (let i = 0; i < n; i += 1) {
    sumaProductos += (x[i] - mediaX) * (y[i] - mediaY);
  }

  // Dividimos entre (n - 1) para la covarianza muestral y entre n para la poblacional
  const covarianzaMuestral = sumaProductos / (n - 1);
  const covarianzaPoblacional = sumaProductos / n;

  // Determinamos la dirección cualitativa de la asociación
  let direccion = "Sin relación lineal";
  if (covarianzaMuestral > 1e-12) {
    direccion = "Positiva (crecen juntas)";
  } else if (covarianzaMuestral < -1e-12) {
    direccion = "Negativa (relación inversa)";
  }

  return {
    covarianzaMuestral,
    covarianzaPoblacional,
    mediaX,
    mediaY,
    sumaProductos,
    direccion,
    n,
  };
}
