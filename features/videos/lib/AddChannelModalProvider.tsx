"use client";

import { createContext, PropsWithChildren, useContext, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addChannelSchema, AddChannelValues } from "../model/channelValues";

const EMPTY: AddChannelValues = {
  userId: "",
  channelUrl: "",
};

type AddChannelModalContext = {
  open: boolean;
  close: () => void;
  openModal: () => void;
  form: UseFormReturn<AddChannelValues>;
};

const AddChannelModalContext = createContext<AddChannelModalContext | null>(
  null,
);

export const AddChannelModalProvider = ({ children }: PropsWithChildren) => {
  const [open, setOpen] = useState(false);

  const form = useForm<AddChannelValues>({
    resolver: zodResolver(addChannelSchema),
    defaultValues: EMPTY,
  });

  const openModal = () => {
    form.reset(EMPTY);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    form.reset(EMPTY);
  };

  return (
    <AddChannelModalContext value={{ form, open, close, openModal }}>
      {children}
    </AddChannelModalContext>
  );
};

export const useAddChannelModal = () => {
  const context = useContext(AddChannelModalContext);
  if (!context) {
    throw new Error(
      "useAddChannelModal must be used within a AddChannelModalProvider",
    );
  }
  return context;
};
