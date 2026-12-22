export type TareaId = "T1" | "T2" | "T3" | "T4" | "T5";

export const TAREAS: { id: TareaId; nombre: string }[] = [
  { id: "T1", nombre: "Ingresar al curso" },
  { id: "T2", nombre: "Descargar un recurso" },
  { id: "T3", nombre: "Participar en un foro" },
  { id: "T4", nombre: "Entregar una tarea" },
  { id: "T5", nombre: "Consultar una calificación" },
];

export const PREGUNTAS = [
  "Facilidad para encontrar lo que buscaba",
  "Rapidez para completar las tareas",
  "Claridad de menús, íconos y mensajes",
  "Confianza en que la acción se realizó",
  "Satisfacción general con Moodle",
];

export interface Participante {
  id: string; // "P1"
  perfil: string;
  satisfaccion: number[]; // 5 valores de 1 a 5, en el orden de PREGUNTAS
  comentario?: string;
}

export interface Registro {
  participante: string; // "P1"
  tarea: TareaId;
  completada: boolean;
  tiempoSeg: number;
  errores: number;
  observacion?: string;
}

export interface Resultados {
  participantes: Participante[];
  registros: Registro[];
}

export interface MetricaTarea {
  tarea: TareaId;
  nombre: string;
  eficacia: number; // %
  tiempoPromedio: number; // segundos (solo tareas completadas)
  erroresPromedio: number; // errores por ejecución
  totalErrores: number;
}

export interface MetricasGlobales {
  eficacia: number;
  tiempoPromedio: number;
  frecuenciaErrores: number;
  satisfaccion: number;
}

export interface SatisfaccionPregunta {
  pregunta: string;
  promedio: number;
}

export interface Hallazgo {
  tarea: TareaId;
  problema: string;
  evidencia: string;
  mejora: string;
  prioridad: "Alta" | "Media" | "Baja";
}
