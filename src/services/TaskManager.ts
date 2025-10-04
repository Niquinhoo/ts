import { Task } from '../models/Task';
import { Search } from '../services/Search'

export class TaskManager {

    private tareas: Task[];

    constructor(){
        this.tareas = [];
    }

    //agregar tareas

    public crearTarea(titulo: string, descripcion: string): void {
        const nuevaTarea = new Task(titulo, descripcion);
        this.tareas.push(nuevaTarea);
        console.log("Tarea creada exitosamente.");
    }

    //listar tareas
    listarTareas(): void{
        if (this.tareas.length === 0) {
            console.log("No hay tareas disponibles.");
            return;
        }
    console.log("\n--- Lista de Tareas ---");
    for(let i = 0; i < this.tareas.length; i++){
        const tareas = this.tareas[i];
        console.log(`[${i + 1}] ${tareas.titulo} - ${tareas.descripcion}`);
    }
    }

    //eliminar tareas
    eliminarTarea(): void{
        const indice = -1; //indice de la tarea a eliminar

        if (this.tareas.length === 0){
            console.log("No hay tareas para eliminar.");
            return;
        }

        if (indice < 0 || indice >= this.tareas.length){
            console.log("Indice invalido");
            return;
        }

        const eliminada = this.tareas.splice(indice, 1);//Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.
        console.log(`Tarea "${eliminada[0].titulo}" eliminada exitosamente.`);
    }
    
    
    buscarPorTitulo(titulo: string): Task[] {
        return Search.porTitulo(this.tareas, titulo);
    }

    buscarPorEstado(estado: string): Task[] {
        return Search.porEstado(this.tareas, estado);
    }

    buscarPorDificultad(dificultad: string): Task[] {
        return Search.porDificultad(this.tareas, dificultad);
    }

    obtenerTareas (): Task[] {
        return this.tareas;
    }
}