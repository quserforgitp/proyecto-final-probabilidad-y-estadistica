// Módulo 1: Media Aritmética
// Implementación propia en JavaScript puro sin librerías matemáticas externas

export const definicion = {
  id: "media",
  nombre: "Media Aritmética",
  archivo: "js/modulos/media.js",
  formulaTexto: "x̄ = (1 / n) * Σ xᵢ",
  formulaHTML: "<i>x&#772;</i> = (1 / <i>n</i>) &Sigma; <i>x<sub>i</sub></i>",
  texto:
    "Promedio aritmético de un conjunto de n observaciones; equivale al primer momento alrededor del origen y representa el centro de masa empírico de los datos.",
  referencia:
    "Ref: Miller & Freund, Estadística matemática con aplicaciones (Cap. 4, adaptado a muestra).",
  ejemploEntrada: "12, 15, 18, 20, 25",
  ejemploResultado: "x̄ = 18 (n = 5)",
};

// Calcula la media aritmética sumando todas las observaciones y dividiendo entre el total n
export function calcularMedia(datos) {
  // Verificamos que el arreglo contenga al menos una observación
  if (!Array.isArray(datos) || datos.length === 0) {
    throw new Error("Se requiere al menos un dato para calcular la media.");
  }

  // Acumulamos la suma de todos los valores x_i recorriendo el arreglo
  let suma = 0;
  for (let i = 0; i < datos.length; i += 1) {
    suma += datos[i];
  }

  // Dividimos la suma total entre la cantidad de observaciones n
  const media = suma / datos.length;

  return {
    media,
    suma,
    n: datos.length,
  };
}
