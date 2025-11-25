import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Formulario } from "./components/formulario/formulario";
import { Listado } from "./components/listado/listado";
import { TaskCounter } from "./components/task-counter/task-counter";
import { ContenedorFichas } from "./components/contenedor-fichas/contenedor-fichas";
import { FichaTarea } from "./components/ficha-tarea/ficha-tarea";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Formulario, Listado, TaskCounter, ContenedorFichas, FichaTarea],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('INAEM_202511_Task_Manager');
}
