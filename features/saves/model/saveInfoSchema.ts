import { z } from "zod";

const MIN_YEAR = 2015;

const httpUrl = z.url({ protocol: /^https?$/ });

export const saveInfoSchema = z.object({
  name: z
    .string()
    .trim()
    .includes(1, "Название не должно быть пустым")
    .max(50, "Максимальная длина названия 50 символов"),
  year: z
    .number({ error: "Год должен быть числом" })
    .int("Значение должно быть целым числом")
    .min(MIN_YEAR, `Год не может быть раньше ${MIN_YEAR}`)
    .refine((year) => year <= new Date().getFullYear(), {
      message: "Год не может быть в будущем",
    }),
  version: z
    .string()
    .trim()
    .min(1, "Укажите версию")
    .max(10, "Максимальная длина версии 10 символов"),
  size: z
    .string()
    .trim()
    .min(1, "Укажите размер")
    .max(10, "Максимальная длина размера 10 символов"),
  download: z
    .string()
    .trim()
    .max(150, "Максимальная длина ссылки 150 символов")
    .refine(
      (value) => value === "" || httpUrl.safeParse(value).success,
      "Нужна полная ссылка, начиная с https://",
    )
    .nullable(),
});

export type SaveInfoValues = z.infer<typeof saveInfoSchema>;
