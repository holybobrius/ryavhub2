"use client";

import { Input } from "@/shared/ui/Input";
import { Modal } from "@/shared/ui/Modal";
import { FC } from "react";
import { useFormState } from "react-hook-form";
import { useSaveModal } from "../lib/ManageSaveModalProvider";
import { addSave } from "../actions/addSave";
import { editSave } from "../actions/editSave";

export const ManageSaveModal: FC = () => {
  const { state, close, form, open } = useSaveModal();
  const { register, control } = form;
  const { errors } = useFormState({ control });

  const isCreateMode = state.mode === "add";

  const handleOk = async () => {
    const valid = await form.trigger();
    if (!valid) return false;

    const values = form.getValues();

    const result = isCreateMode
      ? await addSave(values)
      : await editSave(values, state.mode === "edit" ? state.save.id : 0);

    if (!result.ok) {
      form.setError("root", {
        message:
          result.error === "unauthorized"
            ? "Сессия истекла"
            : "Не удалось сохранить сохранение",
      });

      return false;
    }

    return true;
  };

  return (
    <Modal
      onClose={close}
      title={isCreateMode ? "Новый сейв" : "Редактирование сохранения"}
      subtitle={
        isCreateMode
          ? "Расскажи немного о сейве. Укажи название и добавь остальные данные, если они у тебя есть."
          : "Редактируй сохранение, укажи название, год и версию."
      }
      open={open}
      cancelText="Отмена"
      okText="Сохранить"
      onOk={handleOk}
      size="lg"
    >
      <div className="flex flex-col gap-space-md">
        <div className="flex gap-space-md">
          <Input
            label="Название сейва"
            placeholder="World"
            error={!!errors.name}
            helperText={errors.name?.message}
            {...register("name")}
            required
          />

          <Input
            label="Версия"
            placeholder="1.12"
            error={!!errors.version}
            helperText={errors.version?.message}
            {...register("version")}
            required
          />
        </div>
        <div className="flex gap-space-md">
          <Input
            label="Размер файла"
            placeholder="1.25GB"
            error={!!errors.size}
            helperText={errors.size?.message}
            {...register("size")}
            required
          />

          <Input
            label="Год начала игры"
            placeholder="2021"
            error={!!errors.year}
            helperText={errors.year?.message}
            {...register("year", { valueAsNumber: true })}
            required
          />
        </div>
        <Input
          label="Ссылка на сейв"
          placeholder="Ссылка на скачивание с облачного хранилища"
          helperText={errors.download?.message}
          {...register("download")}
        />
      </div>
    </Modal>
  );
};
