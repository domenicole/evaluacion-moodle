import type { Registro } from "@/lib/tipos";
import Pendiente from "./Pendiente";

// Alisson: tabla con las 25 ejecuciones, resaltando las no completadas
export default function TablaDetalle({ registros }: { registros: Registro[] }) {
  void registros;
  return <Pendiente titulo="Detalle de ejecuciones" responsable="Alisson" />;
}
