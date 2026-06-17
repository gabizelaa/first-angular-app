import { Component, Input } from '@angular/core';
import { TaskComponent } from './task/task';
import { NewTaskComponent } from './new-task/new-task'
import { DUMMY_TASKS } from '../dummy-tasks';

@Component({
  selector: 'app-tasks',
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class TasksComponent {
  @Input({required: true}) userId!: string;
  @Input({required: true}) name?: string;
  tasks = DUMMY_TASKS

  isAddingTask = false;

  get selectedUserTasks(){
    return this.tasks.filter((task) => task.userId == this.userId);
  }

  // apos chamado no radio do filho pai decide o que fazer
  onCompleteTask(id: string){
    // filter escolhe quem vai ser mantido. passa de task em task, se o id da task for igual ao clicado, ele descarta, caso contrario salva o que não é para deletar em uma lista
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }

  onStartAddTask(){
    this.isAddingTask = true;
  }

  onCancelAddTask(){
    this.isAddingTask = false;
  }
}
