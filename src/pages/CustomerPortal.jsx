import React, { useEffect, useState } from "react";

export default function CustomerPortal({ accessToken, onLogout }) {
  const [message, setMessage] = useState("");
  const [userData, setUserData] = useState(null);
  const [payments, setPayments] = useState([]);
  const [payment, setPayment] = useState({
    accountNumber: "",
    currency: "",
    swiftCode: "",
    amount: "",
  });
  const [paymentMsg, setPaymentMsg] = useState("");

  // Fetch user data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/customer/dashboard", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (!res.ok) throw new Error("Failed to fetch customer data");
        const data = await res.json();
        setUserData(data.user || data);
      } catch (err) {
        setMessage(err.message);
      }
    };
    fetchData();
  }, [accessToken]);

  // Fetch payment history
  const fetchPayments = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/customer/payments", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!res.ok) throw new Error("Failed to fetch payments");
      const data = await res.json();
      setPayments(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (accessToken) fetchPayments();
  }, [accessToken, paymentMsg]);

  // Handle payment submit
  const handlePayment = async (e) => {
    e.preventDefault();
    setPaymentMsg("");
    try {
      const res = await fetch("http://localhost:5000/api/customer/payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(payment),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Payment submission failed");

      setPaymentMsg(`✅ Payment request submitted. Reference: ${data.payment._id}`);
      setPayment({ accountNumber: "", currency: "", swiftCode: "", amount: "" });
      fetchPayments();
    } catch (err) {
      setPaymentMsg(`❌ ${err.message}`);
    }
  };

  // ✅ Properly wrapped return inside the function
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: "600px",
        padding: "2rem",
        gap: "1rem",
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2>Welcome to Your Customer Portal</h2>
      <button
        style={{
          alignSelf: "flex-end",
          marginBottom: "1rem",
          backgroundColor: "#f44336",
          color: "#fff",
          padding: "0.5rem 1rem",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
        onClick={onLogout}
      >
        Logout
      </button>

      {message && <p style={{ color: "red" }}>{message}</p>}

      {userData ? (
        <>
          {/* Removed the JSON "Your Profile" section */}

          <h3>Make a Payment</h3>
          <form
            onSubmit={handlePayment}
            style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}
          >
            <input
              type="text"
              placeholder="Account Number"
              value={payment.accountNumber}
              onChange={(e) =>
                setPayment({ ...payment, accountNumber: e.target.value })
              }
              required
              style={{
                padding: "0.6rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
            <input
              type="text"
              placeholder="Currency"
              value={payment.currency}
              onChange={(e) =>
                setPayment({ ...payment, currency: e.target.value })
              }
              required
              style={{
                padding: "0.6rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
            <input
              type="text"
              placeholder="SWIFT Code"
              value={payment.swiftCode}
              onChange={(e) =>
                setPayment({ ...payment, swiftCode: e.target.value })
              }
              required
              style={{
                padding: "0.6rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
            <input
              type="number"
              placeholder="Amount"
              value={payment.amount}
              onChange={(e) =>
                setPayment({ ...payment, amount: e.target.value })
              }
              required
              style={{
                padding: "0.6rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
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
              Submit Payment
            </button>
          </form>
          {paymentMsg && (
            <p style={{ color: paymentMsg.startsWith("✅") ? "green" : "red" }}>
              {paymentMsg}
            </p>
          )}

          <h3>Payment History</h3>
          {payments.length ? (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                    Reference
                  </th>
                  <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                    Account
                  </th>
                  <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                    Currency
                  </th>
                  <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                    Amount
                  </th>
                  <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p._id}>
                    <td style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                      {p._id}
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                      {p.accountNumber}
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                      {p.currency}
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                      {p.amount}
                    </td>
                    <td style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                      {new Date(p.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No payments yet.</p>
          )}
        </>
      ) : (
        <p>Loading your data...</p>
      )}
    </div>
  );
}
