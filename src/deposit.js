import {
  collection,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";

import { db } from "./firebase";

export async function requestDeposit(uid, amount, transactionId) {
  if (!uid) throw new Error("Please login first.");

  if (!Number.isFinite(amount) || amount < 1) {
    throw new Error("Minimum deposit is ₹1.");
  }

  if (!transactionId.trim()) {
    throw new Error("Transaction ID is required.");
  }

  const request = await addDoc(
    collection(db, "deposits"),
    {
      uid,
      amount,
      transactionId: transactionId.trim(),
      status: "pending",
      createdAt: serverTimestamp()
    }
  );

  return request.id;
}

export async function approveDeposit(depositId) {
  const depositRef = doc(db, "deposits", depositId);
  const depositSnap = await getDoc(depositRef);

  if (!depositSnap.exists()) {
    throw new Error("Deposit request not found.");
  }

  const deposit = depositSnap.data();

  if (deposit.status !== "pending") {
    throw new Error("This request has already been processed.");
  }

  const userRef = doc(db, "users", deposit.uid);

  await updateDoc(userRef, {
    wallet: (await getDoc(userRef)).data().wallet + deposit.amount
  });

  await updateDoc(depositRef, {
    status: "approved",
    approvedAt: serverTimestamp()
  });
}
