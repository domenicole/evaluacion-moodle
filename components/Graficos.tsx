"use client";

import type { ReactNode } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { MetricaTarea, SatisfaccionPregunta } from "@/lib/tipos";
import { COLOR_NIVEL, nivelEficacia, nivelErrores, nivelSatisfaccion, nivelTiempo, type Nivel } from "@/lib/umbrales";

function Tarjeta({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-slate-700">{titulo}</h3>
      <ResponsiveContainer width="100%" height={300}>
        {children as React.ReactElement}
      </ResponsiveContainer>
    </div>
  );
}

function GraficoTarea({
  titulo,
  datos,
  clave,
  unidad,
  nivel,
  dominio,
}: {
  titulo: string;
  datos: { tarea: string; nombre: string; valor: number }[];
  clave: string;
  unidad: string;
  nivel: (v: number) => Nivel;
  dominio?: [number, number];
}) {
  return (
    <Tarjeta titulo={titulo}>
      <BarChart data={datos} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="tarea" />
        <YAxis domain={dominio} />
        <Tooltip
          formatter={(v) => [`${Number(v).toFixed(1)} ${unidad}`, clave]}
          labelFormatter={(_, p) => p?.[0]?.payload?.nombre ?? ""}
        />
        <Bar dataKey="valor" radius={[4, 4, 0, 0]}>
          {datos.map((d) => (
            <Cell key={d.tarea} fill={COLOR_NIVEL[nivel(d.valor)]} />
          ))}
        </Bar>
      </BarChart>
    </Tarjeta>
  );
}

export default function Graficos({
  porTarea,
  porPregunta,
}: {
  porTarea: MetricaTarea[];
  porPregunta: SatisfaccionPregunta[];
}) {
  const mapa = (f: (m: MetricaTarea) => number) =>
    porTarea.map((m) => ({ tarea: m.tarea, nombre: m.nombre, valor: f(m) }));

  const preguntas = porPregunta.map((p, i) => ({ corta: `P${i + 1}`, pregunta: p.pregunta, valor: p.promedio }));

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <GraficoTarea
        titulo="Eficacia por tarea (%)"
        datos={mapa((m) => m.eficacia)}
        clave="Eficacia"
        unidad="%"
        nivel={nivelEficacia}
        dominio={[0, 100]}
      />
      <GraficoTarea
        titulo="Tiempo promedio por tarea (s)"
        datos={mapa((m) => m.tiempoPromedio)}
        clave="Tiempo"
        unidad="s"
        nivel={nivelTiempo}
      />
      <GraficoTarea
        titulo="Errores promedio por tarea"
        datos={mapa((m) => m.erroresPromedio)}
        clave="Errores"
        unidad="errores/tarea"
        nivel={nivelErrores}
      />
      <Tarjeta titulo="Satisfacción por pregunta (1–5)">
        <BarChart data={preguntas} layout="vertical" margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" domain={[0, 5]} />
          <YAxis type="category" dataKey="corta" width={32} />
          <Tooltip
            formatter={(v) => [`${Number(v).toFixed(2)} / 5`, "Promedio"]}
            labelFormatter={(_, p) => p?.[0]?.payload?.pregunta ?? ""}
          />
          <Bar dataKey="valor" radius={[0, 4, 4, 0]}>
            {preguntas.map((d) => (
              <Cell key={d.corta} fill={COLOR_NIVEL[nivelSatisfaccion(d.valor)]} />
            ))}
          </Bar>
        </BarChart>
      </Tarjeta>
    </div>
  );
}
