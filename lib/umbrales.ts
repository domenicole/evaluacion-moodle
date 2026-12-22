export type Nivel = "bueno" | "aceptable" | "problema";

export const nivelEficacia = (v: number): Nivel => (v >= 80 ? "bueno" : v >= 60 ? "aceptable" : "problema");
export const nivelTiempo = (v: number): Nivel => (v <= 60 ? "bueno" : v <= 120 ? "aceptable" : "problema");
export const nivelErrores = (v: number): Nivel => (v <= 0.5 ? "bueno" : v <= 1.5 ? "aceptable" : "problema");
export const nivelSatisfaccion = (v: number): Nivel => (v >= 4 ? "bueno" : v >= 3 ? "aceptable" : "problema");

// Colores del semáforo (paleta del proyecto): hex para Recharts (<Cell fill>) y para los indicadores de estado.
// Siempre van acompañados de la etiqueta (ETIQUETA_NIVEL), nunca solo el color.
export const COLOR_NIVEL: Record<Nivel, string> = {
  bueno: "#7ba15d",
  aceptable: "#f9cd4b",
  problema: "#ff8ca6",
};

// Fondo suave de cada nivel, para tarjetas y etiquetas
export const FONDO_NIVEL: Record<Nivel, string> = {
  bueno: "bg-verde-claro",
  aceptable: "bg-amarillo-claro",
  problema: "bg-rosa-claro",
};

export const ETIQUETA_NIVEL: Record<Nivel, string> = {
  bueno: "Bueno",
  aceptable: "Aceptable",
  problema: "Problema",
};
