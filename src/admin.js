import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";

export async function checkAdmin(user) {
  if (!user) return false;

  try {
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) return false;

    return userSnap.data().role === "admin";
  } catch (error) {
    console.error("Admin verification failed:", error);
    return false;
  }
}
