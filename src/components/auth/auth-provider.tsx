"use client";

import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import AuthModal from "@/components/auth/auth-modal";

type AuthModalContextType = {
  openAuthModal: () => void;
  closeAuthModal: () => void;
};

const AuthModalContext = createContext<AuthModalContextType | null>(null);

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const value = useMemo(
    () => ({
      openAuthModal: () => setOpen(true),
      closeAuthModal: () => setOpen(false),
    }),
    []
  );

  return (
    <AuthModalContext.Provider value={value}>
      {children}
      <AuthModal open={open} onClose={() => setOpen(false)} />
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const context = useContext(AuthModalContext);

  if (!context) {
    throw new Error("useAuthModal must be used inside AuthModalProvider");
  }

  return context;
}