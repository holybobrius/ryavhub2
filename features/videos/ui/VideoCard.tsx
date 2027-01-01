"use client";
import "dayjs/locale/ru";

import { Video } from "../model/model";
import { Typography } from "@/shared/ui/Typography";
import { Avatar } from "@/shared/ui/Avatar";
import dayjs from "dayjs";
import { useState } from "react";
import { Button } from "@/shared/ui/Button";
import { IconEdit02, IconLinkExternal } from "@/shared/ui/icons";
import { useManageVideoModal } from "../lib/ManageVideoModalProvider";

function formatVideoDate(date: Date): string {
  const d = dayjs(date).locale("ru");
  const month = d.format("MMM");

  return `${d.format("D")} ${month.charAt(0).toUpperCase()}${month.slice(1)} ${d.format("YYYY")} г.`;
}

export const VideoCard = ({ video }: { video: Video }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { openEditModal } = useManageVideoModal();

  const handleEdit = () => {
    openEditModal(video);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      className="flex flex-col bg-video-card-bg-default rounded-xs"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="w-full aspect-video bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${video.thumbnailUrl})` }}
      >
        {isHovered && (
          <div className="flex gap-space-md">
            <Button
              tone="secondary"
              leftIcon={<IconEdit02 />}
              onClick={handleEdit}
            ></Button>
            <a href={video.url} target="_blank" rel="noopener noreferrer">
              <Button tone="secondary" leftIcon={<IconLinkExternal />}></Button>
            </a>
          </div>
        )}
      </div>
      <div className="p-inset-md flex flex-col justify-between gap-space-sm">
        <Typography.Body size="lg">{video.name}</Typography.Body>
        <div className="flex items-center gap-x-space-2xs">
          <Avatar shape="square" size={32} src={video.user.avatarUrl} />
          <div className="flex flex-col">
            <Typography.Body size="sm">{video.user.name}</Typography.Body>
            <Typography.Label className="text-video-card-date-color" size="sm">
              {formatVideoDate(new Date(video.publishedAt))}
            </Typography.Label>
          </div>
        </div>
      </div>
    </div>
  );
};
