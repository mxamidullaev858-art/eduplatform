from fastapi import APIRouter

router = APIRouter(prefix="/payments", tags=["admin-payments"])


@router.get("/")
def list_payments():
    return {"module": "admin.payments", "items": []}
