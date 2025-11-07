import React, { useState } from "react";
import { login as loginAPI } from "../services/api.js";
import { emailRegex, passwordRegex } from "../utils/regex";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mfaToken, setMfaToken] = useState("");
  const [msg, setMsg] = useState("");
  const [requiresMFA, setRequiresMFA] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    // ✅ Prevent employee email from logging in via customer portal
    if (email === "admin@example.com") {
      setMsg("❌ This email is reserved for employee login. Please use the Employee Login page.");
      return;
    }

    const payload = requiresMFA
      ? { email, password, token: mfaToken }
      : { email, password };

    const res = await loginAPI(payload);

    if (res.ok && res.accessToken) {
      setMsg("✅ Logged in successfully");
      onLogin(res.accessToken);
    } else if (res.body?.message === "MFA token required") {
      setRequiresMFA(true);
      setMsg("🔐 MFA required. Enter your token.");
    } else {
      setMsg(`❌ Login failed: ${res.body?.message || res.status}`);
    }
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "100%" }}>
      <h2 style={{ textAlign: "center" }}>Login</h2>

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

      {requiresMFA && (
        <label style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
          MFA Token
          <input
            type="text"
            value={mfaToken}
            onChange={(e) => setMfaToken(e.target.value)}
            required
            style={{ padding: "0.8rem", borderRadius: "6px", border: "1px solid #ccc" }}
          />
        </label>
      )}

      <button
        type="submit"
        style={{
          padding: "0.8rem",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#007bff",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Login
      </button>

      {msg && <p style={{ textAlign: "center", color: msg.startsWith("✅") ? "green" : "red" }}>{msg}</p>}
    </form>
  );
}
