import Graficos from "@/components/Graficos";
import Hallazgos from "@/components/Hallazgos";
import KpiCards from "@/components/KpiCards";
import TablaDetalle from "@/components/TablaDetalle";
import hallazgosJson from "@/data/hallazgos.json";
import resultadosJson from "@/data/resultados.json";
import type { Hallazgo, MetricaTarea, MetricasGlobales, Resultados, SatisfaccionPregunta } from "@/lib/tipos";

const resultados = resultadosJson as Resultados;
const hallazgos = hallazgosJson as Hallazgo[];

// Valores temporales hasta conectar lib/metricas.ts
const globales: MetricasGlobales = { eficacia: 0, tiempoPromedio: 0, frecuenciaErrores: 0, satisfaccion: 0 };
const porTarea: MetricaTarea[] = [];
const porPregunta: SatisfaccionPregunta[] = [];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10">
      <header>
        <h1 className="text-3xl font-bold">Calidad en uso de Moodle</h1>
        <p className="text-slate-600">Evaluación con métricas ISO/IEC 25022</p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Indicadores globales</h2>
        <KpiCards globales={globales} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Resultados por tarea</h2>
        <Graficos porTarea={porTarea} porPregunta={porPregunta} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Detalle de ejecuciones</h2>
        <TablaDetalle registros={resultados.registros} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Hallazgos y mejoras</h2>
        <Hallazgos hallazgos={hallazgos} />
      </section>
    </main>
  );
}
