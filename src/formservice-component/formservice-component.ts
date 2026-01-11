import { Component } from '@angular/core';
import { CarService } from '../car-service/car-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formservice-component',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './formservice-component.html',
  styleUrl: './formservice-component.css',
})
export class FormserviceComponent {

  carName:string='';

  constructor(private carService:CarService){}

  OnSubmit(){
    console.log(this.carName);
    this.carService.addCarName(this.carName);
    this.carName='';
  }

}
