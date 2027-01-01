import "server-only";

type VideoInfo = {
  id: string;
  name: string;
  thumbnailUrl: string;
  publishedAt: string;
};

export const getVideosInfo = async (
  videoIds: string[],
): Promise<VideoInfo[]> => {
  const params = new URLSearchParams({
    part: "snippet",
    id: videoIds.join(","),
    key: process.env.GOOGLE_API_KEY ?? "",
  });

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
        thumbnails: { maxres: { url: string } };
        publishedAt: string;
      };
    }) => ({
      id: item.id,
      name: item.snippet.title,
      thumbnailUrl: item.snippet.thumbnails.maxres.url,
      publishedAt: item.snippet.publishedAt,
    }),
  );
};
