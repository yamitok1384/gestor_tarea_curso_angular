import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-ficha-tarea',
  imports: [DatePipe],
  templateUrl: './ficha-tarea.html',
  styleUrl: './ficha-tarea.css',
})
export class FichaTarea {
  @Input() public tarea: Tarea | undefined;

}
