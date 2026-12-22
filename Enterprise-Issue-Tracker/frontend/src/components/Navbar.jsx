import { currentUser, logout } from "../services/api";

export default function Navbar() {
  const user = currentUser();
  return <nav><strong>Enterprise Issue Tracker</strong><span>{user.name} ({user.role}) <button className="link" onClick={logout}>Log out</button></span></nav>;
}
