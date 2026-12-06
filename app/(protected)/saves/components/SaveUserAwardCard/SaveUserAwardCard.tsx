import { getSaveAwardInfo } from "@/features/saves/getSaveAwardInfo";
import { SaveUserAwardItem } from "@/features/saves/model/models";
import { Divider } from "@/shared/ui/Divider";
import { Typography } from "@/shared/ui/Typography";
import { FC } from "react";
import { Avatar } from "@/shared/ui/Avatar";
import { AwardIcon } from "@/shared/ui/AwardIcon/AwardIcon";
import { getMCAvatarUrl } from "@/shared/lib/avatars";

interface SaveUserAwardCardProps {
  awardKey: string;
  item: SaveUserAwardItem | null;
}

export const SaveUserAwardCard: FC<SaveUserAwardCardProps> = ({
  item,
  awardKey,
}) => {
  const awardInfo = getSaveAwardInfo(awardKey);

  const isEmpty = !item;

  if (!awardInfo) return null;

  const value =
    item && item.awardKey === "nolife"
      ? `${Math.floor(item.value / 60).toLocaleString("ru")} ч`
      : item?.value.toLocaleString("ru");

  return (
    <div
      data-empty={isEmpty || undefined}
      className="group bg-nomination-card-bg border-nomination-card-border-color border-1 border-solid rounded-sm px-inset-xl pt-inset-xl pb-inset-md data-empty:bg-transparent"
    >
      <div className="flex items-center justify-between mb-space-xl">
        <div className="flex items-center gap-space-md">
          <AwardIcon icon={awardInfo.icon} inactive={isEmpty} />
          <div className="flex flex-col">
            <Typography.Body
              size="md"
              className="text-nomination-card-category-color group-data-empty:nomination-card-category-color-empty"
            >
              Номинация
            </Typography.Body>
            <Typography.Heading
              size="sm"
              className="group-data-empty:text-nomination-card-title-color-empty"
            >
              {awardInfo.title}
            </Typography.Heading>
          </div>
        </div>
        <Typography.Display
          size="sm"
          className="group-data-empty:text-nomination-card-value-color-empty"
        >
          {item ? value : "—"}
        </Typography.Display>
      </div>
      <Divider />
      <div className="flex items-center justify-between mt-space-md">
        {item?.userId ? (
          <div className="flex gap-8">
            <Avatar
              size={20}
              shape="square"
              src={getMCAvatarUrl(item.userMcUuid)}
            />
            <Typography.Body
              size="md"
              className="text-nomination-card-nick-color font-medium"
            >
              {item.userName}
            </Typography.Body>
          </div>
        ) : (
          <Typography.Body
            size="md"
            className="text-nomination-card-nick-color font-medium group-data-empty:text-nomination-card-nick-color-empty"
          >
            Никто :(
          </Typography.Body>
        )}
        <Typography.Body
          size="sm"
          className="text-nomination-card-desc-color group-data-empty:text-nomination-card-desc-color-empty"
        >
          {awardInfo.description}
        </Typography.Body>
      </div>
    </div>
  );
};
