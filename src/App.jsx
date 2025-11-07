import React, { useState, useEffect } from "react";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import CustomerPortal from "./pages/CustomerPortal.jsx";
import EmployeeLogin from "./pages/EmployeeLogin.jsx";
import Dashboard from "./pages/Dashboard.jsx"; // ✅ new import

export default function App() {
  const [page, setPage] = useState("register");
  const [accessToken, setAccessToken] = useState(null);
  const [userType, setUserType] = useState(null); // ✅ to track if employee or customer

  // Persist session
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const type = localStorage.getItem("userType");
    if (token) setAccessToken(token);
    if (type) setUserType(type);
  }, []);

  const handleLogin = (token, type = "customer") => {
    setAccessToken(token);
    setUserType(type);
    localStorage.setItem("accessToken", token);
    localStorage.setItem("userType", type);
  };

  const handleLogout = () => {
    setAccessToken(null);
    setUserType(null);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userType");
    setPage("register"); // ✅ go back to main page
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "1rem",
        gap: "2rem",
        backgroundColor: "#f0f2f5",
      }}
    >
      {!accessToken ? (
        <>
          <h1>🔒 Secure Payments Portal</h1>

          {/* ✅ Page selection buttons */}
          <div
            style={{
              display: "flex",
              gap: "1rem",
              width: "100%",
              maxWidth: "400px",
              justifyContent: "center",
            }}
          >
            {["register", "login", "employee"].map((btn) => (
              <button
                key={btn}
                onClick={() => setPage(btn)}
                style={{
                  flex: 1,
                  padding: "0.8rem 1rem",
                  borderRadius: "8px",
                  border: "2px solid",
                  borderColor: page === btn ? "#007bff" : "#ccc",
                  backgroundColor: page === btn ? "#007bff" : "#f8f9fa",
                  color: page === btn ? "#fff" : "#333",
                  cursor: "pointer",
                }}
              >
                {btn === "register"
                  ? "Register"
                  : btn === "login"
                  ? "Login"
                  : "Employee Login"}
              </button>
            ))}
          </div>

          {/* ✅ Page content */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              maxWidth: "400px",
              gap: "1rem",
            }}
          >
            {page === "register" ? (
              <Register onLogin={handleLogin} />
            ) : page === "login" ? (
              <Login onLogin={handleLogin} />
            ) : (
              <EmployeeLogin
                onLogin={(token) => handleLogin(token, "employee")}
              />
            )}
          </div>
        </>
      ) : userType === "employee" ? (
        <Dashboard accessToken={accessToken} onLogout={handleLogout} />
      ) : (
        <CustomerPortal accessToken={accessToken} onLogout={handleLogout} />
      )}
    </div>
  );
}
