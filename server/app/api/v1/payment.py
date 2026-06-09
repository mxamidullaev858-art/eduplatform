from fastapi import APIRouter

router = APIRouter(prefix="/payment", tags=["payment"])


@router.get("/")
def list_payment():
    return {"module": "payment", "items": []}
