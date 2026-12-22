import Encabezado from "@/components/Encabezado";
import Graficos from "@/components/Graficos";
import Hallazgos from "@/components/Hallazgos";
import Metodologia from "@/components/Metodologia";
import Respuesta from "@/components/Respuesta";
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

function Seccion({
  numero,
  titulo,
  descripcion,
  children,
}: {
  numero: string;
  titulo: string;
  descripcion?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-1 border-t border-rule pt-4 sm:flex-row sm:items-baseline sm:gap-6">
        <h2 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight">
          <span className="rounded-tr-lg rounded-bl-lg bg-rosa px-1.5 py-0.5 font-mono text-xs font-medium">
            {numero}
          </span>
          {titulo}
        </h2>
        {descripcion && <p className="text-sm text-ink-2 sm:ml-auto sm:max-w-md sm:text-right">{descripcion}</p>}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 flex-col gap-14 py-8 lg:gap-16">
        <Encabezado participantes={resultados.participantes.length} ejecuciones={resultados.registros.length} />

        <Respuesta
          globales={globales}
          porTarea={porTarea}
          registros={resultados.registros}
          participantes={resultados.participantes.length}
        />

        <Seccion numero="01" titulo="Resultados por tarea" descripcion="Cada barra se colorea según la meta de su indicador.">
          <Graficos porTarea={porTarea} porPregunta={porPregunta} />
        </Seccion>

        <Seccion
          numero="02"
          titulo="Hallazgos y mejoras"
          descripcion="Problemas observados durante la prueba, ordenados por prioridad."
        >
          <Hallazgos hallazgos={hallazgos} />
        </Seccion>

        <Seccion numero="03" titulo="Detalle de ejecuciones" descripcion="Registro de cada tarea por participante.">
          <TablaDetalle registros={resultados.registros} />
        </Seccion>

        <Seccion numero="04" titulo="Metodología">
          <Metodologia />
        </Seccion>
      </main>

      <footer className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 pb-10">
        <p className="border-t border-rule pt-6 text-sm text-ink-2">Equipo: {EQUIPO.join(" · ")}</p>
      </footer>
    </>
  );
}
