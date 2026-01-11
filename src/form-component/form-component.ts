import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-component',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './form-component.html',
  styleUrl: './form-component.css',
})
export class FormComponent {
    carName:string='';

    @Output() carAdded=new EventEmitter<string>();

    onSubmit(){
      console.log(this.carName);
      this.carAdded.emit(this.carName);
      this.carName='';
    }

}
