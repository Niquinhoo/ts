import { TaskManager } from "./services/TaskManager";
import { Search } from "./services/Search";
import { input } from "./utils/Prompt";

const gestor = new TaskManager();

let opcion: string;

do {
    console.log("\n--- Menu de Tareas ---");
    console.log("1. Crear Tareas");
    console.log("2. Listar Tareas");
    console.log("3. Eliminar Tarea");
    console.log("4. Búsqueda de Tareas");
    console.log("0. Salir");

    opcion = input("Seleccione una opción: ");

    switch (opcion) {
        case "1":
            const titulo = input("Ingrese el título de la tarea: ");
            const descripcion = input("Ingrese la descripción de la tarea: ");
            gestor.crearTarea(titulo, descripcion);
            break;

        case "2":
            gestor.listarTareas();
            break;

        case "3":
            const indiceStr = input("Ingrese el número de la tarea a eliminar: ");
            const indice = parseInt(indiceStr) - 1; // pos array
            gestor.eliminarTarea();
            break;

        case "4":
            console.log("\n--- Buscar Tareas ---");
            console.log("a. Por Título");
            console.log("b. Por Estado");
            console.log("c. Por Dificultad");

            const subopcion = input("Seleccione una opción de búsqueda: ");

            switch (subopcion) {
                case "a":
                    const tituloBuscado = input("Ingrese el título a buscar: ");
                    Search.porTitulo(gestor.obtenerTareas(), tituloBuscado);
                    break;
                case "b":
                    const estado = input("Ingrese el estado a buscar: ");
                    Search.porEstado(gestor.obtenerTareas(), estado);
                    break;
                case "c":
                    const dificultad = input("Ingrese la dificultad a buscar: ");
                    Search.porDificultad(gestor.obtenerTareas(), dificultad);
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
