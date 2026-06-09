from fastapi import APIRouter

router = APIRouter(prefix="/auth", tags=["admin-auth"])


@router.get("/")
def list_auth():
    return {"module": "admin.auth", "items": []}
