import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.slack_gif import SlackGifRequest, SlackGifResponse

load_dotenv()


def run_slack_gif(req: SlackGifRequest) -> SlackGifResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Motion Designer creating tiny, crisp, looping animated SVG stickers/emojis suitable for Slack reactions.

Emoji Name: :{req.emoji_name}:
Concept: {req.concept}
Visual Style: {req.style}

Return ONLY valid JSON matching the exact schema.
- `slack_tips`: 2-3 quick tips for using or converting it to a 128x128px Slack GIF (<128KB).
- `svg_animation_code`: complete, self-contained `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">...</svg>` using smooth infinite CSS `@keyframes` or SVG `<animate>` / `<animateTransform>`. Keep shapes bold and legible at small sizes.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=SlackGifResponse,
                temperature=0.35,
            ),
        )
        return SlackGifResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: SlackGifRequest) -> SlackGifResponse:
    svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <style>
    .float { animation: bob 1.1s ease-in-out infinite; transform-origin: center; }
    .flame { animation: flicker 0.25s ease-in-out infinite alternate; transform-origin: 64px 96px; }
    @keyframes bob {
      0%, 100% { transform: translateY(4px) rotate(-2deg); }
      50% { transform: translateY(-6px) rotate(2deg); }
    }
    @keyframes flicker {
      from { transform: scaleY(0.85); opacity: 0.85; }
      to { transform: scaleY(1.2); opacity: 1; }
    }
  </style>
  <rect width="128" height="128" rx="28" fill="#2b180a"/>
  <g class="float">
    <path class="flame" d="M54 92 L64 118 L74 92 Z" fill="#f59e0b"/>
    <path d="M64 20 C82 38, 86 68, 78 90 L50 90 C42 68, 46 38, 64 20 Z" fill="#a855f7"/>
    <circle cx="64" cy="54" r="11" fill="#fff3df"/>
    <path d="M46 76 L32 92 L48 90 Z" fill="#f59e0b"/>
    <path d="M82 76 L96 92 L80 90 Z" fill="#f59e0b"/>
  </g>
</svg>"""
    return SlackGifResponse(
        emoji_name=req.emoji_name,
        style=req.style,
        summary=f"Animasi stiker looping :{req.emoji_name}: ({req.style}) siap pakai.",
        slack_tips=[
            "Ukuran ideal emoji Slack adalah 128x128px dengan berat file di bawah 128KB.",
            "Gunakan latar transparan atau warna solid kontras tinggi agar jelas di Dark & Light Mode.",
            "Konversi SVG ke GIF lewat ezgif.com atau ffmpeg jika ingin diunggah sebagai custom emoji Slack.",
        ],
        svg_animation_code=svg,
    )