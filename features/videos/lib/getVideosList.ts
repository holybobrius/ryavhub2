import { db } from "@/lib/db";
import { Video } from "../model/model";
import { getUserById } from "@/features/users/getUsersList";
import { getVideosInfo } from "./getVideosInfo";

export const getVideosList = async (): Promise<Video[]> => {
  const videos = await db.videos.findMany({});

  const videoIds = videos.map((video) => video.youtube_id.toString());
  const videosInfo = await getVideosInfo(videoIds);

  return Promise.all(
    videos.map(async (video) => {
      const user = await getUserById(Number(video.created_by));
      return {
        id: video.id.toString(),
        url: `https://www.youtube.com/watch?v=${video.youtube_id}`,
        name:
          videosInfo.find((info) => info.id === video.youtube_id.toString())
            ?.name ?? video.title,
        thumbnailUrl:
          videosInfo.find((info) => info.id === video.youtube_id.toString())
            ?.thumbnailUrl ?? "",
        publishedAt:
          videosInfo.find((info) => info.id === video.youtube_id.toString())
            ?.publishedAt ?? "",
        user: {
          id: user?.id ?? 0,
          name: user?.name ?? "",
          avatarUrl: user?.avatarUrl ?? "",
        },
      };
    }),
  );
};
