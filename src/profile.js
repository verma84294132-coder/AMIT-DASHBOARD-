import { auth, db } from "./firebase";

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";

// CREATE USER PROFILE
export async function createProfile(user) {
  if (!user) {
    throw new Error("User not logged in.");
  }

  const profileRef = doc(db, "users", user.uid);

  await setDoc(profileRef, {
    uid: user.uid,
    email: user.email || "",
    name: user.displayName || "User",
    wallet: 0,
    role: "user",
    reseller: false,
    createdAt: serverTimestamp()
  }, { merge: true });

  return true;
}

// GET USER PROFILE
export async function getProfile(userId) {
  if (!userId) {
    throw new Error("User ID required.");
  }

  const profileRef = doc(db, "users", userId);
  const snapshot = await getDoc(profileRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data()
  };
}

// UPDATE USER NAME
export async function updateProfileName(name) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please login first.");
  }

  if (!name || !name.trim()) {
    throw new Error("Name is required.");
  }

  await updateDoc(doc(db, "
