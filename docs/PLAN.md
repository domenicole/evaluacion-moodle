# Plan de trabajo: Evaluación de la Calidad en Uso de Moodle (ISO/IEC 25022)

**Equipo:** Dome · Andrea · Alisson · Saray
**Entrega:** esta noche (21/12/2026)
**Producto final:** dashboard web con las métricas ISO/IEC 25022 + presentación con problemas de usabilidad y mejoras.
**Pregunta guía:** ¿Qué tan buena es la calidad en uso de Moodle para un estudiante al realizar actividades académicas habituales?

> ✅ **Estado:** `feat/setup-base`, `feat/metricas` y `feat/integracion` (Saray) ya están en `main`. La base, las métricas, los umbrales, el encabezado, la metodología y el README están listos. **Dome, Andrea y Alisson ya pueden clonar y crear sus ramas.**

---

## 1. Qué hay que entregar

| Requisito del documento | Cómo lo cubrimos |
|---|---|
| 5 participantes, 5 tareas en Moodle | 25 ejecuciones registradas (P1–P5 × T1–T5) |
| Registrar: completó, tiempo, errores | Hoja de captura → `data/resultados.json` |
| Encuesta de satisfacción 1–5 | Google Form de 5 preguntas → `data/resultados.json` |
| Eficacia, eficiencia, errores, satisfacción | `lib/metricas.ts` |
| Dashboard con gráficos e indicadores | App web Next.js |
| Problemas de usabilidad y mejoras | Sección "Hallazgos" en el dashboard + presentación |

### Tareas evaluadas

| Código | Tarea |
|---|---|
| T1 | Ingresar al curso |
| T2 | Descargar un recurso |
| T3 | Participar en un foro |
| T4 | Entregar una tarea |
| T5 | Consultar una calificación |

---

## 2. Stack

- **Next.js** (App Router, TypeScript, Tailwind CSS)
- **Recharts** para gráficos
- Se ejecuta con Node.js (`npm run dev` / `npm run build && npm start`), sin Docker
- Sin base de datos: los datos viven en `data/resultados.json` y `data/hallazgos.json`
- Repositorio en GitHub: https://github.com/domenicole/evaluacion-moodle (ya creado, invitaciones enviadas; por ahora solo tiene `README.md` en `main`)

---

## 3. Resumen de responsables

| Persona | Rol | Rama(s) | Archivos que le pertenecen |
|---|---|---|---|
| **Saray** | Base técnica, métricas, integración | `feat/setup-base`, `feat/metricas`, `feat/integracion` | `app/page.tsx`, `app/layout.tsx`, `lib/*`, `README.md` |
| **Dome** | Protocolo, pruebas P1–P3, tarjetas KPI | `feat/kpis` | `components/KpiCards.tsx` |
| **Andrea** | Encuesta, pruebas P4–P5, gráficos | `feat/graficos` | `components/Graficos.tsx` |
| **Alisson** | Datos reales, tabla detalle, hallazgos, presentación | `datos/resultados`, `feat/hallazgos` | `data/*.json`, `components/TablaDetalle.tsx`, `components/Hallazgos.tsx` |

> **Regla de oro:** cada una solo edita sus propios archivos. Así no hay conflictos al hacer merge.

---

## 4. Cronograma

| Hora | Saray | Dome | Andrea | Alisson |
|---|---|---|---|---|
| 19:00–19:30 | Base del proyecto y merge de `feat/setup-base` | Escribir protocolo de prueba (sección 8) | Crear Google Form (sección 9) | Crear Google Sheet de captura (sección 8.4) |
| 19:30–21:00 | `lib/metricas.ts` + umbrales | Pruebas P1, P2, P3 | Pruebas P4, P5 + encuesta a los 5 | Pasar datos del Sheet/Form al JSON a medida que llegan |
| 21:00–22:30 | Integración, encabezado, diseño y README | `KpiCards.tsx` | `Graficos.tsx` | `TablaDetalle.tsx`, `Hallazgos.tsx`, presentación |
| 22:30–23:00 | Merge final, `npm run build && npm start`, prueba completa | Revisar dashboard | Revisar dashboard | Terminar presentación |
| 23:00–23:30 | **Todas:** ensayo de la presentación y entrega | | | |

**Puntos de sincronización (llamada corta):** 19:30 (base lista, todas clonan), 21:00 (datos reales cargados), 22:30 (todo mergeado).

---

