const API = "http://localhost:5000/api";
export const currentUser = () => JSON.parse(sessionStorage.getItem("user"));
export function logout() { sessionStorage.clear(); location.href = "/login"; }

export async function api(path, method = "GET", body) {
  const token = sessionStorage.getItem("token");
  const res = await fetch(API + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  if (token && (res.status === 401 || res.status === 422)) logout();
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || data.msg);
  return data;
}
