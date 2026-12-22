import { useEffect, useState } from "react";
import IssueCard from "../components/IssueCard";
import { api } from "../services/api";

export default function Issues({ mine }) {
  const [issues, setIssues] = useState();
  const [msg, setMsg] = useState("Loading");
  useEffect(() => {
    setIssues(undefined);
    api(mine ? "/issues?mine=1" : "/issues").then(setIssues).catch((e) => setMsg(e.message));
  }, [mine]);
  return (
    <>
      <h1>{mine ? "My tasks" : "All issues"}</h1>
      {!issues ? <p>{msg}</p> : issues.length ? issues.map((i) => <IssueCard key={i.id} issue={i} />) : <p>Nothing here yet.</p>}
    </>
  );
}
