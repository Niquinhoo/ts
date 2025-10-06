"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TaskManager_1 = require("./services/TaskManager");
const Search_1 = require("./services/Search");
const Prompt_1 = require("./utils/Prompt");
const gestor = new TaskManager_1.TaskManager();
let opcion;
do {
    console.log("\n--- Menu de Tareas ---");
    console.log("1. Crear Tareas");
    console.log("2. Listar Tareas");
    console.log("3. Eliminar Tarea");
    console.log("4. Búsqueda de Tareas");
    console.log("0. Salir");
    opcion = (0, Prompt_1.input)("Seleccione una opción: ");
    switch (opcion) {
        case "1":
            const titulo = (0, Prompt_1.input)("Ingrese el título de la tarea: ");
            const descripcion = (0, Prompt_1.input)("Ingrese la descripción de la tarea: ");
            gestor.crearTarea(titulo, descripcion);
            break;
        case "2":
            gestor.listarTareas();
            break;
        case "3":
            const indiceStr = (0, Prompt_1.input)("Ingrese el número de la tarea a eliminar: ");
            const indice = parseInt(indiceStr) - 1; // pos array
            gestor.eliminarTarea();
            break;
        case "4":
            console.log("\n--- Buscar Tareas ---");
            console.log("a. Por Título");
            console.log("b. Por Estado");
            console.log("c. Por Dificultad");
            const subopcion = (0, Prompt_1.input)("Seleccione una opción de búsqueda: ");
            switch (subopcion) {
                case "a":
                    const tituloBuscado = (0, Prompt_1.input)("Ingrese el título a buscar: ");
                    Search_1.Search.porTitulo(gestor.obtenerTareas(), tituloBuscado);
                    break;
                case "b":
                    const estado = (0, Prompt_1.input)("Ingrese el estado a buscar: ");
                    Search_1.Search.porEstado(gestor.obtenerTareas(), estado);
                    break;
                case "c":
                    const dificultad = (0, Prompt_1.input)("Ingrese la dificultad a buscar: ");
                    Search_1.Search.porDificultad(gestor.obtenerTareas(), dificultad);
                    break;
                default:
                    console.log("Opción de búsqueda no válida.");
            }
            break;
        case "0":
            console.log("👋 Saliendo...");
            break;
        default:
            console.log("⚠️ Opción no válida");
    }
} while (opcion !== "0");
