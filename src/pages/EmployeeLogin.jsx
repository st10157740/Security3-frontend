import React, { useState } from "react";
import { emailRegex, passwordRegex } from "../utils/regex"; // import regex

export default function EmployeeLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Validate input using regex
    if (!emailRegex.test(username)) {
      alert("Invalid email format");
      return;
    }

    if (!passwordRegex.test(password)) {
      alert("Password must be at least 6 characters");
      return;
    }

    // Static login
    if (username === "admin@example.com" && password === "ZainabJaleel!123") {
      const token = "employee-static-token";
      onLogin(token); // Pass token + type handled in App.jsx
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
        style={{ padding: "0.5rem", borderRadius: "6px", border: "1px solid #ccc" }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        style={{ padding: "0.5rem", borderRadius: "6px", border: "1px solid #ccc" }}
      />
      <button
        type="submit"
        style={{
          padding: "0.6rem 1rem",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#007bff",
          color: "#fff",
          cursor: "pointer"
        }}
      >
        Login
      </button>
    </form>
  );
}
