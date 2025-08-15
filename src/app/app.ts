import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { Header } from './components/header/header';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
// import { Child } from './components/child/child';
// import Product from './models/product';
// import { NgClass } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormsModule,ReactiveFormsModule /*,RouterOutlet, Header,  Child, NgClass*/ ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularAmazaingConde');

  movieForm:FormGroup;
  name:FormControl;
  duration:FormControl;
  director:FormControl;

  constructor(){
    this.name = new FormControl('',Validators.required);
    this.duration = new FormControl ('', [Validators.required, Validators.max(200)]);
    this.director = new FormControl('');

    this.movieForm = new FormGroup({
      name: this.name,
      duration: this.duration,
      director:this.director
    });

  }

  handlerSubmit():void{
    console.log('Movie Created: ',this.movieForm.value);
    this.movieForm.reset();

  }

//   userName:string;
//   myNumber:number;
//   myBoolean:boolean;
//   product:Product;

//   isDark:boolean=false;

//   toggleDark(){
//     this.isDark = !this.isDark
//   }


//   constructor(){
//     this.userName ="Luis";
//     this.myNumber=10;
//     this.myBoolean=true;
//     this.product ={
//       name:"Computer",
//       price:1000,
//       isForSale:true
//     }
//   }

//  name: String = "";

//  setName(e:string){
//   this.name = e;
//  }


  // number: number = 0;

  // addOne(){
  //   this.number++;
  // }
  // condition: boolean = false;
  // condition2:string = "";
//   movies: string[]=['Lord of the Rings', 'Star Wars','Ghost'];

// animals: any = [
//     {
//       id:1,
//       name: "dog",
//       img: "https://images.app.goo.gl/4iNQ5fZu9xdZu73y6"
//     },
//     {
//       id:2,
//       name: "cat",
//       img: "https://images.app.goo.gl/H3ZFBc4jmc5reAha8"
//     },
//     {
//       id:3,
//       name: "bird",
//       img: "https://images.app.goo.gl/n3BYqBt21wywL1cs9"
//     }
//   ];

  // text: String = "Variable desde la padre"
  // person : any = {
  //   sex:"Hombre",
  //   age:30
  // }



}
