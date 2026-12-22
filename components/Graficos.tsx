"use client";

import type { ReactNode } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { num } from "@/lib/formato";
import type { MetricaTarea, SatisfaccionPregunta } from "@/lib/tipos";
import {
  COLOR_NIVEL,
  ETIQUETA_NIVEL,
  nivelEficacia,
  nivelErrores,
  nivelSatisfaccion,
  nivelTiempo,
  type Nivel,
} from "@/lib/umbrales";

// Estilo común: retícula y ejes en líneas finas, discretas
const REGLA = "#ecdcd0";
const TINTA_SUAVE = "#7a545d";
const TINTA = "#561b28";
const TICK = { fill: TINTA_SUAVE, fontSize: 13 };
const ESTILO_TOOLTIP = {
  backgroundColor: "#fff",
  border: `1px solid ${REGLA}`,
  borderRadius: 6,
  fontSize: 13,
  color: TINTA,
  boxShadow: "none",
};

// Etiquetas cortas de las preguntas de la encuesta (P1…P5 ya se usa para los participantes)
const PREGUNTA_CORTA = ["Encontrar", "Rapidez", "Claridad", "Confianza", "General"];

function Bloque({ titulo, meta, children }: { titulo: string; meta: string; children: ReactNode }) {
  return (
    <figure className="flex flex-col gap-3 rounded-tr-[32px] rounded-bl-[32px] bg-crema p-5">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4">
        <span className="text-sm font-medium">{titulo}</span>
        <span className="text-xs text-ink-2">{meta}</span>
      </figcaption>
      <ResponsiveContainer width="100%" height={300}>
        {children as React.ReactElement}
      </ResponsiveContainer>
    </figure>
  );
}

// Línea de la meta; se explica en la leyenda y en la cabecera de cada gráfico
const lineaMeta = {
  stroke: TINTA,
  strokeDasharray: "4 4",
  ifOverflow: "extendDomain" as const,
};

function GraficoTarea({
  titulo,
  datos,
  unidad,
  decimales,
  nivel,
  meta,
  dominio,
}: {
  titulo: string;
  datos: { tarea: string; nombre: string; valor: number }[];
  unidad: string;
  decimales: number;
  nivel: (v: number) => Nivel;
  meta: { valor: number; texto: string };
  dominio?: [number, number];
}) {
  return (
    <Bloque titulo={titulo} meta={meta.texto}>
      <BarChart data={datos} margin={{ top: 16, right: 8, left: -12, bottom: 0 }}>
        <CartesianGrid stroke={REGLA} vertical={false} />
        <XAxis dataKey="tarea" tick={TICK} tickLine={false} axisLine={{ stroke: REGLA }} />
        <YAxis domain={dominio} tick={TICK} tickLine={false} axisLine={false} />
        <ReferenceLine y={meta.valor} {...lineaMeta} />
        <Tooltip
          cursor={{ fill: "#f3ead6" }}
          contentStyle={ESTILO_TOOLTIP}
          formatter={(v) => [`${num(Number(v), decimales)} ${unidad} · ${ETIQUETA_NIVEL[nivel(Number(v))]}`, null]}
          labelFormatter={(_, p) => {
            const d = p?.[0]?.payload;
            return d ? `${d.tarea} · ${d.nombre}` : "";
          }}
        />
        <Bar dataKey="valor" barSize={28} isAnimationActive={false} radius={[4, 4, 0, 0]}>
          {datos.map((d) => (
            <Cell key={d.tarea} fill={COLOR_NIVEL[nivel(d.valor)]} />
          ))}
        </Bar>
      </BarChart>
    </Bloque>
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

  const preguntas = porPregunta.map((p, i) => ({
    corta: PREGUNTA_CORTA[i] ?? `Pregunta ${i + 1}`,
    pregunta: p.pregunta,
    valor: p.promedio,
  }));

  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-2" aria-label="Leyenda del semáforo">
        {(Object.keys(COLOR_NIVEL) as Nivel[]).map((n) => (
          <li key={n} className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded-sm ring-1 ring-ink/20" style={{ backgroundColor: COLOR_NIVEL[n] }} aria-hidden />
            {ETIQUETA_NIVEL[n]}
          </li>
        ))}
        <li className="inline-flex items-center gap-1.5">
          <span className="w-4 border-t border-dashed border-ink" aria-hidden />
          Meta
        </li>
      </ul>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <GraficoTarea
          titulo="Eficacia por tarea (%)"
          datos={mapa((m) => m.eficacia)}
          unidad="%"
          decimales={0}
          nivel={nivelEficacia}
          meta={{ valor: 80, texto: "Meta ≥ 80 %" }}
          dominio={[0, 100]}
        />
        <GraficoTarea
          titulo="Tiempo promedio por tarea (s)"
          datos={mapa((m) => m.tiempoPromedio)}
          unidad="s"
          decimales={1}
          nivel={nivelTiempo}
          meta={{ valor: 60, texto: "Meta ≤ 60 s" }}
        />
        <GraficoTarea
          titulo="Errores promedio por tarea"
          datos={mapa((m) => m.erroresPromedio)}
          unidad="errores/tarea"
          decimales={1}
          nivel={nivelErrores}
          meta={{ valor: 0.5, texto: "Meta ≤ 0,5" }}
        />
        <Bloque titulo="Satisfacción por pregunta (1–5)" meta="Meta ≥ 4,0">
          <BarChart data={preguntas} layout="vertical" margin={{ top: 16, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={REGLA} horizontal={false} />
            <XAxis type="number" domain={[0, 5]} tick={TICK} tickLine={false} axisLine={{ stroke: REGLA }} />
            <YAxis type="category" dataKey="corta" width={76} tick={TICK} tickLine={false} axisLine={false} />
            <ReferenceLine x={4} {...lineaMeta} />
            <Tooltip
              cursor={{ fill: "#f3ead6" }}
              contentStyle={ESTILO_TOOLTIP}
              formatter={(v) => [`${num(Number(v), 2)} / 5 · ${ETIQUETA_NIVEL[nivelSatisfaccion(Number(v))]}`, null]}
              labelFormatter={(_, p) => p?.[0]?.payload?.pregunta ?? ""}
            />
            <Bar dataKey="valor" barSize={20} isAnimationActive={false} radius={[0, 4, 4, 0]}>
              {preguntas.map((d) => (
                <Cell key={d.corta} fill={COLOR_NIVEL[nivelSatisfaccion(d.valor)]} />
              ))}
            </Bar>
          </BarChart>
        </Bloque>
      </div>
    </div>
  );
}
