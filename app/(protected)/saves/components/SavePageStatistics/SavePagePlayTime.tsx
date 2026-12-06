import { getCurrentUser } from "@/features/auth/getCurrentUser";
import { SavePlayTimeItem } from "@/features/saves/model/models";
import { getUsersList } from "@/features/users/getUsersList";
import { Avatar } from "@/shared/ui/Avatar";
import { ProgressList } from "@/shared/ui/ProgressList/ProgressList";
import { Typography } from "@/shared/ui/Typography";
import { FC } from "react";

interface SavePagePlayTimeProps {
  playTime: SavePlayTimeItem[];
}

export const SavePagePlayTime: FC<SavePagePlayTimeProps> = async ({
  playTime,
}) => {
  const currentUser = await getCurrentUser();
  const users = await getUsersList();
  const items = playTime.map((item) => {
    const user = users.find((user) => user.id === item.userId);

    return {
      icon: <Avatar size={24} shape="square" src={user?.avatarUrl} />,
      name: user?.name ?? item.userId.toString(),
      value: item.minutes,
      isUser: currentUser?.id === item.userId,
      label: `${Math.floor(item.minutes / 60)} ч ${Math.floor(item.minutes % 60)} мин`,
    };
  });

  return (
    <div className="bg-surface-bg-surface p-inset-xl rounded-sm mb-space-3xl w-2/3">
      <Typography.Heading
        size="sm"
        className="text-stat-card-label-color mb-space-xl"
      >
        Рейтинг по времени
      </Typography.Heading>
      <ProgressList items={items} visibleCount={6} />
    </div>
  );
};
