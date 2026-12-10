// Generador de reporte descargable en PDF con los 14 conceptos estadísticos
// Utiliza jsPDF y jsPDF-AutoTable cargados vía CDN

import { obtenerResultado } from "./state.js";

// Convierte símbolos matemáticos Unicode fuera de Latin-1 (WinAnsi) para que Helvetica en jsPDF los muestre sin caracteres rotos
export function normalizarTextoPDF(texto) {
  return String(texto || "")
    .replaceAll("x̄", "x_prom")
    .replaceAll("ȳ", "y_prom")
    .replaceAll("Σ", "Sum")
    .replaceAll("σ", "sigma")
    .replaceAll("μ", "mu")
    .replaceAll("√", "sqrt")
    .replaceAll("∈", "en")
    .replaceAll("ᵢ", "_i")
    .replaceAll("ⱼ", "_j")
    .replaceAll("ₖ", "_k")
    .replaceAll("ₙ", "_n")
    .replaceAll("₁", "1")
    .replaceAll("₂", "2")
    .replaceAll("₃", "3")
    .replaceAll("₉", "9")
    .replaceAll("…", "...")
    .replaceAll("—", "-")
    .replaceAll("≥", ">=")
    .replaceAll("≤", "<=");
}

// Construye las 14 filas de la tabla combinando las definiciones formales con el estado de la sesión actual
export function construirFilasReporte(definiciones) {
  return definiciones.map((def, indice) => {
    const calculoUsuario = obtenerResultado(def.id);

    // Si el usuario ya realizó un cálculo en este módulo, priorizamos su entrada y resultado
    let bloqueEjemplo;
    if (calculoUsuario) {
      bloqueEjemplo = `[Cálculo del usuario]\nEntrada: ${calculoUsuario.entrada}\nResultado: ${calculoUsuario.resultado}`;
    } else {
      bloqueEjemplo = `[Ejemplo de prueba]\nEntrada: ${def.ejemploEntrada}\nResultado: ${def.ejemploResultado}`;
    }

    return [
      `${indice + 1}. ${normalizarTextoPDF(def.nombre)}`,
      normalizarTextoPDF(`${def.texto}\n${def.referencia}`),
      normalizarTextoPDF(def.formulaTexto),
      normalizarTextoPDF(bloqueEjemplo),
    ];
  });
}

// Genera y descarga automáticamente el documento Reporte_Estadistica.pdf en orientación horizontal
export function descargarReportePDF(definiciones) {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    throw new Error("No se pudo cargar la librería jsPDF. Verifica tu conexión a internet.");
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "letter",
  });

  if (typeof doc.autoTable !== "function") {
    throw new Error("No se pudo cargar el complemento jsPDF-AutoTable.");
  }

  // Formateamos la fecha actual en español para el encabezado del documento
  const fechaTexto = new Intl.DateTimeFormat("es-MX", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date());

  // Encabezado del reporte
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  doc.text("Reporte de Proyecto Final: Probabilidad y Estadística", 14, 16);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(100, 116, 139);
  doc.text(`Fecha de generación: ${fechaTexto}`, 14, 22);
  doc.text(
    "Fuentes bibliográficas: Miller & Freund (base principal), complementada con Devore, Walpole et al., Triola, Montgomery & Runger, Johnson & Wichern, Chapra & Canale y Hastie et al.",
    14,
    27,
    { maxWidth: 250 }
  );

  // Construimos las 14 filas y renderizamos la tabla con AutoTable
  const filas = construirFilasReporte(definiciones);

  doc.autoTable({
    startY: 34,
    head: [["# / Concepto", "Definición y Referencia", "Fórmula / Operación", "Ejemplo / Último Cálculo"]],
    body: filas,
    theme: "grid",
    styles: {
      font: "helvetica",
      fontSize: 8.2,
      cellPadding: 3,
      textColor: [15, 23, 42],
      lineColor: [226, 232, 240],
      lineWidth: 0.25,
      valign: "top",
      overflow: "linebreak",
    },
    headStyles: {
      fillColor: [37, 99, 235],
      textColor: [255, 255, 255],
      fontStyle: "bold",
      fontSize: 8.8,
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
    columnStyles: {
      0: { cellWidth: 40, fontStyle: "bold" },
      1: { cellWidth: 96 },
      2: { cellWidth: 54 },
      3: { cellWidth: 61 },
    },
    didDrawPage: (data) => {
      const paginaActual = doc.internal.getNumberOfPages();
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(
        `Calculadora Web de Probabilidad y Estadística - Página ${paginaActual}`,
        data.settings.margin.left,
        doc.internal.pageSize.getHeight() - 8
      );
    },
  });

  doc.save("Reporte_Estadistica.pdf");
}
