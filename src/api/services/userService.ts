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
  lastWateredDate?: string;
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

export interface StreakCheckResult {
  racha: number;
  lastWateredDate: string | null;
}

export interface WaterResult {
  racha: number;
  incremented: boolean;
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

  checkStreak: async (userId: string): Promise<StreakCheckResult> => {
    const { data } = await client.post<StreakCheckResult>(
      ROUTES.USERS.CHECK_STREAK(userId)
    );
    return data;
  },

  registerWatering: async (userId: string): Promise<WaterResult> => {
    const response = await client.post<WaterResult>(ROUTES.USERS.WATER(userId));
    console.log("STATUS:", response.status);
    console.log("RAW DATA:", JSON.stringify(response.data));
    return response.data;
  },
};