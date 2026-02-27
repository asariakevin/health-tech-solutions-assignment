const API_BASE_URL = "localhost:8000";

export async function apiFetch(endpoint, options = {}) {
  // TODO: better error handling
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error("API request failed");
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}
