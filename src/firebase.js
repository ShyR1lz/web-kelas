// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore"

import {getAuth, GoogleAuthProvider} from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyApKB7h5Z8kPRbAN8-LO6oQli1GJ5-71Do",
  authDomain: "webclass-3e8b8.firebaseapp.com",
  projectId: "webclass-3e8b8",
  storageBucket: "webclass-3e8b8.firebasestorage.app",
  messagingSenderId: "948080216463",
  appId: "1:948080216463:web:a94f2a26cd35981958a3fa",
  measurementId: "G-WBWDVPZ1L1"


};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();