// Módulo 3: Moda
// Implementación propia en JavaScript puro sin librerías matemáticas externas

export const definicion = {
  id: "moda",
  nombre: "Moda",
  archivo: "js/modulos/moda.js",
  formulaTexto: "Mo = argmax f(x)",
  formulaHTML: "<i>Mo</i> = arg max <i>f</i>(<i>x</i>)",
  texto:
    "Valor o valores que ocurren con la mayor frecuencia absoluta dentro de un conjunto de observaciones. Un conjunto puede ser unimodal, multimodal o amodal (sin moda).",
  referencia:
    "Ref: Walpole, Myers & Myers, Probabilidad y Estadística.",
  ejemploEntrada: "4, 7, 7, 9, 12, 7, 9",
  ejemploResultado: "Mo = 7 (Unimodal, f = 3)",
};

// Calcula la moda construyendo una tabla de frecuencias absolutas con un Map
export function calcularModa(datos) {
  if (!Array.isArray(datos) || datos.length === 0) {
    throw new Error("Se requiere al menos un dato para calcular la moda.");
  }

  // Contamos cuántas veces aparece cada valor dentro del conjunto de datos
  const frecuencias = new Map();
  for (let i = 0; i < datos.length; i += 1) {
    const valor = datos[i];
    frecuencias.set(valor, (frecuencias.get(valor) || 0) + 1);
  }

  // Buscamos cuál es la frecuencia máxima registrada
  let frecuenciaMaxima = 0;
  for (const conteo of frecuencias.values()) {
    if (conteo > frecuenciaMaxima) {
      frecuenciaMaxima = conteo;
    }
  }

  // Si todos los datos aparecen solo una vez, el conjunto es amodal (no tiene moda)
  if (frecuenciaMaxima <= 1) {
    return {
      modas: [],
      frecuenciaMaxima,
      tipo: "Amodal (sin moda)",
      n: datos.length,
    };
  }

  // Recolectamos todos los valores cuya frecuencia coincide con la máxima
  const modas = [];
  for (const [valor, conteo] of frecuencias.entries()) {
    if (conteo === frecuenciaMaxima) {
      modas.push(valor);
    }
  }

  // Ordenamos las modas de menor a mayor para presentar el resultado de forma clara
  modas.sort((a, b) => a - b);

  // Clasificamos la distribución según el número de modas encontradas
  let tipo;
  if (modas.length === 1) {
    tipo = "Unimodal";
  } else if (modas.length === 2) {
    tipo = "Bimodal";
  } else {
    tipo = "Multimodal";
  }

  return {
    modas,
    frecuenciaMaxima,
    tipo,
    n: datos.length,
  };
}
