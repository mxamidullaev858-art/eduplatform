"""AI service: handles AI provider integration and prompt orchestration."""


async def generate(prompt: str) -> str:
    return f"AI response to: {prompt}"
