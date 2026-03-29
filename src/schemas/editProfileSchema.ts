import { z } from "zod";


export const editProfileSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(1, { message: "El nombre no puede estar vacío." }),

  apodo: z
    .string()
    .trim()
    .min(1, { message: "El apodo no puede estar vacío." }),

  descripcion: z
    .string()
    .trim()
    .min(1, { message: "La descripción no puede estar vacía." }),

  plantaFavorita: z
    .string()
    .trim()
    .min(1, { message: "La planta favorita no puede estar vacía." }),

  cumpleanos: z
    .string()
    .trim()
    .min(1, { message: "El cumpleaños no puede estar vacío." }),
});

export type EditProfileFormValues = z.infer<typeof editProfileSchema>;