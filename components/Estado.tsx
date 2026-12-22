import { COLOR_NIVEL, ETIQUETA_NIVEL, type Nivel } from "@/lib/umbrales";

// Punto de color + etiqueta: el nivel nunca se comunica solo con color
export default function Estado({ nivel, etiqueta }: { nivel: Nivel; etiqueta?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
      <span
        className="size-2.5 rounded-full ring-1 ring-ink/20"
        style={{ backgroundColor: COLOR_NIVEL[nivel] }}
        aria-hidden
      />
      {etiqueta ?? ETIQUETA_NIVEL[nivel]}
    </span>
  );
}
