import "server-only";

export const fetchVideo = async (ref: { id: string; title?: string }) => {
  const params = new URLSearchParams({
    part: "snippet",
    id: ref.id,
    key: process.env.GOOGLE_API_KEY!,
  });

  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?${params}`,
  );
  if (!res.ok) throw new Error(`YouTube API: ${res.status}`);

  const video = (await res.json())?.items?.[0];
  return video
    ? { youtubeId: video.id, title: ref.title || video.snippet.title }
    : null;
};
