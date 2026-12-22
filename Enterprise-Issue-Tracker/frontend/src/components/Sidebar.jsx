import { NavLink } from "react-router-dom";
import { currentUser } from "../services/api";

export default function Sidebar() {
  return (
    <aside>
      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/issues" end>All issues</NavLink>
      <NavLink to="/issues/new">Create issue</NavLink>
      <NavLink to="/my-tasks">My tasks</NavLink>
      {currentUser().role === "admin" && <NavLink to="/admin">Admin</NavLink>}
    </aside>
  );
}
