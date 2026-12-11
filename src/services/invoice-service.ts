import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

import {
  CreateInvoiceRequest,
  GetInvoiceResponse,
  UpdateInvoiceRequest,
} from '../interfaces/invoice';

@Injectable({
  providedIn: 'root',
})
export class InvoiceService {
  private http = inject(HttpClient);
  private endpoint = `${environment.apiUrl}/Invoice`;

  // Listar Invoices
  getInvoice(): Observable<GetInvoiceResponse[]> {
    return this.http.get<GetInvoiceResponse[]>(`${this.endpoint}/GetTbInvoiceAll`);
  }

  // Obtener Invoice por ID
  getById(id: number): Observable<GetInvoiceResponse> {
    return this.http.get<GetInvoiceResponse>(`${this.endpoint}/GetTbInvoice/${id}`);
  }

  // Crear Invoice
  createInvoice(req: CreateInvoiceRequest): Observable<void> {
    return this.http.post<void>(`${this.endpoint}/Create`, req);
  }

  // Editar Invoice
  editInvoice(id: number, req: UpdateInvoiceRequest): Observable<void> {
    return this.http.put<void>(`${this.endpoint}/Edit/${id}`, req);
  }

  // Eliminar Invoice
  deleteInvoice(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/DeleteTbInvoice/${id}`);
  }
}
