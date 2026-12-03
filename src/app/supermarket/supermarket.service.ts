import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export class Product {
  id: number = 0;
  name: string = '';
  stock: number = 0;
  price: number = 0;
  active: boolean = true;
  date_added: string = new Date().toISOString()
}

@Injectable({
  providedIn: 'root'
})
export class SupermarketService {
  private readonly url = '/api/products';

  constructor(private http: HttpClient) {  }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.url}/getAll`)
  }

  getProduct(id: number): Observable<Product> {
    return this.http.post<Product>(`${this.url}/get`,{ id })
  }

  addProduct(product: Product): Observable<number> {
    return this.http.post<number>(`${this.url}/add`, product)
  }

  updateProduct(product: Product): Observable<number>{
    return this.http.put<number>(`${this.url}/update`, product)
  }

  deleteProduct(id: number): Observable<number>{
    return this.http.request<number>('DELETE', `${this.url}/delete`, { body: { id } });
  }

}

