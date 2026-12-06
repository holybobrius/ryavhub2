import z from "zod";
import { AWARD_KEYS } from "./models";

export const saveStatisticsFileSchema = z.object({
  general: z.array(
    z.object({ key: z.string(), value: z.number().int().nonnegative() }),
  ),
  awards: z.array(
    z.object({
      key: z.enum(AWARD_KEYS),
      leader: z
        .object({
          nick: z.string(),
          value: z.number().int().nonnegative(),
        })
        .nullable(),
    }),
  ),
  time: z
    .object({
      players: z.array(
        z.object({ nick: z.string(), minutes: z.number().int().nonnegative() }),
      ),
    })
    .loose(),
});

export type SaveStatisticsFile = z.infer<typeof saveStatisticsFileSchema>;
