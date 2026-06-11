import { useState } from "react";
import { useVault } from "../hooks/useVault";
import { useToast } from "../hooks/useToast";
import type { Secret } from "../types/vault";

export const SecretCard = ({ secret }: { secret: Secret }) => {
  const { deleteSecret } = useVault();
  const [show, setShow] = useState(false);
  const { showToast } = useToast();
  const [passwordVisible, setPasswordVisible] = useState(false);

  // Copy the secret password to the clipboard, then briefly reveal it in the UI.
  const copyPassword = async () => {
    await navigator.clipboard.writeText(secret.password);

    showToast("Password copied 📋", "info");

    setPasswordVisible(true);

    setTimeout(() => {
      setPasswordVisible(false);
    }, 3000);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h3 className="font-bold wrap-break-word">{secret.username}</h3>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShow(!show)}
            className="text-xs bg-gray-200 px-2 py-1 rounded"
          >
            {show ? "Hide" : "Show"}
          </button>

          <button
            onClick={() => deleteSecret(secret.id)}
            className="text-xs bg-red-500 text-white px-2 py-1 rounded"
          >
            Delete
          </button>
        </div>
      </div>

      {show && (
        <div className="mt-4 pt-4 border-t space-y-3 text-sm text-left">
          <div className="flex">
            <p className="w-20 text-xs text-gray-500">Name:</p>
            <p className="font-medium">{secret.name}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <p className="w-full sm:w-20 text-xs text-gray-500">Password:</p>

            <p className="font-mono bg-gray-100 px-2 py-1 rounded flex-1 break-all">
              {passwordVisible ? secret.password : "••••••••••••"}
            </p>

            <button
              onClick={copyPassword}
              className="text-xs text-green-600 hover:underline"
            >
              Copy
            </button>
          </div>

          {secret.notes && (
            <div className="flex flex-col sm:flex-row sm:items-start gap-2">
              <p className="w-full sm:w-20 text-xs text-gray-500">Notes:</p>
              <p className="text-gray-700 wrap-break-word">{secret.notes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
