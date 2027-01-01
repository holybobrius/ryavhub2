import { chunk } from "@/shared/lib/chunk";
import "server-only";

const CHUNK_SIZE = 50;

type VideoInfo = {
  id: string;
  name: string;
  thumbnailUrl: string;
  publishedAt: string;
};

type VideoThumbnail = {
  maxres?: { url: string };
  standard?: { url: string };
  high?: { url: string };
  medium?: { url: string };
  default: { url: string };
};

export const getVideosInfo = async (
  videoIds: string[],
): Promise<VideoInfo[]> => {
  const chunks = chunk(videoIds, CHUNK_SIZE);
  const results = await Promise.all(chunks.map(fetchVideosChunk));
  return results.flat();
};

const fetchVideosChunk = async (videoIds: string[]): Promise<VideoInfo[]> => {
  const params = new URLSearchParams({
    part: "snippet",
    id: videoIds.join(","),
    key: process.env.GOOGLE_API_KEY ?? "",
  });

  try {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?${params}`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) throw new Error(`YouTube API: ${res.status}`);

    const data = await res.json();

    return data.items.map(
      (item: {
        id: string;
        snippet: {
          title: string;
          thumbnails: VideoThumbnail;
          publishedAt: string;
        };
      }) => ({
        id: item.id,
        name: item.snippet.title,
        thumbnailUrl:
          item.snippet.thumbnails.maxres?.url ??
          item.snippet.thumbnails.standard?.url ??
          item.snippet.thumbnails.high?.url ??
          item.snippet.thumbnails.medium?.url ??
          item.snippet.thumbnails.default.url,
        publishedAt: item.snippet.publishedAt,
      }),
    );
  } catch (error) {
    console.error(error);
    return [];
  }
};
