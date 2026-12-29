"use client";

import { SaveListItem as SaveListItemType } from "@/features/saves/model/models";
import { IconSearch } from "@/shared/ui/icons";
import { Input } from "@/shared/ui/Input";
import { FC, useDeferredValue, useState } from "react";
import { SaveListItem } from "./SaveListItem/SaveListItem";
import { ManageSaveModalButton } from "@/features/saves/ui/ManageSaveModalButton";
import { SaveModalProvider } from "@/features/saves/lib/ManageSaveModalProvider";
import { ManageSaveModal } from "@/features/saves/ui/ManageSaveModal";
import { EmptyState } from "@/shared/ui/EmptyState";

interface SavesListProps {
  saves: SaveListItemType[];
  onSelectSave: (save: SaveListItemType) => void;
  selectedSaveId: string | null;
}

export const SavesList: FC<SavesListProps> = ({
  saves,
  onSelectSave,
  selectedSaveId,
}) => {
  const [search, setSearch] = useState("");

  const deferredSearch = useDeferredValue(search);

  const handleSearchChange = (search: string) => {
    setSearch(search);
  };

  const filteredSaves = saves.filter((save) =>
    save.name.toLowerCase().includes(deferredSearch.toLowerCase()),
  );

  return (
    <SaveModalProvider>
      <div className="relative w-full">
        <div className="absolute inset-0 flex flex-col gap-space-md">
          <div className="flex gap-space-md">
            <Input
              placeholder="Введите запрос"
              size="lg"
              leftIcon={<IconSearch size={24} />}
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
            <ManageSaveModalButton mode="add" />
          </div>
          {filteredSaves.length > 0 ? (
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto scrollbar-none">
              {filteredSaves.map((save) => (
                <SaveListItem
                  key={save.id}
                  save={save}
                  onSelect={onSelectSave}
                  selected={save.id?.toString() === selectedSaveId}
                />
              ))}
            </div>
          ) : (
            <div className="mt-space-lg">
              <EmptyState
                title="Нет сейвов"
                description="По такому запросу ничего не найдено"
                icon={<IconSearch size={24} />}
              />
            </div>
          )}
        </div>
      </div>
      <ManageSaveModal />
    </SaveModalProvider>
  );
};
