// Módulo 14: Análisis de Clústers (Algoritmo K-Means 2D)
// Implementación propia de inicialización de centroides, asignación por distancia euclidiana y convergencia

export const definicion = {
  id: "clusters",
  nombre: "Análisis de Clústers",
  archivo: "js/modulos/clusters.js",
  formulaTexto: "argmin Σⱼ Σ_(x ∈ Sⱼ) ||x - μⱼ||²",
  formulaHTML:
    "arg min &Sigma;<sub><i>j</i>=1..<i>k</i></sub> &Sigma;<sub><i>x</i> &isin; <i>S<sub>j</sub></i></sub> ||<i>x</i> &minus; &mu;<sub><i>j</i></sub>||<sup>2</sup>",
  texto:
    "Técnica de aprendizaje no supervisado que particiona observaciones en k grupos homogéneos minimizando la suma de las distancias euclidianas al cuadrado respecto al centroide de cada clúster (algoritmo K-Means).",
  referencia:
    "Ref: Hastie, Tibshirani & Friedman, The Elements of Statistical Learning.",
  ejemploEntrada: "X: 1, 1.5, 2, 8, 8.5, 9, 1, 2, 8 | Y: 1, 2, 1.5, 8, 9, 8.5, 8, 9, 1 (k = 3)",
  ejemploResultado: "k = 3 clústers convergidos en 2 iteraciones",
};

// Calcula la distancia euclidiana al cuadrado entre dos puntos 2D (evita raíces innecesarias al comparar)
function distanciaCuadrada(puntoA, puntoB) {
  const dx = puntoA.x - puntoB.x;
  const dy = puntoA.y - puntoB.y;
  return dx * dx + dy * dy;
}

// Inicializa k centroides bien dispersos seleccionando secuencialmente el punto más lejano a los centroides ya elegidos
function inicializarCentroides(puntos, k) {
  const centroides = [{ x: puntos[0].x, y: puntos[0].y }];

  while (centroides.length < k) {
    let indiceMasLejano = 0;
    let mayorDistanciaMinima = -1;

    for (let i = 0; i < puntos.length; i += 1) {
      let distanciaMinima = Infinity;
      for (let c = 0; c < centroides.length; c += 1) {
        const d2 = distanciaCuadrada(puntos[i], centroides[c]);
        if (d2 < distanciaMinima) {
          distanciaMinima = d2;
        }
      }

      if (distanciaMinima > mayorDistanciaMinima) {
        mayorDistanciaMinima = distanciaMinima;
        indiceMasLejano = i;
      }
    }

    centroides.push({ x: puntos[indiceMasLejano].x, y: puntos[indiceMasLejano].y });
  }

  return centroides;
}

// Ejecuta el algoritmo K-Means en 2D hasta que las asignaciones converjan o se alcance el límite de iteraciones
export function calcularKMeans(x, y, k = 3, maxIteraciones = 100) {
  if (!Array.isArray(x) || !Array.isArray(y) || x.length !== y.length) {
    throw new Error("Las variables X e Y deben tener la misma longitud.");
  }

  const n = x.length;
  if (k < 2) {
    throw new Error("El número de clústers k debe ser al menos 2.");
  }

  if (k > n) {
    throw new Error(`El número de clústers k (${k}) no puede superar la cantidad de puntos (${n}).`);
  }

  // Empaquetamos las coordenadas como puntos { x, y }
  const puntos = x.map((xi, i) => ({ x: xi, y: y[i] }));

  // Paso 1: Inicialización de centroides
  let centroides = inicializarCentroides(puntos, k);
  let asignaciones = Array(n).fill(-1);
  let iteraciones = 0;

  for (let iter = 1; iter <= maxIteraciones; iter += 1) {
    iteraciones = iter;
    let huboCambio = false;

    // Paso 2: Asignación de cada observación al centroide más cercano por distancia euclidiana
    for (let i = 0; i < n; i += 1) {
      let mejorCluster = 0;
      let mejorDistancia = Infinity;

      for (let c = 0; c < k; c += 1) {
        const d2 = distanciaCuadrada(puntos[i], centroides[c]);
        if (d2 < mejorDistancia) {
          mejorDistancia = d2;
          mejorCluster = c;
        }
      }

      if (asignaciones[i] !== mejorCluster) {
        asignaciones[i] = mejorCluster;
        huboCambio = true;
      }
    }

    // Paso 3: Recálculo de cada centroide como el promedio de los puntos asignados a su clúster
    const nuevosCentroides = [];
    for (let c = 0; c < k; c += 1) {
      let sumaX = 0;
      let sumaY = 0;
      let conteo = 0;

      for (let i = 0; i < n; i += 1) {
        if (asignaciones[i] === c) {
          sumaX += puntos[i].x;
          sumaY += puntos[i].y;
          conteo += 1;
        }
      }

      if (conteo > 0) {
        nuevosCentroides.push({ x: sumaX / conteo, y: sumaY / conteo });
      } else {
        // Si un clúster quedara vacío, conservamos su centroide previo para evitar NaN
        nuevosCentroides.push({ ...centroides[c] });
      }
    }

    centroides = nuevosCentroides;

    // Si ningún punto cambió de grupo, el algoritmo ha convergido
    if (!huboCambio) {
      break;
    }
  }

  // Calculamos la suma de cuadrados intra-clúster (inercia / WCSS) y agrupamos los puntos por clúster
  let inercia = 0;
  const grupos = Array.from({ length: k }, (_, c) => ({
    id: c + 1,
    centroide: centroides[c],
    puntosX: [],
    puntosY: [],
  }));

  for (let i = 0; i < n; i += 1) {
    const clusterIdx = asignaciones[i];
    grupos[clusterIdx].puntosX.push(puntos[i].x);
    grupos[clusterIdx].puntosY.push(puntos[i].y);
    inercia += distanciaCuadrada(puntos[i], centroides[clusterIdx]);
  }

  return {
    k,
    n,
    iteraciones,
    inercia,
    centroides,
    asignaciones,
    grupos,
  };
}
