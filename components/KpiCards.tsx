import type { MetricasGlobales } from "@/lib/tipos";
import Pendiente from "./Pendiente";

// Dome: 4 tarjetas (eficacia, eficiencia, frecuencia de errores, satisfacción) con semáforo de lib/umbrales.ts
export default function KpiCards({ globales }: { globales: MetricasGlobales }) {
  void globales;
  return <Pendiente titulo="Indicadores globales" responsable="Dome" />;
}
