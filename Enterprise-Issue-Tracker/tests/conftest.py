import sys
from pathlib import Path
import pytest
sys.path.insert(0, str(Path(__file__).parents[1] / "backend"))
from app import create_app
from app.extensions import db

class TestConfig:
    TESTING = True
    SQLALCHEMY_DATABASE_URI = "sqlite://"
    JWT_SECRET_KEY = "test-secret-key-that-is-long-enough-123"

@pytest.fixture
def client():
    app = create_app(TestConfig)
    with app.app_context():
        db.create_all()
        yield app.test_client()

@pytest.fixture
def auth(client):
    user = {"name": "Dev", "email": "dev@example.com", "password": "password123"}
    client.post("/api/auth/register", json=user)
    token = client.post("/api/auth/login", json=user).get_json()["token"]
    return {"Authorization": f"Bearer {token}"}
