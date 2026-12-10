// Configuración central del repositorio GitHub para abrir el código fuente en github.dev
// Si despliegas este proyecto en otro repositorio o fork, actualiza estas constantes.
export const GITHUB_CONFIG = {
  user: "quserforgitp",
  repo: "proyecto-final-probabilidad-y-estadistica",
  branch: "main",
};

// Construye la URL directa al archivo dentro del editor web VS Code de github.dev
export function obtenerUrlGithubDev(rutaArchivo) {
  const rutaLimpia = rutaArchivo.replace(/^\/+/, "");
  return `https://github.dev/${GITHUB_CONFIG.user}/${GITHUB_CONFIG.repo}/blob/${GITHUB_CONFIG.branch}/${rutaLimpia}`;
}
