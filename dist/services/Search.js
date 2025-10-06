"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Search = void 0;
class Search {
    //busqueda por estado
    static porEstado(tareas, estado) {
        const resultados = [];
        for (let i = 0; i < tareas.length; i++) {
            if (tareas[i].estado === estado) {
                resultados.push(tareas[i]);
            }
        }
        return resultados;
    }
    //busqueda por dificultad
    static porDificultad(tareas, dificultad) {
        const resultados = [];
        for (let i = 0; i < tareas.length; i++) {
            if (tareas[i].dificultad === dificultad) {
                resultados.push(tareas[i]);
            }
        }
        return resultados;
    }
    //busqueda por titulo usando include
    static porTitulo(tareas, tituloBuscado) {
        if (!tituloBuscado || tituloBuscado.trim() === "") {
            console.log("No ingresaste un título válido.");
            return [];
        }
        const resultados = [];
        for (const tarea of tareas) {
            if (tarea.titulo.toLowerCase().includes(tituloBuscado.toLowerCase())) {
                resultados.push(tarea);
            }
        }
        if (resultados.length === 0) {
            console.log(`No se encontraron tareas con título que contenga "${tituloBuscado}".`);
            return [];
        }
        console.log(`Se encontraron ${resultados.length} coincidencias:`);
        for (let i = 0; i < resultados.length; i++) {
            const tarea = resultados[i];
            console.log(`[${i + 1}] ${tarea.titulo} - ${tarea.estado}`);
        }
        return resultados;
    }
}
exports.Search = Search;
