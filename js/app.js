// Controlador principal de la Calculadora Estadística
// Gestiona la navegación entre módulos, la renderización de entradas/resultados y la vista Definición/Código

import { obtenerUrlGithubDev } from "./config.js";
import { guardarResultado, limpiarResultado } from "./state.js";
import { descargarReportePDF } from "./pdfReport.js";
import {
  formatearNumero,
  parsearEnteroEnRango,
  parsearListaNumerica,
  parsearMatrizMultivariable,
  parsearParesXY,
} from "./utils/parser.js";
import * as mediaModulo from "./modulos/media.js";
import * as medianaModulo from "./modulos/mediana.js";
import * as modaModulo from "./modulos/moda.js";
import * as varianzaModulo from "./modulos/varianza.js";
import * as desviacionModulo from "./modulos/desviacionEstandar.js";
import * as percentilesModulo from "./modulos/percentiles.js";
import * as histogramaModulo from "./modulos/histograma.js";
import * as cajaBigoteModulo from "./modulos/cajaBigote.js";
import * as graficosXYModulo from "./modulos/graficosXY.js";
import * as covarianzaModulo from "./modulos/covarianza.js";
import * as correlacionModulo from "./modulos/correlacion.js";
import * as matrizCorrelacionModulo from "./modulos/matrizCorrelacion.js";
import * as ajusteCurvasModulo from "./modulos/ajusteCurvas.js";
import * as clustersModulo from "./modulos/clusters.js";

