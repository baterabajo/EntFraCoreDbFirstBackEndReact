import { Component, inject, ViewChild, AfterViewInit, signal, effect, OnInit } from '@angular/core';

import { CurrencyPipe } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog } from '@angular/material/dialog';

import { GetProductResponse } from '../../interfaces/product';
import { ProductService } from '../../services/product-service';
import { ProductAddEdit } from '../product-add-edit/product-add-edit';

@Component({
  imports: [
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    MatSortModule,
    MatTableModule,
    MatInputModule,
    MatFormFieldModule,
    CurrencyPipe,
  ],
  selector: 'app-product-list',
  styleUrl: './product-list.scss',
  templateUrl: './product-list.html',
})

//export class ProductList implements AfterViewInit, OnInit {
export class ProductList implements OnInit, AfterViewInit {
  readonly dialog = inject(MatDialog);

  protected displayedColumns: string[] = ['id', 'name', 'price', 'action'];
  protected dataSource = new MatTableDataSource<GetProductResponse>([]);
  protected ProductService = inject(ProductService);
  protected ProductList = signal<GetProductResponse[]>([]);

  @ViewChild(MatPaginator)
  protected paginator!: MatPaginator;

  constructor() {
    effect(() => {
      this.dataSource.data = this.ProductList();
    });
  }
  private loadProducts() {
    this.ProductService.getProduct().subscribe({
      next: (data) => this.ProductList.set(data),
      //next: (data) => console.log(data),
      error: (error) => {
        console.error('Error fetching Products:', error);
        this.ProductList.set([]);
      },
    });
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  openCreateModal() {
    const dialogRef = this.dialog.open(ProductAddEdit, {
      width: '400px',
      height: 'auto',
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadProducts();
      } else {
        console.log('Modal closed without result');
      }
    });
  }

  openEditModal(id: number) {
    const dialogRef = this.dialog.open(ProductAddEdit, {
      width: '400px',
      height: 'auto',
      disableClose: true,
      data: { idProduct: id },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadProducts();
      } else {
        console.log('Modal closed without result');
      }
    });
  }

  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this Product?')) {
      this.ProductService.deleteProduct(id).subscribe({
        next: () => {
          console.log(`Product with ID ${id} deleted successfully.`);
          this.loadProducts(); // Refresh the list after deletion
        },
        error: (error) => {
          console.error(`Error deleting Product with ID ${id}:`, error);
        },
      });
    }
  }
}
