from fastapi import APIRouter

router = APIRouter(prefix="/user", tags=["user"])


@router.get("/")
def list_user():
    return {"module": "user", "items": []}
