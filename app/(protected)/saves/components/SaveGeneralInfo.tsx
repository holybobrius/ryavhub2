"use client";

import { SaveModalProvider } from "@/features/saves/lib/ManageSaveModalProvider";
import { Save } from "@/features/saves/model/models";
import { ManageSaveModal } from "@/features/saves/ui/ManageSaveModal";
import { ManageSaveModalButton } from "@/features/saves/ui/ManageSaveModalButton";
import { Button } from "@/shared/ui/Button";
import { Divider } from "@/shared/ui/Divider";
import { IconDownload } from "@/shared/ui/icons";
import { Typography } from "@/shared/ui/Typography";
import { FC } from "react";

interface SaveGeneralInfoProps {
  save: Save;
}

export const SaveGeneralInfo: FC<SaveGeneralInfoProps> = ({ save }) => {
  return (
    <SaveModalProvider>
      <div className="py-inset-sm px-inset-md bg-stat-card-bg flex gap-space-md w-[740px] rounded-sm">
        <div className="flex flex-col w-full">
          <Typography.Body size="sm" className="text-stat-card-label-color">
            Год
          </Typography.Body>
          <Typography.Heading size="sm">{save.year}</Typography.Heading>
        </div>
        <Divider orientation="vertical" />
        <div className="flex flex-col w-full">
          <Typography.Body size="sm" className="text-stat-card-label-color">
            Версия
          </Typography.Body>
          <Typography.Heading size="sm">{save.version}</Typography.Heading>
        </div>
        <Divider orientation="vertical" />
        <div className="flex flex-col w-full">
          <Typography.Body size="sm" className="text-stat-card-label-color">
            Размер
          </Typography.Body>
          <Typography.Heading size="sm">{save.size}</Typography.Heading>
        </div>
        <Divider orientation="vertical" />
        <div className="flex gap-space-md">
          <a
            href={save?.downloadUrl ?? ""}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              leftIcon={<IconDownload />}
              size="lg"
              tone="tertiary"
              variant="soft"
              disabled={!save?.downloadUrl}
            >
              Скачать
            </Button>
          </a>
          <ManageSaveModalButton mode="edit" save={save} />
        </div>
      </div>
      <ManageSaveModal />
    </SaveModalProvider>
  );
};
