import { db } from "@/lib/db";
import { Channel } from "../model/model";
import { getUserById } from "@/features/users/getUsersList";
import { getChannelInfo } from "./getChannelInfo";

export const getChannelsList = async (): Promise<(Channel | null)[]> => {
  const channels = await db.channels.findMany({});

  const result = await Promise.all(
    channels.map(async (channel) => {
      const user = await getUserById(Number(channel.user_id));
      const channelInfo = await getChannelInfo(channel.youtube_id);

      if (!channelInfo) return null;

      const { avatarUrl, userName, channelUrl, title } = channelInfo;

      return {
        id: channel.id.toString(),
        name: title,
        youtubeId: channel.youtube_id,
        imageUrl: avatarUrl,
        handle: userName,
        channelUrl: channelUrl,
        user: {
          name: user?.name ?? "",
          avatarUrl: user?.avatarUrl ?? "",
        },
      };
    }),
  );

  return result.filter((channel) => channel !== null);
};
