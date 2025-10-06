export class Task {
    public titulo: string;
    public descripcion: string;
    public dificultad: string;
    public fechaVencimiento: string;
    public fechaCreacion: string;
    public fechaEdicion?: string;
    public estado: string;

    constructor(titulo: string, descripcion: string, dificultad: string = "facil", fechaVencimiento?: string) {
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.dificultad = dificultad || "facil";
        // Guardar "no asignada" si no se provee fecha de vencimiento
        this.fechaVencimiento = fechaVencimiento && fechaVencimiento.trim() !== "" ? fechaVencimiento.trim() : "no asignada";
        // Fecha de creación tomada del sistema en formato YYYY-MM-DD
        this.fechaCreacion = new Date().toISOString().split("T")[0];
        this.fechaEdicion = undefined;
        this.estado = "pendiente";
    }
}
