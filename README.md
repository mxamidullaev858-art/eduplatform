# Platform Monorepo

A large multi-app platform scaffold.

## Structure

```
.
├── client/   # React + TypeScript user-facing app (Vite, Redux Toolkit)
├── admin/    # React + TypeScript admin panel (Vite, Redux Toolkit)
└── server/   # FastAPI backend (SQLAlchemy, Pydantic) — includes admin API under app/admin
```

## Quick start

### Server
```bash
cd server
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload      # http://localhost:8000/docs
```

### Client
```bash
cd client
npm install
cp .env.example .env
npm run dev                        # http://localhost:5173
```

### Admin
```bash
cd admin
npm install
cp .env.example .env
npm run dev                        # http://localhost:5174
```
