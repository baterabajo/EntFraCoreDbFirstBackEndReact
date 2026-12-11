import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

import { InvoiceService } from '../../services/invoice-service';
import { ClientService } from '../../services/client-service';
import { ProductService } from '../../services/product-service';

import { GetClientResponse } from '../../interfaces/client';
import { GetProductResponse } from '../../interfaces/product';

import {
  GetInvoiceResponse,
  DetailInvoiceResponse,
  DetailInvoiceRequest,
  CreateInvoiceRequest,
  UpdateInvoiceRequest,
} from '../../interfaces/invoice';

import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSelectModule,
    MatButtonModule,
    MatTableModule,
    CurrencyPipe,
    FormsModule,
  ],
  selector: 'app-invoice-add-edit',
  templateUrl: './invoice-add-edit.html',
  styleUrl: './invoice-add-edit.scss',
})
export class InvoiceAddEdit implements OnInit {
  protected dialogRef = inject(MatDialogRef<InvoiceAddEdit>);
  protected data = inject(MAT_DIALOG_DATA) as { idInvoice?: number };

  private invoiceService = inject(InvoiceService);
  private clientService = inject(ClientService);
  private productService = inject(ProductService);

  // Listas
  protected clients = signal<GetClientResponse[]>([]);
  protected products = signal<GetProductResponse[]>([]);

  // Datos de la factura
  protected invoiceDate = signal(
    (() => {
      const today = new Date();

      return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    })(),
  );

  protected selectedClient = signal<number | null>(null);

  // Producto seleccionado
  protected selectedProduct = signal<number | null>(null);
  protected quantity = signal<number>(1);
  protected productPrice = signal<number>(0);

  // Detalle de productos
  protected invoiceProducts = signal<DetailInvoiceResponse[]>([]);

  protected isEditMode = signal<boolean>(false);

  protected invoiceColumns: string[] = ['nameProduct', 'quantity', 'price', 'subtotal', 'action'];

  // Calcular total
  protected total = computed(() =>
    this.invoiceProducts().reduce((sum, item) => sum + item.quantity * item.price, 0),
  );

  ngOnInit(): void {
    this.loadClients();
    this.loadProducts();

    // Verificar si es edición
    if (this.data?.idInvoice) {
      this.isEditMode.set(true);
      this.loadInvoice(this.data.idInvoice);
    }
  }

  // Cargar clientes
  loadClients(): void {
    this.clientService.getClients().subscribe({
      next: (resp) => this.clients.set(resp),
      error: (err) => console.error(err),
    });
  }

  // Cargar productos
  loadProducts(): void {
    this.productService.getProduct().subscribe({
      next: (resp) => this.products.set(resp),
      error: (err) => console.error(err),
    });
  }

  // Obtener factura por ID
  loadInvoice(id: number): void {
    console.log(id);
    this.invoiceService.getById(id).subscribe({
      next: (resp: GetInvoiceResponse) => {
        this.invoiceDate.set(resp.date ?? '');
        this.selectedClient.set(this.clients().find((c) => c.name === resp.nameClient)?.id ?? null);
        this.invoiceProducts.set(resp.products);
      },
      error: (err) => console.error('Error al cargar factura:', err),
    });
  }

  close(): void {
    this.dialogRef.close(false);
  }

  // Agregar producto
  addProduct(): void {
    const product = this.products().find((p) => p.id === this.selectedProduct());

    if (!product || this.quantity() <= 0) {
      return;
    }

    const detail: DetailInvoiceResponse = {
      idProduct: product.id,
      nameProduct: product.name,
      quantity: this.quantity(),
      price: product.price,
    };

    this.invoiceProducts.update((items) => [...items, detail]);

    this.selectedProduct.set(null);
    this.quantity.set(1);
    this.productPrice.set(0);
  }

  selectedPrice(): number {
    return this.productPrice();
  }

  // Guardar factura: Create o Edit
  save(): void {
    if (this.selectedClient() === null || this.invoiceProducts().length === 0) {
      console.error('Selecciona un cliente y agrega al menos un producto');
      return;
    }

    const products: DetailInvoiceRequest[] = this.invoiceProducts().map((p) => ({
      idProduct: p.idProduct,
      quantity: p.quantity,
    }));

    if (this.isEditMode()) {
      const req: UpdateInvoiceRequest = {
        date: this.invoiceDate(),
        idClient: this.selectedClient()!,
        products: products,
      };

      this.invoiceService.editInvoice(this.data.idInvoice!, req).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.error('Error al editar la factura:', err),
      });
    } else {
      const req: CreateInvoiceRequest = {
        date: this.invoiceDate(),
        idClient: this.selectedClient()!,
        products: products,
      };

      this.invoiceService.createInvoice(req).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.error('Error al crear la factura:', err),
      });
    }
  }

  // Obtener precio del producto seleccionado
  onProductSelected(): void {
    const product = this.products().find((p) => p.id === this.selectedProduct());

    this.productPrice.set(product?.price ?? 0);
  }

  // Eliminar producto
  removeProduct(i: number): void {
    this.invoiceProducts.update((items) => items.filter((_, index) => index !== i));
  }
}
