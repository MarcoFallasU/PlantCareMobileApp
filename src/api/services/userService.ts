import client from "@/api/client";
import { ROUTES } from "@/api/routes";

export interface User {
  id: string;
  nombre: string;
  apodo: string;
  email: string;
  image?: string;
  descripcion?: string;
  plantaFavorita?: string;
  cumpleanos?: string;
  racha?: number;
  cantidadAmigos?: number;
  privacidad?: string;
  categoriasPlantas?: string[];
  createdAt?: string;
}

export interface UserUpdate {
  nombre?: string;
  apodo?: string;
  descripcion?: string;
  plantaFavorita?: string;
  cumpleanos?: string;
  image?: string;
}

export const userService = {
  getById: async (userId: string): Promise<User> => {
    const { data } = await client.get<User>(ROUTES.USERS.BY_ID(userId));
    return data;
  },

  update: async (userId: string, payload: UserUpdate): Promise<User> => {
    const { data } = await client.put<User>(ROUTES.USERS.BY_ID(userId), payload);
    return data;
  },
};