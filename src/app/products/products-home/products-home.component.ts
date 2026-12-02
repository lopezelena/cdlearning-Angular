import { Component } from '@angular/core';
import { ElementsService, PeriodicElement } from 'src/app/elements.service';


@Component({
  selector: 'app-products-home',
  templateUrl: './products-home.component.html',
  styleUrls: ['./products-home.component.css']
})
export class ProductsHomeComponent {
  dataSource: PeriodicElement[] = [];
  displayedColumns: string[] = ['position', 'name', 'weight' ,'symbol', 'actions'];

  constructor(private elementService: ElementsService){
  }


   ngOnInit(){
    this.elementService.getElements().subscribe(data => {
      this.dataSource = data;
    });
  }

  onRowClick(row: PeriodicElement){
    let pos = row.position;
    let element = this.elementService.getElement(pos); 
    console.log(element);
  }

  resetTable(){
    this.elementService.clearElements()
  }

  addFakeElement(){
    this.elementService.addFakeElement()
  }

  initTable(){
    this.elementService.initElements();
  }

  deleteElement(id: Number){
   this.elementService.deleteElement(id)
  }

}
