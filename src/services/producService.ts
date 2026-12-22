import type {
  CreateProductRequest,
  GetProductResponse,
  UpdateProductRequest,
} from "../interfaces/product";

// Dirección base de la API
const endpoint = `${import.meta.env.VITE_API_URL}/Product`;

// Headers de autenticación JWT  guardar los webtoken
const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${sessionStorage.getItem("token")}`,
});

export const productService = {
  // Listar productos
  async getProduct(): Promise<GetProductResponse[]> {
    const response = await fetch(`${endpoint}/GetTbProductAll`, {
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error("Error fetching Products");
    }

    return response.json();
  },

  // Obtener producto por ID
  async getById(id: number): Promise<GetProductResponse> {
    const response = await fetch(`${endpoint}/GetTbProduct/${id}`, {
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error("Error fetching Products");
    }

    return response.json();
  },

  // Crear producto
  async createProduct(req: CreateProductRequest): Promise<void> {
    const response = await fetch(`${endpoint}/create`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(req),
    });

    if (!response.ok) {
      throw new Error("Error creating Products");
    }
  },

  // Actualizar producto
  async updateProduct(req: UpdateProductRequest): Promise<void> {
    const response = await fetch(`${endpoint}/Update`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(req),
    });

    if (!response.ok) {
      throw new Error("Error updating Product");
    }
  },

  // Eliminar producto
  async deleteProduct(id: number): Promise<void> {
    const response = await fetch(`${endpoint}/Delete/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error("Error deleting Product");
    }
  },
};
