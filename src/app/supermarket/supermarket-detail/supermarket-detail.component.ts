import { Component, OnInit } from '@angular/core';
import { Product, SupermarketService } from '../supermarket.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-supermarket-detail',
  templateUrl: './supermarket-detail.component.html',
  styleUrls: ['./supermarket-detail.component.css']
})
export class SupermarketDetailComponent implements OnInit{
  product: Product = new Product();

  constructor(private router: Router, private activeRoute: ActivatedRoute, private supermarketService: SupermarketService){}

  ngOnInit(): void {
    const id = Number(this.activeRoute.snapshot.paramMap.get('id'));
    this.supermarketService.getProduct(id).subscribe(product => this.product = product);
  }

  update(){
    this.supermarketService.updateProduct(this.product).subscribe(() => {
      this.router.navigate(['./supermarket']);
    })
  }

  return(){
    this.router.navigate(['./supermarket']);
  }

}
