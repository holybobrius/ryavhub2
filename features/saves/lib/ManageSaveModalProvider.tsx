"use client";

import { createContext, PropsWithChildren, useContext, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "../model/models";
import { saveInfoSchema, SaveInfoValues } from "../model/saveInfoSchema";
import dayjs from "dayjs";

type SaveModalTarget = { mode: "add" } | { mode: "edit"; save: Save };

type SaveModalContextType = {
  state: SaveModalTarget;
  openAddModal: () => void;
  openEditModal: (save: Save) => void;
  open: boolean;
  close: () => void;
  form: UseFormReturn<SaveInfoValues>;
};

const EMPTY: SaveInfoValues = {
  name: "",
  year: dayjs().year(),
  version: "",
  size: "",
  download: null,
};

const SaveModalContext = createContext<SaveModalContextType | null>(null);

export const SaveModalProvider = ({ children }: PropsWithChildren) => {
  const [target, setTarget] = useState<SaveModalTarget>({ mode: "add" });
  const [open, setOpen] = useState(false);

  const form = useForm<SaveInfoValues>({
    resolver: zodResolver(saveInfoSchema),
    defaultValues: EMPTY,
  });

  const openAddModal = () => {
    form.reset(EMPTY);
    setTarget({ mode: "add" });
    setOpen(true);
  };

  const openEditModal = (save: Save) => {
    form.reset({
      name: save.name,
      year: save.year,
      version: save.version ?? "",
      size: save.size ?? "",
      download: save.downloadUrl,
    });
    setTarget({ mode: "edit", save });
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    form.reset(EMPTY);
  };

  return (
    <SaveModalContext
      value={{ state: target, openAddModal, form, open, openEditModal, close }}
    >
      {children}
    </SaveModalContext>
  );
};

export const useSaveModal = () => {
  const context = useContext(SaveModalContext);
  if (!context) {
    throw new Error("useSaveModal must be used within a SaveModalProvider");
  }
  return context;
};
