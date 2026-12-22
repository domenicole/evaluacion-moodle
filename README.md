# Evaluación de la Calidad en Uso de Moodle (ISO/IEC 25022)

Dashboard web que presenta las métricas de calidad en uso de Moodle obtenidas con 5 estudiantes que hicieron 5 tareas académicas habituales.

**Pregunta guía:** ¿Qué tan buena es la calidad en uso de Moodle para un estudiante al realizar actividades académicas habituales?

**Equipo:** Dome · Andrea · Alisson · Saray

**Plan de trabajo:** [docs/PLAN.md](docs/PLAN.md)

## Cómo correrlo

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev                    # desarrollo → http://localhost:3000
npm run build && npm start     # versión de producción para la demo
```

Con `npm run dev` los cambios en `data/*.json` se ven al instante. Con `npm start` hay que volver a correr `npm run build`.

## Tareas evaluadas

| Código | Tarea |
|---|---|
| T1 | Ingresar al curso |
| T2 | Descargar un recurso |
| T3 | Participar en un foro |
| T4 | Entregar una tarea |
| T5 | Consultar una calificación |

## Indicadores

| Indicador | Fórmula | Unidad |
|---|---|---|
| Eficacia | completadas ÷ intentos × 100 | % |
| Eficiencia | tiempo total de las completadas ÷ nº completadas | s |
| Frecuencia de errores | errores ÷ ejecuciones | errores/tarea |
| Satisfacción | promedio de la encuesta 1–5 | / 5 |

Umbrales del semáforo (`lib/umbrales.ts`):

| Indicador | Bueno | Aceptable | Problema |
|---|---|---|---|
| Eficacia | ≥ 80 % | 60–79 % | < 60 % |
| Tiempo por tarea | ≤ 60 s | 61–120 s | > 120 s |
| Errores por tarea | ≤ 0.5 | 0.6–1.5 | > 1.5 |
| Satisfacción | ≥ 4.0 | 3.0–3.9 | < 3.0 |

## Estructura

```
app/page.tsx              Dashboard (arma todas las secciones)
components/
  Encabezado.tsx          Objetivo, pregunta guía y resumen de la prueba
  KpiCards.tsx            Tarjetas de indicadores globales
  Graficos.tsx            Gráficos por tarea y por pregunta (Recharts)
  TablaDetalle.tsx        Tabla con todas las ejecuciones
  Hallazgos.tsx           Problemas de usabilidad, mejoras y conclusión
  Metodologia.tsx         Tareas evaluadas y fórmulas
lib/
  tipos.ts                Tipos, tareas y preguntas de la encuesta
  metricas.ts             Cálculo de los indicadores
  umbrales.ts             Niveles y colores del semáforo
data/
  resultados.json         Participantes, encuestas y registros de cada tarea
  hallazgos.json          Hallazgos y mejoras propuestas
```

## Formato de los datos

`data/resultados.json`:

```json
{
  "participantes": [
    { "id": "P1", "perfil": "Estudiante 5to semestre", "satisfaccion": [4, 3, 4, 5, 4], "comentario": "" }
  ],
  "registros": [
    { "participante": "P1", "tarea": "T1", "completada": true, "tiempoSeg": 18, "errores": 0, "observacion": "" }
  ]
}
```

- `satisfaccion`: 5 respuestas de 1 a 5, en el orden de `PREGUNTAS` en `lib/tipos.ts`.
- `tiempoSeg`: segundos. Si la tarea no se completó, `completada: false` (no cuenta para el tiempo promedio).

`data/hallazgos.json`:

```json
[
  { "tarea": "T4", "problema": "...", "evidencia": "...", "mejora": "...", "prioridad": "Alta" }
]
```

## Trabajo en equipo

1. `git checkout main && git pull origin main`
2. `git checkout -b feat/<tu-rama>`
3. Commits pequeños → `git push -u origin feat/<tu-rama>`
4. Antes de mergear: `git merge main` y `npm run build`
5. Abrir PR a `main`, mergearlo y avisar en el grupo
