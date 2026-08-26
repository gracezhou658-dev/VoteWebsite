import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? 'AIzaSyAFDTa0puwLRcWuaCceiaktmDlzQuNXMA4',
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ??
    'votewebsite-747c6.firebaseapp.com',
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID ?? 'votewebsite-747c6',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ??
    'votewebsite-747c6.firebasestorage.app',
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '161389857568',
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ??
    '1:161389857568:web:5984a9ba6526f629f1a545',
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
