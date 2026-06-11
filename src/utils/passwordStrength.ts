export const getPasswordStrength = (password: string) => {
  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) return "weak";
  if (score <= 4) return "medium";
  return "strong";
};

export const strengthConfig = {
  weak: {
    label: "Weak",
    color: "bg-red-500",
    width: "w-1/3",
  },
  medium: {
    label: "Medium",
    color: "bg-yellow-400",
    width: "w-2/3",
  },
  strong: {
    label: "Strong",
    color: "bg-green-500",
    width: "w-full",
  },
};
