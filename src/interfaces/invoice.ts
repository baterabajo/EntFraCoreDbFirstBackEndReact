export interface GetInvoiceResponse {
  id: number;
  date: string | null;
  nameClient: string | null;
  total: number;
  products: DetailInvoiceResponse[];
}

// Crear factura
export interface CreateInvoiceRequest {
  date: string | null;
  idClient: number;
  products: DetailInvoiceRequest[];
}

// Editar factura
export interface UpdateInvoiceRequest {
  date: string | null;
  idClient: number;
  products: DetailInvoiceRequest[];
}

// Detalle para enviar al API (Create / Update)
export interface DetailInvoiceRequest {
  idProduct: number;
  quantity: number;
}

// Detalle que devuelve el API (Get)
export interface DetailInvoiceResponse {
  idProduct: number;
  nameProduct: string | null;
  quantity: number;
  price: number;
}
