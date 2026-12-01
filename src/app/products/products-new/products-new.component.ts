import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ElementsService, PeriodicElement } from 'src/app/elements.service';

@Component({
  selector: 'app-products-new',
  templateUrl: './products-new.component.html',
  styleUrls: ['./products-new.component.css']
})
export class ProductsNewComponent {

  constructor(private elementService: ElementsService, private router: Router){
    
  }

  element: PeriodicElement = new PeriodicElement() 

  return(){
    this.router.navigate(['/products']);
  }

  add(){
    this.elementService.addElement(this.element);
    this.router.navigate(['/products']);
  }

}
