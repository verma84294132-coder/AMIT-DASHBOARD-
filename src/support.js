import { db, auth } from "./firebase";

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  doc,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";

// CREATE SUPPORT TICKET
export async function createTicket(subject, message) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please login first.");
  }

  if (!subject || !message) {
    throw new Error("Subject and message are required.");
  }

  return await addDoc(collection(db, "support"), {
    userId: user.uid,
    email: user.email || "",
    subject,
    message,
    status: "Open",
    reply: "",
    createdAt: serverTimestamp()
  });
}

// GET USER SUPPORT TICKETS
export async function getUserTickets() {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please login first.");
  }

  const q = query(
    collection(db, "support"),
    where("userId", "==", user.uid),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}

// ADMIN GET ALL TICKETS
export async function getAllTickets() {
  const snapshot = await getDocs(
    collection(db, "support")
  );

  return snapshot.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}

//
