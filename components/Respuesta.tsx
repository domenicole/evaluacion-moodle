import KpiCards from "@/components/KpiCards";
import { num } from "@/lib/formato";
import type { MetricaTarea, MetricasGlobales, Registro } from "@/lib/tipos";
import { nivelEficacia, nivelErrores, nivelSatisfaccion, nivelTiempo, type Nivel } from "@/lib/umbrales";

type Veredicto = "Buena" | "Aceptable" | "Deficiente";

const DESCRIPCION_SATISFACCION: Record<Nivel, string> = {
  bueno: "alta",
  aceptable: "intermedia",
  problema: "baja",
};

// Une una lista en español: "a, b y c"
const enumerar = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} y ${xs.at(-1)}` : (xs[0] ?? ""));

export default function Respuesta({
  globales,
  porTarea,
  registros,
  participantes,
}: {
  globales: MetricasGlobales;
  porTarea: MetricaTarea[];
  registros: Registro[];
  participantes: number;
}) {
  const nivelesGlobales = [
    nivelEficacia(Number(globales.eficacia.toFixed(0))),
    nivelTiempo(Number(globales.tiempoPromedio.toFixed(0))),
    nivelErrores(Number(globales.frecuenciaErrores.toFixed(1))),
    nivelSatisfaccion(Number(globales.satisfaccion.toFixed(1))),
  ];

  // Tareas donde los errores por ejecución superan la meta
  const criticas = porTarea.filter((t) => nivelErrores(t.erroresPromedio) !== "bueno");
  const conError = (tarea: string) =>
    new Set(registros.filter((r) => r.tarea === tarea && r.errores > 0).map((r) => r.participante)).size;
  const minConError = Math.min(...criticas.map((t) => conError(t.tarea)));

  const ejecucionesConError = registros.filter((r) => r.errores > 0).length;

  const veredicto: Veredicto = nivelesGlobales.includes("problema")
    ? "Deficiente"
    : nivelesGlobales.every((n) => n === "bueno") && criticas.length === 0
      ? "Buena"
      : "Aceptable";

  const cumpleBase = nivelesGlobales[0] === "bueno" && nivelesGlobales[1] === "bueno";
  const satisfaccion = nivelSatisfaccion(Number(globales.satisfaccion.toFixed(1)));

  return (
    <section className="grid gap-4 xl:grid-cols-[3fr_2fr]">
      <div className="flex flex-col gap-6 rounded-tl-[40px] rounded-br-[40px] bg-crema p-6 sm:p-8">
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-medium tracking-wide text-verde-oscuro uppercase">Pregunta guía</p>
          <h2 className="font-medium text-balance">
            ¿Qué tan buena es la calidad en uso de Moodle para un estudiante al realizar actividades académicas
            habituales?
          </h2>
        </div>

        <div className="flex flex-col items-start gap-3">
          <p className="rounded-tr-[24px] rounded-bl-[24px] bg-amarillo px-4 py-0.5 text-4xl font-semibold tracking-tight">
            {veredicto}
          </p>
          <p className="text-ink-2">
            Moodle permite hacer todo lo que el estudiante necesita, pero no siempre le deja claro cómo hacerlo ni si
            ya lo hizo.
          </p>
        </div>

        <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-ink-2">
          <li className="flex gap-2.5">
            <span className="mt-1.5 size-2 shrink-0 rounded-full bg-verde" aria-hidden />
            <span>
              <span className="font-medium text-ink">Funciona:</span> {num(globales.eficacia)} % de tareas
              completadas en {num(globales.tiempoPromedio)} s promedio (meta ≤ 60 s).
              {cumpleBase && " Cumple en eficacia y eficiencia."}
            </span>
          </li>
          {criticas.length > 0 && (
            <li className="flex gap-2.5">
              <span className="mt-1.5 size-2 shrink-0 rounded-full bg-rosa" aria-hidden />
              <span>
                <span className="font-medium text-ink">Falla:</span> {ejecucionesConError} de {registros.length}{" "}
                ejecuciones ({num((ejecucionesConError / registros.length) * 100)} %) con errores, sobre todo en{" "}
                {enumerar(criticas.map((t) => t.nombre.toLowerCase()))} ({minConError} de {participantes}{" "}
                participantes se equivocaron en cada una).
              </span>
            </li>
          )}
          <li className="flex gap-2.5">
            <span className="mt-1.5 size-2 shrink-0 rounded-full bg-amarillo" aria-hidden />
            <span>
              <span className="font-medium text-ink">Satisfacción:</span> {num(globales.satisfaccion, 1)} / 5,
              valoración {DESCRIPCION_SATISFACCION[satisfaccion]}.
            </span>
          </li>
        </ul>

        <p className="mt-auto text-xs leading-relaxed text-muted">
          Criterio: «Buena» si los cuatro indicadores y todas las tareas alcanzan su meta; «Deficiente» si algún
          indicador global está en nivel de problema; «Aceptable» en los demás casos.
        </p>
      </div>

      <KpiCards globales={globales} />
    </section>
  );
}
