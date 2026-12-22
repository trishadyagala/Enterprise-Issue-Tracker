from flask import Blueprint, request, abort, g
from ..extensions import db
from ..models import Issue, User, TYPES, PRIORITIES, STATUSES
from ..utils.decorators import login_required

bp = Blueprint("issues", __name__)

def clean(d):
    for key, values in (("type", TYPES), ("priority", PRIORITIES), ("status", STATUSES)):
        if key in d and d[key] not in values:
            abort(400, f"Invalid {key}")
    if "title" in d and not d["title"].strip():
        abort(400, "Title is required")
    if "assignee_id" in d:
        d["assignee_id"] = int(d["assignee_id"]) if d["assignee_id"] else None
        if d["assignee_id"] and not db.session.get(User, d["assignee_id"]):
            abort(400, "Unknown assignee")
    return d

@bp.get("/issues")
@login_required()
def list_issues():
    query = Issue.query
    if request.args.get("mine"):
        query = query.filter_by(assignee_id=g.user.id)
    return [i.to_dict() for i in query.order_by(Issue.id.desc())]

@bp.get("/issues/<int:issue_id>")
@login_required()
def get_issue(issue_id):
    return db.get_or_404(Issue, issue_id).to_dict()

@bp.post("/issues")
@login_required()
def create_issue():
    d = clean(request.get_json())
    if "title" not in d or "type" not in d:
        abort(400, "Title and type are required")
    if d.get("assignee_id") and g.user.role != "admin":
        abort(403, "Only admins can assign issues")
    keys = ("type", "title", "description", "priority", "assignee_id")
    issue = Issue(reporter_id=g.user.id, **{k: d[k] for k in keys if k in d})
    db.session.add(issue)
    db.session.commit()
    return issue.to_dict(), 201

@bp.patch("/issues/<int:issue_id>")
@login_required()
def update_issue(issue_id):
    issue, admin = db.get_or_404(Issue, issue_id), g.user.role == "admin"
    if not admin and issue.assignee_id != g.user.id:
        abort(403, "You can only update issues assigned to you")
    d = clean(request.get_json())
    for key in ("status", "priority") + (("assignee_id", "title", "description") if admin else ()):
        if key in d:
            setattr(issue, key, d[key])
    db.session.commit()
    return issue.to_dict()

@bp.delete("/issues/<int:issue_id>")
@login_required("admin")
def delete_issue(issue_id):
    db.session.delete(db.get_or_404(Issue, issue_id))
    db.session.commit()
    return {"message": "Deleted"}
