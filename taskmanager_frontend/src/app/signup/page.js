"use client";
import { useState } from "react";
import Link from "next/link";
import { signup } from "../../../utils/api";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSignup(e) {
    e.preventDefault();
    const res = await signup(email, password);

    if (res.token) {
      setMessage("✅ Signup successful! You can now login.");
    } else {
      setMessage(res.errors ? res.errors.join(", ") : "Signup failed");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>📝 Signup</h1>
      <form onSubmit={handleSignup}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Signup</button>
      </form>

      {message && <p>{message}</p>}

      <p>
        Already have an account? <Link href="/login">Go to Login</Link>
      </p>
    </div>
  );
}
