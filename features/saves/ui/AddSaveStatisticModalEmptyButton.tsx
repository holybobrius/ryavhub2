"use client";

import { Button } from "@/shared/ui/Button";
import { FC } from "react";
import { useSaveStatisticModal } from "../lib/SaveStatisticModalProvider";
import { IconEdit02, IconPlus } from "@/shared/ui/icons";

interface AddSaveStatisticModalButtonProps {
  mode?: "add" | "edit";
}

export const AddSaveStatisticModalButton: FC<
  AddSaveStatisticModalButtonProps
> = ({ mode = "add" }) => {
  const { openAddModal } = useSaveStatisticModal();

  return (
    <Button
      variant="outlined"
      tone="tertiary"
      leftIcon={mode === "add" ? <IconPlus /> : <IconEdit02 />}
      onClick={openAddModal}
    >
      {mode === "add" ? "Добавить" : "Редактировать"}
    </Button>
  );
};
