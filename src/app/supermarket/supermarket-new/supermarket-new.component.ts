import { Component } from '@angular/core';
import { Product, SupermarketService } from '../supermarket.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-supermarket-new',
  templateUrl: './supermarket-new.component.html',
  styleUrls: ['./supermarket-new.component.css']
})
export class SupermarketNewComponent {
  product: Product = new Product();

  constructor(private supermarketService: SupermarketService, private router: Router){}

  add(){
    this.supermarketService.addProduct(this.product).subscribe(() => {
      this.router.navigate(['/supermarket']);
    })
  }

  return(){
     this.router.navigate(['/supermarket']);
  }
}
