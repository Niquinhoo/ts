"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskManager = void 0;
const Task_1 = require("../models/Task");
const Prompt_1 = require("../utils/Prompt");
class TaskManager {
    tareas;
    constructor() {
        this.tareas = [];
    }
    crearTarea(titulo, descripcion, dificultad = "facil", vencimiento) {
        const nuevaTarea = new Task_1.Task(titulo, descripcion, dificultad, vencimiento);
        this.tareas.push(nuevaTarea);
        console.log("✅ Tarea creada exitosamente.");
    }
    listarTareas() {
        if (this.tareas.length === 0) {
            console.log("📭 No hay tareas disponibles.");
            return;
        }
        console.log("\n--- Lista de Tareas ---");
        for (let i = 0; i < this.tareas.length; i++) {
            const tarea = this.tareas[i];
            console.log(`[${i + 1}] ${tarea.titulo} - ${tarea.descripcion} - ${tarea.dificultad} - ${tarea.estado}`);
        }
    }
    modificarTarea(indice) {
        if (indice < 0 || indice >= this.tareas.length) {
            console.log("⚠️ Índice inválido");
            return;
        }
        const tarea = this.tareas[indice];
        console.log(`\n🔧 Modificando tarea: ${tarea.titulo}`);
        console.log("\nOpciones de edición:");
        console.log("1. Editar título");
        console.log("2. Editar descripción");
        console.log("3. Editar estado");
        console.log("4. Editar dificultad");
        console.log("5. Editar fecha de vencimiento");
        console.log("0. Cancelar");
        const opcion = (0, Prompt_1.input)("Seleccione una opción: ");
        switch (opcion) {
            case "1":
                tarea.titulo = (0, Prompt_1.input)("Nuevo título: ");
                break;
            case "2":
                tarea.descripcion = (0, Prompt_1.input)("Nueva descripción: ");
                break;
            case "3":
                tarea.estado = (0, Prompt_1.input)("Nuevo estado (pendiente, en curso, terminada, cancelada): ");
                break;
            case "4":
                tarea.dificultad = (0, Prompt_1.input)("Nueva dificultad (facil, intermedia, dificil): ");
                break;
            case "5":
                tarea.fechaVencimiento = (0, Prompt_1.input)("Nueva fecha de vencimiento (YYYY-MM-DD): ");
                break;
            case "0":
                console.log("Cancelado.");
                return;
            default:
                console.log("⚠️ Opción inválida");
                return;
        }
        tarea.fechaEdicion = new Date().toISOString().split("T")[0];
        console.log("✅ Tarea modificada con éxito.");
    }
    eliminarTarea() {
        const indiceStr = (0, Prompt_1.input)("Ingrese el número de la tarea a eliminar: ");
        const indice = parseInt(indiceStr) - 1; // arrayproblems
        if (indice < 0 || indice >= this.tareas.length) {
            console.log("⚠️ Índice inválido");
            return;
        }
        const tareaEliminada = this.tareas.splice(indice, 1);
        console.log(`🗑️ Tarea "${tareaEliminada[0].titulo}" eliminada.`);
    }
    obtenerTareas() {
        return this.tareas;
    }
}
exports.TaskManager = TaskManager;
