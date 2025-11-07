import React, { useState } from "react";
import { register as registerAPI } from "../services/api.js";

const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const passwordRegex = /^(?=.{10,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).*$/;

export default function Register({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    // ✅ Prevent employee email from registering
    if (email === "admin@example.com") {
      setMsg("❌ This email is reserved for employee login");
      return;
    }

    if (!emailRegex.test(email)) return setMsg("❌ Invalid email format");
    if (!passwordRegex.test(password)) return setMsg("❌ Weak password: 10+ chars, upper, lower, digit & special char");

    const res = await registerAPI(email, password);

    if (res.ok) {
      setMsg("✅ Registered successfully. Logging in...");
      // Auto-login after registration
      if (res.body?.accessToken) {
        onLogin(res.body.accessToken);
      }
    } else {
      setMsg(`❌ Error: ${res.body?.message || res.status}`);
    }
  };

  return (
    <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "100%" }}>
      <h2 style={{ textAlign: "center" }}>Register</h2>

      <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: "0.8rem", borderRadius: "6px", border: "1px solid #ccc" }}
        />
      </label>

      <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: "0.8rem", borderRadius: "6px", border: "1px solid #ccc" }}
        />
      </label>

      <button
        type="submit"
        style={{ padding: "0.8rem", borderRadius: "8px", border: "none", backgroundColor: "#007bff", color: "#fff", cursor: "pointer" }}
      >
        Register
      </button>

      {msg && <p style={{ textAlign: "center", color: msg.startsWith("✅") ? "green" : "red" }}>{msg}</p>}
    </form>
  );
}
