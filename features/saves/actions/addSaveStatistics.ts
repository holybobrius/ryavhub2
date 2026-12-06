"use server";

import { db } from "@/lib/db";

import { isUnauthError } from "@/shared/errors/UnauthError";
import { revalidatePath } from "next/cache";
import {
  SaveStatisticsFile,
  saveStatisticsFileSchema,
} from "../model/saveStatisticsFileSchema";
import { validateSession } from "@/shared/model/validateSession";
import { cookies } from "next/headers";

interface Props {
  body: SaveStatisticsFile;
  saveId: number;
}

export const addSaveStatistics = async ({ body, saveId }: Props) => {
  const sessionId = (await cookies()).get("sessionId")?.value;

  const parsed = saveStatisticsFileSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: "invalid" };

  let awardRows = [];
  let playTimeRows = [];
  let commonAwardRows = [];

  try {
    await validateSession(sessionId);
    const users = await db.users.findMany({
      select: {
        id: true,
        mc_name: true,
      },
    });
    awardRows = parsed.data.awards.map((award) => {
      const userId = users.find(
        (user) => user.mc_name === award.leader?.nick,
      )?.id;

      if (!userId) return null;

      return {
        gamesave_id: saveId,
        award_key: award.key,
        value: award.leader?.value ?? 0,
        user_id: BigInt(userId),
      };
    });

    playTimeRows = parsed.data.time.players.map((item) => {
      const userId = users.find((user) => user.mc_name === item.nick)?.id;

      if (!userId) return null;

      return {
        gamesave_id: saveId,
        user_id: BigInt(userId),
        minutes: item.minutes ?? 0,
      };
    });

    commonAwardRows = parsed.data.general.map((award) => {
      return {
        gamesave_id: saveId,
        stat_key: award.key,
        value: award.value ?? 0,
      };
    });
    await db.$transaction([
      db.gamesave_awards.deleteMany({ where: { gamesave_id: saveId } }),
      db.gamesave_awards.createMany({
        data: awardRows.filter((row) => row !== null),
      }),

      db.gamesave_playtime.deleteMany({ where: { gamesave_id: saveId } }),
      db.gamesave_playtime.createMany({
        data: playTimeRows.filter((row) => row !== null),
      }),

      db.gamesave_common_stats.deleteMany({ where: { gamesave_id: saveId } }),
      db.gamesave_common_stats.createMany({
        data: commonAwardRows.filter((row) => row !== null),
      }),
    ]);
  } catch (error) {
    if (isUnauthError(error)) return { ok: false, error: "unauthorized" };
    throw error;
  }

  revalidatePath(`/saves/${saveId}`);

  return { ok: true };
};
