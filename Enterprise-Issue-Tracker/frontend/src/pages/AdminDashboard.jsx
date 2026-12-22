import { useEffect, useState } from "react";
import { api, currentUser } from "../services/api";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState("");
  const fail = (e) => setMsg(e.message);
  const load = () => api("/users").then(setUsers).catch(fail);
  useEffect(() => { load(); }, []);
  const setRole = (id, role) => api(`/users/${id}`, "PATCH", { role }).then(load).catch(fail);
  return (
    <>
      <h1>Manage users</h1>
      {users.map((u) => (
        <p key={u.id}>{u.name}{" "}
          <select aria-label="Role" value={u.role} disabled={u.id === currentUser().id} onChange={(e) => setRole(u.id, e.target.value)}>
            <option>developer</option><option>admin</option>
          </select></p>
      ))}
      <p role="alert">{msg}</p>
    </>
  );
}
