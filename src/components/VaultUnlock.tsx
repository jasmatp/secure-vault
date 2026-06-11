import { useMemo, useState } from "react";
import { useVault } from "../hooks/useVault";
import { encryptData } from "../services/crypto.service";
import { saveEncryptedVault } from "../services/storage.service";
import { useToast } from "../hooks/useToast";

export const VaultUnlock = () => {
  const { unlockVault } = useVault();
  const { showToast } = useToast();

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Determine whether the vault needs to be created from scratch or unlocked.
  const isFirstTime = useMemo(
    () => !localStorage.getItem("secure-vault-data"),
    [],
  );

  // Handle both the initial vault creation flow and the normal unlock flow.
  const handleUnlock = async () => {
    if (!password.trim()) {
      showToast("Please enter a master password", "error");
      return;
    }

    try {
      setLoading(true);

      const existing = localStorage.getItem("secure-vault-data");

      if (!existing) {
        const encrypted = await encryptData([], password);

        saveEncryptedVault(encrypted);
      }

      await unlockVault(password);
      setPassword("");
    } catch (error) {
      console.error("Unlock error:", error);
      showToast("Unable to unlock vault", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 via-blue-50 to-slate-200 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-gray-100 p-8">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🔐</div>

          <h1 className="text-3xl font-bold text-gray-800">Secure Vault</h1>

          <p className="text-gray-500 mt-3 text-sm leading-relaxed">
            {isFirstTime
              ? "Create a master password to secure your encrypted vault."
              : "Enter your master password to unlock your encrypted vault."}
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
          <h3 className="font-semibold text-sm text-gray-700 mb-2">
            Security Features
          </h3>

          <ul className="space-y-1 text-sm text-gray-600">
            <li>✓ AES-256 encryption</li>
            <li>✓ Data stored locally in your browser</li>
            <li>✓ Protected by your master password</li>
            <li>✓ Auto-locks on page refresh</li>
          </ul>
        </div>

        <div className="space-y-4">
          <input
            type="password"
            placeholder="Enter Master Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleUnlock();
              }
            }}
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <button
            type="button"
            disabled={loading || !password.trim()}
            onClick={handleUnlock}
            className="w-full bg-blue-600 text-white p-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition"
          >
            {loading
              ? "Please wait..."
              : isFirstTime
                ? "Create Vault"
                : "Unlock Vault"}
          </button>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Your secrets are encrypted before being stored.
        </p>
      </div>
    </div>
  );
};
