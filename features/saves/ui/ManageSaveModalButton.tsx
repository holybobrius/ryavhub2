import { FC } from "react";
import { Save } from "../model/models";
import { useSaveModal } from "../lib/ManageSaveModalProvider";
import { Button } from "@/shared/ui/Button";
import { IconPencil, IconPlus } from "@/shared/ui/icons";

interface ManageSaveModalButtonProps {
  mode: "add" | "edit";
  save?: Save;
}

export const ManageSaveModalButton: FC<ManageSaveModalButtonProps> = ({
  mode,
  save,
}) => {
  const { openAddModal, openEditModal } = useSaveModal();

  if (mode === "edit") {
    return (
      <Button
        variant="soft"
        tone="tertiary"
        size="lg"
        disabled={!save}
        onClick={() => openEditModal(save!)}
        rightIcon={<IconPencil size={24} />}
      />
    );
  }

  return (
    <Button
      variant="soft"
      tone="tertiary"
      size="lg"
      onClick={() => openAddModal()}
      rightIcon={<IconPlus size={24} />}
    >
      Добавить сейв
    </Button>
  );
};
