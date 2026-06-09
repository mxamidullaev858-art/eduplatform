from fastapi import APIRouter

router = APIRouter(prefix="/schools", tags=["admin-schools"])


@router.get("/")
def list_schools():
    return {"module": "admin.schools", "items": []}
