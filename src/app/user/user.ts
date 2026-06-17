import { Component, Input, Output, EventEmitter, } from '@angular/core';
import { type User } from './user.model'


@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})

export class UserComponent {
  // @Input ({required:true}) id!: string;
  // @Input({required: true}) avatar!: string;
  // @Input({required: true}) name!: string;

  @Input({required:true}) user!: User; 
  @Input({required:true}) selected!: boolean;
  // dentro do componente filho (User) esse componente vai emitir sinal para fora chamado "select"
  @Output() select = new EventEmitter();

  get imagePath(){
    return 'public/users/' + this.user.avatar;
  }

  // quando clicado no html ele chama no rádio e emite o ID
  onSelectUser(){
    this.select.emit(this.user.id);
  }
}
