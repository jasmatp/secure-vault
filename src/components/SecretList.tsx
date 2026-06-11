import { useVault } from "../hooks/useVault";
import { SecretCard } from "./SecretCard";

export const SecretList = () => {
  const { secrets, search, setSearch } = useVault();

  if (secrets.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-10 text-center">
        <div className="text-4xl mb-2">🔐</div>

        <h3 className="text-lg font-semibold mb-2">No secrets stored yet</h3>

        <p className="text-gray-500">
          Add your first secret to get started securely.
        </p>
      </div>
    );
  }

  const filtered = secrets.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.username.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name or username..."
        className="w-full p-2 mb-3 border rounded"
      />

      {filtered.length === 0 ? (
        <p className="text-gray-500 text-center">No matching secrets</p>
      ) : (
        <div className="grid gap-4">
          {filtered.map((s) => (
            <SecretCard key={s.id} secret={s} />
          ))}
        </div>
      )}
    </div>
  );
};
