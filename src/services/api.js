// src/services/api.js
const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');
const API_BASE_URL = configuredApiUrl && !/\/api$/i.test(configuredApiUrl)
  ? `${configuredApiUrl}/api`
  : configuredApiUrl;

const API_URL = API_BASE_URL || (
  import.meta.env.DEV
    ? 'http://localhost:5000/api'
    : 'https://prime-casa-backend.onrender.com/api'
);

const handleResponse = async (response) => {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('json')) {
    throw new Error(
      `The server returned an unexpected response (${response.status}). Check that the API URL points to the backend.`
    );
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(`The server returned invalid JSON (${response.status}).`);
  }

  if (!response.ok) {
    throw new Error(data.error || data.message || `Request failed (${response.status}).`);
  }
  return data;
};

// ---------- AUTH ----------
export const register = async (userData) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return handleResponse(res);
};

export const login = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse(res);
};

export const getCurrentUser = async (token) => {
  const res = await fetch(`${API_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return handleResponse(res);
};

// ---------- ENQUIRIES ----------
/**
 * Submits a contact or site-visit enquiry to the backend.
 * @param {Object} payload - The enquiry data to send.
 */
export const submitEnquiry = async (payload) => {
  const res = await fetch(`${API_URL}/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
};
