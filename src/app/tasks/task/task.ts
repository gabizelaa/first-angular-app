import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from './task.model'

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class TaskComponent {
  @Input({required: true}) task!: Task;
  // evento de completar task (chamar no rádio)
  @Output() complete = new EventEmitter<string>();

  onCompleteTask(){
    // ao acionar essa task pelo botao, chama o pai no radio
    this.complete.emit(this.task.id);
  }
}
