"use client";

import { User } from "@/features/auth/models";
import { useAddChannelModal } from "@/features/videos/lib/AddChannelModalProvider";
import { Channel } from "@/features/videos/model/model";
import { AddChannelModal } from "@/features/videos/ui/AddChannelModal";
import { ChannelCard } from "@/features/videos/ui/ChannelCard";
import { Button } from "@/shared/ui/Button";
import { IconPlus } from "@/shared/ui/icons";
import { Typography } from "@/shared/ui/Typography";

interface ChannelsListProps {
  channels: Channel[];
  users: User[];
}

export const ChannelsList = ({ channels, users }: ChannelsListProps) => {
  const { openModal } = useAddChannelModal();

  return (
    <div className="flex flex-col gap-space-xl">
      <div className="flex justify-between">
        <Typography.Heading size="xl">Каналы друзей</Typography.Heading>
        <Button
          variant="soft"
          tone="tertiary"
          size="lg"
          rightIcon={<IconPlus />}
          onClick={openModal}
        >
          Добавить канал
        </Button>
      </div>
      <div className="grid grid-cols-6 gap-space-md">
        {channels.map((channel) => (
          <ChannelCard key={channel.id} channel={channel} />
        ))}
      </div>
      <AddChannelModal users={users} />
    </div>
  );
};
