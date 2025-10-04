export interface Task{
    id: number;
    titulo: string;
    descripcion: string;
    fechaCreacion: string;
    fechaDeEdicion: string;
    vencimiento: string;
    dificultad: Dificultad;
    estado: Estado;
}

export type Estado = "pendiente" | "en curso" | "terminada" | "cancelada";

export type Dificultad = "facil" | "intermedia" | "dificil";
