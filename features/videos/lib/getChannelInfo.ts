export const getChannelInfo = async (
  youtubeId: string,
): Promise<{
  avatarUrl: string;
  userName: string;
  channelUrl: string;
  title: string;
} | null> => {
  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${youtubeId}&key=${process.env.GOOGLE_API_KEY}`,
    );

    if (!response.ok) return null;

    const data = await response.json();

    if (data.items.length === 0) return null;

    return {
      title: data.items[0].snippet.title,
      avatarUrl: data.items[0].snippet.thumbnails.default.url,
      userName: data.items[0].snippet.customUrl,
      channelUrl: `https://www.youtube.com/channel/${youtubeId}`,
    };
  } catch (error) {
    console.error(error);
    return null;
  }
};
