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

export type AddChannelValues = {
  userId: number;
  youtubeId: string;
};
