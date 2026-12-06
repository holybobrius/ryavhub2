import { FC, ReactNode } from "react";
import { Typography } from "../Typography";
import { Tag } from "../Tag";
import { ExpandableSection } from "@/shared/ui/ExpandableSection";

interface ProgressProps {
  percent: number;
  isLeader?: boolean;
}

type ProgressListItem = {
  icon?: ReactNode;
  name: string;
  value: number;
  isUser: boolean;
  label?: string;
};

interface ProgressListProps {
  items: ProgressListItem[];
  visibleCount: number;
}

const clamp = (n: number, min: number, max: number) => {
  return Math.min(max, Math.max(min, n));
};

export const Progress: FC<ProgressProps> = ({ percent, isLeader }) => {
  return (
    <div className="flex-1">
      <div className="h-8">
        <div
          data-leader={isLeader || undefined}
          className="h-full bg-lb-track-bar-default data-leader:bg-lb-track-bar-leader rounded-full"
          style={{ width: `${clamp(percent, 0, 100)}%` }}
        />
      </div>
    </div>
  );
};

export const ProgressList: FC<ProgressListProps> = ({
  items,
  visibleCount,
}) => {
  const max = Math.max(...items.map((item) => item.value));

  const sortedItems = [...items].sort((a, b) => b.value - a.value);

  const mapped = sortedItems.map((item) => ({
    ...item,
    percent: max > 0 ? (item.value / max) * 100 : 0,
  }));

  return (
    <ExpandableSection
      as="ul"
      className="grid grid-cols-[auto_1fr_auto] gap-x-space-md"
      visibleCount={visibleCount}
      items={mapped.map((item, index) => (
        <li
          key={item.name}
          data-bright={index % 2 === 0 || undefined}
          data-leader={item.value === max || undefined}
          className="group col-span-3 h-64 grid grid-cols-subgrid items-center py-inset-sm px-inset-md data-bright:bg-lb-track-zebra-bg"
        >
          <div className="flex gap-8 items-center">
            {item.icon}
            <Typography.Body
              size="sm"
              className="text-lb-track-nick-color-muted group-data-leader:text-lb-track-nick-color"
            >
              {item.name}
            </Typography.Body>
            {item.isUser && <Tag type="tinted">ВЫ</Tag>}
          </div>
          <Progress
            key={item.name}
            percent={item.percent}
            isLeader={item.value === max}
          />
          {item.label && (
            <Typography.Body
              size="lg"
              className="text-lb-track-value-color group-data-leader:text-lb-track-value-color-leader"
            >
              {item.label}
            </Typography.Body>
          )}
        </li>
      ))}
    />
  );
};

export default ProgressList;
