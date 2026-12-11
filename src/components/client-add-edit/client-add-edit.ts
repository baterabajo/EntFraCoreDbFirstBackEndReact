import { Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { form, FormField, required } from '@angular/forms/signals';

import { CreateClientRequest, UpdateClientRequest } from '../../interfaces/client';

import { ClientService } from '../../services/client-service';

@Component({
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSelectModule,
    FormField,
  ],
  selector: 'app-client-add-edit',
  styleUrl: './client-add-edit.scss',
  templateUrl: './client-add-edit.html',
})
export class ClientAddEdit {
  protected dialogRef = inject(MatDialogRef<ClientAddEdit>);

  private clientsService = inject(ClientService);

  protected data = inject<{ idClient?: number }>(MAT_DIALOG_DATA, { optional: true });
  protected isEditMode = signal<boolean>(false);

  private InicialData = {
    name: '',
  };

  protected clientModel = signal(this.InicialData);

  protected clientForm = form(this.clientModel, (field) => {
    required(field.name);
  });

  save(): void {
    if (this.isEditMode()) {
      const { name } = this.clientForm().value();

      const req: UpdateClientRequest = {
        id: this.data!.idClient!,
        name: name,
      };

      this.clientsService.updateClient(req).subscribe({
        next: (resp) => {
          this.dialogRef.close(true);
        },
        error: (err) => {
          console.error(err);
        },
      });
    } else {
      const { name } = this.clientForm().value();

      const req: CreateClientRequest = {
        name: name,
      };

      this.clientsService.createClient(req).subscribe({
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
    console.log('idClient:', this.data?.idClient);
    console.log('Tipo:', typeof this.data?.idClient);

    if (this.data?.idClient) {
      this.isEditMode.set(true);

      this.clientsService.getById(this.data.idClient).subscribe({
        next: (resp) => {
          this.clientModel.set({
            name: resp.name,
          });
        },
        error: (err) => {
          console.error(err);
        },
      });
    }
  }
}
