import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas.algorithmic_art import (
    AlgorithmicArtRequest,
    AlgorithmicArtResponse,
)

load_dotenv()


def run_algorithmic_art(req: AlgorithmicArtRequest) -> AlgorithmicArtResponse:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return _fallback_response(req)

    try:
        client = genai.Client(api_key=api_key)
        prompt = f"""
You are a Creative Coder specializing in generative art using p5.js.
Create a mesmerizing, smooth, interactive p5.js sketch based on the user's concept.

Title: {req.title}
Concept: {req.concept}
Algorithm Type: {req.algorithm_type}

Return ONLY valid JSON matching the exact schema.
- `parameters_hint`: 2-4 tweakable variables in the sketch (e.g. particle count, noise scale, speed).
- `p5_code`: clean p5.js global mode code (`setup()` and `draw()`).
- `preview_html`: complete self-contained HTML page (`<!DOCTYPE html>...`) that loads `https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js` and embeds `p5_code` inside `<script>`, filling the viewport (`windowWidth`, `windowHeight`) with zero margin.
"""
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=AlgorithmicArtResponse,
                temperature=0.35,
            ),
        )
        return AlgorithmicArtResponse(**json.loads(response.text))
    except Exception:
        return _fallback_response(req)


def _fallback_response(req: AlgorithmicArtRequest) -> AlgorithmicArtResponse:
    p5_code = """let particles = [];
const num = 160;
const noiseScale = 0.008;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(28, 16, 12);
  for (let i = 0; i < num; i++) {
    particles.push(createVector(random(width), random(height)));
  }
}

function draw() {
  noStroke();
  fill(28, 16, 12, 18);
  rect(0, 0, width, height);

  strokeWeight(1.8);
  for (let i = 0; i < num; i++) {
    let p = particles[i];
    let n = noise(p.x * noiseScale, p.y * noiseScale, frameCount * 0.002);
    let a = TAU * n * 2;
    if (i % 3 === 0) stroke(168, 85, 247, 190);
    else if (i % 3 === 1) stroke(245, 158, 11, 180);
    else stroke(255, 243, 223, 150);

    point(p.x, p.y);
    p.x += cos(a) * 1.4;
    p.y += sin(a) * 1.4;

    if (p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
      p.x = random(width);
      p.y = random(height);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(28, 16, 12);
}"""

    preview_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>html, body {{ margin: 0; padding: 0; overflow: hidden; background: #1c100c; }}</style>
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body>
  <script>
{p5_code}
  </script>
</body>
</html>"""

    return AlgorithmicArtResponse(
        title=req.title,
        algorithm_type=req.algorithm_type,
        summary=f"Sketsa generatif p5.js '{req.title}' menggunakan {req.algorithm_type}.",
        parameters_hint=[
            "num = 160 (jumlah partikel aktif)",
            "noiseScale = 0.008 (kerapatan arus flow field)",
            "strokeWeight(1.8) (ketebalan jejak garis)",
        ],
        p5_code=p5_code,
        preview_html=preview_html,
    )