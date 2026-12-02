import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ElementsService, PeriodicElement } from 'src/app/elements.service';

@Component({
  selector: 'app-products-detail',
  templateUrl: './products-detail.component.html',
  styleUrls: ['./products-detail.component.css']
})
export class ProductsDetailComponent {

  element: PeriodicElement = new PeriodicElement();

  constructor(private activeRoute: ActivatedRoute, private elementService: ElementsService, private router: Router){
    this.activeRoute.params.subscribe( params => {
      const id= params['id'];
      const found = this.elementService.getElement(Number(id))
      if (found){
        this.element = found;
      }else{
        this.element = new PeriodicElement();
      }
    })
  }

  update(){
    this.elementService.updateElement(this.element);
    this.router.navigate(['/products']);
  }

  return(){
    this.router.navigate(['/products']);
  }


}
