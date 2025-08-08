// src/firebase.js

// Import required functions
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyC_DQNuieXZJDnhaK3FbcPrlUxuH0B9pv4",
  authDomain: "boundless-moment.firebaseapp.com",
  projectId: "boundless-moment",
  storageBucket: "boundless-moment.appspot.com",
  messagingSenderId: "98898219883",
  appId: "1:98898219883:web:655dcb84a457d6ccad322e",
  measurementId: "G-RXSYBEPM39",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app); 
const db = getFirestore(app);
export { auth, db };
export const storage = getStorage(app);