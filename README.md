# Vote Poll — Minecraft vs League of Legends

A simple React + Firestore poll. Users submit text responses and upvote others; responses sort by upvote count.

## Setup

### 1. Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a project (or use an existing one).
2. Add a **Web app** (Project settings → Your apps → Web).
3. Copy the `firebaseConfig` values into a `.env` file (copy from `.env.example`).

### 2. Firestore

1. In Firebase Console, open **Firestore Database** → **Create database** (start in **test mode** for local dev).
2. Collection name used by the app: `responses`
3. Each document has:
   - `text` (string) — the user's answer
   - `upvotes` (number) — vote count, starts at `0`
   - `createdAt` (timestamp) — optional, set on submit

**Test mode rules** (expire after 30 days; fine for learning):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2026, 6, 1);
    }
  }
}
```

For a longer-lived dev setup, allow read/write on `responses` only:

```
match /responses/{id} {
  allow read, write: if true;
}
```

### 3. Environment file

```bash
cp .env.example .env
```

Fill in your Firebase web app credentials.

### 4. Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## How it works

- **Submit**: `addDoc` writes a new document to the `responses` collection.
- **List**: `onSnapshot` listens for real-time updates; the UI sorts by `upvotes` descending.
- **Upvote**: `updateDoc` with `increment(1)` on the `upvotes` field.

No login or one-vote-per-user limits — kept minimal for learning.
