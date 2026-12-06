import { FC } from "react";

interface AwardIconProps {
  icon: string;
  size?: "sm" | "md" | "lg";
  inactive?: boolean;
}

const sizes = {
  sm: 48,
  md: 60,
  lg: 80,
};

export const AwardIcon: FC<AwardIconProps> = ({
  icon,
  size = "md",
  inactive = false,
}) => {
  const sizePx = sizes[size];

  const colorClasses = inactive
    ? "bg-icon-tile-bg-inactive border-icon-tile-border-color-inactive grayscale"
    : "bg-icon-tile-bg border-icon-tile-border-color";

  return (
    <div className={`rounded-md border-1 border-solid flex ${colorClasses}`}>
      <img
        src={`/save-awards/${icon}.webp`}
        alt={icon}
        width={sizePx}
        height={sizePx}
      />
    </div>
  );
};
