"use client";

import { Modal } from "@/shared/ui/Modal";
import { useSaveStatisticModal } from "../lib/SaveStatisticModalProvider";
import { Upload } from "@/shared/ui/Upload";
import { useRef, useState } from "react";
import { parseStatisticsFile } from "../lib/parseStatisticsFile";
import { SaveStatisticsFile } from "../model/saveStatisticsFileSchema";
import { addSaveStatistics } from "../actions/addSaveStatistics";

type FileState =
  | { status: "idle" }
  | { status: "checking"; file: File }
  | { status: "invalid"; file: File; error: string }
  | { status: "valid"; file: File; data: SaveStatisticsFile };

interface AddSaveStatisticModalProps {
  saveId: number;
}

export const AddSaveStatisticModal = ({
  saveId,
}: AddSaveStatisticModalProps) => {
  const { open, close } = useSaveStatisticModal();
  const [state, setState] = useState<FileState>({ status: "idle" });

  const uploadedFileRef = useRef<File | null>(null);

  const handleOk = async () => {
    if (state.status !== "valid") return false;
    const res = await addSaveStatistics({ body: state.data, saveId });
    if (!res.ok) return false;
  };

  const handleClose = () => {
    setState({ status: "idle" });
    uploadedFileRef.current = null;
    close();
  };

  const handleFilesChange = async (files: File[]) => {
    const file = files[0] ?? null;
    uploadedFileRef.current = file;

    if (!file) {
      setState({ status: "idle" });
      return;
    }

    setState({ status: "checking", file });
    const result = parseStatisticsFile(await file.text());

    if (uploadedFileRef.current !== file) return;

    setState(
      result.ok
        ? { status: "valid", file, data: result.data }
        : { status: "invalid", file, error: result.error },
    );
  };

  return (
    <Modal
      title="Импорт статистики"
      subtitle="Выберите JSON-файл для импорта. Данные будут добавлены к текущему сейву. Пример структуры можно посмотреть тут."
      open={open}
      onClose={handleClose}
      onOk={handleOk}
      okText="Продолжить"
      okButtonProps={{ disabled: state.status !== "valid" }}
    >
      <Upload
        maxSize={1 * 1024 * 1024}
        accept=".json"
        multiple={false}
        maxCount={1}
        onFilesChange={handleFilesChange}
        getItemState={(file) => {
          if (!("file" in state) || state.file !== file) return undefined;
          if (state.status === "valid") return { success: true };
          if (state.status === "invalid") return { error: state.error };
        }}
      />
    </Modal>
  );
};
