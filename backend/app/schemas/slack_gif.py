from pydantic import BaseModel, Field
from typing import List


class SlackGifRequest(BaseModel):
    emoji_name: str = Field(..., example="ship-it-rocket")
    concept: str = Field(
        ...,
        example="Roket ungu-emas meluncur naik turun dengan api berkedip di belakangnya, bergaya playful dan loop halus.",
    )
    style: str = Field(default="Playful Flat Vector", example="Playful Flat Vector")


class SlackGifResponse(BaseModel):
    emoji_name: str
    style: str
    summary: str
    slack_tips: List[str]
    svg_animation_code: str