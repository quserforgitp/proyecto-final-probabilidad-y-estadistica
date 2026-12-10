<div align="center">

### Universidad Michoacana de San Nicolás de Hidalgo | Facultad de Ingeniería En Computación
# Proyecto Final | Calculadora Estadística

Aplicación web estática modular con **14 módulos de Probabilidad y Estadística**, motor de cálculo **100 % en JavaScript puro**, gráficas interactivas, visor de código fuente estilo VS Code conectado a `github.dev` y generador de reporte descargable en PDF.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript ES6+](https://img.shields.io/badge/JavaScript-ES6%20Modular-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Cálculos](https://img.shields.io/badge/C%C3%A1lculos-100%25%20Propios-2563eb?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/Despliegue-GitHub%20Pages-181717?style=flat-square&logo=github&logoColor=white)

</div>

---

## Tabla de contenidos

1. [¿Qué hace este proyecto?](#qué-hace-este-proyecto)
2. [Estructura de archivos](#estructura-de-archivos)
3. [¿Cómo funciona internamente? (Quién manda llamar a quién)](#cómo-funciona-internamente-quién-manda-llamar-a-quién)
4. [Módulos y funciones del sistema](#módulos-y-funciones-del-sistema)
5. [Librerías utilizadas y alcance real](#librerías-utilizadas-y-alcance-real)
6. [Ejemplos listos para copiar y pegar](#ejemplos-listos-para-copiar-y-pegar)
7. [Cómo ejecutar el proyecto](#cómo-ejecutar-el-proyecto)
8. [Datos académicos](#datos-académicos)

---

## ¿Qué hace este proyecto?

Esta calculadora web reúne en una sola interfaz limpia **14 herramientas fundamentales de Probabilidad y Estadística**, desde medidas de tendencia central y dispersión hasta regresión por mínimos cuadrados (lineal y cuadrática) y agrupamiento no supervisado con K-Means.

Cada módulo ofrece:

- **Cálculo paso a paso escrito desde cero** en su propio archivo dentro de `js/modulos/`, documentado con comentarios en lenguaje natural en español.
- **Panel alternable `Ver Definición` / `Ver Código`**:
  - Por defecto muestra la definición formal, la fórmula matemática y la referencia bibliográfica.
  - Al cambiar a **Ver Código**, la página lee el archivo `.js` real mediante `fetch()`, lo muestra con estética oscura de VS Code y permite abrirlo directamente en `github.dev` haciendo clic sobre el bloque o su insignia superior.
- **Reporte descargable en PDF**: al final del menú lateral derecho se encuentra el botón **Descargar Reporte (PDF)**, que genera una tabla completa con los 14 conceptos. Si ya realizaste un cálculo en un módulo durante la sesión, el PDF incluye tus datos y tu resultado bajo la etiqueta `[Cálculo del usuario]`; de lo contrario, incluye el ejemplo de referencia del módulo (`[Ejemplo de prueba]`).

---

## Estructura de archivos

```text
proyecto-final-probabilidad-y-estadistica/
├── index.html                  # Estructura HTML semántica, menú lateral derecho y carga de scripts
├── css/
│   └── styles.css              # Hoja de estilos (layout con barra lateral derecha, tarjetas, tablas y visor de código)
└── js/
    ├── app.js                  # Controlador principal: navegación, formularios, gráficas y toggle Definición/Código
    ├── config.js               # Datos del repositorio GitHub para construir los enlaces a github.dev
    ├── state.js                # Memoria de sesión que guarda el último cálculo hecho por el usuario en cada módulo
    ├── pdfReport.js            # Generación y descarga de Reporte_Estadistica.pdf con los 14 conceptos
    ├── utils/
    │   └── parser.js           # Lectura, limpieza y validación de listas 1D, pares XY, matrices CSV y parámetros
    └── modulos/                # 14 submódulos matemáticos independientes (lógica pura + definición + ejemplo)
        ├── media.js
        ├── mediana.js
        ├── moda.js
        ├── varianza.js
        ├── desviacionEstandar.js
        ├── percentiles.js
        ├── histograma.js
        ├── cajaBigote.js
        ├── graficosXY.js
        ├── covarianza.js
        ├── correlacion.js
        ├── matrizCorrelacion.js
        ├── ajusteCurvas.js
        └── clusters.js
```

---

## ¿Cómo funciona internamente? (Quién manda llamar a quién)

### 1. Flujo general de la aplicación

Cuando abres `index.html`, el navegador carga la hoja de estilos, las librerías visuales por CDN y arranca el módulo principal **`js/app.js`**, que actúa como el **director de orquesta** de toda la página:

1. **Selección de módulo (menú lateral derecho):** al hacer clic en uno de los 14 botones del menú, `app.js` busca ese módulo en su registro interno (`REGISTRO_MODULOS`), construye los campos de entrada apropiados (lista 1D, pares `X`/`Y`, matriz CSV o parámetros `p`/`k`/grado) y muestra su definición formal.
2. **Validación y cálculo (botón `Calcular`):** cuando envías el formulario, `app.js` manda llamar primero a **`js/utils/parser.js`** para convertir el texto escrito en números válidos y detectar errores (campos vacíos, texto no numérico, longitudes desiguales entre `X` y `Y`, o muestras demasiado pequeñas).
3. **Ejecución del motor matemático:** con los datos limpios, `app.js` llama a la función matemática del archivo correspondiente en **`js/modulos/*.js`**. Ese módulo ejecuta únicamente aritmética y algoritmos propios en JavaScript y devuelve un objeto con los resultados.
4. **Presentación y guardado de sesión:**
   - `app.js` dibuja las tarjetas numéricas y, cuando aplica, una tabla semántica HTML y/o manda los datos **ya calculados** a **Plotly.js** para renderizar el gráfico.
   - También llama a `guardarResultado()` en **`js/state.js`** para recordar lo que calculaste.
5. **Visor de código (`Ver Código`):** `app.js` solicita el archivo `.js` real usando `fetch()`, pide a **`js/config.js`** la URL correspondiente en `github.dev` y le pasa el texto a **Highlight.js** solo para colorear la sintaxis.
6. **Descarga del reporte (`Descargar Reporte (PDF)`):** `app.js` llama a `descargarReportePDF()` en **`js/pdfReport.js`**, el cual consulta **`js/state.js`** para saber qué módulos ya usaste y utiliza **jsPDF + AutoTable** para armar y descargar el PDF.

```mermaid
flowchart TD
    HTML["index.html - Interfaz y Menú Derecho"] --> APP["js/app.js - Controlador Principal"]

    APP -->|"1. Valida y convierte texto"| PARSER["js/utils/parser.js"]
    APP -->|"2. Ejecuta cálculo propio"| MODS["js/modulos/*.js - 14 Módulos Matemáticos"]
    APP -->|"3. Guarda último cálculo"| STATE["js/state.js"]
    APP -->|"4. Construye link github.dev"| CONFIG["js/config.js"]
    APP -->|"5. Solicita reporte"| PDF["js/pdfReport.js"]
    PDF -->|"Lee sesión del usuario"| STATE

    APP -.->|"Solo dibujo de gráficas"| PLOTLY["Plotly.js (CDN)"]
    APP -.->|"Solo coloreado de código"| HLJS["Highlight.js (CDN)"]
    PDF -.->|"Solo maquetado PDF"| JSPDF["jsPDF + AutoTable (CDN)"]
```

### 2. Reutilización entre los propios módulos matemáticos

En lugar de repetir fórmulas, los módulos más avanzados importan directamente las funciones básicas que nosotros mismos programamos:

```mermaid
flowchart LR
    MEDIA["media.js: calcularMedia()"] --> VAR["varianza.js: calcularVarianza()"]
    VAR --> DESV["desviacionEstandar.js: calcularDesviacionEstandar()"]

    MEDIA --> COV["covarianza.js: calcularCovarianza()"]
    COV --> CORR["correlacion.js: calcularCorrelacion()"]
    DESV --> CORR
    CORR --> MAT["matrizCorrelacion.js: calcularMatrizCorrelacion()"]

    MEDIA --> AJUSTE["ajusteCurvas.js: calcularAjusteCurvas()"]
    VAR --> AJUSTE
    COV --> AJUSTE

    PERC["percentiles.js: calcularPercentilOrdenado()"] --> BOX["cajaBigote.js: calcularCajaBigote()"]
```

> Los módulos `mediana.js`, `moda.js`, `histograma.js`, `graficosXY.js` y `clusters.js` son totalmente autosuficientes y no dependen de ningún otro módulo matemático.

---

## Módulos y funciones del sistema

### Módulos estadísticos (`js/modulos/`)

| # | Archivo | Función principal | Qué calcula y cómo lo hace |
| :-: | :--- | :--- | :--- |
| 1 | `media.js` | `calcularMedia(datos)` | Suma todos los valores y divide entre $n$. |
| 2 | `mediana.js` | `calcularMediana(datos)` | Ordena una copia ascendente y toma el dato central (o el promedio de los dos centrales si $n$ es par). |
| 3 | `moda.js` | `calcularModa(datos)` | Construye un mapa de frecuencias (`Map`) y clasifica la muestra en unimodal, bimodal, multimodal o amodal. |
| 4 | `varianza.js` | `calcularVarianza(datos)` | Llama a `calcularMedia`, acumula desviaciones al cuadrado y calcula varianza muestral ($n - 1$) y poblacional ($n$). |
| 5 | `desviacionEstandar.js` | `calcularDesviacionEstandar(datos)` | Llama a `calcularVarianza` y aplica `Math.sqrt()` a ambas variantes. |
| 6 | `percentiles.js` | `calcularMedidasPosicion(datos, p)` | Ordena los datos e interpola linealmente en $L = \frac{p}{100}(n-1)$ para obtener $P_p$, cuartiles ($Q_1, Q_2, Q_3$) y deciles ($D_1 \dots D_9$). |
| 7 | `histograma.js` | `calcularHistograma(datos)` | Aplica la Regla de Sturges ($k = \lceil 1 + 3.322 \log_{10} n \rceil$), define límites de clase y cuenta frecuencias absolutas y relativas manualmente. |
| 8 | `cajaBigote.js` | `calcularCajaBigote(datos)` | Reutiliza `calcularPercentilOrdenado` para hallar $Q_1, Q_2, Q_3$, $IQR$, cercas de Tukey, bigotes y lista de valores atípicos. |
| 9 | `graficosXY.js` | `calcularGraficoXY(x, y)` | Valida longitudes iguales de $X$ e $Y$ y calcula mínimo, máximo y amplitud de cada eje. |
| 10 | `covarianza.js` | `calcularCovarianza(x, y)` | Reutiliza `calcularMedia` para ambos ejes y calcula la covarianza muestral ($n-1$), poblacional ($n$) y dirección de la relación. |
| 11 | `correlacion.js` | `calcularCorrelacion(x, y)` | Combina `calcularCovarianza` y `calcularDesviacionEstandar` para obtener $r$ de Pearson, $r^2$ e interpretación cualitativa. |
| 12 | `matrizCorrelacion.js` | `calcularMatrizCorrelacion(nombres, columnas)` | Calcula el triángulo superior de la matriz simétrica $R_{ij}$ llamando a `calcularCorrelacion`, fija la diagonal en `1` e identifica el par más correlacionado. |
| 13 | `ajusteCurvas.js` | `calcularAjusteCurvas(x, y, grado)` | Ajusta modelos de grado 1 (mínimos cuadrados directos) y grado 2 (ecuaciones normales $3 \times 3$ resueltas con **eliminación gaussiana con pivoteo parcial** propia), además de $R^2$ y RMSE. |
| 14 | `clusters.js` | `calcularKMeans(x, y, k)` | Implementa K-Means en 2D: inicialización dispersa de centroides, asignación por distancia euclidiana, recálculo iterativo hasta convergencia e inercia (WCSS). |

### Archivos de soporte (`js/`)

| Archivo | Funciones clave | Responsabilidad |
| :--- | :--- | :--- |
| `js/app.js` | `seleccionarModulo`, `renderizarEntradas`, `renderizarGrafico`, `renderizarCodigoFuente` | Coordina la interfaz, los eventos de los botones, el renderizado de resultados y la alternancia entre Definición y Código. |
| `js/utils/parser.js` | `parsearListaNumerica`, `parsearParesXY`, `parsearMatrizMultivariable`, `parsearEnteroEnRango`, `formatearNumero` | Limpia, valida y convierte el texto del usuario en arreglos o matrices numéricas seguras. |
| `js/state.js` | `guardarResultado`, `obtenerResultado`, `limpiarResultado` | Almacena temporalmente en memoria la última entrada y resultado de cada módulo durante la sesión. |
| `js/config.js` | `GITHUB_CONFIG`, `obtenerUrlGithubDev` | Centraliza usuario, repositorio y rama para abrir cualquier archivo en `github.dev`. |
| `js/pdfReport.js` | `descargarReportePDF`, `construirFilasReporte`, `normalizarTextoPDF` | Arma la tabla de los 14 módulos con definiciones, fórmulas normalizadas y ejemplos/cálculos para generar `Reporte_Estadistica.pdf`. |

---

## Librerías utilizadas y alcance real

> [!IMPORTANT]
> **Motor matemático 100 % propio:** No se utilizó ninguna librería matemática o estadística externa (como `mathjs`, `jstat` o `simple-statistics`). Todas las fórmulas, ordenamientos, frecuencias, matrices, eliminación gaussiana y el algoritmo K-Means fueron programados directamente en JavaScript puro.

Las únicas librerías externas cargadas vía CDN cumplen tareas estrictamente **visuales o de exportación**:

| Librería | Versión | Para qué se utiliza | ¿Realiza cálculos estadísticos? |
| :--- | :---: | :--- | :---: |
| **Plotly.js** | `2.35.2` | Renderizar gráficas interactivas (barras del histograma, diagrama de caja y bigote, dispersión XY, mapa de calor, curva de ajuste y clústers). Recibe únicamente los arreglos, frecuencias, curvas o grupos **ya calculados** por nuestros módulos. | **No** |
| **Highlight.js** (tema `vs2015`) | `11.10.0` | Aplicar resaltado de sintaxis estilo VS Code al código fuente real que se muestra al pulsar **Ver Código**. | **No** |
| **jsPDF** + **jsPDF-AutoTable** | `2.5.1` / `3.8.4` | Maquetar la tabla de los 14 módulos y descargar el archivo `Reporte_Estadistica.pdf`. | **No** |

---

## Ejemplos listos para copiar y pegar

Todos los resultados mostrados abajo fueron verificados directamente con el motor de la calculadora.

### 1. Datos 1D (Media, Mediana, Moda, Varianza y Desviación Estándar)

Copia y pega esta misma lista en cualquiera de los primeros 5 módulos:

```text
10, 12, 23, 23, 16, 23, 21, 16
```

- **Media:** `x̄ = 18` | Suma = `144` | `n = 8`
- **Mediana:** `Me = 18.5` | `n = 8` | Paridad: `Par`
- **Moda:** `Mo = 23` | Frecuencia máx. = `3` | Clasificación: `Unimodal`
- **Varianza:** Muestral `s² = 27.4286` | Poblacional `σ² = 24` | Media = `18`
- **Desviación Estándar:** Muestral `s = 5.2372` | Poblacional `σ = 4.899`

---

### 2. Percentiles, Cuartiles y Deciles

- **Datos numéricos:**
```text
10, 15, 20, 25, 30, 35, 40, 45, 50
```
- **Percentil `p`:** `75`
- **Resultado esperado:** `P75 = 40` | `Q1 = 20` | `Q2 = 30` | `Q3 = 40` | Deciles desde `D1 = 14` hasta `D9 = 46`.

---

### 3. Histograma (Regla de Sturges)

- **Datos numéricos:**
```text
12, 15, 17, 18, 20, 21, 22, 24, 25, 27, 29, 31, 34, 38
```
- **Resultado esperado:** `k = 5` clases | Ancho `h = 5.2` | Rango `[12, 38]` | Frecuencias por intervalo: `[12, 17.2): 3`, `[17.2, 22.4): 4`, `[22.4, 27.6): 3`, `[27.6, 32.8): 2`, `[32.8, 38]: 2` + gráfico de barras interactivo.

---

### 4. Gráfica de Caja y Bigote (con valor atípico)

- **Datos numéricos:**
```text
10, 12, 13, 15, 16, 18, 19, 21, 22, 42
```
- **Resultado esperado:** Cuartiles `Q1 = 13.5 / Q2 = 17 / Q3 = 20.5` | `IQR = 7` | Bigotes `[10, 22]` | Valores atípicos: `42` + diagrama de caja interactivo.

---

### 5. Gráficos XY, Covarianza y Correlación

Copia y pega los siguientes pares en cualquiera de estos tres módulos:

- **Valores de `X`:**
```text
2, 4, 6, 8, 10
```
- **Valores de `Y`:**
```text
3, 7, 11, 14, 20
```
- **Resultados esperados:**
  - **Gráficos XY:** `5` pares | Rango X `[2, 10]` | Rango Y `[3, 20]` + diagrama de dispersión.
  - **Covarianza:** Muestral `s_xy = 20.5` | Poblacional `σ_xy = 16.4` | Dirección: `Positiva (crecen juntas)`.
  - **Correlación:** `r = 0.9944` | `r² = 0.9888` | Interpretación: `Fuerte positiva`.

---

### 6. Matriz de Correlación y Mapa de Calor

Copia y pega el bloque CSV completo (incluye encabezados en la primera fila):

```csv
Horas, Calif, Faltas
2, 65, 5
4, 74, 4
6, 82, 2
8, 90, 1
10, 96, 0
```

- **Resultado esperado:** Dimensión `3 × 3` | `n = 5` | Par más correlacionado: `Horas - Calif (0.9977)`.
- **Tabla / Heatmap:**
  - `Horas` vs `Calif`: `0.9977`
  - `Horas` vs `Faltas`: `-0.9912`
  - `Calif` vs `Faltas`: `-0.9929`

---

### 7. Ajuste de Curvas (Mínimos Cuadrados)

<details>
<summary><strong>Caso A — Ajuste Lineal (Grado 1)</strong></summary>

- **Valores de `X`:**
```text
1, 2, 3, 4, 5
```
- **Valores de `Y`:**
```text
2.1, 3.9, 6.2, 8.1, 9.8
```
- **Modelo:** seleccionar **Grado 1 (Lineal)**
- **Resultado esperado:** Ecuación `y = 0.14 + 1.96x` | `R² = 0.9976` | `RMSE = 0.1356`.

</details>

<details>
<summary><strong>Caso B — Ajuste Polinomial Cuadrático (Grado 2 con Eliminación Gaussiana)</strong></summary>

- **Valores de `X`:**
```text
-2, -1, 0, 1, 2, 3
```
- **Valores de `Y`:**
```text
17, 6, 1, 2, 9, 22
```
- **Modelo:** seleccionar **Grado 2 (Cuadrático)**
- **Resultado esperado:** Ecuación `y = 1 - 2x + 3x²` | `R² = 1` | `RMSE = 0`.

</details>

---

### 8. Análisis de Clústers (K-Means 2D)

- **Coordenadas `X`:**
```text
1, 1.5, 2, 8, 8.5, 9, 1, 1.5, 2
```
- **Coordenadas `Y`:**
```text
1, 2, 1.5, 8, 9, 8.5, 8, 9, 8.5
```
- **Número de clústers `k`:** `3`
- **Resultado esperado:** `k = 3` | Convergencia en `2` iteraciones | Inercia (`WCSS`) = `3` | Tres grupos de 3 puntos cada uno con centroides exactos en `(1.5, 1.5)`, `(8.5, 8.5)` y `(1.5, 8.5)` + gráfica de grupos y centroides.

---

## Cómo ejecutar el proyecto

Al usar módulos ES6 (`import`/`export`) y `fetch()` para leer el código fuente en pantalla, se recomienda abrir la aplicación mediante un servidor HTTP local (y no con doble clic directo sobre `index.html`):

- **Con VS Code:** instalar la extensión *Live Server* y pulsar **Go Live** sobre `index.html`.
- **Con Python:** ejecutar en la raíz del proyecto:
  ```bash
  python -m http.server 8000
  ```
  y abrir `http://localhost:8000` en el navegador.
- **En GitHub Pages:** el proyecto está listo para servirse directamente desde la rama `main` en **Settings → Pages**.

---

## Datos académicos

- **Profesor:** Dr. J. Jesús Rico Melgoza
- **Alumno:** Helios Barrera Hernández
- **Materia:** Probabilidad y Estadística
