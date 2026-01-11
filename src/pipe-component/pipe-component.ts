import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pipe-component',
  imports: [CommonModule],
  templateUrl: './pipe-component.html',
  styleUrl: './pipe-component.css',
})
export class PipeComponent {

     toDate=new Date();
     text="Hello World";
     items=['item1','item2','item3','item4','item5'];
     price=340;
}
