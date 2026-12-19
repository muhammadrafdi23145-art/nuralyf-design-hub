from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.schemas.frontend_design import (
    FrontendDesignRequest,
    FrontendDesignResponse,
)
from app.agents.frontend_design_agent import run_frontend_design
from app.schemas.web_artifacts import (
    WebArtifactRequest,
    WebArtifactResponse,
)
from app.agents.web_artifacts_agent import run_web_artifact
from app.schemas.canvas_design import (
    CanvasDesignRequest,
    CanvasDesignResponse,
)
from app.agents.canvas_design_agent import run_canvas_design
from app.schemas.algorithmic_art import (
    AlgorithmicArtRequest,
    AlgorithmicArtResponse,
)
from app.agents.algorithmic_art_agent import run_algorithmic_art
from app.schemas.design_system import (
    DesignSystemRequest,
    DesignSystemResponse,
)
from app.agents.design_system_agent import run_design_system

from app.schemas.slack_gif import SlackGifRequest, SlackGifResponse
from app.agents.slack_gif_agent import run_slack_gif

app = FastAPI(title="Nuralyf Design Hub API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "Nuralyf Design Hub API"}

@app.post("/api/v1/frontend-design/generate", response_model=FrontendDesignResponse)
def frontend_design_generate(payload: FrontendDesignRequest):
    return run_frontend_design(payload)

@app.post("/api/v1/web-artifacts/generate", response_model=WebArtifactResponse)
def web_artifacts_generate(payload: WebArtifactRequest):
    return run_web_artifact(payload)

@app.post("/api/v1/canvas-design/generate", response_model=CanvasDesignResponse)
def canvas_design_generate(payload: CanvasDesignRequest):
    return run_canvas_design(payload)

@app.post("/api/v1/algorithmic-art/generate", response_model=AlgorithmicArtResponse)
def algorithmic_art_generate(payload: AlgorithmicArtRequest):
    return run_algorithmic_art(payload)

@app.post("/api/v1/design-system/generate", response_model=DesignSystemResponse)
def design_system_generate(payload: DesignSystemRequest):
    return run_design_system(payload)

@app.post("/api/v1/slack-gif/generate", response_model=SlackGifResponse)
def slack_gif_generate(payload: SlackGifRequest):
    return run_slack_gif(payload)