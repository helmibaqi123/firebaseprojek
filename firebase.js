// WAJIB: Polyfill random values (Firestore & Auth membutuhkan ini)
import "react-native-get-random-values";
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBD4VqOnDNhxqfAnmQZU0Ru8MwN-YutIZM",
  authDomain: "fir-cccae.firebaseapp.com",
  projectId: "fir-cccae",
  storageBucket: "fir-cccae.firebasestorage.app",
  messagingSenderId: "1040050898562",
  appId: "1:1040050898562:web:b52e27ba215ff27730969b"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
