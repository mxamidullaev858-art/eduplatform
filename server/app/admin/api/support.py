from fastapi import APIRouter

router = APIRouter(prefix="/support", tags=["admin-support"])


@router.get("/")
def list_support():
    return {"module": "admin.support", "items": []}
