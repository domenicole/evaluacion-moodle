import type { Hallazgo } from "@/lib/tipos";
import Pendiente from "./Pendiente";

// Alisson: hallazgos ordenados por prioridad + conclusión que responde la pregunta guía
export default function Hallazgos({ hallazgos }: { hallazgos: Hallazgo[] }) {
  void hallazgos;
  return <Pendiente titulo="Hallazgos y mejoras" responsable="Alisson" />;
}
