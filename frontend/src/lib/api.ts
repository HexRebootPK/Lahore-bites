import type { MenuItem, MenuItemInput, Reservation } from "./types";

// The browser talks to FastAPI at this address.
// Override it in frontend/.env.local with NEXT_PUBLIC_API_URL if the port changes.
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const TOKEN_KEY = "lahore-bites-token";

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// FastAPI sends errors as { detail: "..." } or { detail: [{ msg }] }.
async function readError(response: Response) {
  try {
    const data = await response.json();
    if (typeof data.detail === "string") return data.detail;
    if (Array.isArray(data.detail)) {
      const messages = data.detail
        .map((item: { msg?: string }) => item.msg)
        .filter(Boolean);
      if (messages.length) return messages.join(" ");
    }
  } catch {
    // The body was empty or not JSON.
  }
  return "Something went wrong. Please try again.";
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      cache: "no-store",
    });
  } catch {
    throw new Error(
      "Cannot reach the server. Start the backend, then try again.",
    );
  }

  if (response.status === 401) {
    clearToken();
    throw new Error("Please log in again.");
  }

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

function authHeaders(token: string): HeadersInit {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export function fetchMenu() {
  return request<MenuItem[]>("/api/menu");
}

export function createReservation(body: {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
}) {
  return request<Reservation>("/api/reservations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function login(username: string, password: string) {
  const data = await request<{ token: string }>("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  setToken(data.token);
}

export function fetchReservations(token: string) {
  return request<Reservation[]>("/api/reservations", {
    headers: authHeaders(token),
  });
}

export function createMenuItem(token: string, body: MenuItemInput) {
  return request<MenuItem>("/api/menu", {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(body),
  });
}

export function updateMenuItem(
  token: string,
  id: number,
  body: MenuItemInput,
) {
  return request<MenuItem>(`/api/menu/${id}`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(body),
  });
}

export function deleteMenuItem(token: string, id: number) {
  return request<void>(`/api/menu/${id}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
}
