import type { EncryptedPayload } from "../types/crypto";

const KEY = "secure-vault-data";

export const saveEncryptedVault = (data: EncryptedPayload) => {
  localStorage.setItem(KEY, JSON.stringify(data));
};

export const getEncryptedVault = (): EncryptedPayload | null => {
  const data = localStorage.getItem(KEY);
  return data ? (JSON.parse(data) as EncryptedPayload) : null;
};

export const clearVault = () => {
  localStorage.removeItem(KEY);
};
