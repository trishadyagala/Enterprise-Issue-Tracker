import click
from flask import Flask, jsonify
from flask_cors import CORS
from werkzeug.exceptions import HTTPException
from config import Config
from .extensions import db, jwt
from .models import User

def create_app(config=Config):
    app = Flask(__name__)
    app.config.from_object(config)
    db.init_app(app)
    jwt.init_app(app)
    CORS(app)
    from .routes import auth, issues, users, dashboard
    for module in (auth, issues, users, dashboard):
        app.register_blueprint(module.bp, url_prefix="/api")

    @app.errorhandler(HTTPException)
    def error(e):
        return jsonify(error=e.description), e.code

    @app.cli.command("make-admin")
    @click.argument("email")
    def make_admin(email):
        user = User.query.filter_by(email=email.lower()).first()
        if not user:
            raise click.ClickException("No such user")
        user.role = "admin"
        db.session.commit()
    return app
