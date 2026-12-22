const FECHA_PRUEBA = "21 de diciembre de 2026";

export default function Encabezado({ participantes, ejecuciones }: { participantes: number; ejecuciones: number }) {
  const datos = [
    { valor: participantes, etiqueta: "participantes" },
    { valor: 5, etiqueta: "tareas" },
    { valor: ejecuciones, etiqueta: "ejecuciones" },
  ];

  return (
    <header className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">ISO/IEC 25022 · Calidad en uso</p>
        <h1 className="text-3xl font-bold sm:text-4xl">Evaluación de la calidad en uso de Moodle</h1>
        <p className="max-w-3xl text-slate-600">
          Aplicamos métricas de la norma ISO/IEC 25022 a estudiantes que realizaron actividades académicas
          habituales en Moodle, para medir su eficacia, eficiencia, errores y satisfacción.
        </p>
      </div>

      <blockquote className="rounded-xl border-l-4 border-orange-500 bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold text-slate-500">Pregunta guía</p>
        <p className="text-lg">
          ¿Qué tan buena es la calidad en uso de Moodle para un estudiante al realizar actividades académicas
          habituales?
        </p>
      </blockquote>

      <div className="flex flex-wrap gap-3 text-sm">
        {datos.map((d) => (
          <span key={d.etiqueta} className="rounded-full border border-slate-200 bg-white px-3 py-1">
            <strong>{d.valor}</strong> {d.etiqueta}
          </span>
        ))}
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1">Prueba: {FECHA_PRUEBA}</span>
      </div>
    </header>
  );
}
