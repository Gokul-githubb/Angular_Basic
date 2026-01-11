import { Component, OnInit } from '@angular/core';
import { CarService } from '../car-service/car-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listservice-component',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './listservice-component.html',
  styleUrl: './listservice-component.css',
})
export class ListserviceComponent implements OnInit {

  carNames:string[]=[];

  constructor(private carService:CarService){
      
  }
  ngOnInit(): void {
       this.carService.carNames$.subscribe((names)=>{
        this.carNames=names;
       })
  }

}
