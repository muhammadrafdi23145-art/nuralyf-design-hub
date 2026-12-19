"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Paintbrush,
  Sparkles,
  Download,
  Copy,
  Check,
  Loader2,
  Image as ImageIcon,
  Layers,
} from "lucide-react";

interface CanvasDesignResponse {
  title: string;
  aspect_ratio: string;
  summary: string;
  design_principles: string[];
  colors_hex: string[];
  svg_code: string;
}

export default function CanvasDesignPage() {
  const [title, setTitle] = useState("Nuralyf Summit 2026 Poster");
  const [concept, setConcept] = useState(
    "Poster acara teknologi modern bergaya Bauhaus geometris dengan bentuk lingkaran, setengah lingkaran, dan grid tegas. Cantumkan judul 'NURALYF SUMMIT' dan subjudul '2026 EDITION'."
  );
  const [aspectRatio, setAspectRatio] = useState("1:1 (Square)");
  const [palette, setPalette] = useState(
    "Warm Studio (Orange, Cream, Espresso, Violet)"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CanvasDesignResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/canvas-design/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          concept,
          aspect_ratio: aspectRatio,
          palette,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal membuat artwork (HTTP ${res.status})`);
      }

      const data: CanvasDesignResponse = await res.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat menghubungi backend."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopySvg = async () => {
    if (!result?.svg_code) return;
    await navigator.clipboard.writeText(result.svg_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSvg = () => {
    if (!result?.svg_code) return;
    const blob = new Blob([result.svg_code], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${result.title.toLowerCase().replace(/\s+/g, "-")}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    if (!result?.svg_code) return;
    const svgBlob = new Blob([result.svg_code], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width || 1000;
      canvas.height = img.height || 1000;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const pngUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = `${result.title.toLowerCase().replace(/\s+/g, "-")}.png`;
      a.click();
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#4c2612] via-[#6b3416] to-[#3c1d0d] text-[#2b180a] p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6 text-amber-50">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-purple-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Design Hub
          </Link>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-500 text-white">
            canvas-design · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center shadow-lg border-2 border-purple-200/70">
            <Paintbrush className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Canvas Design — Visual Art to PNG / SVG
            </h1>
            <p className="text-amber-100/90 text-sm">
              Generate poster dan visual art vektor siap unduh dalam format SVG
              & PNG.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Brief Artwork
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Judul Artwork
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Konsep & Elemen Teks
                </label>
                <textarea
                  rows={4}
                  required
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Aspect Ratio
                </label>
                <select
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>1:1 (Square)</option>
                  <option>4:5 (Portrait Poster)</option>
                  <option>16:9 (Landscape Banner)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Palet Warna
                </label>
                <select
                  value={palette}
                  onChange={(e) => setPalette(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>Warm Studio (Orange, Cream, Espresso, Violet)</option>
                  <option>Swiss Poster (Red, Off-White, Charcoal)</option>
                  <option>Cyberpunk (Neon Cyan, Magenta, Deep Navy)</option>
                  <option>Botanical (Sage, Terracotta, Sand, Forest)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold py-2.5 px-4 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Melukis Canvas...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Visual Art
                  </>
                )}
              </button>

              {error && (
                <p className="text-xs font-semibold text-red-700 bg-red-100 border border-red-200 rounded-lg p-3">
                  {error}
                </p>
              )}
            </div>
          </form>

          <div className="lg:col-span-8 space-y-5">
            {!result ? (
              <div className="rounded-2xl bg-[#fff3df]/95 p-10 text-center border-2 border-dashed border-[#e5c294]">
                <Paintbrush className="w-10 h-10 mx-auto text-purple-700 mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada artwork yang dibuat
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Isi brief visual di panel kiri lalu klik{" "}
                  <span className="font-semibold">Generate Visual Art</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <h2 className="text-xl font-extrabold text-[#2b180a]">
                        {result.title}
                      </h2>
                      <p className="text-xs text-[#6b4423]">
                        {result.aspect_ratio} · {result.summary}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleDownloadPng}
                        className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white cursor-pointer"
                      >
                        <ImageIcon className="w-3.5 h-3.5" /> PNG
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadSvg}
                        className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#2b180a] cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" /> SVG
                      </button>
                      <button
                        type="button"
                        onClick={handleCopySvg}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-[#d6b180] text-[#4a2e16] cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Disalin
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy SVG
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Rendered SVG Preview */}
                  <div className="rounded-xl bg-[#1e121a] p-4 flex items-center justify-center overflow-hidden border border-purple-900/40">
                    <div
                      className="max-w-full [&>svg]:max-h-[460px] [&>svg]:w-auto [&>svg]:h-auto [&>svg]:rounded-lg [&>svg]:shadow-lg"
                      dangerouslySetInnerHTML={{ __html: result.svg_code }}
                    />
                  </div>

                  {/* Colors & Principles */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {result.colors_hex.map((hex, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 bg-white border border-[#e8cfa9] rounded-lg px-2 py-1 text-xs font-mono"
                      >
                        <span
                          className="w-3.5 h-3.5 rounded border border-black/15"
                          style={{ backgroundColor: hex }}
                        />
                        {hex}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs font-bold uppercase text-[#6b4423]">
                    <Layers className="w-3.5 h-3.5" /> Design Principles
                  </div>
                  <ul className="mt-1 space-y-1 text-xs text-[#4a2e16] list-disc list-inside">
                    {result.design_principles.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}