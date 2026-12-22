const FECHA_PRUEBA = "21 de diciembre de 2026";

export default function Encabezado({ participantes, ejecuciones }: { participantes: number; ejecuciones: number }) {
  const datos = [
    { etiqueta: "Participantes", valor: participantes },
    { etiqueta: "Tareas", valor: 5 },
    { etiqueta: "Ejecuciones", valor: ejecuciones },
    { etiqueta: "Fecha de la prueba", valor: FECHA_PRUEBA },
  ];

  return (
    <header className="grid gap-6 pt-2 sm:pt-6 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
      <div className="flex flex-col gap-3">
        <p className="text-xs font-medium tracking-wide text-verde-oscuro uppercase">ISO/IEC 25022 · Calidad en uso</p>
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Evaluación de la calidad en uso de Moodle
        </h1>
        <p className="max-w-2xl text-ink-2">
          Cinco estudiantes realizaron actividades académicas habituales en Moodle mientras medíamos su eficacia,
          eficiencia, errores y satisfacción con métricas de la norma ISO/IEC 25022.
        </p>
      </div>

      <dl className="flex flex-wrap gap-x-8 gap-y-3 rounded-tl-[32px] rounded-br-[32px] bg-crema px-6 py-5">
        {datos.map((d) => (
          <div key={d.etiqueta}>
            <dt className="text-xs text-muted">{d.etiqueta}</dt>
            <dd className="font-medium whitespace-nowrap">{d.valor}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
