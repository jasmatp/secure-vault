import { useState, type ReactNode } from "react";
import { VaultContext } from "./VaultContext";
import type { Secret } from "../types/vault";
import { encryptData, decryptData } from "../services/crypto.service";
import {
  saveEncryptedVault,
  getEncryptedVault,
} from "../services/storage.service";
import { useToast } from "../hooks/useToast";

export const VaultProvider = ({ children }: { children: ReactNode }) => {
  // Client-side vault state. The secrets array is encrypted before persistence,
  // and the master password is only kept in memory for the current session.
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [secrets, setSecrets] = useState<Secret[]>([]);
  const [masterPassword, setMasterPassword] = useState<string>("");
  const [search, setSearch] = useState("");
  const { showToast } = useToast();

  // Locking clears sensitive in-memory state without touching persisted data.
  const lockVault = () => {
    setIsUnlocked(false);
    setSecrets([]);
    setMasterPassword("");
    showToast("Vault locked 🔒", "info");
  };

  // Unlock flow handles both fresh setups and returning users.
  // For returning users, the encrypted vault is decrypted using the provided password.
  const unlockVault = async (password: string) => {
    try {
      const stored = getEncryptedVault();

      if (!stored) {
        // First time user → create empty vault
        const encrypted = await encryptData<Secret[]>([], password);
        saveEncryptedVault(encrypted);
        setSecrets([]);
        setMasterPassword(password);
        setIsUnlocked(true);

        showToast("Vault created successfully 🔐", "success");
        return;
      }
      // Existing user → decrypt vault
      const decrypted = await decryptData<Secret[]>(stored, password);
      setSecrets(decrypted);
      setMasterPassword(password);
      setIsUnlocked(true);
      showToast("Vault Unlocked 🔓", "success");
    } catch (error) {
      console.error("Unlock failed:", error);

      showToast("Incorrect master password", "error");

      setIsUnlocked(false);
      setMasterPassword("");
    }
  };

  // Persist changes by re-encrypting the full vault after every write.
  const addSecret = async (secret: Secret) => {
    const updated = [...secrets, secret];

    const encrypted = await encryptData(updated, masterPassword);

    saveEncryptedVault(encrypted);
    setSecrets(updated);
  };

  // Deletion also persists the updated encrypted vault and shows a confirmation prompt.
  const deleteSecret = async (id: string) => {
    const secret = secrets.find((s) => s.id === id);

    const confirmed = window.confirm(
      `Are you sure you want to delete "${secret?.name}"?`,
    );

    if (!confirmed) {
      return;
    }
    const updated = secrets.filter((s) => s.id !== id);

    const encrypted = await encryptData(updated, masterPassword);

    saveEncryptedVault(encrypted);
    setSecrets(updated);
    showToast("Secret deleted", "success");
  };

  return (
    <VaultContext.Provider
      value={{
        isUnlocked,
        secrets,
        unlockVault,
        lockVault,
        addSecret,
        deleteSecret,
        search,
        setSearch,
      }}
    >
      {children}
    </VaultContext.Provider>
  );
};
