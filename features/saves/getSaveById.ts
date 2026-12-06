import { db } from "@/lib/db";
import { AwardKey, Save } from "./model/models";
import { getSaveImages } from "./saveImages";

export const getSaveById = async (id: string): Promise<Save | null> => {
  const save = await db.gamesaves.findUnique({
    where: { id: parseInt(id) },
    include: {
      gamesave_awards: { include: { users: true } },
      gamesave_playtime: true,
      gamesave_common_stats: true,
    },
  });

  return save
    ? {
        id: save.id,
        name: save.name,
        images: await getSaveImages(save.id.toString()),
        year: save.year,
        version: save.version ?? "-",
        size: save.size,
        downloadUrl: save.download,
        statistics: {
          userAwards: save.gamesave_awards.map((award) => ({
            awardKey: award.award_key as AwardKey,
            value: award.value,
            userId: Number(award.user_id),
            userName: award.users.name,
            userMcUuid: award.users.mc_uuid,
            saveId: save.id,
          })),
          playTime: save.gamesave_playtime.map((playTime) => ({
            minutes: playTime.minutes,
            userId: Number(playTime.user_id),
            saveId: save.id,
          })),
          commonAwards: save.gamesave_common_stats.map((commonAward) => ({
            awardKey: commonAward.stat_key as AwardKey,
            value: commonAward.value,
            saveId: save.id,
          })),
        },
      }
    : null;
};
