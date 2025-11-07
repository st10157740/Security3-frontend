import React, { useState, useEffect } from "react";

export default function Dashboard({ onLogout }) {
  const [fullName, setFullName] = useState("");
  const [employees, setEmployees] = useState([]);
  const [payments, setPayments] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // ✅ Fetch all payments (for admin view)
  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/customer/payment/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch payments");
        const data = await res.json();
        setPayments(data);
      } catch (err) {
        console.error("Error loading payments:", err.message);
      }
    };

    fetchPayments();

    // Optional: auto-refresh every 10 seconds
    const interval = setInterval(fetchPayments, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleAddEmployee = () => {
    if (!fullName.trim()) return;
    setEmployees([
      ...employees,
      { name: fullName, addedAt: new Date().toLocaleString() },
    ]);
    setFullName("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        padding: "20px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>Dashboard</h1>
        <button
          onClick={onLogout}
          style={{
            backgroundColor: "#ef4444",
            color: "#fff",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {/* Main grid */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {/* Employee Section */}
        <div
          style={{
            flex: "1",
            minWidth: "250px",
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>Employees</h2>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "10px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
          <button
            onClick={handleAddEmployee}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#22c55e",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginBottom: "15px",
            }}
          >
            Add Employee
          </button>
          <div style={{ maxHeight: "300px", overflowY: "auto" }}>
            {employees.length === 0 ? (
              <p style={{ color: "#6b7280" }}>No employees added yet</p>
            ) : (
              <ul>
                {employees.map((emp, idx) => (
                  <li
                    key={idx}
                    style={{
                      padding: "8px 0",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    {emp.name}{" "}
                    <span style={{ color: "#9ca3af", fontSize: "12px" }}>
                      {emp.addedAt}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* ✅ Payment Section */}
        <div
          style={{
            flex: "2",
            minWidth: "300px",
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>
            Customer Payments
          </h2>

          <div style={{ marginTop: "20px", overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <th style={{ padding: "8px", border: "1px solid #e5e7eb" }}>
                    Reference
                  </th>
                  <th style={{ padding: "8px", border: "1px solid #e5e7eb" }}>
                    Account
                  </th>
                  <th style={{ padding: "8px", border: "1px solid #e5e7eb" }}>
                    Currency
                  </th>
                  <th style={{ padding: "8px", border: "1px solid #e5e7eb" }}>
                    Amount
                  </th>
                  <th style={{ padding: "8px", border: "1px solid #e5e7eb" }}>
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {payments.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      style={{
                        textAlign: "center",
                        padding: "10px",
                        color: "#6b7280",
                      }}
                    >
                      No payments found
                    </td>
                  </tr>
                ) : (
                  payments.map((p) => (
                    <tr key={p._id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                      <td style={{ padding: "8px" }}>{p.reference}</td>
                      <td style={{ padding: "8px" }}>{p.accountNumber}</td>
                      <td style={{ padding: "8px" }}>{p.currency}</td>
                      <td style={{ padding: "8px" }}>{p.amount}</td>
                      <td style={{ padding: "8px" }}>
                        {new Date(p.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
