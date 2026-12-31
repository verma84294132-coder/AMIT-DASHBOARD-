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

// CREATE COUPON (ADMIN)
export async function createCoupon(code, discount, type = "percentage") {
  if (!code || !Number.isFinite(Number(discount)) || Number(discount) <= 0) {
    throw new Error("Invalid coupon details.");
  }

  if (!["percentage", "fixed"].includes(type)) {
    throw new Error("Invalid discount type.");
  }

  if (type === "percentage" && Number(discount) > 100) {
    throw new Error("Percentage discount cannot exceed 100.");
  }

  return await addDoc(collection(db, "coupons"), {
    code: code.trim().toUpperCase(),
    discount: Number(discount),
    type,
    active: true,
    createdAt: serverTimestamp()
  });
}

// APPLY COUPON
export async function applyCoupon(code, orderAmount) {
  if (!code || !Number.isFinite(Number(orderAmount)) || Number(orderAmount) <= 0) {
    throw new Error("Invalid coupon or order amount.");
  }

  const q = query(
    collection(db, "coupons"),
    where("code", "==", code
