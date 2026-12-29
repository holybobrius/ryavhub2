import "server-only";

export const fetchChannel = async (
  ref: { id: string } | { forHandle: string },
) => {
  const params = new URLSearchParams({
    part: "snippet",
    ...ref,
    key: process.env.GOOGLE_API_KEY!,
  });

  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/channels?${params}`,
  );
  if (!res.ok) throw new Error(`YouTube API: ${res.status}`);

  const channel = (await res.json())?.items?.[0];

  return channel
    ? {
        youtubeId: channel.id,
      }
    : null;
};
