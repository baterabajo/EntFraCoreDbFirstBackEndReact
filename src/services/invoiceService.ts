import type {
  CreateInvoiceRequest,
  GetInvoiceResponse,
  UpdateInvoiceRequest,
} from "../interfaces/invoice";

// Dirección base de la API
const endpoint = `${import.meta.env.VITE_API_URL}/Invoice`;

// Headers con autenticación JWT
const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${sessionStorage.getItem("token")}`,
});

export const invoiceService = {
  // Obtener todas las facturas
  async getInvoice(): Promise<GetInvoiceResponse[]> {
    const response = await fetch(`${endpoint}/GetTbInvoiceAll`, {
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error("Error fetching Invoices");
    }

    return response.json();
  },

  // Obtener factura por ID
  async getById(id: number): Promise<GetInvoiceResponse> {
    const response = await fetch(`${endpoint}/GetTbInvoice/${id}`, {
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error("Error fetching Invoice");
    }

    return response.json();
  },

  // Crear factura
  async createInvoice(req: CreateInvoiceRequest): Promise<void> {
    const response = await fetch(`${endpoint}/Create`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(req),
    });

    if (!response.ok) {
      throw new Error("Error creating Invoice");
    }
  },

  // Editar factura
  async editInvoice(req: UpdateInvoiceRequest): Promise<void> {
    const response = await fetch(`${endpoint}/Edit`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(req),
    });

    if (!response.ok) {
      throw new Error("Error updating Invoice");
    }
  },

  // Eliminar factura
  async deleteInvoice(id: number): Promise<void> {
    const response = await fetch(`${endpoint}/DeleteTbInvoice/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error("Error deleting Invoice");
    }
  },
};
