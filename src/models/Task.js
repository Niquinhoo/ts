"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = void 0;
class Task {
    id;
    titulo;
    descripcion;
    estado;
    dificultad;
    fechaCreacion;
    fechaVencimiento;
    fechaEdicion;
    constructor(titulo, descripcion, dificultad = "facil", fechaVencimiento) {
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.estado = "pendiente"; // valor por defecto
        this.dificultad = dificultad;
        this.fechaCreacion = new Date().toISOString().split("T")[0]; // formato YYYY-MM-DD
        this.fechaVencimiento = fechaVencimiento;
        this.fechaEdicion = "No editada";
    }
}
exports.Task = Task;
