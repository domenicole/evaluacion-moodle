import Encabezado from "@/components/Encabezado";
import Graficos from "@/components/Graficos";
import Hallazgos from "@/components/Hallazgos";
import KpiCards from "@/components/KpiCards";
import Metodologia from "@/components/Metodologia";
import TablaDetalle from "@/components/TablaDetalle";
import hallazgosJson from "@/data/hallazgos.json";
import resultadosJson from "@/data/resultados.json";
import { metricasGlobales, metricasPorTarea, satisfaccionPorPregunta } from "@/lib/metricas";
import type { Hallazgo, Resultados } from "@/lib/tipos";

const resultados = resultadosJson as Resultados;
const hallazgos = hallazgosJson as Hallazgo[];

const globales = metricasGlobales(resultados);
const porTarea = metricasPorTarea(resultados);
const porPregunta = satisfaccionPorPregunta(resultados);

const EQUIPO = ["Dome", "Andrea", "Alisson", "Saray"];

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold">{titulo}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-10">
        <Encabezado participantes={resultados.participantes.length} ejecuciones={resultados.registros.length} />

        <Seccion titulo="Indicadores globales">
          <KpiCards globales={globales} />
        </Seccion>

        <Seccion titulo="Resultados por tarea">
          <Graficos porTarea={porTarea} porPregunta={porPregunta} />
        </Seccion>

        <Seccion titulo="Detalle de ejecuciones">
          <TablaDetalle registros={resultados.registros} />
        </Seccion>

        <Seccion titulo="Hallazgos y mejoras">
          <Hallazgos hallazgos={hallazgos} />
        </Seccion>

        <Seccion titulo="Metodología">
          <Metodologia />
        </Seccion>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        Equipo: {EQUIPO.join(" · ")}
      </footer>
    </>
  );
}
