"use client";

import { Button } from "@/shared/ui/Button";
import { IconChevronDown, IconChevronUp } from "@/shared/ui/icons";
import { FC, ReactNode, useState } from "react";

interface ExpandableSectionProps {
  items: ReactNode[];
  visibleCount: number;
  as?: "div" | "ul";
  className?: string;
}

export const ExpandableSection: FC<ExpandableSectionProps> = ({
  items,
  visibleCount,
  as: Tag = "div",
  className,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const canExpand = items.length > visibleCount;
  const visible = isExpanded ? items : items.slice(0, visibleCount);

  return (
    <>
      <Tag className={`${className} mb-space-xl`}>{visible}</Tag>
      {canExpand && (
        <Button
          className="w-full"
          variant="outlined"
          tone="tertiary"
          size="lg"
          onClick={() => setIsExpanded((v) => !v)}
          rightIcon={isExpanded ? <IconChevronUp /> : <IconChevronDown />}
        >
          {isExpanded ? "Свернуть" : "Показать всех"}
        </Button>
      )}
    </>
  );
};
