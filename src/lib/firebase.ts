
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "emailwise-bagt5",
  "appId": "1:437254313233:web:542d92143b23b62bb768b0",
  "storageBucket": "emailwise-bagt5.firebasestorage.app",
  "apiKey": "AIzaSyDiSLVzf-X3xE8_K7aAnTS94ONVLiwK7qY",
  "authDomain": "emailwise-bagt5.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "437254313233"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
