import { Save } from "@/features/saves/model/models";
import { EmptyState } from "@/shared/ui/EmptyState";
import { IconSmileySad } from "@/shared/ui/icons";
import { FC } from "react";
import { SaveUserAwardCard } from "../SaveUserAwardCard/SaveUserAwardCard";
import { Typography } from "@/shared/ui/Typography";
import { AddSaveStatisticModalButton } from "@/features/saves/ui/AddSaveStatisticModalEmptyButton";
import { saveUserAwards } from "@/features/saves/model/saveUserAwards";
import { SavePagePlayTime } from "./SavePagePlayTime";
import { ExpandableSection } from "../../../../../shared/ui/ExpandableSection";
import { SavePageCommonAwards } from "./SavePageCommonAwards";

interface SavePageStatisticsProps {
  save: Save;
}

export const SavePageStatistics: FC<SavePageStatisticsProps> = ({ save }) => {
  return (
    <section>
      <div className="flex justify-between mb-space-3xl">
        <Typography.Heading size="xl" as="h2">
          Статистика
        </Typography.Heading>
        {save.statistics?.userAwards &&
          save.statistics.userAwards.length > 0 && (
            <AddSaveStatisticModalButton mode="edit" />
          )}
      </div>
      {save.statistics?.userAwards.length &&
      save.statistics.userAwards.length > 0 ? (
        <div>
          <div className="bg-surface-bg-surface p-inset-xl rounded-sm mb-space-3xl">
            <Typography.Heading
              size="sm"
              className="text-stat-card-label-color mb-space-xl"
            >
              Достижения
            </Typography.Heading>
            <ExpandableSection
              visibleCount={6}
              className="grid grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-3 gap-space-md"
              items={saveUserAwards.map((item) => {
                const award = save.statistics?.userAwards.find(
                  (award) => award.awardKey === item.key,
                );

                return (
                  <SaveUserAwardCard
                    key={item.key}
                    awardKey={item.key}
                    item={award ?? null}
                  />
                );
              })}
            />
          </div>
          <div className="flex items-start gap-space-md">
            <SavePagePlayTime playTime={save.statistics.playTime} />
            <SavePageCommonAwards commonAwards={save.statistics.commonAwards} />
          </div>
        </div>
      ) : (
        <div className="bg-surface-bg-surface p-inset-xl rounded-sm">
          <Typography.Heading
            size="sm"
            className="text-stat-card-label-color mb-space-xl"
          >
            Достижения, рейтинг и общие заслуги
          </Typography.Heading>
          <EmptyState
            title="Тут пусто"
            description="Загрузи файл со статистикой,
чтобы добавить раздел"
            icon={<IconSmileySad />}
            action={<AddSaveStatisticModalButton mode="add" />}
          />
        </div>
      )}
    </section>
  );
};
