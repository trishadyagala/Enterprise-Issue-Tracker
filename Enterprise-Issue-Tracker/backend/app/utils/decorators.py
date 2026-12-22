from functools import wraps
from flask import g, abort
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity
from ..extensions import db
from ..models import User

def login_required(role=None):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            verify_jwt_in_request()
            g.user = db.session.get(User, int(get_jwt_identity()))
            if not g.user:
                abort(401)
            if role and g.user.role != role:
                abort(403, "Admins only")
            return fn(*args, **kwargs)
        return wrapper
    return decorator
