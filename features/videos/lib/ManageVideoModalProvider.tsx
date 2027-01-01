"use client";

import { createContext, PropsWithChildren, useContext, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Video } from "../model/model";
import { manageVideoSchema, ManageVideoValues } from "../model/videoValues";
type VideoModalTarget = { mode: "add" } | { mode: "edit"; video: Video };

type VideoModalContextType = {
  state: VideoModalTarget;
  openAddModal: () => void;
  openEditModal: (video: Video) => void;
  open: boolean;
  close: () => void;
  form: UseFormReturn<ManageVideoValues>;
};

const EMPTY: ManageVideoValues = {
  userId: "",
  videoUrl: "",
};

const VideoModalContext = createContext<VideoModalContextType | null>(null);

export const VideoModalProvider = ({ children }: PropsWithChildren) => {
  const [target, setTarget] = useState<VideoModalTarget>({ mode: "add" });
  const [open, setOpen] = useState(false);

  const form = useForm<ManageVideoValues>({
    resolver: zodResolver(manageVideoSchema),
    defaultValues: EMPTY,
  });

  const openAddModal = () => {
    form.reset(EMPTY);
    setTarget({ mode: "add" });
    setOpen(true);
  };

  const openEditModal = (video: Video) => {
    form.reset({
      videoUrl: video.url,
      userId: String(video.user.id ?? ""),
    });
    setTarget({ mode: "edit", video });
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    form.reset(EMPTY);
  };

  return (
    <VideoModalContext
      value={{ state: target, openAddModal, form, open, openEditModal, close }}
    >
      {children}
    </VideoModalContext>
  );
};

export const useManageVideoModal = () => {
  const context = useContext(VideoModalContext);
  if (!context) {
    throw new Error(
      "useManageVideoModal must be used within a VideoModalProvider",
    );
  }
  return context;
};
