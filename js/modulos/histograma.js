// Módulo 7: Histograma
// Cálculo manual de intervalos de clase mediante la Regla de Sturges y frecuencias absolutas

export const definicion = {
  id: "histograma",
  nombre: "Histograma",
  archivo: "js/modulos/histograma.js",
  formulaTexto: "k = ceil(1 + 3.322 * log10(n)), ancho h = (max - min) / k",
  formulaHTML:
    "<i>k</i> = &lceil;1 + 3.322 &middot; log<sub>10</sub>(<i>n</i>)&rceil;, &nbsp; <i>h</i> = (<i>x</i><sub>m&aacute;x</sub> &minus; <i>x</i><sub>m&iacute;n</sub>) / <i>k</i>",
  texto:
    "Representación gráfica de la distribución de frecuencias de una variable continua dividida en intervalos de clase contiguos de igual amplitud.",
  referencia: "Ref: Montgomery & Runger, Probabilidad y Estadística.",
  ejemploEntrada: "12, 15, 17, 18, 20, 21, 22, 24, 25, 27, 29, 31, 34, 38",
  ejemploResultado: "k = 5 clases, h = 5.2, rango [12, 38]",
};

// Construye los intervalos de clase y cuenta las frecuencias absolutas y relativas manualmente
export function calcularHistograma(datos) {
  if (!Array.isArray(datos) || datos.length < 2) {
    throw new Error("Se requieren al menos 2 observaciones numéricas para construir un histograma.");
  }

  const n = datos.length;

  // Encontramos el mínimo y el máximo recorriendo manualmente el arreglo
  let min = datos[0];
  let max = datos[0];
  for (let i = 1; i < n; i += 1) {
    if (datos[i] < min) min = datos[i];
    if (datos[i] > max) max = datos[i];
  }

  // Caso especial: si todos los datos son iguales, generamos una única clase
  if (min === max) {
    return {
      k: 1,
      anchoClase: 0,
      min,
      max,
      n,
      clases: [
        {
          limiteInferior: min,
          limiteSuperior: max,
          marcaClase: min,
          etiqueta: `[${min}]`,
          frecuencia: n,
          frecuenciaRelativa: 100,
        },
      ],
    };
  }

  // Aplicamos la Regla de Sturges para determinar el número de intervalos k
  const k = Math.max(1, Math.ceil(1 + 3.322 * Math.log10(n)));
  const anchoClase = (max - min) / k;

  // Creamos la estructura inicial de los k intervalos de clase contiguos
  const clases = [];
  for (let i = 0; i < k; i += 1) {
    const limiteInferior = min + i * anchoClase;
    const limiteSuperior = i === k - 1 ? max : min + (i + 1) * anchoClase;
    const marcaClase = (limiteInferior + limiteSuperior) / 2;
    const cierre = i === k - 1 ? "]" : ")";

    clases.push({
      limiteInferior,
      limiteSuperior,
      marcaClase,
      etiqueta: `[${Number(limiteInferior.toFixed(2))}, ${Number(limiteSuperior.toFixed(2))}${cierre}`,
      frecuencia: 0,
      frecuenciaRelativa: 0,
    });
  }

  // Clasificamos cada observación dentro de su intervalo correspondiente
  for (let i = 0; i < n; i += 1) {
    const valor = datos[i];
    let indiceClase = Math.floor((valor - min) / anchoClase);
    // El valor máximo exacto pertenece siempre a la última clase
    if (indiceClase >= k) {
      indiceClase = k - 1;
    }
    clases[indiceClase].frecuencia += 1;
  }

  // Calculamos la frecuencia relativa porcentual de cada clase
  for (let i = 0; i < k; i += 1) {
    clases[i].frecuenciaRelativa = (clases[i].frecuencia / n) * 100;
  }

  return {
    k,
    anchoClase,
    min,
    max,
    n,
    clases,
  };
}
