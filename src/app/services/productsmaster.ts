import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class Productsmaster {
  private api = `${environment.apiUrl}/MUsers`;


  constructor(private http: HttpClient) { }

  getProducts(): Observable<any> {
    return this.http.get(`${this.api}/GetAllProducts`);
  }

  getProduct(id: number): Observable<any> {
    return this.http.get(`${this.api}/GetProduct/${id}`);
  }

  addProduct(product: any): Observable<any> {
    return this.http.post(`${this.api}/AddProduct`, product, { responseType: 'text' });
  }

  updateProduct(id: number, product: any): Observable<any> {
    return this.http.put(`${this.api}/UpdateProduct/${id}`, product, { responseType: 'text' });
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.api}/DeleteProduct/${id}`, { responseType: 'text' });
  }



}
