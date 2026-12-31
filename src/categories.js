import { db } from "./firebase";

import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";

// GET ALL CATEGORIES
export async function getCategories() {
  const snapshot = await getDocs(
    collection(db, "categories")
  );

  return snapshot.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}

// ADD CATEGORY
export async function addCategory(name) {
  if (!name || !name.trim()) {
    throw new Error("Category name is required.");
  }

  return await addDoc(
    collection(db, "categories"),
    {
      name: name.trim(),
      createdAt: serverTimestamp()
    }
  );
}

// UPDATE CATEGORY
export async function updateCategory(id, name) {
  if (!id || !name || !name.trim()) {
    throw new Error("Invalid category details.");
  }

  await updateDoc(doc(db, "categories
