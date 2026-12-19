import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.canvas_design import (
    CanvasDesignRequest,
    CanvasDesignResponse,
)

load_dotenv()


def run_canvas_design(req: CanvasDesignRequest) -> CanvasDesignResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Master Graphic Designer specializing in crisp, editorial vector posters and visual art.
Create a bold, balanced, publication-grade SVG artwork based on the brief.

Title: {req.title}
Concept & Text to include: {req.concept}
Aspect Ratio: {req.aspect_ratio} (use viewBox="0 0 800 800" for 1:1, "0 0 800 1000" for 4:5 Portrait, or "0 0 1200 675" for 16:9 Landscape)
Color Palette Direction: {req.palette}

Return ONLY valid JSON matching the exact schema.
- `design_principles`: 3-4 brief composition/hierarchy notes.
- `colors_hex`: 4-5 hex color codes used in the SVG.
- `svg_code`: complete, self-contained valid `<svg xmlns="http://www.w3.org/2000/svg" viewBox="...">...</svg>` markup. Do NOT use external images or external fonts (use system sans-serif/serif/monospace).
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=CanvasDesignResponse,
                temperature=0.35,
            ),
        )
        return CanvasDesignResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: CanvasDesignRequest) -> CanvasDesignResponse:
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <rect width="800" height="800" fill="#2b180a"/>
  <circle cx="560" cy="240" r="180" fill="#a855f7" opacity="0.9"/>
  <rect x="60" y="60" width="680" height="680" fill="none" stroke="#fff3df" stroke-width="4"/>
  <circle cx="220" cy="540" r="120" fill="#f59e0b"/>
  <text x="90" y="160" font-family="sans-serif" font-size="24" font-weight="bold" fill="#fff3df" letter-spacing="4">NURALYF DESIGN STUDIO</text>
  <text x="90" y="340" font-family="sans-serif" font-size="56" font-weight="900" fill="#fff3df">{req.title[:22]}</text>
  <text x="90" y="690" font-family="monospace" font-size="20" fill="#f5d0a9">{req.aspect_ratio}</text>
</svg>"""
    return CanvasDesignResponse(
        title=req.title,
        aspect_ratio=req.aspect_ratio,
        summary=f"Poster vektor geometris '{req.title}' ({req.aspect_ratio}).",
        design_principles=[
            "Kontras figur-latar kuat antara warna krem, cokelat espresso, dan aksen ungu.",
            "Grid border tipis membingkai komposisi utama.",
            "Hierarki tipografi jelas untuk judul dan label.",
        ],
        colors_hex=["#2b180a", "#fff3df", "#a855f7", "#f59e0b"],
        svg_code=svg,
    )