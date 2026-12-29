import { Save } from "@/features/saves/model/models";
import { Button } from "@/shared/ui/Button";
import { Carousel } from "@/shared/ui/Carousel/Carousel";
import { EmptyState } from "@/shared/ui/EmptyState";
import { IconCameraOff, IconEdit02 } from "@/shared/ui/icons";
import { Typography } from "@/shared/ui/Typography";
import { FC } from "react";

interface SaveImagesProps {
  save: Save;
}

export const SaveImages: FC<SaveImagesProps> = ({ save }) => {
  return (
    <section className="mb-96">
      <div className="flex justify-between mb-space-3xl">
        <Typography.Heading size="xl" as="h2">
          Скриншоты
        </Typography.Heading>
        <Button variant="outlined" tone="tertiary" leftIcon={<IconEdit02 />}>
          Редактировать
        </Button>
      </div>
      {save.images.length > 0 ? (
        <Carousel items={save.images.map((image) => ({ src: image }))} />
      ) : (
        <div className="mt-space-2xl">
          <EmptyState
            title="Тут пусто"
            description="Загрузи изображения, чтобы
они появились в этом разделе"
            icon={<IconCameraOff />}
          />
        </div>
      )}
    </section>
  );
};
