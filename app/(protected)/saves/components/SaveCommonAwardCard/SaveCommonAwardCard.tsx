import { getSaveCommonAwardInfo } from "@/features/saves/getSaveAwardInfo";
import { SaveCommonAwardItem } from "@/features/saves/model/models";
import { AwardIcon } from "@/shared/ui/AwardIcon/AwardIcon";
import { Typography } from "@/shared/ui/Typography";
import { FC } from "react";

interface SaveCommonAwardCardProps {
  item: SaveCommonAwardItem;
}

export const SaveCommonAwardCard: FC<SaveCommonAwardCardProps> = ({ item }) => {
  const awardInfo = getSaveCommonAwardInfo(item.awardKey);

  if (!awardInfo) return null;

  return (
    <div className="w-full">
      <div className="flex gap-space-sm items-center">
        <AwardIcon icon={awardInfo.icon} />
        <div className="flex flex-col">
          <Typography.Body size="sm" className="text-action-stat-label-color">
            {awardInfo.title}
          </Typography.Body>
          <Typography.Heading
            size="lg"
            className="text-action-stat-value-color"
          >
            {item.value.toLocaleString("ru")}
          </Typography.Heading>
        </div>
      </div>
    </div>
  );
};
