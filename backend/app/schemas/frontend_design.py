from pydantic import BaseModel, Field
from typing import List


class FrontendDesignRequest(BaseModel):
    component_name: str = Field(..., example="PricingSection")
    description: str = Field(
        ...,
        example="Buat section pricing 3 tier (Starter, Pro, Enterprise) dengan toggle bulanan/tahunan dan highlight paket Pro.",
    )
    style_direction: str = Field(
        default="Editorial Brutalist",
        example="Editorial Brutalist",
    )


class FrontendDesignResponse(BaseModel):
    component_name: str
    style_direction: str
    summary: str
    design_notes: List[str]
    palette_hex: List[str]
    tsx_code: str