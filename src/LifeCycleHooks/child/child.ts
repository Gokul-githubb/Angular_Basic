import { CommonModule } from '@angular/common';
import { Component, DoCheck, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class ChildComponent implements OnChanges,OnInit,DoCheck,OnDestroy {
  
  

  @Input() items:any[]=[];

  @Input() title:string='';

  msg:string='';

  greeting='Welcome';
  prevgreeting='WarmWelcome';

  counter:number=0;
  private intervalId:any;
 


  ngOnInit(): void {
      this.msg="Message assigned OnInit";

      this.intervalId=setInterval(()=>{
      this.counter++;
      },1000);
      console.log('Interval Id',this.counter);
  }


  ngOnChanges(changes: SimpleChanges): void {
     if(changes['items']){
      console.log('Items property changed',changes['items']);
     }
      if(changes['title']){
      console.log('Items property changed',changes['title'].firstChange);
     }
  }

  ngDoCheck(): void {
    if(this.greeting !== this.prevgreeting){
      console.log('Greeting property changed value',this.greeting);
      this.prevgreeting=this.greeting;
    }
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
    console.log('OnDestory timer stopped');
  }

}
