from flask import Blueprint
from ..models import Issue
from ..utils.decorators import login_required

bp = Blueprint("dashboard", __name__)

@bp.get("/dashboard")
@login_required()
def summary():
    total, done = Issue.query.count(), Issue.query.filter_by(status="Done").count()
    return {"pending": total - done, "completed": done}
