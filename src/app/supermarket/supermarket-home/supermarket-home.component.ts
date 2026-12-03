import { Component, OnInit } from '@angular/core';
import { Product, SupermarketService } from '../supermarket.service';

@Component({
  selector: 'app-supermarket-home',
  templateUrl: './supermarket-home.component.html',
  styleUrls: ['./supermarket-home.component.css']
})
export class SupermarketHomeComponent implements OnInit{

  dataSource: Product[] = [];
  displayedColumns = [  "id", "name", "stock", "price", "active", "date_added", "actions"] 

  constructor(private supermarketService: SupermarketService) {}

  ngOnInit(): void {
    this.loadProducts();
    console.log("pasa por aqui")
  }

  loadProducts(): void{
    this.supermarketService.getProducts().subscribe(products => this.dataSource = products)
  }

  deleteProduct(id: number){
    this.supermarketService.deleteProduct(id).subscribe(() => this.loadProducts())
  }

}
