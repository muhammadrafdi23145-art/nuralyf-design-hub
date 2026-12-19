import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.web_artifacts import (
    WebArtifactRequest,
    WebArtifactResponse,
)

load_dotenv()


def run_web_artifact(req: WebArtifactRequest) -> WebArtifactResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a UI Engineer specializing in standalone, interactive HTML artifacts styled with shadcn/ui aesthetics (clean borders, crisp typography, subtle shadows, Tailwind CSS via CDN).
Generate a single self-contained HTML file that runs directly in a browser or iframe.

Artifact Title: {req.artifact_title}
Purpose / Interactive Behavior: {req.purpose}
Theme: {req.theme}

Return ONLY valid JSON matching the exact schema.
- `shadcn_components_used`: list of 3-5 shadcn/ui patterns emulated (e.g. Card, Badge, Button, Input, Tabs).
- `html_code`: complete, self-contained HTML document (`<!DOCTYPE html>...`) with Tailwind CSS CDN script (`https://cdn.tailwindcss.com`) and inline vanilla JavaScript for interactivity.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=WebArtifactResponse,
                temperature=0.3,
            ),
        )
        return WebArtifactResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: WebArtifactRequest) -> WebArtifactResponse:
    return WebArtifactResponse(
        artifact_title=req.artifact_title,
        theme=req.theme,
        summary=f"Artifact HTML mandiri '{req.artifact_title}' dengan gaya shadcn/ui ({req.theme}).",
        shadcn_components_used=["Card", "Badge", "Button"],
        html_code=(
            "<!DOCTYPE html>\n"
            '<html lang="en">\n'
            "<head>\n"
            '  <meta charset="UTF-8" />\n'
            f"  <title>{req.artifact_title}</title>\n"
            '  <script src="https://cdn.tailwindcss.com"></script>\n'
            "</head>\n"
            '<body class="min-h-screen bg-zinc-50 text-zinc-900 flex items-center justify-center p-6">\n'
            '  <div class="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">\n'
            '    <span class="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-700 mb-2">shadcn/ui artifact</span>\n'
            f'    <h1 class="text-xl font-bold tracking-tight">{req.artifact_title}</h1>\n'
            f'    <p class="text-sm text-zinc-600 mt-1">{req.purpose}</p>\n'
            "  </div>\n"
            "</body>\n"
            "</html>\n"
        ),
    )