// Registro de módulos disponibles en la aplicación
const REGISTRO_MODULOS = {
  media: {
    definicion: mediaModulo.definicion,
    tipoEntrada: "lista1D",
    placeholder: `Ej. ${mediaModulo.definicion.ejemploEntrada}`,
    tarjetasIniciales: [
      { etiqueta: "Media (<i>x&#772;</i>)", valor: "—" },
      { etiqueta: "Suma (&Sigma; <i>x<sub>i</sub></i>)", valor: "—" },
      { etiqueta: "Cantidad (<i>n</i>)", valor: "—" },
    ],
    ejecutar(campos) {
      const datos = parsearListaNumerica(campos.datos, 1);
      const res = mediaModulo.calcularMedia(datos);
      const mediaTxt = formatearNumero(res.media);
      return {
        entradaTexto: campos.datos.trim(),
        resumenPDF: `x̄ = ${mediaTxt} (n = ${res.n})`,
        tarjetas: [
          { etiqueta: "Media (<i>x&#772;</i>)", valor: mediaTxt },
          { etiqueta: "Suma (&Sigma; <i>x<sub>i</sub></i>)", valor: formatearNumero(res.suma) },
          { etiqueta: "Cantidad (<i>n</i>)", valor: String(res.n) },
        ],
      };
    },
  },
  mediana: {
    definicion: medianaModulo.definicion,
    tipoEntrada: "lista1D",
    placeholder: `Ej. ${medianaModulo.definicion.ejemploEntrada}`,
    tarjetasIniciales: [
      { etiqueta: "Mediana (<i>Me</i>)", valor: "—" },
      { etiqueta: "Cantidad (<i>n</i>)", valor: "—" },
      { etiqueta: "Paridad", valor: "—" },
    ],
    ejecutar(campos) {
      const datos = parsearListaNumerica(campos.datos, 1);
      const res = medianaModulo.calcularMediana(datos);
      const medianaTxt = formatearNumero(res.mediana);
      return {
        entradaTexto: campos.datos.trim(),
        resumenPDF: `Me = ${medianaTxt} (n = ${res.n})`,
        tarjetas: [
          { etiqueta: "Mediana (<i>Me</i>)", valor: medianaTxt },
          { etiqueta: "Cantidad (<i>n</i>)", valor: String(res.n) },
          { etiqueta: "Paridad", valor: res.n % 2 === 0 ? "Par" : "Impar" },
        ],
      };
    },
  },
  moda: {
    definicion: modaModulo.definicion,
    tipoEntrada: "lista1D",
    placeholder: `Ej. ${modaModulo.definicion.ejemploEntrada}`,
    tarjetasIniciales: [
      { etiqueta: "Moda (<i>Mo</i>)", valor: "—" },
      { etiqueta: "Frecuencia máx.", valor: "—" },
      { etiqueta: "Clasificación", valor: "—" },
    ],
    ejecutar(campos) {
      const datos = parsearListaNumerica(campos.datos, 1);
      const res = modaModulo.calcularModa(datos);
      const modaTxt =
        res.modas.length > 0 ? res.modas.map((m) => formatearNumero(m)).join(", ") : "Sin moda";
      return {
        entradaTexto: campos.datos.trim(),
        resumenPDF: `Mo = ${modaTxt} (${res.tipo}, f = ${res.frecuenciaMaxima})`,
        tarjetas: [
          { etiqueta: "Moda (<i>Mo</i>)", valor: modaTxt },
          { etiqueta: "Frecuencia máx.", valor: String(res.frecuenciaMaxima) },
          { etiqueta: "Clasificación", valor: res.tipo },
        ],
      };
    },
  },
  varianza: {
    definicion: varianzaModulo.definicion,
    tipoEntrada: "lista1D",
    placeholder: `Ej. ${varianzaModulo.definicion.ejemploEntrada}`,
    tarjetasIniciales: [
      { etiqueta: "Varianza muestral (<i>s</i><sup>2</sup>)", valor: "—" },
      { etiqueta: "Varianza poblacional (&sigma;<sup>2</sup>)", valor: "—" },
      { etiqueta: "Media (<i>x&#772;</i>)", valor: "—" },
    ],
    ejecutar(campos) {
      const datos = parsearListaNumerica(campos.datos, 2);
      const res = varianzaModulo.calcularVarianza(datos);
      const s2Txt = formatearNumero(res.varianzaMuestral);
      const sigma2Txt = formatearNumero(res.varianzaPoblacional);
      return {
        entradaTexto: campos.datos.trim(),
        resumenPDF: `s² = ${s2Txt}, σ² = ${sigma2Txt} (n = ${res.n})`,
        tarjetas: [
          { etiqueta: "Varianza muestral (<i>s</i><sup>2</sup>)", valor: s2Txt },
          { etiqueta: "Varianza poblacional (&sigma;<sup>2</sup>)", valor: sigma2Txt },
          { etiqueta: "Media (<i>x&#772;</i>)", valor: formatearNumero(res.media) },
        ],
      };
    },
  },
  desviacionEstandar: {
    definicion: desviacionModulo.definicion,
    tipoEntrada: "lista1D",
    placeholder: `Ej. ${desviacionModulo.definicion.ejemploEntrada}`,
    tarjetasIniciales: [
      { etiqueta: "Desviación muestral (<i>s</i>)", valor: "—" },
      { etiqueta: "Desviación poblacional (&sigma;)", valor: "—" },
      { etiqueta: "Cantidad (<i>n</i>)", valor: "—" },
    ],
    ejecutar(campos) {
      const datos = parsearListaNumerica(campos.datos, 2);
      const res = desviacionModulo.calcularDesviacionEstandar(datos);
      const sTxt = formatearNumero(res.desviacionMuestral);
      const sigmaTxt = formatearNumero(res.desviacionPoblacional);
      return {
        entradaTexto: campos.datos.trim(),
        resumenPDF: `s = ${sTxt}, σ = ${sigmaTxt} (n = ${res.n})`,
        tarjetas: [
          { etiqueta: "Desviación muestral (<i>s</i>)", valor: sTxt },
          { etiqueta: "Desviación poblacional (&sigma;)", valor: sigmaTxt },
          { etiqueta: "Cantidad (<i>n</i>)", valor: String(res.n) },
        ],
      };
    },
  },
  percentiles: {
    definicion: percentilesModulo.definicion,
    tipoEntrada: "percentiles",
    placeholder: "Ej. 10, 15, 20, 25, 30, 35, 40, 45, 50",
    tarjetasIniciales: [
      { etiqueta: "Percentil (<i>P<sub>p</sub></i>)", valor: "—" },
      { etiqueta: "Cuartil 1 (<i>Q</i><sub>1</sub>)", valor: "—" },
      { etiqueta: "Cuartil 2 (<i>Q</i><sub>2</sub>)", valor: "—" },
      { etiqueta: "Cuartil 3 (<i>Q</i><sub>3</sub>)", valor: "—" },
    ],
    ejecutar(campos) {
      const datos = parsearListaNumerica(campos.datos, 1);
      const p = parsearEnteroEnRango(campos.percentil, 1, 99, "el percentil p");
      const res = percentilesModulo.calcularMedidasPosicion(datos, p);
      const pTxt = formatearNumero(res.valorPercentil);
      const q1Txt = formatearNumero(res.cuartiles.Q1);
      const q2Txt = formatearNumero(res.cuartiles.Q2);
      const q3Txt = formatearNumero(res.cuartiles.Q3);

      return {
        entradaTexto: `${campos.datos.trim()} (p = ${p})`,
        resumenPDF: `P${p} = ${pTxt}, Q1 = ${q1Txt}, Q2 = ${q2Txt}, Q3 = ${q3Txt}`,
        tarjetas: [
          { etiqueta: `Percentil (<i>P</i><sub>${p}</sub>)`, valor: pTxt },
          { etiqueta: "Cuartil 1 (<i>Q</i><sub>1</sub>)", valor: q1Txt },
          { etiqueta: "Cuartil 2 (<i>Q</i><sub>2</sub>)", valor: q2Txt },
          { etiqueta: "Cuartil 3 (<i>Q</i><sub>3</sub>)", valor: q3Txt },
        ],
        tabla: {
          titulo: "Tabla de Deciles (D₁ a D₉)",
          encabezados: ["Decil", "Percentil equivalente", "Valor"],
          filas: res.deciles.map((d) => [d.etiqueta, `P${d.percentil}`, formatearNumero(d.valor)]),
        },
      };
    },
  },
  histograma: {
    definicion: histogramaModulo.definicion,
    tipoEntrada: "lista1D",
    placeholder: `Ej. ${histogramaModulo.definicion.ejemploEntrada}`,
    tarjetasIniciales: [
      { etiqueta: "Clases (<i>k</i> Sturges)", valor: "—" },
      { etiqueta: "Ancho de clase (<i>h</i>)", valor: "—" },
      { etiqueta: "Rango [mín, máx]", valor: "—" },
    ],
    ejecutar(campos) {
      const datos = parsearListaNumerica(campos.datos, 2);
      const res = histogramaModulo.calcularHistograma(datos);
      const anchoTxt = formatearNumero(res.anchoClase);
      const rangoTxt = `[${formatearNumero(res.min)}, ${formatearNumero(res.max)}]`;

      return {
        entradaTexto: campos.datos.trim(),
        resumenPDF: `k = ${res.k} clases, h = ${anchoTxt}, rango ${rangoTxt} (n = ${res.n})`,
        tarjetas: [
          { etiqueta: "Clases (<i>k</i> Sturges)", valor: String(res.k) },
          { etiqueta: "Ancho de clase (<i>h</i>)", valor: anchoTxt },
          { etiqueta: "Rango [mín, máx]", valor: rangoTxt },
        ],
        tabla: {
          titulo: "Tabla de Distribución de Frecuencias",
          encabezados: ["Intervalo", "Marca de clase", "Frec. absoluta", "Frec. relativa (%)"],
          filas: res.clases.map((c) => [
            c.etiqueta,
            formatearNumero(c.marcaClase),
            String(c.frecuencia),
            `${formatearNumero(c.frecuenciaRelativa, 2)}%`,
          ]),
        },
        grafico: {
          trazas: [
            {
              type: "bar",
              x: res.clases.map((c) => c.etiqueta),
              y: res.clases.map((c) => c.frecuencia),
              marker: {
                color: "#2563eb",
                line: { color: "#1d4ed8", width: 1 },
              },
              name: "Frecuencia absoluta",
            },
          ],
          layout: {
            title: "Histograma de Frecuencias (Regla de Sturges)",
            xaxis: { title: "Intervalos de clase" },
            yaxis: { title: "Frecuencia absoluta", dtick: 1 },
            bargap: 0.05,
          },
        },
      };
    },
  },
  cajaBigote: {
    definicion: cajaBigoteModulo.definicion,
    tipoEntrada: "lista1D",
    placeholder: `Ej. ${cajaBigoteModulo.definicion.ejemploEntrada}`,
    tarjetasIniciales: [
      { etiqueta: "Cuartiles (<i>Q</i><sub>1</sub> / <i>Q</i><sub>2</sub> / <i>Q</i><sub>3</sub>)", valor: "—" },
      { etiqueta: "IQR (<i>Q</i><sub>3</sub> &minus; <i>Q</i><sub>1</sub>)", valor: "—" },
      { etiqueta: "Bigotes [inf, sup]", valor: "—" },
      { etiqueta: "Valores atípicos", valor: "—" },
    ],
    ejecutar(campos) {
      const datos = parsearListaNumerica(campos.datos, 4);
      const res = cajaBigoteModulo.calcularCajaBigote(datos);
      const q1Txt = formatearNumero(res.q1);
      const q2Txt = formatearNumero(res.q2);
      const q3Txt = formatearNumero(res.q3);
      const iqrTxt = formatearNumero(res.iqr);
      const atipicosTxt =
        res.outliers.length > 0
          ? res.outliers.map((o) => formatearNumero(o)).join(", ")
          : "Ninguno";

      return {
        entradaTexto: campos.datos.trim(),
        resumenPDF: `Q1 = ${q1Txt}, Q2 = ${q2Txt}, Q3 = ${q3Txt}, IQR = ${iqrTxt}, Atípicos: ${atipicosTxt}`,
        tarjetas: [
          {
            etiqueta: "Cuartiles (<i>Q</i><sub>1</sub> / <i>Q</i><sub>2</sub> / <i>Q</i><sub>3</sub>)",
            valor: `${q1Txt} / ${q2Txt} / ${q3Txt}`,
          },
          { etiqueta: "IQR (<i>Q</i><sub>3</sub> &minus; <i>Q</i><sub>1</sub>)", valor: iqrTxt },
          {
            etiqueta: "Bigotes [inf, sup]",
            valor: `[${formatearNumero(res.bigoteInferior)}, ${formatearNumero(res.bigoteSuperior)}]`,
          },
          { etiqueta: "Valores atípicos", valor: atipicosTxt },
        ],
        grafico: {
          trazas: [
            {
              type: "box",
              y: res.ordenados,
              name: "Distribución",
              boxpoints: "outliers",
              marker: { color: "#dc2626", size: 8 },
              line: { color: "#2563eb" },
              fillcolor: "#dbeafe",
            },
          ],
          layout: {
            title: "Gráfica de Caja y Bigote",
            yaxis: { title: "Valores observados" },
          },
        },
      };
    },
  },
  graficosXY: {
    definicion: graficosXYModulo.definicion,
    tipoEntrada: "paresXY",
    placeholderX: "Ej. 1, 2, 3, 4, 5, 6",
    placeholderY: "Ej. 2.1, 3.9, 6.2, 7.8, 10.1, 11.9",
    tarjetasIniciales: [
      { etiqueta: "Pares (<i>n</i>)", valor: "—" },
      { etiqueta: "Rango de <i>X</i>", valor: "—" },
      { etiqueta: "Rango de <i>Y</i>", valor: "—" },
    ],
    ejecutar(campos) {
      const { x, y } = parsearParesXY(campos.datosX, campos.datosY, 1);
      const res = graficosXYModulo.calcularGraficoXY(x, y);
      const rxTxt = `[${formatearNumero(res.rangoX.min)}, ${formatearNumero(res.rangoX.max)}]`;
      const ryTxt = `[${formatearNumero(res.rangoY.min)}, ${formatearNumero(res.rangoY.max)}]`;

      return {
        entradaTexto: `X: ${campos.datosX.trim()} | Y: ${campos.datosY.trim()}`,
        resumenPDF: `${res.n} pares; Rango X: ${rxTxt}, Rango Y: ${ryTxt}`,
        tarjetas: [
          { etiqueta: "Pares (<i>n</i>)", valor: String(res.n) },
          { etiqueta: "Rango de <i>X</i>", valor: rxTxt, subvalor: `Amplitud: ${formatearNumero(res.rangoX.amplitud)}` },
          { etiqueta: "Rango de <i>Y</i>", valor: ryTxt, subvalor: `Amplitud: ${formatearNumero(res.rangoY.amplitud)}` },
        ],
        grafico: {
          trazas: [
            {
              type: "scatter",
              mode: "markers",
              x: res.x,
              y: res.y,
              marker: { color: "#2563eb", size: 9, line: { color: "#1d4ed8", width: 1 } },
              name: "Observaciones (x, y)",
            },
          ],
          layout: {
            title: "Diagrama de Dispersión XY",
            xaxis: { title: "Variable X" },
            yaxis: { title: "Variable Y" },
          },
        },
      };
    },
  },
  covarianza: {
    definicion: covarianzaModulo.definicion,
    tipoEntrada: "paresXY",
    placeholderX: "Ej. 2, 4, 6, 8, 10",
    placeholderY: "Ej. 3, 7, 11, 14, 20",
    tarjetasIniciales: [
      { etiqueta: "Covarianza muestral (<i>s<sub>xy</sub></i>)", valor: "—" },
      { etiqueta: "Covarianza poblacional (&sigma;<sub><i>xy</i></sub>)", valor: "—" },
      { etiqueta: "Dirección", valor: "—" },
    ],
    ejecutar(campos) {
      const { x, y } = parsearParesXY(campos.datosX, campos.datosY, 2);
      const res = covarianzaModulo.calcularCovarianza(x, y);
      const sxyTxt = formatearNumero(res.covarianzaMuestral);
      const sigmaxyTxt = formatearNumero(res.covarianzaPoblacional);

      return {
        entradaTexto: `X: ${campos.datosX.trim()} | Y: ${campos.datosY.trim()}`,
        resumenPDF: `s_xy = ${sxyTxt}, σ_xy = ${sigmaxyTxt} (${res.direccion})`,
        tarjetas: [
          { etiqueta: "Covarianza muestral (<i>s<sub>xy</sub></i>)", valor: sxyTxt },
          { etiqueta: "Covarianza poblacional (&sigma;<sub><i>xy</i></sub>)", valor: sigmaxyTxt },
          { etiqueta: "Dirección", valor: res.direccion },
        ],
      };
    },
  },
  correlacion: {
    definicion: correlacionModulo.definicion,
    tipoEntrada: "paresXY",
    placeholderX: "Ej. 2, 4, 6, 8, 10",
    placeholderY: "Ej. 3, 7, 11, 14, 20",
    tarjetasIniciales: [
      { etiqueta: "Correlación de Pearson (<i>r</i>)", valor: "—" },
      { etiqueta: "Coef. determinación (<i>r</i><sup>2</sup>)", valor: "—" },
      { etiqueta: "Interpretación", valor: "—" },
    ],
    ejecutar(campos) {
      const { x, y } = parsearParesXY(campos.datosX, campos.datosY, 2);
      const res = correlacionModulo.calcularCorrelacion(x, y);
      const rTxt = formatearNumero(res.r);
      const r2Txt = formatearNumero(res.rCuadrado);

      return {
        entradaTexto: `X: ${campos.datosX.trim()} | Y: ${campos.datosY.trim()}`,
        resumenPDF: `r = ${rTxt}, r² = ${r2Txt} (${res.interpretacion})`,
        tarjetas: [
          { etiqueta: "Correlación de Pearson (<i>r</i>)", valor: rTxt },
          { etiqueta: "Coef. determinación (<i>r</i><sup>2</sup>)", valor: r2Txt },
          { etiqueta: "Interpretación", valor: res.interpretacion },
        ],
      };
    },
  },
  matrizCorrelacion: {
    definicion: matrizCorrelacionModulo.definicion,
    tipoEntrada: "matriz",
    placeholder: "Horas, Calif, Faltas\n2, 65, 5\n4, 74, 4\n6, 82, 2\n8, 90, 1\n10, 96, 0",
    tarjetasIniciales: [
      { etiqueta: "Dimensión", valor: "—" },
      { etiqueta: "Observaciones (<i>n</i>)", valor: "—" },
      { etiqueta: "Par más correlacionado", valor: "—" },
    ],
    ejecutar(campos) {
      const { nombres, columnas } = parsearMatrizMultivariable(campos.matriz);
      const res = matrizCorrelacionModulo.calcularMatrizCorrelacion(nombres, columnas);
      const parTxt = res.parMasFuerte
        ? `${res.parMasFuerte.varA} - ${res.parMasFuerte.varB} (${formatearNumero(res.parMasFuerte.r)})`
        : "—";

      const matrizTexto = res.matriz.map((fila) =>
        fila.map((val) => formatearNumero(val, 2))
      );

      return {
        entradaTexto: campos.matriz.trim().replace(/\r?\n/g, " ; "),
        resumenPDF: `Matriz ${res.numVariables}×${res.numVariables} (n = ${res.observaciones}); mayor |r|: ${parTxt}`,
        tarjetas: [
          { etiqueta: "Dimensión", valor: `${res.numVariables} × ${res.numVariables}` },
          { etiqueta: "Observaciones (<i>n</i>)", valor: String(res.observaciones) },
          { etiqueta: "Par más correlacionado", valor: parTxt },
        ],
        tabla: {
          titulo: "Matriz de Correlación de Pearson (R)",
          encabezados: ["Variable", ...res.nombres],
          filas: res.matriz.map((fila, idx) => [
            res.nombres[idx],
            ...fila.map((val) => formatearNumero(val, 4)),
          ]),
        },
        grafico: {
          trazas: [
            {
              type: "heatmap",
              z: res.matriz,
              x: res.nombres,
              y: res.nombres,
              zmin: -1,
              zmax: 1,
              colorscale: "RdBu",
              reversescale: true,
              text: matrizTexto,
              texttemplate: "%{text}",
              hovertemplate: "%{y} vs %{x}<br>r = %{z:.4f}<extra></extra>",
            },
          ],
          layout: {
            title: "Mapa de Calor — Matriz de Correlación",
            yaxis: { autorange: "reversed" },
          },
        },
      };
    },
  },
  ajusteCurvas: {
    definicion: ajusteCurvasModulo.definicion,
    tipoEntrada: "ajusteCurvas",
    placeholderX: "Ej. 1, 2, 3, 4, 5",
    placeholderY: "Ej. 2.1, 3.9, 6.2, 8.1, 9.8",
    tarjetasIniciales: [
      { etiqueta: "Ecuación ajustada", valor: "—" },
      { etiqueta: "Coef. determinación (<i>R</i><sup>2</sup>)", valor: "—" },
      { etiqueta: "Error cuadrático (RMSE)", valor: "—" },
    ],
    ejecutar(campos) {
      const grado = Number(campos.grado || 1);
      const { x, y } = parsearParesXY(campos.datosX, campos.datosY, grado + 1);
      const res = ajusteCurvasModulo.calcularAjusteCurvas(x, y, grado);
      const r2Txt = formatearNumero(res.rCuadrado);
      const rmseTxt = formatearNumero(res.rmse);

      return {
        entradaTexto: `X: ${campos.datosX.trim()} | Y: ${campos.datosY.trim()} (Grado ${grado})`,
        resumenPDF: `${res.ecuacion}, R² = ${r2Txt}, RMSE = ${rmseTxt}`,
        tarjetas: [
          { etiqueta: "Ecuación ajustada", valor: res.ecuacion },
          { etiqueta: "Coef. determinación (<i>R</i><sup>2</sup>)", valor: r2Txt },
          { etiqueta: "Error cuadrático (RMSE)", valor: rmseTxt },
        ],
        grafico: {
          trazas: [
            {
              type: "scatter",
              mode: "markers",
              x,
              y,
              name: "Datos observados",
              marker: { color: "#2563eb", size: 9 },
            },
            {
              type: "scatter",
              mode: "lines",
              x: res.curvaX,
              y: res.curvaY,
              name: grado === 1 ? "Recta ajustada" : "Curva polinomial (grado 2)",
              line: { color: "#dc2626", width: 2.5 },
            },
          ],
          layout: {
            title: `Ajuste por Mínimos Cuadrados (Grado ${grado})`,
            xaxis: { title: "Variable X" },
            yaxis: { title: "Variable Y" },
          },
        },
      };
    },
  },
  clusters: {
    definicion: clustersModulo.definicion,
    tipoEntrada: "clusters",
    placeholderX: "Ej. 1, 1.5, 2, 8, 8.5, 9, 1, 2, 8",
    placeholderY: "Ej. 1, 2, 1.5, 8, 9, 8.5, 8, 9, 1",
    tarjetasIniciales: [
      { etiqueta: "Clústers (<i>k</i>)", valor: "—" },
      { etiqueta: "Iteraciones", valor: "—" },
      { etiqueta: "Inercia (WCSS)", valor: "—" },
    ],
    ejecutar(campos) {
      const { x, y } = parsearParesXY(campos.datosX, campos.datosY, 2);
      const k = parsearEnteroEnRango(campos.kClusters, 2, x.length, "el número de clústers k");
      const res = clustersModulo.calcularKMeans(x, y, k);
      const inerciaTxt = formatearNumero(res.inercia);

      const paleta = [
        "#2563eb",
        "#dc2626",
        "#16a34a",
        "#9333ea",
        "#ea580c",
        "#0891b2",
        "#ca8a04",
        "#db2777",
      ];

      const trazasGrupos = res.grupos.map((grupo, idx) => ({
        type: "scatter",
        mode: "markers",
        name: `Clúster ${grupo.id} (n=${grupo.puntosX.length})`,
        x: grupo.puntosX,
        y: grupo.puntosY,
        marker: { color: paleta[idx % paleta.length], size: 10 },
      }));

      const trazaCentroides = {
        type: "scatter",
        mode: "markers",
        name: "Centroides",
        x: res.centroides.map((c) => c.x),
        y: res.centroides.map((c) => c.y),
        marker: {
          color: "#0f172a",
          symbol: "x",
          size: 14,
          line: { width: 2 },
        },
      };

      return {
        entradaTexto: `X: ${campos.datosX.trim()} | Y: ${campos.datosY.trim()} (k = ${k})`,
        resumenPDF: `k = ${k} clústers, ${res.iteraciones} iter., WCSS = ${inerciaTxt}`,
        tarjetas: [
          { etiqueta: "Clústers (<i>k</i>)", valor: String(res.k) },
          { etiqueta: "Iteraciones", valor: String(res.iteraciones) },
          { etiqueta: "Inercia (WCSS)", valor: inerciaTxt },
        ],
        tabla: {
          titulo: "Resumen de Centroides por Clúster",
          encabezados: ["Clúster", "Puntos asignados", "Centroide X", "Centroide Y"],
          filas: res.grupos.map((g) => [
            `Clúster ${g.id}`,
            String(g.puntosX.length),
            formatearNumero(g.centroide.x),
            formatearNumero(g.centroide.y),
          ]),
        },
        grafico: {
          trazas: [...trazasGrupos, trazaCentroides],
          layout: {
            title: `Análisis de Clústers (K-Means, k = ${k})`,
            xaxis: { title: "Variable X" },
            yaxis: { title: "Variable Y" },
          },
        },
      };
    },
  },
};

