import { db } from "./firebase";

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";

// GET WEBSITE SETTINGS
export async function getSettings() {
  const settingsRef = doc(db, "settings", "website");
  const snapshot = await getDoc(settingsRef);

  if (!snapshot.exists()) {
    return {
      websiteName: "AMIT SSM PANEL",
      minimumDeposit: 1,
      resellerPrice: 49,
      upiId: "",
      qrCodeUrl: "",
      maintenanceMode: false
    };
  }

  return snapshot.data();
}

// SAVE WEBSITE SETTINGS
export async function saveSettings(settings) {
  if (!settings) {
    throw new Error("Settings are required.");
  }

  const settingsRef = doc(db, "settings", "website");

  await setDoc(settingsRef, {
    ...settings,
    updatedAt: serverTimestamp()
  }, { merge: true });

  return true;
}

// UPDATE UPI PAYMENT DETAILS
export async function updatePaymentDetails(upiId, qrCodeUrl) {
