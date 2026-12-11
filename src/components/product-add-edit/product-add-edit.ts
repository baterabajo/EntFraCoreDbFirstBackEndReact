import { Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { form, FormField, required } from '@angular/forms/signals';

import { CreateProductRequest, UpdateProductRequest } from '../../interfaces/product';

import { ProductService } from '../../services/product-service';

@Component({
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSelectModule,
    FormField,
  ],
  selector: 'app-Product-add-edit',
  styleUrl: './product-add-edit.scss',
  templateUrl: './product-add-edit.html',
})
export class ProductAddEdit {
  protected dialogRef = inject(MatDialogRef<ProductAddEdit>);

  private ProductsService = inject(ProductService);

  protected data = inject<{ idProduct?: number }>(MAT_DIALOG_DATA, { optional: true });
  protected isEditMode = signal<boolean>(false);

  private InicialData = {
    name: '',
    price: 0,
  };

  protected productModel = signal(this.InicialData);

  protected productForm = form(this.productModel, (field) => {
    required(field.name);
    required(field.price);
  });

  save(): void {
    const { name } = this.productForm().value();
    const { price } = this.productForm().value();

    if (this.isEditMode()) {
      const req: UpdateProductRequest = {
        id: this.data!.idProduct!,
        name: name,
        price: price,
      };

      this.ProductsService.updateProduct(req).subscribe({
        next: (resp) => {
          this.dialogRef.close(true);
        },
        error: (err) => {
          console.error(err);
        },
      });
    } else {
      const req: CreateProductRequest = {
        name: name,
        price: price,
      };

      this.ProductsService.createProduct(req).subscribe({
        next: (resp) => {
          this.dialogRef.close(true);
        },
        error: (err) => {
          console.error(err);
        },
      });
    }
  }

  close(): void {
    this.dialogRef.close(false);
  }

  ngOnInit(): void {
    console.log('idProduct:', this.data?.idProduct);
    console.log('Tipo:', typeof this.data?.idProduct);

    if (this.data?.idProduct) {
      this.isEditMode.set(true);

      this.ProductsService.getById(this.data.idProduct).subscribe({
        next: (resp) => {
          this.productModel.set({
            name: resp.name,
            price: resp.price,
          });
        },
        error: (err) => {
          console.error(err);
        },
      });
    }
  }
}
