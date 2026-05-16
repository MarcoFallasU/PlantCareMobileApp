import client from "@/api/client";
import { ROUTES } from "@/api/routes";

export interface Plant {
  id: string;
  userId: string;
  name: string;
  species?: string;
  category?: string;
  wateringDays?: number;
  lastWatered?: string;
  health?: "great" | "okay" | "needs-attention";
  image?: string;
}

export interface PlantUpdate {
  name?: string;
  species?: string;
  category?: string;
  wateringDays?: number;
  image?: string;
}

export const plantService = {
  getByUser: async (userId: string): Promise<Plant[]> => {
    const { data } = await client.get<Plant[]>(ROUTES.PLANTS.BY_USER(userId));
    return data;
  },

  update: async (plantId: string, payload: PlantUpdate): Promise<Plant> => {
    const { data } = await client.put<Plant>(ROUTES.PLANTS.BY_ID(plantId), payload);
    return data;
  },

  delete: async (plantId: string): Promise<void> => {
    await client.delete(ROUTES.PLANTS.BY_ID(plantId));
  },
  create: async (plant: Omit<Plant, "id">): Promise<Plant> => {
    const { data } = await client.post<Plant>(ROUTES.PLANTS.ALL, plant);
    return data;
  },
};