// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // <-- TAMBAHAN 1: Import getAuth

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBcn2YtYsMGJTz14Q43SFpbA4sPkDNLf-Y",
  authDomain: "ngawigarage-final.firebaseapp.com",
  projectId: "ngawigarage-final",
  storageBucket: "ngawigarage-final.firebasestorage.app",
  messagingSenderId: "472429394775",
  appId: "1:472429394775:web:3fad3d18b5e7c45d7e1c12"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// TAMBAHAN 2: Export auth agar bisa dipakai di file lain
export const auth = getAuth(app); 