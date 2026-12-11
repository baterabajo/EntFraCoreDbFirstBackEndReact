export interface CreateProductRequest {
  name: string;
  price: number; // decimal: values beyond 2^53 lose precision in JavaScript
}

export interface UpdateProductRequest {
  id: number;
  name: string;
  price: number; // decimal: values beyond 2^53 lose precision in JavaScript
}

export interface GetProductResponse {
  id: number;
  name: string;
  price: number; // decimal: values beyond 2^53 lose precision in JavaScript
}
