import { db } from "./firebase";

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp
} from "firebase/firestore";

// CREATE NEW ORDER
export async function createOrder(userId, product, quantity, totalPrice) {
  if (!userId) {
    throw new Error("Please login first.");
  }

  if (!product || !product.id) {
    throw new Error("Invalid product.");
  }

  if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
    throw new Error("Invalid quantity.");
  }

  if (!Number.isFinite(Number(totalPrice)) || Number(totalPrice) <= 0) {
    throw new Error("Invalid order amount.");
  }

  const orderData = {
    userId,
    productId: product.id,
    productName: product.name,
    quantity: Number(quantity),
    totalPrice: Number(totalPrice),
    status: "Pending",
    createdAt: serverTimestamp()
  };

  const orderRef = await addDoc(
    collection(db, "orders"),
    orderData
  );

  return orderRef;
}

// GET USER ORDER HISTORY
export async function getUserOrders(userId) {
  if (!userId) {
    throw new Error("User not logged in.");
  }

  const q = query(
    collection(db, "orders
