import { TAREAS } from "@/lib/tipos";

const INDICADORES = [
  { nombre: "Eficacia", formula: "Tareas completadas ÷ intentos × 100", unidad: "%" },
  { nombre: "Eficiencia", formula: "Tiempo total de tareas completadas ÷ nº completadas", unidad: "segundos" },
  { nombre: "Frecuencia de errores", formula: "Errores totales ÷ nº de ejecuciones", unidad: "errores/tarea" },
  { nombre: "Satisfacción", formula: "Promedio de la encuesta (escala 1 a 5)", unidad: "/ 5" },
];

export default function Metodologia() {
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        <h3 className="font-medium">Tareas evaluadas</h3>
        <ol className="flex flex-col text-sm">
          {TAREAS.map((t) => (
            <li key={t.id} className="flex gap-4 border-t border-rule py-2">
              <span className="w-6 shrink-0 font-mono text-verde-oscuro">{t.id}</span>
              {t.nombre}
            </li>
          ))}
        </ol>
        <p className="text-sm leading-relaxed text-ink-2">
          Por cada ejecución se registró si la tarea se completó, el tiempo empleado y el número de errores. Al final,
          cada participante respondió una encuesta de satisfacción.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-medium">Indicadores de calidad en uso</h3>
        <dl className="flex flex-col text-sm">
          {INDICADORES.map((i) => (
            <div key={i.nombre} className="border-t border-rule py-2">
              <dt className="font-medium">
                {i.nombre} <span className="text-muted">({i.unidad})</span>
              </dt>
              <dd className="text-ink-2">{i.formula}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
