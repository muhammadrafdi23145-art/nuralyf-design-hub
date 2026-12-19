import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.design_system import (
    DesignSystemRequest,
    DesignSystemResponse,
)

load_dotenv()


def run_design_system(req: DesignSystemRequest) -> DesignSystemResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Principal Design Systems Architect.
Build a cohesive, accessible, non-templated design system specification for the brand below.

Brand Name: {req.brand_name}
Industry / Product Type: {req.industry}
Mood & Personality: {req.mood}

Return ONLY valid JSON matching the exact schema.
- `colors`: 5-6 semantic color tokens (Primary, Secondary, Accent, Background, Surface, Text) with exact hex codes and clear usage notes.
- `typography`: realistic Google Fonts pairing (heading, body, mono) and brief rationale.
- `spacing_and_radius`: 3-4 concise rules for grid, spacing scale, and border radius.
- `ux_guidelines`: 4-5 actionable UX/accessibility rules (contrast, focus states, motion, hierarchy).
- `tailwind_config_snippet`: clean CSS `@theme` or Tailwind config snippet containing the color tokens.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=DesignSystemResponse,
                temperature=0.3,
            ),
        )
        return DesignSystemResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: DesignSystemRequest) -> DesignSystemResponse:
    return DesignSystemResponse(
        brand_name=req.brand_name,
        industry=req.industry,
        summary=f"Design system untuk {req.brand_name} ({req.industry}) dengan nuansa {req.mood}.",
        colors=[
            {"name": "Primary", "hex": "#7e22ce", "usage": "CTA utama & brand accent"},
            {"name": "Secondary", "hex": "#f59e0b", "usage": "Highlight & badge status"},
            {"name": "Background", "hex": "#1c1917", "usage": "Latar belakang utama"},
            {"name": "Surface", "hex": "#fff3df", "usage": "Kartu & container konten"},
            {"name": "Text", "hex": "#2b180a", "usage": "Teks utama di atas surface"},
        ],
        typography={
            "heading_font": "Plus Jakarta Sans",
            "body_font": "Inter",
            "mono_font": "JetBrains Mono",
            "rationale": "Kombinasi geometris tegas untuk heading dan keterbacaan tinggi pada UI padat data.",
        },
        spacing_and_radius=[
            "Gunakan skala kelipatan 4px (4, 8, 12, 16, 24, 32px).",
            "Border radius kartu utama: 16px (rounded-2xl), tombol & input: 12px (rounded-xl).",
            "Padding container minimal 24px pada desktop dan 16px pada mobile.",
        ],
        ux_guidelines=[
            "Pastikan kontras teks terhadap latar minimal WCAG AA (4.5:1).",
            "Sediakan focus ring jelas pada seluruh elemen interaktif.",
            "Hindari penggunaan lebih dari 1 warna aksi utama dalam satu layar.",
        ],
        tailwind_config_snippet=(
            "@theme {\n"
            "  --color-primary: #7e22ce;\n"
            "  --color-secondary: #f59e0b;\n"
            "  --color-surface: #fff3df;\n"
            "  --color-ink: #2b180a;\n"
            "}"
        ),
    )