import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBX-YwWQG-SgmNZjZ0WUV3s6TmJZ7ReVfg",
  authDomain: "amit-dashboard-e0082.firebaseapp.com",
  projectId: "amit-dashboard-e0082",
  storageBucket: "amit-dashboard-e0082.firebasestorage.app",
  messagingSenderId: "198335936465",
  appId: "1:198335936465:web:be74261295950b0cb892f0",
  measurementId: "G-3PHM7PD3D1"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
