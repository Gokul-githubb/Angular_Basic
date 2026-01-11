import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { SignalComponent } from '../signal-component/signal-component';
import { CounterComponent } from '../counter-component/counter-component';
import { CommonModule } from '@angular/common';
import { Directives } from '../directives/directives';
import { HighlightDirective } from './highlight-directive';
import { PipeComponent } from '../pipe-component/pipe-component';
import { FormComponent } from '../form-component/form-component';
import { ListComponent } from '../list-component/list-component';
import { FormserviceComponent } from '../formservice-component/formservice-component';
import { ListserviceComponent } from '../listservice-component/listservice-component';
import { ChildComponent } from '../LifeCycleHooks/child/child';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet,FormsModule,CounterComponent,CommonModule,Directives,HighlightDirective,PipeComponent,FormComponent,ListComponent,FormserviceComponent,ListserviceComponent,ChildComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
 
   fullName="Gokul Sakthivel";
   user:any=null;
   clickCount=0;
   title="Hello";
   showTime=false;
  //  carNames:string[]=[];

  itemList=[
    {id:1,name:"Apple"},
    {id:2,name:"Banana"},
    {id:3,name:"Cherry"},
    {id:4,name:"DragonFruit"}
  ]
   
   ngOnInit(): void {
      this.user={
        userName:"Sakthivel Gokul"
      }
   }
  //  getName(){
  //   return this.fullName;
  //  }

  //  onCarAdded(carName:string){
  //     console.log(carName,'From App');
  //     this.carNames.push(carName);
  //  }
}
