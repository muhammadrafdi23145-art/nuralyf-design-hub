"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  LayoutGrid,
  Sparkles,
  Copy,
  Check,
  Loader2,
  Type,
  ShieldCheck,
  Code2,
} from "lucide-react";

interface ColorToken {
  name: string;
  hex: string;
  usage: string;
}

interface TypographyPair {
  heading_font: string;
  body_font: string;
  mono_font: string;
  rationale: string;
}

interface DesignSystemResponse {
  brand_name: string;
  industry: string;
  summary: string;
  colors: ColorToken[];
  typography: TypographyPair;
  spacing_and_radius: string[];
  ux_guidelines: string[];
  tailwind_config_snippet: string;
}

export default function UiUxProMaxPage() {
  const [brandName, setBrandName] = useState("Nuralyf Pay");
  const [industry, setIndustry] = useState("Fintech / Digital Wallet");
  const [mood, setMood] = useState("Trustworthy, Modern, High-Contrast");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<DesignSystemResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/design-system/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand_name: brandName,
          industry,
          mood,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal membuat design system (HTTP ${res.status})`);
      }

      const data: DesignSystemResponse = await res.json();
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
    if (!result?.tailwind_config_snippet) return;
    await navigator.clipboard.writeText(result.tailwind_config_snippet);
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
            ui-ux-pro-max · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center shadow-lg border-2 border-purple-200/70">
            <LayoutGrid className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              UI/UX Pro Max — Design System Intel
            </h1>
            <p className="text-amber-100/90 text-sm">
              Generate palet warna semantik, tipografi, aturan spacing, panduan
              UX, dan token Tailwind CSS.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Profil Brand
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Nama Brand / Produk
                </label>
                <input
                  type="text"
                  required
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Industri
                </label>
                <input
                  type="text"
                  required
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Mood / Karakter
                </label>
                <textarea
                  rows={3}
                  required
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold py-2.5 px-4 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Menyusun Design System...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Design System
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
                <LayoutGrid className="w-10 h-10 mx-auto text-purple-700 mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada design system
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Isi profil brand di panel kiri lalu klik{" "}
                  <span className="font-semibold">Generate Design System</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h2 className="text-xl font-extrabold text-[#2b180a]">
                      {result.brand_name}
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-200 text-purple-900">
                      {result.industry}
                    </span>
                  </div>
                  <p className="text-sm text-[#4a2e16] mb-5">{result.summary}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-5">
                    {result.colors.map((c, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white border border-[#e8cfa9] p-3 flex items-center gap-3"
                      >
                        <div
                          className="w-10 h-10 rounded-lg border border-black/10 shrink-0"
                          style={{ backgroundColor: c.hex }}
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#2b180a] truncate">
                            {c.name}
                          </div>
                          <div className="text-[11px] font-mono text-[#6b4423]">
                            {c.hex}
                          </div>
                          <div className="text-[10px] text-[#7a5433] truncate">
                            {c.usage}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-white/80 border border-[#e8cfa9] p-4 mb-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#6b4423] mb-2">
                      <Type className="w-4 h-4" /> Typography Pairing
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs mb-2">
                      <div>
                        <span className="text-[#7a5433]">Heading:</span>{" "}
                        <strong>{result.typography.heading_font}</strong>
                      </div>
                      <div>
                        <span className="text-[#7a5433]">Body:</span>{" "}
                        <strong>{result.typography.body_font}</strong>
                      </div>
                      <div>
                        <span className="text-[#7a5433]">Mono:</span>{" "}
                        <strong>{result.typography.mono_font}</strong>
                      </div>
                    </div>
                    <p className="text-xs text-[#4a2e16]">
                      {result.typography.rationale}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#4a2e16]">
                    <div>
                      <div className="font-bold uppercase text-[#6b4423] mb-1.5">
                        Spacing & Radius
                      </div>
                      <ul className="list-disc list-inside space-y-1">
                        {result.spacing_and_radius.map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 font-bold uppercase text-[#6b4423] mb-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" /> UX Guidelines
                      </div>
                      <ul className="list-disc list-inside space-y-1">
                        {result.ux_guidelines.map((g, idx) => (
                          <li key={idx}>{g}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#1e121a] text-purple-50 p-6 border-2 border-purple-700/70 shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-5 h-5 text-purple-300" />
                      <h3 className="text-base font-bold">
                        Tailwind / CSS Theme Tokens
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
                    <code>{result.tailwind_config_snippet}</code>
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