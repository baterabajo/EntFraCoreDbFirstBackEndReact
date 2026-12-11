export interface CreateClientRequest {
  name: string;
}

export interface UpdateClientRequest {
  id: number;
  name: string;
}

export interface GetClientResponse {
  id: number;
  name: string;
}
