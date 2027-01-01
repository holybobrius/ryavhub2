export interface Channel {
  id: string;
  name: string;
  youtubeId: string;
  imageUrl: string;
  handle: string;
  channelUrl: string;
  user: {
    name: string;
    avatarUrl: string;
  };
}

export interface Video {
  id: string;
  name: string;
  thumbnailUrl: string;
  publishedAt: string;
  url: string;
  user: {
    id: number;
    name: string;
    avatarUrl: string;
  };
}
