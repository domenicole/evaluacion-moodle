import resultadosJson from "@/data/resultados.json";
import { metricasGlobales } from "@/lib/metricas";
import type { Hallazgo, Resultados } from "@/lib/tipos";

const ORDEN_PRIORIDAD: Record<Hallazgo["prioridad"], number> = { Alta: 0, Media: 1, Baja: 2 };

const CLASES_PRIORIDAD: Record<Hallazgo["prioridad"], string> = {
  Alta: "bg-red-100 text-red-700",
  Media: "bg-yellow-100 text-yellow-700",
  Baja: "bg-green-100 text-green-700",
};

export default function Hallazgos({ hallazgos }: { hallazgos: Hallazgo[] }) {
  const ordenados = [...hallazgos].sort((a, b) => ORDEN_PRIORIDAD[a.prioridad] - ORDEN_PRIORIDAD[b.prioridad]);
  const globales = metricasGlobales(resultadosJson as Resultados);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        {ordenados.map((h, i) => (
          <article
            key={`${h.tarea}-${i}`}
            className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="font-mono text-sm font-semibold text-orange-600">{h.tarea}</span>
              <span className={"rounded-full px-2.5 py-0.5 text-xs font-semibold " + CLASES_PRIORIDAD[h.prioridad]}>
                Prioridad {h.prioridad}
              </span>
            </header>
            <h3 className="font-semibold text-slate-900">{h.problema}</h3>
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-slate-700">Evidencia: </span>
              {h.evidencia}
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-slate-700">Mejora: </span>
              {h.mejora}
            </p>
          </article>
        ))}
      </div>

      <div className="rounded-xl border-l-4 border-orange-500 bg-white p-5 shadow-sm">
        <h3 className="mb-2 font-semibold">Conclusión</h3>
        <p className="text-slate-700">
          La calidad en uso de Moodle para las actividades académicas habituales es <strong>aceptable</strong>: la
          eficacia es alta ({globales.eficacia.toFixed(0)} % de las tareas completadas) y el tiempo promedio por tarea
          ronda los {Math.round(globales.tiempoPromedio)} s, pero la satisfacción es intermedia (
          {globales.satisfaccion.toFixed(2).replace(".", ",")} / 5) y se registran{" "}
          {globales.frecuenciaErrores.toFixed(1).replace(".", ",")} errores por tarea. Las mayores dificultades se
          concentran en <strong>entregar una tarea (T4)</strong>, <strong>consultar una calificación (T5)</strong> y{" "}
          <strong>participar en un foro (T3)</strong>. Mejorar la visibilidad de estas acciones y su confirmación
          elevaría la eficacia y la confianza del estudiante.
        </p>
      </div>
    </div>
  );
}
