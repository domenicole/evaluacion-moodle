"use client";

import type { MetricaTarea, SatisfaccionPregunta } from "@/lib/tipos";
import Pendiente from "./Pendiente";

// Andrea: gráficos con Recharts (eficacia, tiempo y errores por tarea; satisfacción por pregunta)
export default function Graficos({
  porTarea,
  porPregunta,
}: {
  porTarea: MetricaTarea[];
  porPregunta: SatisfaccionPregunta[];
}) {
  void porTarea;
  void porPregunta;
  return <Pendiente titulo="Gráficos" responsable="Andrea" />;
}
