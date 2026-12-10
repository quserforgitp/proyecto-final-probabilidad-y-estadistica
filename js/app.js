// Controlador principal de la Calculadora Estadística
// Gestiona la navegación entre módulos, la renderización de entradas/resultados y la vista Definición/Código

import { obtenerUrlGithubDev } from "./config.js";
import { guardarResultado, limpiarResultado } from "./state.js";
import { formatearNumero, parsearListaNumerica } from "./utils/parser.js";
import * as mediaModulo from "./modulos/media.js";
import * as medianaModulo from "./modulos/mediana.js";
import * as modaModulo from "./modulos/moda.js";
import * as varianzaModulo from "./modulos/varianza.js";
import * as desviacionModulo from "./modulos/desviacionEstandar.js";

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

// Limpia el contenedor de tabla auxiliar
function limpiarTabla() {
  tableContainer.innerHTML = "";
  tableContainer.classList.add("hidden");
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
    limpiarTabla();
    limpiarGrafico();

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

// Inicializamos la vista en el primer módulo
seleccionarModulo("media");
