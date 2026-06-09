from fastapi import APIRouter

router = APIRouter(prefix="/users", tags=["admin-users"])


@router.get("/")
def list_users():
    return {"module": "admin.users", "items": []}
