"use client";

import { Input } from "@/shared/ui/Input";
import { Modal } from "@/shared/ui/Modal";
import { Select } from "@/shared/ui/Select";
import { FC } from "react";
import { useManageVideoModal } from "../lib/ManageVideoModalProvider";
import { User } from "@/features/auth/models";
import { Avatar } from "@/shared/ui/Avatar";
import { Controller, useFormState } from "react-hook-form";
import { addVideo } from "../actions/addVideo";
import { editVideo } from "../actions/editVideo";

export const ManageVideoModal: FC<{ users: User[] }> = ({ users }) => {
  const { state, close, form, open } = useManageVideoModal();
  const { register, control } = form;
  const { errors } = useFormState({ control });

  const isCreateMode = state.mode === "add";

  const handleOk = async () => {
    const valid = await form.trigger();
    if (!valid) return false;

    const values = form.getValues();

    const result = isCreateMode
      ? await addVideo(values)
      : await editVideo(values, Number(state.video.id));

    if (!result.ok) {
      form.setError("root", {
        message:
          result.error === "unauthorized"
            ? "Сессия истекла"
            : "Не удалось сохранить видео",
      });

      return false;
    }

    return true;
  };

  return (
    <Modal
      onClose={close}
      title={isCreateMode ? "Новое видео" : "Редактирование видео"}
      subtitle={
        isCreateMode
          ? "Добавь видео, укажи пользователя и URL видео."
          : "Редактируй видео, укажи пользователя и URL видео."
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
            label="URL видео"
            placeholder="https://www.youtube.com/watch?v=videoId"
            error={!!errors.videoUrl}
            helperText={errors.videoUrl?.message}
            {...register("videoUrl")}
          />

          <Controller
            name="userId"
            control={control}
            render={({ field, fieldState }) => (
              <Select
                label="Автор"
                options={users.map((user) => ({
                  label: user.name,
                  value: String(user.id),
                  icon: (
                    <Avatar src={user.avatarUrl} size={20} shape="square" />
                  ),
                }))}
                searchable
                placeholder="Выберите пользователя"
                value={field.value}
                onChange={(value) => field.onChange(value)}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />
        </div>
      </div>
    </Modal>
  );
};
