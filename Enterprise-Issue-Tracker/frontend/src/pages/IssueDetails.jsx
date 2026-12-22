import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api, currentUser } from "../services/api";

export default function IssueDetails() {
  const { id } = useParams();
  const [issue, setIssue] = useState();
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState("");
  const go = useNavigate();
  const user = currentUser();
  const admin = user.role === "admin";
  const fail = (e) => setMsg(e.message);
  useEffect(() => { api(`/issues/${id}`).then(setIssue).catch(fail); api("/users").then(setUsers).catch(fail); }, [id]);
  const update = (body) => api(`/issues/${id}`, "PATCH", body).then(setIssue).catch(fail);
  const remove = () => api(`/issues/${id}`, "DELETE").then(() => go("/issues")).catch(fail);
  if (!issue) return <p>{msg || "Loading"}</p>;
  const locked = !admin && issue.assignee_id !== user.id;
  const select = (key, options) => (
    <label>{key} <select value={issue[key]} disabled={locked} onChange={(e) => update({ [key]: e.target.value })}>
      {options.map((o) => <option key={o}>{o}</option>)}</select></label>
  );
  return (
    <>
      <h1>#{issue.id} {issue.title}</h1>
      <p>{issue.description}</p>
      <p>{select("status", ["To Do", "In Progress", "In Review", "Done"])} {select("priority", ["Low", "Medium", "High"])}</p>
      {admin ? (
        <p><select aria-label="Assignee" value={issue.assignee_id || ""} onChange={(e) => update({ assignee_id: e.target.value })}>
          <option value="">Unassigned</option>{users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select> <button onClick={remove}>Delete issue</button></p>
      ) : <p>Assigned to: {issue.assignee || "nobody"}</p>}
      <p role="alert">{msg}</p>
    </>
  );
}
