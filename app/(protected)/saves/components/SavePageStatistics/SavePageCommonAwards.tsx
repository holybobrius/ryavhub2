import { SaveCommonAwardItem } from "@/features/saves/model/models";
import { Typography } from "@/shared/ui/Typography";
import { FC, Fragment } from "react";
import { SaveCommonAwardCard } from "../SaveCommonAwardCard/SaveCommonAwardCard";
import { Divider } from "@/shared/ui/Divider";

interface SavePageCommonAwardsProps {
  commonAwards: SaveCommonAwardItem[];
}

export const SavePageCommonAwards: FC<SavePageCommonAwardsProps> = ({
  commonAwards,
}) => {
  return (
    <div className="bg-surface-bg-surface p-inset-xl rounded-sm mb-space-3xl w-1/3">
      <Typography.Heading
        size="sm"
        className="text-stat-card-label-color mb-space-xl"
      >
        Общие заслуги
      </Typography.Heading>
      {commonAwards.map((award, index) => (
        <Fragment key={award.awardKey}>
          {index > 0 && <Divider className="my-space-lg" />}
          <SaveCommonAwardCard item={award} />
        </Fragment>
      ))}
    </div>
  );
};
