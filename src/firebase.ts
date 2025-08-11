import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCTwrRFLYNRWuqPaHWjGkhSshYQuTVjsww",
  authDomain: "funnel-scripts.firebaseapp.com",
  projectId: "funnel-scripts",
  storageBucket: "funnel-scripts.firebasestorage.app",
  messagingSenderId: "660275630836",
  appId: "1:660275630836:web:5663bdab2cf803ce8a04a1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
