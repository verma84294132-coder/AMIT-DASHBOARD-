import { db } from "./firebase";

import {
  collection,
  getDocs,
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

// SAVE API SETTINGS
export async function saveApiSettings(apiUrl, apiKey) {
  if (!apiUrl || !apiKey) {
    throw new Error("API URL and API Key are required.");
  }

  await setDoc(
    doc(db, "settings", "api"),
    {
      apiUrl,
      apiKey,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );

  return true;
}

// GET API SETTINGS
export async function getApiSettings() {
  const snapshot = await getDocs(collection(db, "settings"));

  const result = snapshot.docs.find(item => item.id === "api");

  return result ? result.data() : null;
}

// FETCH SERVICES FROM PROVIDER
export async function fetchServices() {
  const settings = await getApiSettings();

  if (!settings) {
    throw new Error("API settings not found.");
  }

  const response = await fetch("/api/services", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      action: "services"
    })
  });

  if (!response.ok) {
    throw new Error("Unable to fetch services.");
  }

  return await response.json();
}

// IMPORT SERVICES TO FIREBASE
export async
