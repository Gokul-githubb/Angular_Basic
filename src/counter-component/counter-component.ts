import { Component, computed, signal,Signal } from '@angular/core';

@Component({
  selector: 'app-counter-component',
  imports: [],
  templateUrl: './counter-component.html',
  styleUrl: './counter-component.css',
})
export class CounterComponent {

  count=signal(0);

  doubleCount:Signal<number>=computed(()=> this.count()*2);

  increment(){
    // this.count++;
    this.count.set(this.count()+1);
  }

  decrement(){
    if(this.count()>0){
      this.count.set(this.count()-1);
    }
  }
}


