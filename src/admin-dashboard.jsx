import React, { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  onSnapshot
} from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";
import { auth, db } from "./firebase";
import app from "./firebase";
import { checkAdmin } from "./admin";

export default function AdminDashboard() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [deposits, setDeposits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let unsubscribe = null;
    let active = true;

    async function initialize() {
      const user = auth.currentUser;

      if (!user || !(await checkAdmin(user))) {
        if (active) {
          setMessage("Admin access denied.");
          setLoading(false);
        }
        return;
      }

      if (!active) return;
      setIsAdmin(true);

      const q = query(
        collection(db, "deposits"),
        where("status", "==", "pending")
      );

      unsubscribe = onSnapshot(q, snapshot => {
        setDeposits(snapshot.docs.map(item => ({
          id: item.id,
          ...item.data()
        })));
        setLoading(false);
      }, error => {
        setMessage(error.message);
        setLoading(false);
      });
    }

    initialize().catch(error => {
      if (active) {
        setMessage(error.message);
        setLoading(false);
      }
    });

    return () => {
      active = false;
      if (unsubscribe) unsubscribe();
    };
  }, []);

  async function approve(id) {
    try {
      const functions = getFunctions(app);
      const approveDeposit = httpsCallable(functions, "approveDeposit");
      await approveDeposit({ depositId: id });
      setMessage("Deposit approved successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (loading) return <p>Loading admin dashboard...</p>;

  if (!isAdmin) return <h2>{message || "Access denied"}</h2>;

  return (
    <div className="container">
      <h1>AMIT ADMIN DASHBOARD</h1>
      <h2>Pending Deposit Requests</h2>

      {message && <p>{message}</p>}

      {deposits.length === 0 && <p>No pending deposits.</p>}

      {deposits.map(item => (
        <div className="category" key={item.id}>
          <h3>Deposit Request</h3>
          <p>Amount: ₹{item.amount}</p>
          <p>User ID: {item.uid}</p>
          <p>Transaction ID: {item.transactionId}</p>
          <p>Status: {item.status}</p>
          <button onClick={() => approve(item.id)}>
            APPROVE DEPOSIT
          </button>
        </div>
      ))}
    </div>
  );
}
