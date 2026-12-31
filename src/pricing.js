import { db } from "./firebase";

import {
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

// DEFAULT PROFIT
export const DEFAULT_PROFIT = 20;

// GET PROFIT SETTINGS
export async function getProfitSettings() {
  const ref = doc(db, "settings", "profit");
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    return {
      profitType: "percentage",
      profitValue: DEFAULT_PROFIT
    };
  }

  return snapshot.data();
}

// SAVE PROFIT SETTINGS
export async function saveProfitSettings(profitType, profitValue) {
  if (!["percentage", "fixed"].includes(profitType)) {
    throw new Error("Invalid profit type.");
  }

  if (!Number.isFinite(Number(profitValue)) || Number(profitValue) < 0) {
    throw new Error("Invalid profit value.");
  }

  await setDoc(doc(db, "settings", "profit"), {
    profitType,
    profitValue: Number(profitValue),
    updatedAt: serverTimestamp()
  }, { merge: true });

  return true;
}

// CALCULATE SELLING PRICE
export function calculateSellingPrice(basePrice, profitType, profitValue) {
  const base = Number(basePrice);
  const profit = Number(profitValue);

  if (!Number.isFinite(base) || base < 0) {
    throw new Error
