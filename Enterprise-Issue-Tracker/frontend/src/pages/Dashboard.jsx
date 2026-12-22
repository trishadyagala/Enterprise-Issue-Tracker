import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function Dashboard() {
  const [d, setD] = useState();
  const [msg, setMsg] = useState("Loading");
  useEffect(() => { api("/dashboard").then(setD).catch((e) => setMsg(e.message)); }, []);
  if (!d) return <p>{msg}</p>;
  return <><h1>Dashboard</h1><p className="counts"><b>{d.pending}</b> pending <b>{d.completed}</b> completed</p></>;
}
