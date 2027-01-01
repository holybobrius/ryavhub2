"use client";

import Image from "next/image";
import { Typography } from "@/shared/ui/Typography";
import { StatCard } from "@/shared/ui/StatCard";
import { Button } from "@/shared/ui/Button";
import { IconPlus } from "@/shared/ui/icons";
import { useManageVideoModal } from "@/features/videos/lib/ManageVideoModalProvider";

const formatCount = (value: number) =>
  new Intl.NumberFormat("ru-RU").format(value);

interface VideosHeroProps {
  videoCount: number;
  channelCount: number;
}

export const VideosHero = ({ videoCount, channelCount }: VideosHeroProps) => {
  const { openAddModal } = useManageVideoModal();

  return (
    <section className="relative aspect-3/1 overflow-hidden rounded-lg mb-[92px]">
      <Image
        src="/video_bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="relative flex h-full justify-between p-[3.3333%]">
        <div className="flex flex-col gap-space-xl">
          <Typography.Display
            size="sm"
            as="h1"
            color="heading"
            className="uppercase laptop:text-display-md desktop-2xl:text-display-lg desktop-2xl:tracking-display-lg"
          >
            Наши видео
            <br />и каналы
          </Typography.Display>
          <Button
            size="lg"
            variant="filled"
            tone="secondary"
            rightIcon={<IconPlus />}
            className="w-fit"
            onClick={openAddModal}
          >
            Добавить видео
          </Button>
        </div>

        <div className="flex flex-col items-end gap-space-xl">
          <div className="flex gap-space-md">
            <StatCard label="Видео" value={formatCount(videoCount)} />
            <StatCard label="Авторы" value={formatCount(channelCount)} />
          </div>

          <Typography.Body size="lg" className="max-w-[586px]">
            Собираем все видео и нарезки с YouTube в одном месте, чтобы их было
            легко найти в любой момент. Ниже можно добавить свой канал или
            подписаться на других.
          </Typography.Body>
        </div>
      </div>
    </section>
  );
};
