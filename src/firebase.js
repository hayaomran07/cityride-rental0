import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDZ0R8xAFlYXShxgYVe8F6YUdTxstreDlU",
  authDomain: "cityride-bfdf7.firebaseapp.com",
  projectId: "cityride-bfdf7",
  storageBucket: "cityride-bfdf7.firebasestorage.app",
  messagingSenderId: "716656852088",
  appId: "1:716656852088:web:775d802c1deb33a3ca818d",
  measurementId: "G-E6C0LG6MRR"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);