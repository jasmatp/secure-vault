import { useState, type ChangeEvent } from "react";
import { useVault } from "../hooks/useVault";
import { useToast } from "../hooks/useToast";
import { generatePassword } from "../utils/passwordGenerator";
import { getPasswordStrength, strengthConfig } from "../utils/passwordStrength";

interface SecretFormProps {
  onClose: () => void;
}

export const SecretForm = ({ onClose }: SecretFormProps) => {
  const { addSecret } = useVault();
  const { showToast } = useToast();
  const [showSuggest, setShowSuggest] = useState(false);

  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    notes: "",
  });

  // Generic form handler for both inputs and textarea elements.
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.username || !form.password) {
      showToast("All fields required", "error");
      return;
    }

    addSecret({
      id: crypto.randomUUID(),
      ...form,
    });

    showToast("Secret saved successfully", "success");

    setForm({
      name: "",
      username: "",
      password: "",
      notes: "",
    });
    onClose();
  };

  // Generate a strong password and copy it to the clipboard for convenience.
  const handleGenerate = () => {
    const pass = generatePassword(12);

    setForm({ ...form, password: pass });
    navigator.clipboard.writeText(pass);
    showToast("Password generated & copied 📋", "success");
  };

  const strength = getPasswordStrength(form.password || "");
  const config = strengthConfig[strength];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-xl">
        <h2 className="text-lg font-bold mb-3">Add Secret</h2>

        <div className="grid gap-2">
          <input
            name="name"
            placeholder="Name (e.g. Gmail)"
            className="w-full border p-2 rounded"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="username"
            placeholder="Username"
            className="w-full border p-2 rounded"
            value={form.username}
            onChange={handleChange}
          />

          <div className="relative">
            <input
              name="password"
              placeholder="Password"
              type="text"
              className="w-full border p-2 rounded pr-24"
              onFocus={() => setShowSuggest(true)}
              value={form.password}
              onChange={handleChange}
            />

            {showSuggest && !form.password && (
              <button
                type="button"
                onClick={handleGenerate}
                className="suggest-btn absolute right-2 top-1/2 -translate-y-1/2 text-xs bg-purple-600 text-white px-2 py-1 rounded"
              >
                Suggest
              </button>
            )}
          </div>

          {form.password && (
            <div className="mt-2">
              {/* Label */}
              <div className="flex justify-between text-xs mb-1">
                <span>Password Strength</span>
                <span
                  className={`font-semibold ${
                    strength === "weak"
                      ? "text-red-500"
                      : strength === "medium"
                        ? "text-yellow-600"
                        : "text-green-600"
                  }`}
                >
                  {config.label}
                </span>
              </div>

              {/* Bar background */}
              <div className="h-2 w-full bg-gray-200 rounded overflow-hidden">
                <div
                  className={`h-full ${config.color} ${config.width} transition-all duration-300 ease-in-out`}
                />
              </div>
            </div>
          )}
          <textarea
            name="notes"
            placeholder="Notes (optional)"
            className="border p-2 rounded"
            value={form.notes}
            onChange={handleChange}
          />

          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-blue-600 text-white p-2 rounded"
            >
              Save Secret
            </button>

            <button
              onClick={onClose}
              className="flex-1 bg-gray-300 p-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
