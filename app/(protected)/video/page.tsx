import { VideosHero } from "./components/VideosHero";
import { ChannelsList } from "./components/ChannelsList";
import { getChannelsList } from "@/features/videos/lib/getChannelsList";
import { AddChannelModalProvider } from "@/features/videos/lib/AddChannelModalProvider";
import { getUsersList } from "@/features/users/getUsersList";

export default async function VideoPage() {
  const channels = await getChannelsList();
  const users = await getUsersList();

  return (
    <div className="flex flex-col">
      <VideosHero videoCount={0} channelCount={channels.length} />
      <AddChannelModalProvider>
        <ChannelsList channels={channels} users={users} />
      </AddChannelModalProvider>
    </div>
  );
}
