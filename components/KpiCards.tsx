import Estado from "@/components/Estado";
import { num } from "@/lib/formato";
import type { MetricasGlobales } from "@/lib/tipos";
import { FONDO_NIVEL, nivelEficacia, nivelErrores, nivelSatisfaccion, nivelTiempo, type Nivel } from "@/lib/umbrales";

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
      valor: num(eficacia),
      unidad: "%",
      descripcion: "de las tareas se completaron",
      meta: "Meta ≥ 80 %",
      nivel: nivelEficacia(eficacia),
    },
    {
      titulo: "Eficiencia",
      valor: num(tiempo),
      unidad: "s",
      descripcion: "en promedio por tarea completada",
      meta: "Meta ≤ 60 s",
      nivel: nivelTiempo(tiempo),
    },
    {
      titulo: "Frecuencia de errores",
      valor: num(errores, 1),
      unidad: "por tarea",
      descripcion: "errores promedio en cada ejecución",
      meta: "Meta ≤ 0,5",
      nivel: nivelErrores(errores),
    },
    {
      titulo: "Satisfacción",
      valor: num(satisfaccion, 1),
      unidad: "/ 5",
      descripcion: "promedio de la encuesta",
      meta: "Meta ≥ 4,0",
      nivel: nivelSatisfaccion(satisfaccion),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4 xl:grid-cols-2">
      {kpis.map((k) => (
        <article
          key={k.titulo}
          className={"flex flex-col gap-1.5 rounded-tr-[28px] rounded-bl-[28px] p-4 " + FONDO_NIVEL[k.nivel]}
        >
          <h3 className="text-sm font-medium">{k.titulo}</h3>
          <p className="flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-4xl font-semibold tracking-tight xl:text-5xl">{k.valor}</span>
            <span className="text-sm">{k.unidad}</span>
          </p>
          <p className="text-xs text-ink-2">{k.descripcion}</p>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-2">
            <Estado nivel={k.nivel} />
            <span className="text-xs text-ink-2">{k.meta}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
