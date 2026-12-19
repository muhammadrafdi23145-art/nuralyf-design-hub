from pydantic import BaseModel, Field
from typing import List


class CanvasDesignRequest(BaseModel):
    title: str = Field(..., example="Nuralyf Summit 2026 Poster")
    concept: str = Field(
        ...,
        example="Poster acara teknologi modern bergaya Bauhaus geometris dengan bentuk lingkaran, setengah lingkaran, dan grid tegas. Cantumkan judul 'NURALYF SUMMIT' dan subjudul '2026 EDITION'.",
    )
    aspect_ratio: str = Field(default="1:1 (Square)", example="1:1 (Square)")
    palette: str = Field(
        default="Warm Studio (Orange, Cream, Espresso, Violet)",
        example="Warm Studio (Orange, Cream, Espresso, Violet)",
    )


class CanvasDesignResponse(BaseModel):
    title: str
    aspect_ratio: str
    summary: str
    design_principles: List[str]
    colors_hex: List[str]
    svg_code: str