"use client";

import { User } from "@/features/auth/models";
import { useManageVideoModal } from "@/features/videos/lib/ManageVideoModalProvider";
import { Video } from "@/features/videos/model/model";
import { useVideoFilters } from "@/features/videos/model/useVideoFilters";
import { VideoCard } from "@/features/videos/ui/VideoCard";
import { Avatar } from "@/shared/ui/Avatar";
import { Button } from "@/shared/ui/Button";
import { Dropdown } from "@/shared/ui/Dropdown";
import {
  IconArrowSwitchHorizontal,
  IconPlus,
  IconUserProfile,
} from "@/shared/ui/icons";
import { Input } from "@/shared/ui/Input";
import { Typography } from "@/shared/ui/Typography";
import { FC } from "react";

interface VideoListProps {
  videos: Video[];
  users: User[];
}

export const VideoList: FC<VideoListProps> = ({ videos, users }) => {
  const { openAddModal } = useManageVideoModal();
  const {
    searchQuery,
    handleSearchChange,
    filteredVideos,
    selectedSort,
    handleSortChange,
    filteredAuthorId,
    handleAuthorChange,
  } = useVideoFilters(videos);

  return (
    <div className="flex flex-col gap-space-xl mb-layout-block">
      <Typography.Heading size="xl">Все видео</Typography.Heading>
      <div className="flex items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-md">
          <Input
            size="lg"
            placeholder="Поиск"
            className="w-[586px]"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
          <Button
            size="lg"
            variant="soft"
            tone="tertiary"
            rightIcon={<IconPlus />}
            onClick={openAddModal}
          >
            Добавить видео
          </Button>
        </div>
        <div className="flex items-center gap-space-sm">
          <Dropdown
            menu={[
              {
                key: "newest",
                label: "Новые",
                onClick: () => handleSortChange("newest"),
              },
              {
                key: "oldest",
                label: "Старые",
                onClick: () => handleSortChange("oldest"),
              },
            ]}
            leftIcon={<IconArrowSwitchHorizontal />}
            tone="tertiary"
            size="lg"
            variant="soft"
          >
            <span className="text-sm font-medium">
              {selectedSort === "newest" ? "Новые" : "Старые"}
            </span>
          </Dropdown>
          <Dropdown
            menu={users.map((user) => ({
              key: user.id.toString(),
              label: user.name,
              icon: <Avatar size={16} src={user.avatarUrl} shape="square" />,
              onClick: () => handleAuthorChange(user.id.toString()),
            }))}
            leftIcon={
              filteredAuthorId ? (
                <Avatar
                  size={16}
                  src={
                    users.find(
                      (user) => user.id.toString() === filteredAuthorId,
                    )?.avatarUrl
                  }
                  shape="square"
                />
              ) : (
                <IconUserProfile />
              )
            }
            tone="tertiary"
            size="lg"
            variant="soft"
          >
            <span className="text-sm font-medium">
              {filteredAuthorId
                ? users.find((user) => user.id.toString() === filteredAuthorId)
                    ?.name
                : "Автор"}
            </span>
          </Dropdown>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-space-md">
        {filteredVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
};
