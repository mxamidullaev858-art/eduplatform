"""Payment service: handles payment provider integration."""


def create_payment(user_id: int, amount: float) -> dict:
    return {"user_id": user_id, "amount": amount, "status": "pending"}
