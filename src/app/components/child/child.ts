import { Component, EventEmitter, input, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class Child{
  @Output()
  login: EventEmitter<string> = new EventEmitter<string>;

  userName:string = 'Luis';

  handleLogin(){
    this.login.emit(this.userName)
  }

  // @Input()
  // msg:String='';

  // msg = input<string>('')

  // @Input()
  // person: any;


}
