from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1 import ai, auth, parent, payment, student, user
from app.admin.api import (
    auth as admin_auth,
    payments as admin_payments,
    schools as admin_schools,
    support as admin_support,
    users as admin_users,
)
from app.core.config import settings

app = FastAPI(title=settings.PROJECT_NAME)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Public / app API (v1)
for r in (auth, user, parent, student, payment, ai):
    app.include_router(r.router, prefix=settings.API_V1_STR)

# Admin API
for r in (admin_auth, admin_users, admin_schools, admin_payments, admin_support):
    app.include_router(r.router, prefix="/admin")


@app.get("/health")
def health():
    return {"status": "ok"}