// Caché en memoria para evitar descargar el mismo archivo fuente múltiples veces
const cacheCodigoFuente = new Map();

// Estado interno de la interfaz
let moduloActivoId = "media";
let mostrandoCodigo = false;

// Referencias a elementos del DOM
const tituloModuloEl = document.getElementById("module-title");
const btnToggleVista = document.getElementById("btn-toggle-vista");
const calcForm = document.getElementById("calc-form");
const inputsContainer = document.getElementById("inputs-container");
const errorMsgEl = document.getElementById("error-msg");
const btnLimpiar = document.getElementById("btn-limpiar");
const resultsContainer = document.getElementById("results-container");
const tableContainer = document.getElementById("table-container");
const plotContainer = document.getElementById("plot-container");
const definitionPanel = document.getElementById("definition-panel");
const codePanel = document.getElementById("code-panel");
const btnPdf = document.getElementById("btn-pdf");
const botonesMenu = document.querySelectorAll(".menu-item[data-module]");

// Escapa caracteres especiales de HTML al insertar texto plano en plantillas
function escaparHTML(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Renderiza los campos de entrada adecuados según el tipo de módulo activo
function renderizarEntradas(modulo) {
  if (modulo.tipoEntrada === "lista1D") {
    inputsContainer.innerHTML = `
      <div class="input-group">
        <label for="input-datos">Datos numéricos (separados por comas, espacios o saltos de línea)</label>
        <textarea id="input-datos" name="datos" rows="3" placeholder="${escaparHTML(modulo.placeholder)}" aria-describedby="error-msg"></textarea>
      </div>
    `;
  } else if (modulo.tipoEntrada === "percentiles") {
    inputsContainer.innerHTML = `
      <div class="input-group">
        <label for="input-datos">Datos numéricos (separados por comas, espacios o saltos de línea)</label>
        <textarea id="input-datos" name="datos" rows="3" placeholder="${escaparHTML(modulo.placeholder)}" aria-describedby="error-msg"></textarea>
      </div>
      <div class="input-group param-group">
        <label for="input-percentil">Percentil <i>p</i> (entero del 1 al 99)</label>
        <input id="input-percentil" name="percentil" type="number" min="1" max="99" step="1" value="75" inputmode="numeric" aria-describedby="error-msg" />
      </div>
    `;
  } else if (modulo.tipoEntrada === "paresXY") {
    inputsContainer.innerHTML = `
      <div class="input-row">
        <div class="input-group">
          <label for="input-x">Valores de <i>X</i></label>
          <textarea id="input-x" name="datosX" rows="3" placeholder="${escaparHTML(modulo.placeholderX)}" aria-describedby="error-msg"></textarea>
        </div>
        <div class="input-group">
          <label for="input-y">Valores de <i>Y</i></label>
          <textarea id="input-y" name="datosY" rows="3" placeholder="${escaparHTML(modulo.placeholderY)}" aria-describedby="error-msg"></textarea>
        </div>
      </div>
    `;
  } else if (modulo.tipoEntrada === "matriz") {
    inputsContainer.innerHTML = `
      <div class="input-group">
        <label for="input-matriz">Matriz de variables (formato CSV o columnas por línea; encabezados opcionales en la primera fila)</label>
        <textarea id="input-matriz" name="matriz" rows="6" placeholder="${escaparHTML(modulo.placeholder)}" aria-describedby="hint-matriz error-msg"></textarea>
        <span id="hint-matriz" class="input-hint">Cada fila representa una observación y cada columna una variable numérica.</span>
      </div>
    `;
  } else if (modulo.tipoEntrada === "ajusteCurvas") {
    inputsContainer.innerHTML = `
      <div class="input-row">
        <div class="input-group">
          <label for="input-x">Valores de <i>X</i></label>
          <textarea id="input-x" name="datosX" rows="3" placeholder="${escaparHTML(modulo.placeholderX)}" aria-describedby="error-msg"></textarea>
        </div>
        <div class="input-group">
          <label for="input-y">Valores de <i>Y</i></label>
          <textarea id="input-y" name="datosY" rows="3" placeholder="${escaparHTML(modulo.placeholderY)}" aria-describedby="error-msg"></textarea>
        </div>
      </div>
      <fieldset class="radio-fieldset">
        <legend>Grado del modelo polinomial</legend>
        <div class="radio-options">
          <label class="radio-option">
            <input type="radio" name="grado" value="1" checked />
            Grado 1 (Lineal: <i>y = a + bx</i>)
          </label>
          <label class="radio-option">
            <input type="radio" name="grado" value="2" />
            Grado 2 (Cuadrático: <i>y = c<sub>0</sub> + c<sub>1</sub>x + c<sub>2</sub>x<sup>2</sup></i>)
          </label>
        </div>
      </fieldset>
    `;
  } else if (modulo.tipoEntrada === "clusters") {
    inputsContainer.innerHTML = `
      <div class="input-row">
        <div class="input-group">
          <label for="input-x">Coordenadas <i>X</i></label>
          <textarea id="input-x" name="datosX" rows="3" placeholder="${escaparHTML(modulo.placeholderX)}" aria-describedby="error-msg"></textarea>
        </div>
        <div class="input-group">
          <label for="input-y">Coordenadas <i>Y</i></label>
          <textarea id="input-y" name="datosY" rows="3" placeholder="${escaparHTML(modulo.placeholderY)}" aria-describedby="error-msg"></textarea>
        </div>
      </div>
      <div class="input-group param-group">
        <label for="input-k">Número de clústers <i>k</i> (entero &ge; 2)</label>
        <input id="input-k" name="kClusters" type="number" min="2" step="1" value="3" inputmode="numeric" aria-describedby="error-msg" />
      </div>
    `;
  }

  // Limpiamos el estado de error al comenzar a corregir los datos
  inputsContainer.querySelectorAll("textarea, input").forEach((campo) => {
    campo.addEventListener("input", () => {
      if (!errorMsgEl.classList.contains("hidden")) {
        ocultarError();
      }
    });
  });
}

// Lee los valores actuales del formulario en un objeto plano
function leerCamposFormulario() {
  const formData = new FormData(calcForm);
  const campos = {};
  for (const [clave, valor] of formData.entries()) {
    campos[clave] = String(valor);
  }
  return campos;
}

// Muestra un error accesible y marca los campos del formulario
function mostrarError(mensaje) {
  errorMsgEl.textContent = mensaje;
  errorMsgEl.classList.remove("hidden");
  const primerCampo = inputsContainer.querySelector("textarea, input");
  if (primerCampo) {
    primerCampo.setAttribute("aria-invalid", "true");
    primerCampo.focus();
  }
}

// Oculta cualquier error activo y restaura el estado de los campos
function ocultarError() {
  errorMsgEl.textContent = "";
  errorMsgEl.classList.add("hidden");
  inputsContainer.querySelectorAll("[aria-invalid]").forEach((el) => {
    el.removeAttribute("aria-invalid");
  });
}

// Renderiza las tarjetas de resultados numéricos
function renderizarTarjetas(tarjetas) {
  if (!tarjetas || tarjetas.length === 0) {
    resultsContainer.innerHTML = "";
    resultsContainer.classList.add("hidden");
    return;
  }

  resultsContainer.classList.remove("hidden");
  resultsContainer.innerHTML = tarjetas
    .map(
      (item) => `
        <div class="result-box">
          <span class="label">${item.etiqueta}</span>
          <strong class="value">${escaparHTML(item.valor)}</strong>
          ${item.subvalor ? `<span class="subvalue">${escaparHTML(item.subvalor)}</span>` : ""}
        </div>
      `
    )
    .join("");
}

// Renderiza una tabla semántica accesible para resultados tabulares (deciles, frecuencias, matriz)
function renderizarTabla(tabla) {
  if (!tabla) {
    limpiarTabla();
    return;
  }

  const encabezadosHTML = tabla.encabezados
    .map((h) => `<th scope="col">${escaparHTML(h)}</th>`)
    .join("");

  const filasHTML = tabla.filas
    .map((fila) => {
      const celdas = fila
        .map((celda, idx) =>
          idx === 0
            ? `<th scope="row">${escaparHTML(celda)}</th>`
            : `<td>${escaparHTML(celda)}</td>`
        )
        .join("");
      return `<tr>${celdas}</tr>`;
    })
    .join("");

  tableContainer.innerHTML = `
    <table class="data-table">
      <caption>${escaparHTML(tabla.titulo)}</caption>
      <thead><tr>${encabezadosHTML}</tr></thead>
      <tbody>${filasHTML}</tbody>
    </table>
  `;
  tableContainer.classList.remove("hidden");
}

// Limpia el contenedor de tabla auxiliar
function limpiarTabla() {
  tableContainer.innerHTML = "";
  tableContainer.classList.add("hidden");
}

// Renderiza un gráfico interactivo usando Plotly.js con paleta coherente con la interfaz
function renderizarGrafico(grafico) {
  if (!grafico) {
    limpiarGrafico();
    return;
  }

  plotContainer.classList.remove("hidden");
  if (!window.Plotly) {
    plotContainer.innerHTML =
      '<p class="error" style="padding:1rem;">Plotly.js no está disponible en este momento.</p>';
    return;
  }

  const layoutBase = {
    paper_bgcolor: "#ffffff",
    plot_bgcolor: "#f8fafc",
    font: { family: "system-ui, -apple-system, sans-serif", color: "#0f172a" },
    margin: { t: 50, r: 24, b: 54, l: 58 },
    ...grafico.layout,
  };

  window.Plotly.newPlot(plotContainer, grafico.trazas, layoutBase, {
    responsive: true,
    displaylogo: false,
  });
}

// Limpia el contenedor del gráfico de Plotly
function limpiarGrafico() {
  if (window.Plotly && plotContainer.childElementCount > 0) {
    window.Plotly.purge(plotContainer);
  }
  plotContainer.innerHTML = "";
  plotContainer.classList.add("hidden");
}

// Renderiza el panel de definición formal, fórmula HTML y referencia bibliográfica
function renderizarDefinicion(definicion) {
  definitionPanel.innerHTML = `
    <span class="definition-title">Definición formal</span>
    <p class="definition-text">${escaparHTML(definicion.texto)}</p>
    <div class="formula-display">${definicion.formulaHTML}</div>
    <p class="definition-ref">${escaparHTML(definicion.referencia)}</p>
  `;
}

// Carga el código fuente real del archivo del módulo mediante fetch() y lo muestra con estética VS Code
async function renderizarCodigoFuente(definicion) {
  const urlGithubDev = obtenerUrlGithubDev(definicion.archivo);
  codePanel.innerHTML = `
    <div class="code-header">
      <span class="code-filename">${escaparHTML(definicion.archivo)}</span>
      <a class="code-github-badge" href="${escaparHTML(urlGithubDev)}" target="_blank" rel="noopener noreferrer">
        Abrir en VS Code (github.dev) &#8599;
      </a>
    </div>
    <pre><code>Cargando código fuente...</code></pre>
  `;

  try {
    let codigo = cacheCodigoFuente.get(definicion.archivo);
    if (!codigo) {
      const respuesta = await fetch(definicion.archivo);
      if (!respuesta.ok) {
        throw new Error(`No se pudo cargar ${definicion.archivo} (HTTP ${respuesta.status}).`);
      }
      codigo = await respuesta.text();
      cacheCodigoFuente.set(definicion.archivo, codigo);
    }

    // Construimos la estructura manteniendo el bloque de código enlazado a github.dev
    codePanel.innerHTML = `
      <div class="code-header">
        <span class="code-filename">${escaparHTML(definicion.archivo)}</span>
        <a class="code-github-badge" href="${escaparHTML(urlGithubDev)}" target="_blank" rel="noopener noreferrer">
          Abrir en VS Code (github.dev) &#8599;
        </a>
      </div>
      <a class="code-body-link" href="${escaparHTML(urlGithubDev)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${escaparHTML(definicion.archivo)} en github.dev">
        <pre><code class="language-javascript"></code></pre>
      </a>
    `;

    const codeEl = codePanel.querySelector("code");
    codeEl.textContent = codigo;
    if (window.hljs) {
      window.hljs.highlightElement(codeEl);
    }
  } catch (err) {
    codePanel.innerHTML = `
      <div class="code-header">
        <span class="code-filename">${escaparHTML(definicion.archivo)}</span>
        <a class="code-github-badge" href="${escaparHTML(urlGithubDev)}" target="_blank" rel="noopener noreferrer">
          Abrir en VS Code (github.dev) &#8599;
        </a>
      </div>
      <pre><code>// ${escaparHTML(err.message)}</code></pre>
    `;
  }
}

// Alterna entre el panel de Definición (por defecto) y el visor de Código
function actualizarPanelInferior(definicion) {
  if (mostrandoCodigo) {
    definitionPanel.classList.add("hidden");
    codePanel.classList.remove("hidden");
    btnToggleVista.textContent = "Ver Definición";
    btnToggleVista.setAttribute("aria-pressed", "true");
    renderizarCodigoFuente(definicion);
  } else {
    codePanel.classList.add("hidden");
    definitionPanel.classList.remove("hidden");
    btnToggleVista.textContent = "Ver Código";
    btnToggleVista.setAttribute("aria-pressed", "false");
    renderizarDefinicion(definicion);
  }
}

// Cambia el módulo activo, actualizando menú, título, entradas y panel de definición
function seleccionarModulo(id) {
  const modulo = REGISTRO_MODULOS[id];
  if (!modulo) return;

  moduloActivoId = id;
  mostrandoCodigo = false;

  botonesMenu.forEach((btn) => {
    const activo = btn.dataset.module === id;
    btn.classList.toggle("active", activo);
    if (activo) {
      btn.setAttribute("aria-current", "page");
    } else {
      btn.removeAttribute("aria-current");
    }
  });

  tituloModuloEl.textContent = modulo.definicion.nombre;
  document.title = `${modulo.definicion.nombre} | Calculadora Estadística`;

  ocultarError();
  renderizarEntradas(modulo);
  renderizarTarjetas(modulo.tarjetasIniciales);
  limpiarTabla();
  limpiarGrafico();
  actualizarPanelInferior(modulo.definicion);
}

// Manejo del envío del formulario (botón Calcular)
calcForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const modulo = REGISTRO_MODULOS[moduloActivoId];
  if (!modulo) return;

  try {
    ocultarError();
    const campos = leerCamposFormulario();
    const salida = modulo.ejecutar(campos);

    renderizarTarjetas(salida.tarjetas);
    renderizarTabla(salida.tabla);
    renderizarGrafico(salida.grafico);

    guardarResultado(moduloActivoId, salida.entradaTexto, salida.resumenPDF);
  } catch (err) {
    mostrarError(err.message);
  }
});

