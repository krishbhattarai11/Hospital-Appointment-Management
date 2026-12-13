import { apiRequest } from "./api";

export async function registerUser(user) {
  return apiRequest("/patients", { method: "POST", body: JSON.stringify(user) });
}

export async function loginUser(email, password) {
  const result = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
  const user = {
    id: result.userId,
    name: result.name,
    email: result.email,
    role: result.role.toLowerCase()
  };
  localStorage.setItem("carepointToken", result.token);
  localStorage.setItem("currentUser", JSON.stringify(user));
  window.dispatchEvent(new Event("authChange"));
  return user;
}

export function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem("currentUser")) || null; }
  catch { return null; }
}

export function logoutUser() {
  localStorage.removeItem("currentUser");
  localStorage.removeItem("carepointToken");
  window.dispatchEvent(new Event("authChange"));
}
