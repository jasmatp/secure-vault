export interface Secret {
  id: string;
  name: string;
  username: string;
  password: string;
  notes?: string;
}

export interface VaultState {
  isUnlocked: boolean;
  secrets: Secret[];
}