// Manejo del botón Limpiar
btnLimpiar.addEventListener("click", () => {
  const modulo = REGISTRO_MODULOS[moduloActivoId];
  if (!modulo) return;

  calcForm.reset();
  ocultarError();
  renderizarTarjetas(modulo.tarjetasIniciales);
  limpiarTabla();
  limpiarGrafico();
  limpiarResultado(moduloActivoId);

  const primerCampo = inputsContainer.querySelector("textarea, input");
  if (primerCampo) {
    primerCampo.focus();
  }
});

// Manejo del interruptor Ver Código / Ver Definición
btnToggleVista.addEventListener("click", () => {
  const modulo = REGISTRO_MODULOS[moduloActivoId];
  if (!modulo) return;

  mostrandoCodigo = !mostrandoCodigo;
  actualizarPanelInferior(modulo.definicion);
});

// Navegación desde la barra lateral derecha
botonesMenu.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!btn.disabled) {
      seleccionarModulo(btn.dataset.module);
    }
  });
});

// Generación y descarga del reporte PDF con los 14 módulos ordenados
btnPdf.addEventListener("click", () => {
  try {
    ocultarError();
    const definicionesOrdenadas = Object.values(REGISTRO_MODULOS).map(
      (modulo) => modulo.definicion
    );
    descargarReportePDF(definicionesOrdenadas);
  } catch (err) {
    mostrarError(err.message);
  }
});

// Inicializamos la vista en el primer módulo
seleccionarModulo("media");
