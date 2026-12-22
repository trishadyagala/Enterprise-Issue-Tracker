import { Navigate, Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { currentUser } from "../services/api";

export default function ProtectedRoute({ admin }) {
  const user = currentUser();
  if (!user) return <Navigate to="/login" />;
  if (admin && user.role !== "admin") return <Navigate to="/" />;
  return (<><Navbar /><div className="layout"><Sidebar /><main><Outlet /></main></div></>);
}
