import { db } from "./firebase";

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  updateDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";

// SEND NOTIFICATION
export async function sendNotification(userId, title, message) {
  if (!title || !message) {
    throw new Error("Title and message are required.");
  }

  return await addDoc(collection(db, "notifications"), {
    userId: userId || "all",
    title,
    message,
    read: false,
    createdAt: serverTimestamp()
  });
}

// GET USER NOTIFICATIONS
export async function getNotifications(userId) {
  if (!userId) {
    throw new Error("Please login first.");
  }

  const q = query(
    collection(db, "notifications"),
    where("userId", "in", [userId, "all"]),
    orderBy("createdAt", "desc
