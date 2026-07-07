import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBpD7KQfWD1E7yuv9gvCVlqGchYvYNIkh4",
  authDomain: "jos-coffee-corner-backend.firebaseapp.com",
  projectId: "jos-coffee-corner-backend",
  storageBucket: "jos-coffee-corner-backend.firebasestorage.app",
  messagingSenderId: "1065249963128",
  appId: "1:1065249963128:web:466075dd838654804ac18d",
  measurementId: "G-61D9PJW7W2"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);