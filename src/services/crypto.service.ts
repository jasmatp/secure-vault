import type { EncryptedPayload } from "../types/crypto";
import {
  arrayBufferToBase64,
  base64ToArrayBuffer,
} from "../utils/crypto.utils";

const encoder = new TextEncoder();
const decoder = new TextDecoder();

/**
 * Generate random salt (used for PBKDF2)
 */
export const generateSalt = (): Uint8Array<ArrayBuffer> => {
  return crypto.getRandomValues(new Uint8Array(16)) as Uint8Array<ArrayBuffer>;
};

/**
 * Generate random IV (used for AES-GCM)
 */
export const generateIV = (): Uint8Array<ArrayBuffer> => {
  return crypto.getRandomValues(new Uint8Array(12)) as Uint8Array<ArrayBuffer>;
};

/**
 * Derive AES key from master password using PBKDF2
 */
export const deriveKey = async (
  password: string,
  salt: Uint8Array<ArrayBuffer>,
): Promise<CryptoKey> => {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );

  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: salt.buffer as ArrayBuffer,
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    {
      name: "AES-GCM",
      length: 256,
    },
    false,
    ["encrypt", "decrypt"],
  );
};

/**
 * Encrypt data using AES-GCM
 */
export const encryptData = async <T>(
  data: T,
  password: string,
): Promise<EncryptedPayload> => {
  const salt = generateSalt();
  const iv = generateIV();

  const key = await deriveKey(password, salt);

  const encodedData = encoder.encode(JSON.stringify(data));

  const cipherBuffer = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
    },
    key,
    encodedData,
  );

  return {
    cipherText: arrayBufferToBase64(cipherBuffer),
    iv: arrayBufferToBase64(iv),
    salt: arrayBufferToBase64(salt),
  };
};

/**
 * Decrypt data using AES-GCM
 */
export const decryptData = async <T = unknown>(
  payload: EncryptedPayload,
  password: string,
): Promise<T> => {
  const salt = new Uint8Array(base64ToArrayBuffer(payload.salt));

  const iv = new Uint8Array(base64ToArrayBuffer(payload.iv));

  const key = await deriveKey(password, salt);

  const cipherBuffer = base64ToArrayBuffer(payload.cipherText);

  const plainBuffer = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv,
    },
    key,
    cipherBuffer,
  );

  const decoded = decoder.decode(plainBuffer);

  return JSON.parse(decoded) as T;
};
