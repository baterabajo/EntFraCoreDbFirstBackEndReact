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

import { GetInvoiceResponse } from '../../interfaces/invoice';
import { InvoiceService } from '../../services/invoice-service';

import { InvoiceAddEdit } from '../invoice-add-edit/invoice-add-edit';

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
  selector: 'app-Invoice-list',
  styleUrl: './invoice-list.scss',
  templateUrl: './invoice-list.html',
})
export class InvoiceList implements OnInit, AfterViewInit {
  readonly dialog = inject(MatDialog);

  protected displayedColumns: string[] = [
    'id',
    'date',
    'nameClient',
    'total',
    //'products',
    'action',
  ];
  protected dataSource = new MatTableDataSource<GetInvoiceResponse>([]);
  protected InvoiceService = inject(InvoiceService);
  protected InvoiceList = signal<GetInvoiceResponse[]>([]);

  @ViewChild(MatPaginator)
  protected paginator!: MatPaginator;

  constructor() {
    effect(() => {
      this.dataSource.data = this.InvoiceList();
    });
  }
  private loadInvoices() {
    this.InvoiceService.getInvoice().subscribe({
      next: (data) => this.InvoiceList.set(data),
      // next: (data) => console.log(data),
      error: (error) => {
        console.error('Error fetching Invoices:', error);
        this.InvoiceList.set([]);
      },
    });
  }

  ngOnInit(): void {
    this.loadInvoices();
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
    const dialogRef = this.dialog.open(InvoiceAddEdit, {
      width: '1200px',
      height: 'auto',
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadInvoices();
      } else {
        console.log('Modal closed without result');
      }
    });
  }

  openEditModal(id: number) {
    const dialogRef = this.dialog.open(InvoiceAddEdit, {
      width: '1200px',
      height: 'auto',
      //disableClose: true,
      data: { idInvoice: id },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadInvoices();
      } else {
        console.log('Modal closed without result');
      }
    });
  }

  deleteInvoice(id: number) {
    if (confirm('Are you sure you want to delete this Invoice?')) {
      this.InvoiceService.deleteInvoice(id).subscribe({
        next: () => {
          console.log(`Invoice with ID ${id} deleted successfully.`);
          this.loadInvoices(); // Refresh the list after deletion
        },
        error: (error) => {
          console.error(`Error deleting Invoice with ID ${id}:`, error);
        },
      });
    }
  }
}
