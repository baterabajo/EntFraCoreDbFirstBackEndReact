import { API_URL } from "./api";
import type { LoginRequest, LoginResponse } from "../interfaces/login";

export const authService = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await fetch(`${API_URL}/Auth/Login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Error de autenticación");
    }

    console.log(response);

    return (await response.json()) as LoginResponse;
  },
};
