# FBCMJ website

Next.js frontend at the root (built further in v0); Django REST API in `backend/`.

## Frontend
    npm install
    npm run dev          # http://localhost:3000

## Backend (PowerShell on Windows)
    cd backend
    python -m venv .venv
    .venv\Scripts\activate          # macOS/Linux: source .venv/bin/activate
    pip install -r requirements.txt
    copy .env.example .env          # macOS/Linux: cp .env.example .env
    python -c "import secrets; print(secrets.token_urlsafe(50))"   # paste into DJANGO_SECRET_KEY in .env
    python manage.py migrate
    python manage.py createsuperuser
    python manage.py runserver
