import { z } from "zod";
import { parseChannelUrl } from "../lib/parseChannelUrl";

export const addChannelSchema = z.object({
  userId: z.string().regex(/^\d+$/, "Выберите автора"),
  channelUrl: z
    .url({ protocol: /^https?$/ })
    .min(1, "URL не должно быть пустым")
    .max(150, "Максимальная длина URL 150 символов")
    .refine(
      (url) => parseChannelUrl(url) !== null,
      "Нужна ссылка вида youtube.com/@name",
    ),
});

export type AddChannelValues = z.infer<typeof addChannelSchema>;
