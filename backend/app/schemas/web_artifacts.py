from pydantic import BaseModel, Field
from typing import List


class WebArtifactRequest(BaseModel):
    artifact_title: str = Field(..., example="Interactive Task Kanban Card")
    purpose: str = Field(
        ...,
        example="Buat artifact HTML interaktif bergaya shadcn/ui berupa kartu manajemen tugas dengan filter status (All, Todo, Done), tombol tambah tugas cepat, dan dark/light contrast yang rapi.",
    )
    theme: str = Field(default="Neutral Zinc", example="Neutral Zinc")


class WebArtifactResponse(BaseModel):
    artifact_title: str
    theme: str
    summary: str
    shadcn_components_used: List[str]
    html_code: str