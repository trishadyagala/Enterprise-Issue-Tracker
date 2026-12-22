import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function IssueCard({ issue }) {
  return (
    <article className={issue.priority}>
      <div><Link to={`/issues/${issue.id}`}>#{issue.id} {issue.title}</Link>
        <small>{issue.type}, {issue.priority} priority, {issue.assignee || "unassigned"}</small></div>
      <StatusBadge status={issue.status} />
    </article>
  );
}
