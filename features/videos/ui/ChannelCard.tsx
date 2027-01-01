"use client";

import { Avatar } from "@/shared/ui/Avatar";
import { Channel } from "../model/model";
import { Typography } from "@/shared/ui/Typography";
import { Tag } from "@/shared/ui/Tag";
import { Button } from "@/shared/ui/Button";
import { IconLinkExternal } from "@/shared/ui/icons";

export const ChannelCard = ({ channel }: { channel: Channel }) => {
  return (
    <div className="flex flex-col px-inset-lg py-inset-xl bg-channel-card-bg rounded-xs items-center">
      <Avatar
        src={channel.imageUrl}
        size={64}
        shape="circle"
        className="mb-space-lg"
      />
      <Typography.Body size="md" className="mb-space-3xs">
        {channel.name}
      </Typography.Body>
      <Typography.Body
        className="text-channel-card-handle-color mb-space-md"
        size="md"
      >
        {channel.handle}
      </Typography.Body>
      <div className="flex items-center gap-space-xs mb-space-2xl">
        <Typography.Label
          size="md"
          className="text-channel-card-author-label-color"
        >
          Автор
        </Typography.Label>{" "}
        <Tag
          icon={<Avatar size={16} src={channel.user.avatarUrl} />}
          type="soft"
        >
          {channel.user.name}
        </Tag>
      </div>
      <a rel="noopener noreferrer" href={channel.channelUrl} target="_blank">
        <Button tone="tertiary" variant="soft" rightIcon={<IconLinkExternal />}>
          Подписаться
        </Button>
      </a>
    </div>
  );
};
