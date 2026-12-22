export type Nivel = "bueno" | "aceptable" | "problema";

export const nivelEficacia = (v: number): Nivel => (v >= 80 ? "bueno" : v >= 60 ? "aceptable" : "problema");
export const nivelTiempo = (v: number): Nivel => (v <= 60 ? "bueno" : v <= 120 ? "aceptable" : "problema");
export const nivelErrores = (v: number): Nivel => (v <= 0.5 ? "bueno" : v <= 1.5 ? "aceptable" : "problema");
export const nivelSatisfaccion = (v: number): Nivel => (v >= 4 ? "bueno" : v >= 3 ? "aceptable" : "problema");

// Colores del semáforo: hex para Recharts (<Cell fill>) y clases Tailwind para tarjetas/tablas
export const COLOR_NIVEL: Record<Nivel, string> = {
  bueno: "#16a34a",
  aceptable: "#ca8a04",
  problema: "#dc2626",
};

export const CLASES_NIVEL: Record<Nivel, string> = {
  bueno: "bg-green-50 text-green-700 border-green-200",
  aceptable: "bg-yellow-50 text-yellow-700 border-yellow-200",
  problema: "bg-red-50 text-red-700 border-red-200",
};

export const ETIQUETA_NIVEL: Record<Nivel, string> = {
  bueno: "Bueno",
  aceptable: "Aceptable",
  problema: "Problema",
};
