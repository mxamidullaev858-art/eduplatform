from fastapi import APIRouter

router = APIRouter(prefix="/parent", tags=["parent"])


@router.get("/")
def list_parent():
    return {"module": "parent", "items": []}
