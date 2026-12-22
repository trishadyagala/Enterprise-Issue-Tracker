import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";

export default function Login() {
  const [msg, setMsg] = useState("");
  const go = useNavigate();
  async function submit(e) {
    e.preventDefault();
    try {
      const d = await api("/auth/login", "POST", Object.fromEntries(new FormData(e.target)));
      sessionStorage.setItem("token", d.token);
      sessionStorage.setItem("user", JSON.stringify(d.user));
      go("/");
    } catch (err) { setMsg(err.message); }
  }
  return (
    <form className="auth" onSubmit={submit}>
      <h1>Log in</h1>
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" required />
      <button>Log in</button><Link to="/register">Create an account</Link>
      <p role="alert">{msg}</p>
    </form>
  );
}
