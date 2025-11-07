// Define the base URL for your backend
export const API_BASE = "http://localhost:5000/api/auth"; // HTTP for local dev
export const CUSTOMER_BASE = "http://localhost:5000/api/customer";
export const PAYMENTS_BASE = "http://localhost:5000/api/payments";

// REGISTER
export async function register(email, password) {
  try {
    const res = await fetch(`${API_BASE}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const body = await res.json().catch(() => ({}));

    return {
      ok: res.ok,
      status: res.status,
      body,
      accessToken: body.accessToken || null,
    };
  } catch (err) {
    console.error("Register API Error:", err);
    return { ok: false, status: 500, body: { message: err.message }, accessToken: null };
  }
}

// LOGIN
export async function login({ email, password, token }) {
  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, token }),
    });

    const body = await res.json().catch(() => ({}));

    return {
      ok: res.ok,
      status: res.status,
      body,
      accessToken: body.accessToken || null,
    };
  } catch (err) {
    console.error("Login API Error:", err);
    return { ok: false, status: 500, body: { message: err.message }, accessToken: null };
  }
}

// FETCH CUSTOMER DASHBOARD
export async function getCustomerDashboard(accessToken) {
  try {
    const res = await fetch(`${CUSTOMER_BASE}/dashboard`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const body = await res.json().catch(() => ({}));

    return { ok: res.ok, status: res.status, body };
  } catch (err) {
    console.error("Dashboard API Error:", err);
    return { ok: false, status: 500, body: { message: err.message } };
  }
}

// SUBMIT PAYMENT
export async function submitPayment(accessToken, paymentData) {
  /**
   * paymentData should be an object like:
   * {
   *   accountNumber: "123456789",
   *   currency: "USD",
   *   swiftCode: "ABCDEF12",
   *   amount: 100.50,
   *   description: "Payment for invoice #123"
   * }
   */
  try {
    const res = await fetch(`${PAYMENTS_BASE}/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(paymentData),
    });

    const body = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, body };
  } catch (err) {
    console.error("Payment API Error:", err);
    return { ok: false, status: 500, body: { message: err.message } };
  }
}
