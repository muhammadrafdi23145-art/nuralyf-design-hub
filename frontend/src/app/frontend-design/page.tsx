"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Palette,
  Sparkles,
  Copy,
  Check,
  Loader2,
  Code2,
  Layers,
} from "lucide-react";

interface FrontendDesignResponse {
  component_name: string;
  style_direction: string;
  summary: string;
  design_notes: string[];
  palette_hex: string[];
  tsx_code: string;
}

export default function FrontendDesignPage() {
  const [componentName, setComponentName] = useState("PricingSection");
  const [description, setDescription] = useState(
    "Buat section pricing 3 tier (Starter, Pro, Enterprise) dengan toggle bulanan/tahunan dan highlight paket Pro."
  );
  const [styleDirection, setStyleDirection] = useState("Editorial Brutalist");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<FrontendDesignResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/frontend-design/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          component_name: componentName,
          description,
          style_direction: styleDirection,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal generate komponen (HTTP ${res.status})`);
      }

      const data: FrontendDesignResponse = await res.json();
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

  const handleCopy = async () => {
    if (!result?.tsx_code) return;
    await navigator.clipboard.writeText(result.tsx_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
            frontend-design · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center shadow-lg border-2 border-purple-200/70">
            <Palette className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Frontend Design — Bold React + Tailwind
            </h1>
            <p className="text-amber-100/90 text-sm">
              Generate komponen UI yang berani, responsif, dan bebas kesan
              template generik.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Brief Komponen
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Nama Komponen
                </label>
                <input
                  type="text"
                  required
                  value={componentName}
                  onChange={(e) => setComponentName(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Deskripsi & Fitur UI
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Arah Visual
                </label>
                <select
                  value={styleDirection}
                  onChange={(e) => setStyleDirection(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>Editorial Brutalist</option>
                  <option>Warm Studio Bento</option>
                  <option>Retro-Futuristic Neon</option>
                  <option>Swiss Minimalist Grid</option>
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
                    Merancang UI...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate React Component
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
                <Palette className="w-10 h-10 mx-auto text-purple-700 mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada komponen yang dibuat
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Isi brief komponen di panel kiri lalu klik{" "}
                  <span className="font-semibold">Generate React Component</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h2 className="text-xl font-extrabold text-[#2b180a]">
                      {result.component_name}
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-200 text-purple-900">
                      {result.style_direction}
                    </span>
                  </div>
                  <p className="text-sm text-[#4a2e16] mb-4">{result.summary}</p>

                  {/* Palette */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {result.palette_hex.map((hex, idx) => (
                      <div
                        key={idx}
                        className="inline-flex items-center gap-2 bg-white border border-[#e8cfa9] rounded-lg px-2.5 py-1 text-xs font-mono"
                      >
                        <span
                          className="w-4 h-4 rounded border border-black/15"
                          style={{ backgroundColor: hex }}
                        />
                        {hex}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase text-[#6b4423]">
                    <Layers className="w-4 h-4" />
                    Design Decisions
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#4a2e16] list-disc list-inside">
                    {result.design_notes.map((n, idx) => (
                      <li key={idx}>{n}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#1e121a] text-purple-50 p-6 border-2 border-purple-700/70 shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-5 h-5 text-purple-300" />
                      <h3 className="text-base font-bold">
                        {result.component_name}.tsx
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-purple-500/25 hover:bg-purple-500/40 border border-purple-300/40 text-purple-100 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Disalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="text-xs font-mono leading-relaxed overflow-x-auto bg-[#120a0f] p-4 rounded-xl border border-purple-900/50">
                    <code>{result.tsx_code}</code>
                  </pre>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}