## 5. Trabajo con Git por ramas

### 5.1 Estructura de ramas

```
main                    ← siempre debe compilar (npm run build)
├── feat/setup-base     (Saray)   → se mergea PRIMERO, antes de que las demás creen sus ramas
├── feat/metricas       (Saray)
├── feat/integracion    (Saray)
├── feat/kpis           (Dome)
├── feat/graficos       (Andrea)
├── datos/resultados    (Alisson)
└── feat/hallazgos      (Alisson)
```

### 5.2 Configuración inicial (solo la primera vez)

1. **Ahora mismo:** Andrea, Alisson y Saray aceptan la invitación al repo (correo de GitHub o https://github.com/domenicole/evaluacion-moodle/invitations).
2. Cuando `feat/setup-base` ya esté en `main` (≈19:30), cada una:

```bash
git clone https://github.com/domenicole/evaluacion-moodle.git
cd evaluacion-moodle
npm install
npm run dev        # abrir http://localhost:3000 y verificar que carga
```

Si alguna ya lo había clonado antes, en vez de `git clone` basta con `git checkout main` y `git pull origin main`, y luego `npm install`.

### 5.3 Crear tu rama

Siempre desde `main` actualizado:

```bash
git checkout main
git pull origin main
git checkout -b feat/kpis          # usa el nombre de tu rama
```

### 5.4 Trabajar y guardar avances

Haz commits pequeños y frecuentes:

```bash
git add components/KpiCards.tsx
git commit -m "feat: tarjetas KPI con semáforo"
git push -u origin feat/kpis       # el -u solo la primera vez; luego basta git push
```

**Prefijos de commit:**

| Prefijo | Uso |
|---|---|
| `feat:` | nueva funcionalidad o componente |
| `fix:` | corrección de un error |
| `data:` | cambios en `data/*.json` |
| `style:` | estilos / diseño |
| `docs:` | README, textos |

### 5.5 Traer cambios de `main` a tu rama

Hazlo antes de mergear y cada vez que alguien avise que mergeó algo:

```bash
git checkout main
git pull origin main
git checkout feat/kpis
git merge main
npm run build                      # verificar que compila
git push
```

### 5.6 Mergear tu rama a `main`

Cuando tu parte funcione y `npm run build` pase:

1. En GitHub: **Compare & pull request** → base `main` ← tu rama.
2. Título claro (ej. `feat: tarjetas KPI`).
3. **Merge pull request** (lo mergeas tú misma).
4. Avisar en el grupo: *"mergeé feat/kpis"*.
5. Las demás hacen el paso 5.5 para traer el cambio.

### 5.7 Si hay conflicto

```bash
git merge main
# Git marca los archivos en conflicto
git status
```

Abre el archivo en VS Code, elige **Accept Current / Incoming / Both**, guarda y:

```bash
git add <archivo>
git commit -m "fix: resolver conflicto con main"
git push
```

Si el conflicto es en un archivo que **no es tuyo**, quédate con la versión de `main` (Accept Incoming) y avisa a la dueña.

### 5.8 Orden de merge recomendado

1. `feat/setup-base` (Saray, ~19:30)
2. `feat/metricas` (Saray, ~20:30)
3. `datos/resultados` (Alisson, ~21:00 con datos reales)
4. `feat/kpis` (Dome), `feat/graficos` (Andrea), `feat/hallazgos` (Alisson) — en cualquier orden
5. `feat/integracion` (Saray, último)

---

## 6. Estructura del proyecto

```
evaluacion-moodle/
├── app/
│   ├── layout.tsx
│   ├── page.tsx              ← dashboard (Saray integra)
│   └── globals.css
├── components/
│   ├── Encabezado.tsx        ← Saray
│   ├── Metodologia.tsx       ← Saray
│   ├── Pendiente.tsx         ← Saray (placeholder temporal)
│   ├── KpiCards.tsx          ← Dome
│   ├── Graficos.tsx          ← Andrea
│   ├── TablaDetalle.tsx      ← Alisson
│   └── Hallazgos.tsx         ← Alisson
├── lib/
│   ├── tipos.ts              ← Saray
│   ├── metricas.ts           ← Saray
│   └── umbrales.ts           ← Saray
├── data/
│   ├── resultados.json       ← Alisson
│   └── hallazgos.json        ← Alisson
├── public/
├── next.config.ts
└── README.md                 ← Saray
```

---

## 7. Modelo de datos y métricas

### 7.1 Tipos (`lib/tipos.ts`)

```ts
export type TareaId = "T1" | "T2" | "T3" | "T4" | "T5";

export const TAREAS: { id: TareaId; nombre: string }[] = [
  { id: "T1", nombre: "Ingresar al curso" },
  { id: "T2", nombre: "Descargar un recurso" },
  { id: "T3", nombre: "Participar en un foro" },
  { id: "T4", nombre: "Entregar una tarea" },
  { id: "T5", nombre: "Consultar una calificación" },
];

export const PREGUNTAS = [
  "Facilidad para encontrar lo que buscaba",
  "Rapidez para completar las tareas",
  "Claridad de menús, íconos y mensajes",
  "Confianza en que la acción se realizó",
  "Satisfacción general con Moodle",
];

export interface Participante {
  id: string;              // "P1"
  perfil: string;          // "Estudiante 5to semestre, usa Moodle a diario"
  satisfaccion: number[];  // 5 valores de 1 a 5, en el orden de PREGUNTAS
  comentario?: string;
}

export interface Registro {
  participante: string;    // "P1"
  tarea: TareaId;
  completada: boolean;
  tiempoSeg: number;
  errores: number;
  observacion?: string;
}

export interface Resultados {
  participantes: Participante[];
  registros: Registro[];
}

export interface MetricaTarea {
  tarea: TareaId;
  nombre: string;
  eficacia: number;         // %
  tiempoPromedio: number;   // segundos (solo completadas)
  erroresPromedio: number;  // errores por ejecución
  totalErrores: number;
}

export interface MetricasGlobales {
  eficacia: number;
  tiempoPromedio: number;
  frecuenciaErrores: number;
  satisfaccion: number;
}

export interface Hallazgo {
  tarea: TareaId;
  problema: string;
  evidencia: string;        // "3 de 5 no encontraron el botón Agregar entrega"
  mejora: string;
  prioridad: "Alta" | "Media" | "Baja";
}
```

### 7.2 Ejemplo de `data/resultados.json`

```json
{
  "participantes": [
    {
      "id": "P1",
      "perfil": "Estudiante 5to semestre, usa Moodle a diario",
      "satisfaccion": [4, 3, 4, 5, 4],
      "comentario": "El foro es confuso"
    }
  ],
  "registros": [
    { "participante": "P1", "tarea": "T1", "completada": true, "tiempoSeg": 18, "errores": 0, "observacion": "" },
    { "participante": "P1", "tarea": "T4", "completada": true, "tiempoSeg": 95, "errores": 2, "observacion": "Buscó el botón Agregar entrega" }
  ]
}
```

### 7.3 Fórmulas (ISO/IEC 25022)

| Indicador | Característica ISO 25022 | Fórmula | Unidad |
|---|---|---|---|
| Eficacia | Efectividad: completitud de tareas | completadas / intentos × 100 | % |
| Eficiencia | Eficiencia: tiempo de tarea | Σ tiempo de tareas completadas / nº completadas | s |
| Frecuencia de errores | Efectividad: errores en la tarea | Σ errores / nº ejecuciones | errores/tarea |
| Satisfacción | Satisfacción: utilidad / satisfacción global | promedio de todas las respuestas 1–5 | /5 |

Cada métrica se calcula **por tarea** (T1–T5) y **global**.

### 7.4 `lib/metricas.ts`

```ts
import { PREGUNTAS, TAREAS, type MetricaTarea, type MetricasGlobales, type Resultados } from "./tipos";

const promedio = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

export function metricasPorTarea(r: Resultados): MetricaTarea[] {
  return TAREAS.map(({ id, nombre }) => {
    const regs = r.registros.filter((x) => x.tarea === id);
    const completadas = regs.filter((x) => x.completada);
    return {
      tarea: id,
      nombre,
      eficacia: regs.length ? (completadas.length / regs.length) * 100 : 0,
      tiempoPromedio: promedio(completadas.map((x) => x.tiempoSeg)),
      erroresPromedio: promedio(regs.map((x) => x.errores)),
      totalErrores: regs.reduce((a, x) => a + x.errores, 0),
    };
  });
}

export function metricasGlobales(r: Resultados): MetricasGlobales {
  const completadas = r.registros.filter((x) => x.completada);
  return {
    eficacia: r.registros.length ? (completadas.length / r.registros.length) * 100 : 0,
    tiempoPromedio: promedio(completadas.map((x) => x.tiempoSeg)),
    frecuenciaErrores: promedio(r.registros.map((x) => x.errores)),
    satisfaccion: promedio(r.participantes.flatMap((p) => p.satisfaccion)),
  };
}

export function satisfaccionPorPregunta(r: Resultados) {
  return PREGUNTAS.map((pregunta, i) => ({
    pregunta,
    promedio: promedio(r.participantes.map((p) => p.satisfaccion[i])),
  }));
}
```

### 7.5 Umbrales del semáforo (`lib/umbrales.ts`)

| Indicador | 🟢 Bueno | 🟡 Aceptable | 🔴 Problema |
|---|---|---|---|
| Eficacia | ≥ 80 % | 60–79 % | < 60 % |
| Tiempo promedio por tarea | ≤ 60 s | 61–120 s | > 120 s |
| Errores por tarea | ≤ 0.5 | 0.6–1.5 | > 1.5 |
| Satisfacción | ≥ 4.0 | 3.0–3.9 | < 3.0 |

```ts
export type Nivel = "bueno" | "aceptable" | "problema";

export const nivelEficacia = (v: number): Nivel => (v >= 80 ? "bueno" : v >= 60 ? "aceptable" : "problema");
export const nivelTiempo = (v: number): Nivel => (v <= 60 ? "bueno" : v <= 120 ? "aceptable" : "problema");
export const nivelErrores = (v: number): Nivel => (v <= 0.5 ? "bueno" : v <= 1.5 ? "aceptable" : "problema");
export const nivelSatisfaccion = (v: number): Nivel => (v >= 4 ? "bueno" : v >= 3 ? "aceptable" : "problema");
```

---

## 8. Detalle por persona

### 🟣 Saray: base técnica, métricas e integración

#### Rama `feat/setup-base` (19:00–19:30)

- [ ] Clonar el repo y crear el proyecto Next.js dentro de él:
  ```bash
  git clone https://github.com/domenicole/evaluacion-moodle.git
  cd evaluacion-moodle
  git checkout -b feat/setup-base
  npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir
  npm install recharts
  ```
  Si `create-next-app` se queja de que la carpeta no está vacía por el `README.md`, bórralo (solo tiene el título), vuelve a correr el comando y luego reescribe el README.
- [ ] Crear `lib/tipos.ts` (sección 7.1).
- [ ] Crear `data/resultados.json` con **datos de prueba** de los 5 participantes × 5 tareas (inventados) para que todas puedan trabajar antes de tener datos reales.
- [ ] Crear `data/hallazgos.json` con 1 hallazgo de ejemplo.
- [ ] Crear los 4 componentes como **placeholders** con sus props ya definidas:
  ```tsx
  // components/KpiCards.tsx
  import type { MetricasGlobales } from "@/lib/tipos";
  export default function KpiCards({ globales }: { globales: MetricasGlobales }) {
    return <section>KPIs pendiente</section>;
  }
  ```
  | Componente | Props |
  |---|---|
  | `KpiCards` | `globales: MetricasGlobales` |
  | `Graficos` | `porTarea: MetricaTarea[]`, `porPregunta: { pregunta: string; promedio: number }[]` |
  | `TablaDetalle` | `registros: Registro[]` |
  | `Hallazgos` | `hallazgos: Hallazgo[]` |
- [ ] `app/page.tsx` que importa los JSON y renderiza los 4 componentes en orden: encabezado → KPIs → gráficos → tabla → hallazgos.
- [ ] Verificar `npm run build`, hacer push de `feat/setup-base`, mergearla a `main` con un PR (sección 5.6) y **avisar en el grupo** para que todas clonen.

#### Rama `feat/metricas` (19:30–20:30)

- [ ] `lib/metricas.ts` (sección 7.4) y `lib/umbrales.ts` (sección 7.5).
- [ ] Conectar `page.tsx` para que pase las métricas reales a los componentes.
- [ ] Verificar con los datos de prueba que los números tienen sentido (calcular uno a mano).
- [ ] Merge a `main` y avisar.

#### Rama `feat/integracion` (21:00–22:30)

- [ ] Encabezado del dashboard: título, objetivo, pregunta guía, nº de participantes y fecha de la prueba.
- [ ] Revisar diseño responsive (móvil y escritorio) y consistencia de colores.
- [ ] README con:
  ```bash
  npm install
  npm run dev                    # desarrollo → http://localhost:3000
  npm run build && npm start     # versión de producción para la demo
  ```
- [ ] Merge a `main` y avisar.

#### Cierre (22:30–23:00)

- [ ] Asegurar que todas las ramas estén en `main`.
- [ ] Desde un clon limpio de `main`: `npm install`, `npm run build && npm start` y revisar todo el dashboard.

> ⚠️ Los JSON se importan en el código. Con `npm run dev` los cambios se ven al instante; con `npm start` hay que volver a correr `npm run build`.

---

### 🔵 Dome: protocolo, pruebas P1–P3 y tarjetas KPI

#### Protocolo de prueba (19:00–19:30)

Documentarlo en el grupo / README para que Andrea use exactamente el mismo:

- [ ] **Entorno:** mismo curso de Moodle para todas las pruebas, que tenga un recurso descargable, un foro abierto, una tarea con entrega habilitada y al menos una calificación visible. Confirmarlo antes de empezar.
- [ ] **Guion por tarea** (leerlo igual a cada participante, sin explicar cómo hacerlo):
  - T1: "Ingresa al curso ___."
  - T2: "Descarga el archivo ___."
  - T3: "Publica un comentario en el foro ___."
  - T4: "Sube el archivo de prueba a la tarea ___."
  - T5: "Consulta tu calificación en ___."
- [ ] **Cronómetro:** inicia al terminar de leer la instrucción; termina cuando el participante dice "listo" o se ve el resultado en pantalla.
- [ ] **Tiempo máximo:** 3 min por tarea. Si se pasa o se rinde → `completada: false`.
- [ ] **Qué cuenta como error:**
  - clic en una opción equivocada que obliga a retroceder,
  - pedir ayuda,
  - aparece un mensaje de error,
  - realizar una acción distinta a la pedida (ej. guardar borrador en vez de enviar).
- [ ] **Regla:** no ayudar al participante; si pide ayuda, se anota como error.

#### Pruebas P1–P3 (19:30–21:00)

- [ ] Hacer las pruebas con 3 participantes (≈20 min cada una).
- [ ] Registrar cada ejecución en el Google Sheet compartido (sección 8.4).
- [ ] **Anotar observaciones concretas** (dónde se trabó, qué buscó, qué dijo). Son la base de los hallazgos.
- [ ] Pedirle a cada participante que llene el Google Form de satisfacción al terminar.

#### Rama `feat/kpis` (21:00–22:30)

- [ ] `components/KpiCards.tsx`: 4 tarjetas en fila (en móvil, 2×2):
  | Tarjeta | Valor | Formato |
  |---|---|---|
  | Eficacia | `globales.eficacia` | `85 %` |
  | Eficiencia | `globales.tiempoPromedio` | `54 s` |
  | Frecuencia de errores | `globales.frecuenciaErrores` | `0.8 errores/tarea` |
  | Satisfacción | `globales.satisfaccion` | `3.9 / 5` |
- [ ] Cada tarjeta con: título, valor grande, una línea de descripción ("% de tareas completadas") y color según `lib/umbrales.ts` (verde / amarillo / rojo).
- [ ] Probar con los datos de prueba y luego con los reales.
- [ ] Merge a `main` y avisar.

---

### 🟢 Andrea: encuesta, pruebas P4–P5 y gráficos

#### Encuesta (19:00–19:30)

- [ ] Google Form con campo "Código de participante (P1–P5)" y 5 preguntas en escala lineal 1–5 (1 = Muy en desacuerdo, 5 = Muy de acuerdo):
  1. Me resultó fácil encontrar lo que buscaba en Moodle.
  2. Pude completar las tareas rápidamente.
  3. Los menús, íconos y mensajes de Moodle son claros.
  4. Me sentí seguro/a de que mis acciones se realizaron correctamente (ej. que la tarea se envió).
  5. En general, estoy satisfecho/a con Moodle.
- [ ] Pregunta abierta opcional: "¿Qué fue lo más difícil?"
- [ ] Compartir el link en el grupo.

#### Pruebas P4–P5 (19:30–21:00)

- [ ] Seguir **el mismo protocolo** de Dome.
- [ ] Registrar en el mismo Google Sheet.
- [ ] Confirmar que los 5 participantes llenaron el Form.

#### Rama `feat/graficos` (21:00–22:30)

- [ ] `components/Graficos.tsx` (empieza con `"use client";` porque Recharts corre en el navegador).
- [ ] 4 gráficos en grilla 2×2 (1 columna en móvil), cada uno dentro de `<ResponsiveContainer width="100%" height={300}>`:
  | Gráfico | Tipo | Datos |
  |---|---|---|
  | Eficacia por tarea | Barras | `porTarea[].eficacia` (eje 0–100) |
  | Tiempo promedio por tarea | Barras | `porTarea[].tiempoPromedio` |
  | Errores por tarea | Barras | `porTarea[].erroresPromedio` |
  | Satisfacción por pregunta | Barras horizontales o radar | `porPregunta[].promedio` (eje 0–5) |
- [ ] Usar el nombre corto de la tarea en el eje X, `Tooltip` con unidades y un título por gráfico.
- [ ] Colorear las barras según el semáforo de `lib/umbrales.ts` (con `<Cell>`).
- [ ] Merge a `main` y avisar.

---

### 🟠 Alisson: datos reales, tabla, hallazgos y presentación

#### Google Sheet de captura (19:00–19:30)

- [ ] Crear el Sheet compartido con columnas:
  `participante | tarea | completada (SI/NO) | tiempoSeg | errores | observacion`
- [ ] Prellenar las 25 filas (P1–P5 × T1–T5) para que Dome y Andrea solo completen valores.
- [ ] Compartir el link en el grupo.

#### Rama `datos/resultados` (19:30–21:00)

- [ ] Ir pasando los datos del Sheet y del Form a `data/resultados.json` siguiendo el formato de la sección 7.2.
- [ ] Verificar: 25 registros, 5 participantes, 5 respuestas de satisfacción cada uno, `completada` como `true/false`, tiempos en segundos.
- [ ] Calcular a mano en el Sheet la eficacia y la satisfacción global para comprobar que el dashboard da lo mismo.
- [ ] Merge a `main` (~21:00) y avisar.

#### Rama `feat/hallazgos` (21:00–22:30)

- [ ] `components/TablaDetalle.tsx`: tabla con las 25 ejecuciones (participante, tarea, ✔/✘, tiempo, errores, observación). Resaltar en rojo las no completadas.
- [ ] `data/hallazgos.json`: mínimo **5 hallazgos** (idealmente uno por tarea) a partir de las observaciones y los peores indicadores:
  ```json
  {
    "tarea": "T4",
    "problema": "El botón para enviar la tarea no es evidente",
    "evidencia": "3 de 5 participantes cometieron errores; tiempo promedio 110 s",
    "mejora": "Destacar el botón 'Agregar entrega' y mostrar confirmación visible al enviar",
    "prioridad": "Alta"
  }
  ```
- [ ] `components/Hallazgos.tsx`: tarjetas o tabla de hallazgos ordenadas por prioridad + un párrafo de **conclusión** que responda la pregunta guía con los números.
- [ ] Merge a `main` y avisar.

#### Presentación (22:00–23:00)

- [ ] 6–8 diapositivas:
  1. Título, integrantes
  2. Objetivo y norma ISO/IEC 25022 (qué mide la calidad en uso)
  3. Metodología: participantes, tareas, protocolo, encuesta
  4. Indicadores globales (captura de las tarjetas KPI)
  5. Resultados por tarea (capturas de los gráficos)
  6. Problemas de usabilidad encontrados
  7. Mejoras propuestas
  8. Conclusión: respuesta a la pregunta guía
- [ ] Tener el dashboard abierto en vivo (`npm start`) para la demo.

---

## 9. Checklist final (22:30–23:00)

- [ ] Todas las ramas mergeadas a `main`.
- [ ] `npm run build` pasa en `main`.
- [ ] `npm run build && npm start` levanta el dashboard en http://localhost:3000.
- [ ] 25 registros reales y 5 encuestas cargadas (sin datos de prueba).
- [ ] Las 4 métricas coinciden con el cálculo manual de Alisson.
- [ ] Los 4 gráficos muestran las 5 tareas.
- [ ] Al menos 5 hallazgos con mejora propuesta.
- [ ] Conclusión responde la pregunta guía.
- [ ] README con instrucciones para correr el proyecto.
- [ ] Presentación lista y ensayada.

---

## 10. Comunicación

- Avisar en el grupo cada vez que se **mergea** algo a `main`.
- Si alguien se bloquea más de 15 min, avisar de inmediato.
- Nadie edita archivos de otra persona sin avisarle.
