// Módulo 4: Varianza
// Implementación propia en JavaScript puro reutilizando el módulo de Media

import { calcularMedia } from "./media.js";

export const definicion = {
  id: "varianza",
  nombre: "Varianza",
  archivo: "js/modulos/varianza.js",
  formulaTexto: "s² = [1 / (n - 1)] * Σ (xᵢ - x̄)²  |  σ² = (1 / n) * Σ (xᵢ - μ)²",
  formulaHTML:
    "<i>s</i><sup>2</sup> = [1 / (<i>n</i> &minus; 1)] &Sigma; (<i>x<sub>i</sub></i> &minus; <i>x&#772;</i>)<sup>2</sup> &nbsp;|&nbsp; &sigma;<sup>2</sup> = (1 / <i>n</i>) &Sigma; (<i>x<sub>i</sub></i> &minus; &mu;)<sup>2</sup>",
  texto:
    "Medida de dispersión que cuantifica el promedio de las desviaciones cuadráticas respecto a la media (segundo momento central). La varianza muestral divide entre n - 1 para ser un estimador insesgado.",
  referencia:
    "Ref: Miller & Freund (Cap. 4) y Walpole, Probabilidad y Estadística.",
  ejemploEntrada: "10, 12, 23, 23, 16, 23, 21, 16",
  ejemploResultado: "s² = 27.4286, σ² = 24",
};

// Calcula la varianza muestral (s²) y la varianza poblacional (σ²) de un arreglo numérico
export function calcularVarianza(datos) {
  // La varianza muestral requiere al menos 2 observaciones para evitar división entre cero (n - 1)
  if (!Array.isArray(datos) || datos.length < 2) {
    throw new Error("Se requieren al menos 2 datos para calcular la varianza muestral (n ≥ 2).");
  }

  // Obtenemos la media aritmética usando nuestra propia función
  const { media } = calcularMedia(datos);
  const n = datos.length;

  // Acumulamos la suma de las desviaciones al cuadrado: Σ (x_i - x̄)²
  let sumaCuadrados = 0;
  for (let i = 0; i < n; i += 1) {
    const desviacion = datos[i] - media;
    sumaCuadrados += desviacion * desviacion;
  }

  // Calculamos ambas variantes: muestral con (n - 1) y poblacional con n
  const varianzaMuestral = sumaCuadrados / (n - 1);
  const varianzaPoblacional = sumaCuadrados / n;

  return {
    varianzaMuestral,
    varianzaPoblacional,
    media,
    sumaCuadrados,
    n,
  };
}
