import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.frontend_design import (
    FrontendDesignRequest,
    FrontendDesignResponse,
)

load_dotenv()


def run_frontend_design(req: FrontendDesignRequest) -> FrontendDesignResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Senior Creative Frontend Engineer specializing in bold, non-templated React + Tailwind CSS interfaces.
Generate a clean, production-ready React component based on the user's brief.

Component Name: {req.component_name}
Description: {req.description}
Visual Style Direction: {req.style_direction}

Return ONLY valid JSON matching the exact schema.
- `design_notes`: 3-5 concise visual/layout decisions (typography, contrast, spacing, motion).
- `palette_hex`: 4-5 hex color codes used in the design.
- `tsx_code`: complete, self-contained TypeScript React component using Tailwind CSS classes and lucide-react icons if helpful. Avoid generic cookie-cutter SaaS gradients.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=FrontendDesignResponse,
                temperature=0.35,
            ),
        )
        return FrontendDesignResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: FrontendDesignRequest) -> FrontendDesignResponse:
    return FrontendDesignResponse(
        component_name=req.component_name,
        style_direction=req.style_direction,
        summary=f"Komponen React + Tailwind '{req.component_name}' dengan arah visual {req.style_direction}.",
        design_notes=[
            "Gunakan kontras tipografi tinggi untuk heading dan label.",
            "Manfaatkan border tegas dan bayangan offset agar tidak terlihat generik.",
            "Pastikan layout responsif dari mobile hingga desktop.",
        ],
        palette_hex=["#18181b", "#fafafa", "#a855f7", "#f59e0b"],
        tsx_code=(
            f"export function {req.component_name}() {{\n"
            f"  return (\n"
            f'    <section className="p-8 bg-zinc-950 text-zinc-50 border-2 border-purple-500 rounded-2xl">\n'
            f'      <h2 className="text-3xl font-black tracking-tight">{req.component_name}</h2>\n'
            f'      <p className="text-zinc-300 mt-2">{req.description}</p>\n'
            f"    </section>\n"
            f"  );\n"
            f"}}\n"
        ),
    )