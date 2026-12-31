import { db } from "./firebase";

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";

import { auth } from "./firebase";

const RESELLER_PRICE = 49;

// APPLY FOR RESELLER
export async function applyReseller() {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please login first.");
  }

  const q = query(
    collection(db, "resellers"),
    where("userId", "==", user.uid)
  );

  const existing = await getDocs(q);

  if (!existing.empty) {
    throw new Error("Reseller application already exists.");
  }

  const request = await addDoc(
    collection(db, "resellers"),
    {
      userId: user.uid,
      email: user.email,
      price: RESELLER_PRICE,
      status: "Pending",
      createdAt: serverTimestamp()
    }
  );

  return request;
}

// CHECK RESELLER STATUS
export async function getResellerStatus(userId) {
  const q = query(
    collection(db, "resellers"),
    where("userId", "==", userId)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return null;
  }

  return snapshot.docs[0].data();
}

// ADMIN APPROVE RESELLER
export async function approveReseller(res
