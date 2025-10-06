import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCuhUuVcYL3uYKE7ZX0Yti8auaK1fQ3Boo",
  authDomain: "medi-fusion.firebaseapp.com",
  projectId: "medi-fusion",
  storageBucket: "medi-fusion.firebasestorage.app",
  messagingSenderId: "1012242825135",
  appId: "1:1012242825135:web:1c0392057d6a20f5abb95a",
  measurementId: "G-P6Q9CHPP5J"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
