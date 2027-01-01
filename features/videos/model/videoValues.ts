import { z } from "zod";
import { parseVideoUrl } from "../lib/parseVideoUrl";

export const manageVideoSchema = z.object({
  userId: z.string().regex(/^\d+$/, "Выберите автора"),
  videoUrl: z
    .url({ protocol: /^https?$/ })
    .min(1, "URL не должно быть пустым")
    .max(150, "Максимальная длина URL 150 символов")
    .refine(
      (url) => parseVideoUrl(url) !== null,
      "Нужна ссылка вида youtube.com/watch?v=videoId",
    ),
});

export type ManageVideoValues = z.infer<typeof manageVideoSchema>;
