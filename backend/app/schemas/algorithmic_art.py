from pydantic import BaseModel, Field
from typing import List


class AlgorithmicArtRequest(BaseModel):
    title: str = Field(..., example="Perlin Flow Ribbon")
    concept: str = Field(
        ...,
        example="Garis partikel mengalir mengikuti Perlin noise dengan gradasi warna ungu, emas, dan krem di atas latar cokelat gelap.",
    )
    algorithm_type: str = Field(
        default="Flow Field / Perlin Noise",
        example="Flow Field / Perlin Noise",
    )


class AlgorithmicArtResponse(BaseModel):
    title: str
    algorithm_type: str
    summary: str
    parameters_hint: List[str]
    p5_code: str
    preview_html: str