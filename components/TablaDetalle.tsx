import { TAREAS, type Registro } from "@/lib/tipos";

const NOMBRE_TAREA = TAREAS.reduce<Record<string, string>>((acc, t) => {
  acc[t.id] = t.nombre;
  return acc;
}, {});

export default function TablaDetalle({ registros }: { registros: Registro[] }) {
  const completadas = registros.filter((r) => r.completada).length;
  const noCompletadas = registros.length - completadas;

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4 text-sm text-slate-600">
        <strong className="text-slate-900">{registros.length}</strong> ejecuciones ·{" "}
        <span className="text-green-700">{completadas} completadas</span> ·{" "}
        <span className="text-red-700">{noCompletadas} no completadas</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3 font-semibold">Participante</th>
              <th className="px-5 py-3 font-semibold">Tarea</th>
              <th className="px-5 py-3 font-semibold">Estado</th>
              <th className="px-5 py-3 text-right font-semibold">Tiempo</th>
              <th className="px-5 py-3 text-right font-semibold">Errores</th>
              <th className="px-5 py-3 font-semibold">Observación</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {registros.map((r) => (
              <tr
                key={`${r.participante}-${r.tarea}`}
                className={r.completada ? "hover:bg-slate-50" : "bg-red-50 text-red-700"}
              >
                <td className="px-5 py-3 font-semibold">{r.participante}</td>
                <td className="px-5 py-3">
                  <span className="font-mono font-semibold text-orange-600">{r.tarea}</span>{" "}
                  <span className={r.completada ? "text-slate-600" : ""}>{NOMBRE_TAREA[r.tarea]}</span>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold " +
                      (r.completada ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")
                    }
                  >
                    {r.completada ? "✔ Completada" : "✘ No completada"}
                  </span>
                </td>
                <td className="px-5 py-3 text-right tabular-nums">{r.tiempoSeg} s</td>
                <td className="px-5 py-3 text-right tabular-nums">{r.errores}</td>
                <td className="px-5 py-3">
                  {r.observacion ? r.observacion : <span className="text-slate-400">—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
