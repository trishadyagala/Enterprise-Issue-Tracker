from flask import Blueprint, request, abort, g
from ..extensions import db
from ..models import User
from ..utils.decorators import login_required

bp = Blueprint("users", __name__)

@bp.get("/users")
@login_required()
def list_users():
    return [u.to_dict() for u in User.query.all()]

@bp.patch("/users/<int:user_id>")
@login_required("admin")
def set_role(user_id):
    role = request.get_json().get("role")
    if role not in ("admin", "developer") or user_id == g.user.id:
        abort(400, "Invalid role change")
    db.get_or_404(User, user_id).role = role
    db.session.commit()
    return {"message": "Updated"}
