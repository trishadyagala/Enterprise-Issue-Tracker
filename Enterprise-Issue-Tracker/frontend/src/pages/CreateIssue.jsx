import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, currentUser } from "../services/api";

export default function CreateIssue() {
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState("");
  const go = useNavigate();
  useEffect(() => { api("/users").then(setUsers).catch((e) => setMsg(e.message)); }, []);
  async function submit(e) {
    e.preventDefault();
    try {
      await api("/issues", "POST", Object.fromEntries(new FormData(e.target)));
      go("/issues");
    } catch (err) { setMsg(err.message); }
  }
  return (
    <form className="auth" onSubmit={submit}>
      <h1>Create issue</h1>
      <select name="type"><option value="bug">Bug</option><option value="task">Task</option></select>
      <input name="title" placeholder="Title" maxLength="200" required />
      <input name="description" placeholder="Description" />
      <select name="priority" defaultValue="Medium"><option>Low</option><option>Medium</option><option>High</option></select>
      {currentUser().role === "admin" && (
        <select name="assignee_id"><option value="">Unassigned</option>{users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select>
      )}
      <button>Create issue</button>
      <p role="alert">{msg}</p>
    </form>
  );
}
