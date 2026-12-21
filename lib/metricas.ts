import {
  PREGUNTAS,
  TAREAS,
  type MetricaTarea,
  type MetricasGlobales,
  type Resultados,
  type SatisfaccionPregunta,
} from "./tipos";

const promedio = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

// Eficacia: % de ejecuciones completadas. Eficiencia: tiempo promedio de las completadas.
// Errores: errores por ejecución. Por tarea (T1-T5).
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

export function satisfaccionPorPregunta(r: Resultados): SatisfaccionPregunta[] {
  return PREGUNTAS.map((pregunta, i) => ({
    pregunta,
    promedio: promedio(r.participantes.map((p) => p.satisfaccion[i])),
  }));
}
