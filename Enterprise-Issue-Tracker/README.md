# Enterprise Issue Tracker
React + Flask + MySQL issue tracker with admin and developer roles.
Needs Python 3.10+, Node 20+ and MySQL 8.

## Database
    mysql -u root -p < database/schema.sql

## Backend (http://localhost:5000)
    cd backend
    python -m venv venv
    source venv/bin/activate      # Windows: venv\Scripts\activate
    pip install -r requirements.txt
    cp .env.example .env          # Windows: copy .env.example .env
    # edit .env with your MySQL password and a secret key
    flask --app run run

## Frontend (http://localhost:5173)
    cd frontend
    npm install
    npm run dev

## First admin
Register in the app, then in the backend folder run `flask --app run make-admin you@example.com` and log in again.

## API (test in Postman)
Send `Authorization: Bearer <token>` on everything except register and login.

| Method | URL | JSON body |
|---|---|---|
| POST | /api/auth/register | name, email, password |
| POST | /api/auth/login | email, password |
| GET | /api/users, /api/dashboard, /api/issues/{id} | |
| PATCH | /api/users/{id} (admin) | role |
| GET, POST | /api/issues | type, title, description, priority, assignee_id |
| PATCH | /api/issues/{id} | status, priority, assignee_id |
| DELETE | /api/issues/{id} | |

## Tests
From the project root, with the backend virtual environment active: `pytest tests`
