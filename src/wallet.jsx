import React, { useState } from "react";
import { auth } from "./firebase";
import { requestDeposit } from "./deposit";

const UPI_ID = "verma84294132@okicici";
const QR_IMAGE_URL = "upi://pay?pa=verma84294132@okicici&pn=Verma%20Verma&cu=INR";

export default function Wallet() {
  const [amount, setAmount] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitDeposit(e) {
    e.preventDefault();
    setMessage("");

    const value = Number(amount);

    if (!Number.isFinite(value) || value < 1) {
      setMessage("Minimum deposit is ₹1.");
      return;
    }

    if (!transactionId.trim()) {
      setMessage("Enter your UPI transaction ID.");
      return;
    }

    if (!auth.currentUser) {
      setMessage("Please login first.");
      return;
    }

    setLoading(true);

    try {
      await requestDeposit(
        auth.currentUser.uid,
        value,
        transactionId
      );

      setMessage("Request submitted. Waiting for admin approval.");
      setAmount("");
      setTransactionId("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="category">
        <h2>ADD MONEY TO WALLET</h2>
        <p>Minimum Deposit: ₹1</p>

        <p>UPI ID: {UPI_ID}</p>

        {QR_IMAGE_URL && (
          <img
            src={QR_IMAGE_URL}
            alt="Payment QR Code"
            width="200"
          />
        )}

        <form onSubmit={submitDeposit}>
          <input
            type="number"
            min="1"
            step="1"
            placeholder="Enter Amount"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="UPI Transaction ID"
            value={transactionId}
            onChange={e => setTransactionId(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "SUBMITTING..." : "VERIFY PAYMENT"}
          </button>
        </form>

        {message && <p>{message}</p>}
      </div>
    </div>
  );
}
