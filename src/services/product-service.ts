import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment.development';
import {
  CreateProductRequest,
  GetProductResponse,
  UpdateProductRequest,
} from '../interfaces/product';

import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);

  private endpoint = `${environment.apiUrl}/Product`;

  // Listar Productes
  getProduct(): Observable<GetProductResponse[]> {
    return this.http.get<GetProductResponse[]>(`${this.endpoint}/GetTbProductAll`);
  }

  // Obtener Producte por ID
  getById(id: number): Observable<GetProductResponse> {
    return this.http.get<GetProductResponse>(`${this.endpoint}/GetTbProduct/${id}`);
  }

  // Crear Producte
  createProduct(req: CreateProductRequest): Observable<void> {
    return this.http.post<void>(`${this.endpoint}/create`, req);
  }

  // Actualizar Producte
  updateProduct(req: UpdateProductRequest): Observable<void> {
    return this.http.put<void>(`${this.endpoint}/update`, req);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/Delete/${id}`);
  }
}
