"use client";

import { Modal } from "@/shared/ui/Modal";
import { useAddChannelModal } from "../lib/AddChannelModalProvider";
import { Input } from "@/shared/ui/Input";
import { Controller } from "react-hook-form";
import { Select } from "@/shared/ui/Select";
import { User } from "@/features/auth/models";
import { Avatar } from "@/shared/ui/Avatar";
import { addChannel } from "../actions/addChannel";

interface AddChannelModalProps {
  users: User[];
}

export const AddChannelModal = ({ users }: AddChannelModalProps) => {
  const { open, close, form } = useAddChannelModal();

  const handleOk = async () => {
    const valid = await form.trigger();
    if (!valid) return false;

    const values = form.getValues();

    const result = await addChannel(values);

    if (!result.ok) {
      form.setError("root", {
        message:
          result.error === "unauthorized"
            ? "Сессия истекла"
            : "Не удалось добавить канал",
      });

      return false;
    }

    return true;
  };

  return (
    <Modal
      title="Добавление канала"
      subtitle="Добавьте новый канал и укажите основные данные для его отображения на сайте."
      open={open}
      onClose={close}
      onOk={handleOk}
      okText="Добавить"
    >
      <div className="flex gap-space-md">
        <Input
          label="Ссылка на канал"
          {...form.register("channelUrl")}
          placeholder="https://www.youtube.com/@..."
          required
        />
        <Controller
          name="userId"
          control={form.control}
          render={({ field, fieldState }) => (
            <Select
              label="Автор"
              options={users.map((user) => ({
                label: user.name,
                value: String(user.id),
                icon: <Avatar src={user.avatarUrl} size={20} shape="square" />,
              }))}
              searchable
              required
              placeholder="Выберите владельца канала"
              value={field.value}
              onChange={(value) => field.onChange(value)}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      </div>
    </Modal>
  );
};
