const API_BASE = "http://localhost:4000";

export async function register({ email, username, password }) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, username, password }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw data;
  }
  return data;
}

export async function login(identifier, password) {
  console.log("--------------");
  console.log(identifier, password);
  console.log("--------------");
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ identifier, password }),
  });

  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function getUserDetails() {
  const res = await fetch(`${API_BASE}/api/auth/me`, {
    credentials: "include",
  });

  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function logout() {
  const res = await fetch(`${API_BASE}/api/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}
