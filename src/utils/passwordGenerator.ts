export const generatePassword = (length: number = 12) => {
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

  const all = upper + lower + numbers + symbols;

  const password: string[] = [];

  // ✅ ensure at least one from each category
  password.push(upper[Math.floor(Math.random() * upper.length)]);
  password.push(lower[Math.floor(Math.random() * lower.length)]);
  password.push(numbers[Math.floor(Math.random() * numbers.length)]);
  password.push(symbols[Math.floor(Math.random() * symbols.length)]);

  const array = new Uint8Array(length);
  crypto.getRandomValues(array);

  for (let i = password.length; i < length; i++) {
    password.push(all[array[i] % all.length]);
  }

  return password.sort(() => Math.random() - 0.5).join("");
};
