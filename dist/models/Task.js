"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = void 0;
class Task {
    constructor(titulo, descripcion, dificultad = "facil", fechaVencimiento) {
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
exports.Task = Task;
