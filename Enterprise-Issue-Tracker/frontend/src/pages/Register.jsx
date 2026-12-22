import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";

export default function Register() {
  const [msg, setMsg] = useState("");
  const go = useNavigate();
  async function submit(e) {
    e.preventDefault();
    try {
      await api("/auth/register", "POST", Object.fromEntries(new FormData(e.target)));
      go("/login");
    } catch (err) { setMsg(err.message); }
  }
  return (
    <form className="auth" onSubmit={submit}>
      <h1>Create account</h1>
      <input name="name" placeholder="Name" required />
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" minLength="8" required />
      <button>Create account</button><Link to="/login">I have an account</Link>
      <p role="alert">{msg}</p>
    </form>
  );
}
