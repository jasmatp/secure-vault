import { createContext } from "react";
import type { Secret } from "../types/vault";

export interface VaultContextType {
  isUnlocked: boolean;
  secrets: Secret[];
  unlockVault: (password: string) => void;
  lockVault: () => void;
  addSecret: (secret: Secret) => void;
  deleteSecret: (id: string) => void;
  search: string;
  setSearch: (value: string) => void;
}

export const VaultContext = createContext<VaultContextType | null>(null);
