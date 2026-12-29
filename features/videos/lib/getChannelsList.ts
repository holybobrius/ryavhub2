import { db } from "@/lib/db";
import { Channel } from "../model/model";
import { getUserById } from "@/features/users/getUsersList";
import { getChannelInfo } from "./getChannelInfo";

export const getChannelsList = async (): Promise<Channel[]> => {
  const channels = await db.channels.findMany({});

  return Promise.all(
    channels.map(async (channel) => {
      const user = await getUserById(Number(channel.user_id));
      const { avatarUrl, userName, channelUrl, title } = await getChannelInfo(
        channel.youtube_id,
      );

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
};
