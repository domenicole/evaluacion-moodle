"use client";

import { useState } from "react";
import { num } from "@/lib/formato";
import { TAREAS, type Registro } from "@/lib/tipos";

const NOMBRE_TAREA = TAREAS.reduce<Record<string, string>>((acc, t) => {
  acc[t.id] = t.nombre;
  return acc;
}, {});

const textoErrores = (n: number) => `${n} ${n === 1 ? "error" : "errores"}`;

function Etiqueta({ fondo, children }: { fondo: string; children: React.ReactNode }) {
  return (
    <span
      className={"inline-block rounded-tr-md rounded-bl-md px-2 py-0.5 text-xs font-medium whitespace-nowrap " + fondo}
    >
      {children}
    </span>
  );
}

const BOTON = "rounded-tr-lg rounded-bl-lg px-2.5 py-1 text-sm font-medium transition-colors";

// Una página por participante: cada uno ejecutó las 5 tareas
export default function TablaDetalle({ registros }: { registros: Registro[] }) {
  const participantes = [...new Set(registros.map((r) => r.participante))];
  const [pagina, setPagina] = useState(0);

  const actual = participantes[pagina];
  const filas = registros.filter((r) => r.participante === actual);
  const tiempoMax = Math.max(...registros.map((r) => r.tiempoSeg));

  const completadas = registros.filter((r) => r.completada).length;
  const conError = registros.filter((r) => r.errores > 0).length;

  const resumen = {
    completadas: filas.filter((r) => r.completada).length,
    tiempo: filas.reduce((a, r) => a + r.tiempoSeg, 0),
    errores: filas.reduce((a, r) => a + r.errores, 0),
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink-2">
          {registros.length} ejecuciones · {completadas} completadas · {registros.length - completadas} sin
          completar · {conError} con al menos un error
        </p>

        <nav aria-label="Páginas por participante" className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPagina((p) => p - 1)}
            disabled={pagina === 0}
            aria-label="Página anterior"
            className={BOTON + " bg-crema hover:bg-rosa-claro disabled:opacity-40 disabled:hover:bg-crema"}
          >
            ‹<span className="hidden sm:inline"> Anterior</span>
          </button>
          {participantes.map((p, i) => (
            <button
              key={p}
              type="button"
              onClick={() => setPagina(i)}
              aria-current={i === pagina ? "page" : undefined}
              className={BOTON + (i === pagina ? " bg-ink text-white" : " bg-crema hover:bg-rosa-claro")}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPagina((p) => p + 1)}
            disabled={pagina === participantes.length - 1}
            aria-label="Página siguiente"
            className={BOTON + " bg-crema hover:bg-rosa-claro disabled:opacity-40 disabled:hover:bg-crema"}
          >
            <span className="hidden sm:inline">Siguiente </span>›
          </button>
        </nav>
      </div>

      <div className="overflow-hidden rounded-tl-[32px] rounded-br-[32px] border border-rule">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 bg-crema px-6 py-3.5">
          <h3 className="flex items-center gap-2 font-medium">
            <span className="size-2 rounded-full bg-rosa" aria-hidden />
            Participante {actual}
          </h3>
          <p className="text-sm text-ink-2">
            {resumen.completadas}/{filas.length} completadas · {num(resumen.tiempo, 1)} s en total ·{" "}
            {textoErrores(resumen.errores)}
          </p>
        </div>

        {/* Móvil: una tarjeta por tarea */}
        <ul className="md:hidden">
          {filas.map((r) => (
            <li key={`${r.participante}-${r.tarea}`} className="flex flex-col gap-2 border-t border-rule px-5 py-4">
              <p>
                <span className="mr-2 font-mono text-sm text-verde-oscuro">{r.tarea}</span>
                <span className="font-medium">{NOMBRE_TAREA[r.tarea]}</span>
              </p>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <Etiqueta fondo={r.completada ? "bg-verde-claro" : "bg-rosa"}>
                  {r.completada ? "Completada" : "No completada"}
                </Etiqueta>
                {r.errores > 0 ? (
                  <Etiqueta fondo="bg-rosa">{textoErrores(r.errores)}</Etiqueta>
                ) : (
                  <span className="text-muted">Sin errores</span>
                )}
                <span className="ml-auto tabular-nums">{num(r.tiempoSeg, 1)} s</span>
              </div>
              {r.observacion && <p className="text-sm leading-relaxed text-ink-2">{r.observacion}</p>}
            </li>
          ))}
        </ul>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-rule text-xs text-muted">
              <tr>
                <th className="py-3 pr-4 pl-6 font-medium">Tarea</th>
                <th className="py-3 pr-4 font-medium">Estado</th>
                <th className="w-56 py-3 pr-4 font-medium">Tiempo</th>
                <th className="py-3 pr-4 font-medium">Errores</th>
                <th className="py-3 pr-6 font-medium">Observación</th>
              </tr>
            </thead>
            <tbody>
              {filas.map((r) => (
                <tr key={`${r.participante}-${r.tarea}`} className="border-t border-rule align-top hover:bg-crema">
                  <td className="py-3.5 pr-4 pl-6 whitespace-nowrap">
                    <span className="mr-2 font-mono text-sm text-verde-oscuro">{r.tarea}</span>
                    <span className="font-medium">{NOMBRE_TAREA[r.tarea]}</span>
                  </td>
                  <td className="py-3.5 pr-4">
                    <Etiqueta fondo={r.completada ? "bg-verde-claro" : "bg-rosa"}>
                      {r.completada ? "Completada" : "No completada"}
                    </Etiqueta>
                  </td>
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="w-14 shrink-0 text-right tabular-nums">{num(r.tiempoSeg, 1)} s</span>
                      <span className="h-2 flex-1 rounded-full bg-crema" aria-hidden>
                        <span
                          className="block h-2 rounded-full bg-amarillo"
                          style={{ width: `${(r.tiempoSeg / tiempoMax) * 100}%` }}
                        />
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 whitespace-nowrap">
                    {r.errores > 0 ? (
                      <Etiqueta fondo="bg-rosa">{textoErrores(r.errores)}</Etiqueta>
                    ) : (
                      <span className="text-sm text-muted">Sin errores</span>
                    )}
                  </td>
                  <td className="py-3.5 pr-6 leading-relaxed text-ink-2">
                    {r.observacion || <span className="text-muted">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-sm text-ink-2">
        Página {pagina + 1} de {participantes.length} · La barra de tiempo es relativa a la ejecución más larga (
        {num(tiempoMax, 1)} s).
      </p>
    </div>
  );
}
