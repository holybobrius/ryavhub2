"use client";

import { createContext, PropsWithChildren, useContext, useState } from "react";

type SaveStatisticModalContextType = {
  openAddModal: () => void;
  open: boolean;
  close: () => void;
};

const SaveStatisticModalContext =
  createContext<SaveStatisticModalContextType | null>(null);

export const SaveStatisticModalProvider = ({ children }: PropsWithChildren) => {
  const [open, setOpen] = useState(false);

  const openAddModal = () => {
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
  };

  return (
    <SaveStatisticModalContext value={{ openAddModal, open, close }}>
      {children}
    </SaveStatisticModalContext>
  );
};

export const useSaveStatisticModal = () => {
  const context = useContext(SaveStatisticModalContext);
  if (!context) {
    throw new Error("useQuoteModal must be used within a QuoteModalProvider");
  }
  return context;
};
