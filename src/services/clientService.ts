import type {
  CreateClientRequest,
  GetClientResponse,
  UpdateClientRequest,
} from "../interfaces/client";

// Dirección base de la API
const endpoint = `${import.meta.env.VITE_API_URL}/Client`;

// Headers de autenticación JWT  guardar los webtoken
const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${sessionStorage.getItem("token")}`,
});

export const clientService = {
  // Listar clientes
  async getClients(): Promise<GetClientResponse[]> {
    const response = await fetch(`${endpoint}/GetTbClientAll`, {
      headers: getHeaders(),
    });
    if (!response.ok) {
      throw new Error("Error fetching clients");
    }

    return response.json();
  },

  // Obtener cliente por ID
  async getById(id: number): Promise<GetClientResponse> {
    const response = await fetch(`${endpoint}/GetTbClient/${id}`, {
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error("Error fetching client");
    }

    return response.json();
  },

  // Crear cliente
  async createClient(req: CreateClientRequest): Promise<void> {
    const response = await fetch(`${endpoint}/create`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(req),
    });

    if (!response.ok) {
      throw new Error("Error creating client");
    }
  },

  // Actualizar cliente
  async updateClient(req: UpdateClientRequest): Promise<void> {
    const response = await fetch(`${endpoint}/update/${req.id}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(req),
    });

    if (!response.ok) {
      throw new Error("Error updating client");
    }
  },

  // Eliminar cliente
  async deleteClient(id: number): Promise<void> {
    const response = await fetch(`${endpoint}/DeleteTbClient/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error("Error deleting client");
    }
  },
};
