from fastapi import APIRouter

router = APIRouter(prefix="/ai", tags=["ai"])


@router.get("/")
def list_ai():
    return {"module": "ai", "items": []}
