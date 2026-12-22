from flask import Blueprint, request, abort
from flask_jwt_extended import create_access_token
from werkzeug.security import generate_password_hash, check_password_hash
from ..extensions import db
from ..models import User

bp = Blueprint("auth", __name__)

@bp.post("/auth/register")
def register():
    d = request.get_json()
    name, email, pw = d.get("name", "").strip(), d.get("email", "").strip().lower(), d.get("password", "")
    if not name or not email or len(pw) < 8:
        abort(400, "Enter a name, an email and a password of 8+ characters")
    if User.query.filter_by(email=email).first():
        abort(400, "That email is already registered")
    db.session.add(User(name=name, email=email, password_hash=generate_password_hash(pw)))
    db.session.commit()
    return {"message": "Registered"}, 201

@bp.post("/auth/login")
def login():
    d = request.get_json()
    user = User.query.filter_by(email=d.get("email", "").strip().lower()).first()
    if not user or not check_password_hash(user.password_hash, d.get("password", "")):
        abort(400, "Wrong email or password")
    return {"token": create_access_token(identity=str(user.id)), "user": user.to_dict()}
