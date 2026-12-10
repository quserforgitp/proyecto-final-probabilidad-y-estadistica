// Módulo 2: Mediana
// Implementación propia en JavaScript puro sin librerías matemáticas externas

export const definicion = {
  id: "mediana",
  nombre: "Mediana",
  archivo: "js/modulos/mediana.js",
  formulaTexto: "Si n impar: x[(n+1)/2]; si n par: (x[n/2] + x[n/2+1]) / 2",
  formulaHTML:
    "<i>Me</i> = <i>x</i><sub>(<i>n</i>+1)/2</sub> (<i>n</i> impar) &nbsp;|&nbsp; (<i>x</i><sub><i>n</i>/2</sub> + <i>x</i><sub><i>n</i>/2 + 1</sub>) / 2 (<i>n</i> par)",
  texto:
    "Valor central que divide a un conjunto ordenado de observaciones en dos mitades con igual número de datos, siendo una medida de tendencia central resistente a valores extremos.",
  referencia:
    "Ref: Devore, Probabilidad y Estadística para Ingeniería y Ciencias.",
  ejemploEntrada: "10, 14, 18, 22, 30, 35",
  ejemploResultado: "Me = 20 (n = 6)",
};

// Calcula la mediana ordenando una copia de los datos y extrayendo el valor central
export function calcularMediana(datos) {
  // Comprobamos que exista al menos un valor numérico
  if (!Array.isArray(datos) || datos.length === 0) {
    throw new Error("Se requiere al menos un dato para calcular la mediana.");
  }

  // Creamos una copia del arreglo para no mutar los datos originales y la ordenamos ascendentemente
  const ordenados = [...datos].sort((a, b) => a - b);
  const n = ordenados.length;
  const indiceMedio = Math.floor(n / 2);

  // Si n es impar tomamos el elemento central; si n es par promediamos los dos elementos centrales
  let mediana;
  if (n % 2 !== 0) {
    mediana = ordenados[indiceMedio];
  } else {
    mediana = (ordenados[indiceMedio - 1] + ordenados[indiceMedio]) / 2;
  }

  return {
    mediana,
    ordenados,
    n,
  };
}
