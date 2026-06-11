# 🔐 Secure Vault (Frontend Password Manager)

A frontend-only secure vault application inspired by password managers such as Bitwarden and 1Password.

The application securely stores user secrets using client-side encryption powered by the Web Crypto API. All encryption and decryption operations occur within the browser, and no data is transmitted to any server.

---

## 🚀 Features

* 🔐 AES-GCM encryption using Web Crypto API
* 🔑 PBKDF2 key derivation from master password
* 💾 Encrypted storage in localStorage only
* 🔓 Lock / Unlock vault system
* ➕ Add / View / Delete secrets
* 🔍 Search secrets (in-memory only)
* 🔔 Toast notification system
* 🔐 Secure password generator
* 📊 Real-time password strength meter
* 📋 Copy password to clipboard
* 📱 Responsive UI built with Tailwind CSS

---

## 🛠 Tech Stack

* React
* TypeScript
* Vite
* Tailwind CSS
* Web Crypto API
* LocalStorage

---

## 📦 Setup Instructions

### Clone Repository

```bash
git clone <repository-url>
cd secure-vault
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

---

## 🏗 Architecture Decisions

### Client-Side Encryption

All encryption and decryption operations are performed in the browser using the Web Crypto API.

This ensures:

* No secrets leave the user's device
* No backend service is required
* Plaintext data is never persisted

### Context-Based State Management

React Context is used to manage:

* Vault unlock state
* Master password session
* Secrets stored in memory

This avoids unnecessary prop drilling and keeps vault-related logic centralized.

### Service Layer Separation

Business logic is separated into dedicated services:

* `crypto.service.ts` → Encryption / decryption logic
* `storage.service.ts` → LocalStorage operations

This improves maintainability and keeps UI components focused on presentation.

### Security-First Storage

Only encrypted vault payloads are stored in localStorage.

The application never stores:

* Master password
* Decrypted secrets
* Derived encryption keys

---

## 🔐 Security Model

### Encryption

* AES-GCM (256-bit)
* Authenticated encryption
* Random IV generated for every encryption operation

### Key Derivation

* PBKDF2
* SHA-256
* 100,000 iterations
* Random salt

### Storage

* Encrypted vault only
* Master password never stored
* Decrypted data exists only in memory during an active session

### Session Security

* Vault automatically locks on page refresh
* Sensitive state is cleared when locking the vault

---

## 📁 Project Structure

```text
src
├── components
├── hooks
├── context
├── services
├── utils
├── constants
├── types
```

---

## ⚠ Assumptions

* This is a frontend-only application and does not synchronize data across devices.
* localStorage is considered an acceptable storage mechanism for encrypted vault data.
* Users are responsible for remembering their master password.
* If the master password is forgotten, encrypted data cannot be recovered.
* The application is intended for demonstration and assessment purposes and is not a replacement for a production-grade password manager.

---

## 🎯 Future Improvements

* Edit existing secrets
* Categories and tags
* Export / import encrypted vault
* Session timeout auto-lock
* Dark mode
* Biometric authentication (where supported)
* Cloud synchronization via backend service

```
```
