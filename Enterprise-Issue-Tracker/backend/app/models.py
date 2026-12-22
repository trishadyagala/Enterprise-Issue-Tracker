from datetime import datetime
from .extensions import db

TYPES = ("task", "bug")
PRIORITIES = ("Low", "Medium", "High")
STATUSES = ("To Do", "In Progress", "In Review", "Done")

class User(db.Model):
    __tablename__ = "users"
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.Enum("admin", "developer"), nullable=False, default="developer")

    def to_dict(self):
        return {"id": self.id, "name": self.name, "role": self.role}

class Issue(db.Model):
    __tablename__ = "issues"
    id = db.Column(db.Integer, primary_key=True)
    type = db.Column(db.Enum(*TYPES), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    priority = db.Column(db.Enum(*PRIORITIES), nullable=False, default="Medium")
    status = db.Column(db.Enum(*STATUSES), nullable=False, default="To Do")
    reporter_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    assignee_id = db.Column(db.Integer, db.ForeignKey("users.id"))
    created_at = db.Column(db.DateTime, default=datetime.now)
    assignee = db.relationship(User, foreign_keys=[assignee_id])

    def to_dict(self):
        keys = ("id", "type", "title", "description", "priority", "status", "assignee_id")
        data = {k: getattr(self, k) for k in keys}
        data["assignee"] = self.assignee.name if self.assignee else None
        return data
