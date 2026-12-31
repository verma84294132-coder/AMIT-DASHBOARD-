import React, { useState } from "react";
import { loginUser, registerUser } from "./auth";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (mode === "register") {
        await registerUser(name, email, password);
        setMessage("Account created successfully!");
      } else {
        await loginUser(email, password);
        setMessage("Login successful!");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="category">
        <h2>{mode === "login" ? "USER LOGIN" : "CREATE ACCOUNT"}</h2>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password (minimum 6 characters)"
            value={password}
            onChange={e => setPassword(e.target.value)}
            minLength={6}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "PLEASE WAIT..." : mode === "login" ? "LOGIN" : "REGISTER"}
          </button>
        </form>

        {message && <p>{message}</p>}

        <button
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setMessage("");
          }}
        >
          {mode === "login" ? "CREATE NEW ACCOUNT" : "BACK TO LOGIN"}
        </button>
      </div>
    </div>
  );
}
