import { TAREAS, type Hallazgo } from "@/lib/tipos";

const ORDEN_PRIORIDAD: Record<Hallazgo["prioridad"], number> = { Alta: 0, Media: 1, Baja: 2 };

const FONDO_PRIORIDAD: Record<Hallazgo["prioridad"], string> = {
  Alta: "bg-rosa",
  Media: "bg-amarillo",
  Baja: "bg-verde-claro",
};

const NOMBRE_TAREA = Object.fromEntries(TAREAS.map((t) => [t.id, t.nombre]));

export default function Hallazgos({ hallazgos }: { hallazgos: Hallazgo[] }) {
  const ordenados = [...hallazgos].sort((a, b) => ORDEN_PRIORIDAD[a.prioridad] - ORDEN_PRIORIDAD[b.prioridad]);

  return (
    <ol className="grid gap-x-12 lg:grid-cols-2">
      {ordenados.map((h, i) => (
        <li
          key={`${h.tarea}-${i}`}
          className="flex flex-col gap-3 border-t border-rule py-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <span className="text-xs text-ink-2">
              <span className="font-mono">{h.tarea}</span> · {NOMBRE_TAREA[h.tarea]}
            </span>
            <span
              className={"rounded-tr-lg rounded-bl-lg px-2 py-0.5 text-xs font-medium " + FONDO_PRIORIDAD[h.prioridad]}
            >
              Prioridad {h.prioridad.toLowerCase()}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-medium text-balance">{h.problema}</h3>
            <dl className="grid gap-x-6 gap-y-2 text-sm leading-relaxed sm:grid-cols-2">
              <div>
                <dt className="mb-0.5 text-xs font-medium text-verde-oscuro">Evidencia</dt>
                <dd className="text-ink-2">{h.evidencia}</dd>
              </div>
              <div>
                <dt className="mb-0.5 text-xs font-medium text-verde-oscuro">Mejora propuesta</dt>
                <dd className="text-ink-2">{h.mejora}</dd>
              </div>
            </dl>
          </div>
        </li>
      ))}
    </ol>
  );
}
