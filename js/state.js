// Estado en memoria para recordar el último cálculo que el usuario realizó en cada módulo.
// Esta información es utilizada posteriormente por el generador de reportes PDF.
const resultadosPorModulo = new Map();

// Guarda los datos ingresados y el resultado formateado del módulo indicado
export function guardarResultado(moduloId, entrada, resultado) {
  resultadosPorModulo.set(moduloId, {
    entrada: String(entrada).trim(),
    resultado: String(resultado).trim(),
    fecha: new Date(),
  });
}

// Recupera el último resultado guardado para un módulo (o null si aún no se ha calculado)
export function obtenerResultado(moduloId) {
  return resultadosPorModulo.get(moduloId) || null;
}

// Elimina el resultado guardado para un módulo (por ejemplo, al presionar Limpiar)
export function limpiarResultado(moduloId) {
  resultadosPorModulo.delete(moduloId);
}

// Devuelve una copia de todos los resultados almacenados en la sesión actual
export function obtenerTodosLosResultados() {
  return new Map(resultadosPorModulo);
}
