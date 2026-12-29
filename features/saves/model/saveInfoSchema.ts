import { z } from "zod";

export const saveInfoSchema = z.object({
  name: z.string().trim().max(100, "Максимальная длина названия 100 символов"),
  year: z.number().int().positive("Год должен быть положительным числом"),
  version: z.string().trim().max(10, "Максимальная длина версии 10 символов"),
  size: z.string().trim().max(100, "Максимальная длина размера 20 символов"),
  download: z.string().trim().nullable(),
});

export type SaveInfoValues = z.infer<typeof saveInfoSchema>;
