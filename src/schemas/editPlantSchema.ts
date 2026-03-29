import { z } from "zod";

export const editPlantSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "El nombre no puede estar vacío." }),

  species: z
    .string()
    .trim()
    .min(1, { message: "La especie no puede estar vacía." }),

  category: z
    .string()
    .trim()
    .min(1, { message: "La categoría no puede estar vacía." }),

  wateringDays: z
    .string()
    .trim()
    .min(1, { message: "Los días de riego no pueden estar vacíos." })
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Debe ser un número mayor a 0.",
    }),
});

export type EditPlantFormValues = z.infer<typeof editPlantSchema>;