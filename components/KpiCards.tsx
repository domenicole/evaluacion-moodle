import type { MetricasGlobales } from "@/lib/tipos";
import {
  CLASES_NIVEL,
  ETIQUETA_NIVEL,
  nivelEficacia,
  nivelErrores,
  nivelSatisfaccion,
  nivelTiempo,
  type Nivel,
} from "@/lib/umbrales";

interface Kpi {
  titulo: string;
  valor: string;
  unidad: string;
  descripcion: string;
  meta: string;
  nivel: Nivel;
}

// El semáforo se evalúa sobre el valor redondeado que se muestra, para que el color
// coincida con el número de la tarjeta (los umbrales están definidos a esa misma precisión).
const redondear = (v: number, decimales: number) => Number(v.toFixed(decimales));

export default function KpiCards({ globales }: { globales: MetricasGlobales }) {
  const eficacia = redondear(globales.eficacia, 0);
  const tiempo = redondear(globales.tiempoPromedio, 0);
  const errores = redondear(globales.frecuenciaErrores, 1);
  const satisfaccion = redondear(globales.satisfaccion, 1);

  const kpis: Kpi[] = [
    {
      titulo: "Eficacia",
      valor: `${eficacia}`,
      unidad: "%",
      descripcion: "% de tareas completadas",
      meta: "Bueno: ≥ 80 %",
      nivel: nivelEficacia(eficacia),
    },
    {
      titulo: "Eficiencia",
      valor: `${tiempo}`,
      unidad: "s",
      descripcion: "Tiempo promedio por tarea completada",
      meta: "Bueno: ≤ 60 s",
      nivel: nivelTiempo(tiempo),
    },
    {
      titulo: "Frecuencia de errores",
      valor: errores.toFixed(1),
      unidad: "errores/tarea",
      descripcion: "Errores promedio por ejecución",
      meta: "Bueno: ≤ 0.5",
      nivel: nivelErrores(errores),
    },
    {
      titulo: "Satisfacción",
      valor: satisfaccion.toFixed(1),
      unidad: "/ 5",
      descripcion: "Promedio de la encuesta (escala 1 a 5)",
      meta: "Bueno: ≥ 4.0",
      nivel: nivelSatisfaccion(satisfaccion),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {kpis.map((k) => (
        <article
          key={k.titulo}
          className={"flex flex-col gap-2 rounded-xl border p-4 shadow-sm sm:p-5 " + CLASES_NIVEL[k.nivel]}
        >
          <header className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-700">{k.titulo}</h3>
            <span className="rounded-full border border-current px-2 py-0.5 text-xs font-semibold">
              {ETIQUETA_NIVEL[k.nivel]}
            </span>
          </header>
          <p className="flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-3xl font-bold tabular-nums">{k.valor}</span>
            <span className="text-sm font-semibold">{k.unidad}</span>
          </p>
          <p className="text-sm text-slate-600">{k.descripcion}</p>
          <p className="mt-auto text-xs text-slate-500">{k.meta}</p>
        </article>
      ))}
    </div>
  );
}
