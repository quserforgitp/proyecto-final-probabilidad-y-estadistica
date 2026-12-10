// Módulo 5: Desviación Estándar
// Implementación propia en JavaScript puro reutilizando el módulo de Varianza

import { calcularVarianza } from "./varianza.js";

export const definicion = {
  id: "desviacionEstandar",
  nombre: "Desviación Estándar",
  archivo: "js/modulos/desviacionEstandar.js",
  formulaTexto: "s = √(s²)  |  σ = √(σ²)",
  formulaHTML: "<i>s</i> = &radic;(<i>s</i><sup>2</sup>) &nbsp;|&nbsp; &sigma; = &radic;(&sigma;<sup>2</sup>)",
  texto:
    "Raíz cuadrada positiva de la varianza; expresa la dispersión promedio de las observaciones respecto a la media en las mismas unidades originales de los datos.",
  referencia:
    "Ref: Miller & Freund, Estadística matemática con aplicaciones (Cap. 4).",
  ejemploEntrada: "10, 12, 23, 23, 16, 23, 21, 16",
  ejemploResultado: "s = 5.2372, σ = 4.899",
};

// Calcula la desviación estándar muestral (s) y poblacional (σ) a partir de la varianza
export function calcularDesviacionEstandar(datos) {
  // Delegamos la validación (n ≥ 2) y el cálculo de varianzas a nuestro módulo de varianza
  const { varianzaMuestral, varianzaPoblacional, media, n } = calcularVarianza(datos);

  // Aplicamos la raíz cuadrada positiva a cada varianza
  const desviacionMuestral = Math.sqrt(varianzaMuestral);
  const desviacionPoblacional = Math.sqrt(varianzaPoblacional);

  return {
    desviacionMuestral,
    desviacionPoblacional,
    varianzaMuestral,
    varianzaPoblacional,
    media,
    n,
  };
}
