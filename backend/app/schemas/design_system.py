from pydantic import BaseModel, Field
from typing import List


class DesignSystemRequest(BaseModel):
    brand_name: str = Field(..., example="Nuralyf Pay")
    industry: str = Field(..., example="Fintech / Digital Wallet")
    mood: str = Field(
        default="Trustworthy, Modern, High-Contrast",
        example="Trustworthy, Modern, High-Contrast",
    )


class ColorToken(BaseModel):
    name: str
    hex: str
    usage: str


class TypographyPair(BaseModel):
    heading_font: str
    body_font: str
    mono_font: str
    rationale: str


class DesignSystemResponse(BaseModel):
    brand_name: str
    industry: str
    summary: str
    colors: List[ColorToken]
    typography: TypographyPair
    spacing_and_radius: List[str]
    ux_guidelines: List[str]
    tailwind_config_snippet: str