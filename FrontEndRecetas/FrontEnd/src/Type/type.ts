export enum NivelDificultad {
  Facil = "Facil",
  Media = "Media",
  Dificil = "Dificil"
}

export enum CategoriaReceta {
  Italiana = "Italiana",
  Mexicana = "Mexicana",
  Japonesa = "Japonesa",
  Española = "Española",
  Peruana = "Peruana",
  Americana = "Americana",
  Postres = "Postres",
  Vegetariana = "Vegetariana",
  Vegana = "Vegana",
  Otra = "Otra"
}

export interface Receta {
  id: string;
  nombre: string;
  ingredientes: string[];
  pasos: string[];
  dificultad: NivelDificultad;
  tiempoPreparacionMinutos: number;
  esPublica: boolean;
  usuarioIdCreador: string;
  fechaCreacion: string; 
  emoji?: string; 
  categoria?: CategoriaReceta; 
}


export interface RecetaCardProps {
   receta: Receta;
 // onEdit?: (id: string) => void;
 // onDelete?: (id: string) => void;
 // onView?: (id: string) => void;
 // mostrarAcciones?: boolean;
}