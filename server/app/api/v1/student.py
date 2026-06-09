from fastapi import APIRouter

router = APIRouter(prefix="/student", tags=["student"])


@router.get("/")
def list_student():
    return {"module": "student", "items": []}
