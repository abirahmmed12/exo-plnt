import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyARYkJlUeHiNZR_on--762JgdaLU18qokw",
  authDomain: "exo-p-4382f.firebaseapp.com",
  projectId: "exo-p-4382f",
  storageBucket: "exo-p-4382f.firebasestorage.app",
  messagingSenderId: "254877267195",
  appId: "1:254877267195:web:683412d6a0bec1621d6c5e",
  measurementId: "G-711XYG43NB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;