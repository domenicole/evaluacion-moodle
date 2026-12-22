import { TAREAS } from "@/lib/tipos";

const INDICADORES = [
  { nombre: "Eficacia", formula: "Tareas completadas ÷ intentos × 100", unidad: "%" },
  { nombre: "Eficiencia", formula: "Tiempo total de tareas completadas ÷ nº completadas", unidad: "segundos" },
  { nombre: "Frecuencia de errores", formula: "Errores totales ÷ nº de ejecuciones", unidad: "errores/tarea" },
  { nombre: "Satisfacción", formula: "Promedio de la encuesta (escala 1 a 5)", unidad: "/ 5" },
];

export default function Metodologia() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="mb-3 font-semibold">Tareas evaluadas</h3>
        <ol className="flex flex-col gap-2 text-sm">
          {TAREAS.map((t) => (
            <li key={t.id} className="flex gap-3">
              <span className="w-8 shrink-0 font-mono font-semibold text-orange-600">{t.id}</span>
              {t.nombre}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-slate-500">
          Por cada ejecución se registró si la tarea se completó, el tiempo empleado y el número de errores. Al final,
          cada participante respondió una encuesta de satisfacción.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="mb-3 font-semibold">Indicadores de calidad en uso</h3>
        <dl className="flex flex-col gap-3 text-sm">
          {INDICADORES.map((i) => (
            <div key={i.nombre}>
              <dt className="font-semibold">
                {i.nombre} <span className="font-normal text-slate-500">({i.unidad})</span>
              </dt>
              <dd className="text-slate-600">{i.formula}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
