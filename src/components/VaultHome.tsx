import { useState } from "react";
import { useVault } from "../hooks/useVault";
import { SecretForm } from "./SecretForm";
import { SecretList } from "./SecretList";

export const VaultHome = () => {
  const { lockVault, secrets } = useVault();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 via-blue-50 to-slate-200 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Secure Vault 🔐
              </h1>

              <p className="text-gray-500 mt-1">
                Store and manage your secrets securely with client-side
                encryption.
              </p>

              <p className="text-sm text-blue-600 mt-2">
                {secrets.length} secret{secrets.length !== 1 ? "s" : ""} stored
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
              >
                + Add Secret
              </button>

              <button
                onClick={lockVault}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-lg font-medium transition"
              >
                🔒 Lock Vault
              </button>
            </div>
          </div>
        </div>

        {/* Security Banner */}
        <div className="bg-green-50 border border-green-100 rounded-xl p-4 mb-6">
          <p className="text-sm text-green-700">
            ✓ Your secrets are encrypted locally using AES encryption and never
            leave your browser.
          </p>
        </div>

        {/* Secret List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <SecretList />
        </div>

        {/* Modal */}
        {showForm && <SecretForm onClose={() => setShowForm(false)} />}
      </div>
    </div>
  );
};
