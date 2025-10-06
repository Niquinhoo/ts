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

            // Solicitar dificultad obligatoria hasta que sea válida
            const opcionesDificultad = ["facil", "media", "dificil"];
            let dificultad: string;
            do {
                dificultad = input("Ingrese la dificultad (facil, media, dificil): ").trim().toLowerCase();
                if (!opcionesDificultad.includes(dificultad)) {
                    console.log("⚠️ Dificultad no válida. Opciones válidas: facil, media, dificil.");
                }
            } while (!opcionesDificultad.includes(dificultad));

            // Fecha de vencimiento opcional
            const vencimientoInput = input("Ingrese la fecha de vencimiento (YYYY-MM-DD) o presione Enter para omitir: ");
            const vencimiento = vencimientoInput && vencimientoInput.trim() !== "" ? vencimientoInput.trim() : undefined;

            gestor.crearTarea(titulo, descripcion, dificultad, vencimiento);
            break;

        case "2":
            gestor.listarTareas();
            break;

        case "3":
            const indiceStr = input("Ingrese el número de la tarea a eliminar: ");
            const indice = parseInt(indiceStr, 10) - 1; // pos array (0-based)
            gestor.eliminarTarea(indice);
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
                    const dificultadB = input("Ingrese la dificultad a buscar: ");
                    Search.porDificultad(gestor.obtenerTareas(), dificultadB);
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
