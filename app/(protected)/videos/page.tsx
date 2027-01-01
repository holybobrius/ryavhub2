import { VideosHero } from "./components/VideosHero";
import { ChannelsList } from "./components/ChannelsList";
import { getChannelsList } from "@/features/videos/lib/getChannelsList";
import { AddChannelModalProvider } from "@/features/videos/lib/AddChannelModalProvider";
import { getUsersList } from "@/features/users/getUsersList";
import { VideoList } from "./components/VideoList";
import { getVideosList } from "@/features/videos/lib/getVideosList";
import { VideoModalProvider } from "@/features/videos/lib/ManageVideoModalProvider";
import { ManageVideoModal } from "@/features/videos/ui/ManageVideoModal";

export default async function VideoPage() {
  const channels = await getChannelsList();
  const videos = await getVideosList();
  const users = await getUsersList();

  return (
    <div className="flex flex-col">
      <VideoModalProvider>
        <VideosHero videoCount={videos.length} channelCount={channels.length} />
        <VideoList videos={videos} users={users} />
        <AddChannelModalProvider>
          <ChannelsList
            channels={channels.filter((channel) => channel !== null)}
            users={users}
          />
        </AddChannelModalProvider>
        <ManageVideoModal users={users} />
      </VideoModalProvider>
    </div>
  );
}
