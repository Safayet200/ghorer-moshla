import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Replace the following with your app's Firebase project configuration
// These can be found in your Firebase Console: 
// Project Settings > General > Your apps > SDK setup and configuration

const firebaseConfig = {
  apiKey: "AIzaSyDkzjwxidW8G69K9KjkjQytLx4H6pwsFqg",
  authDomain: "ghorer-moshla.firebaseapp.com",
  projectId: "ghorer-moshla",
  storageBucket: "ghorer-moshla.firebasestorage.app",
  messagingSenderId: "301420504205",
  appId: "1:301420504205:web:0d3c7c81c87e4f74146ec4",
  measurementId: "G-ZJ0H0B3B0M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

export default app;
