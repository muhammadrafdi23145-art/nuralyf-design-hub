"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Code2,
  Sparkles,
  Copy,
  Check,
  Loader2,
  Eye,
  Layers,
} from "lucide-react";

interface WebArtifactResponse {
  artifact_title: string;
  theme: string;
  summary: string;
  shadcn_components_used: string[];
  html_code: string;
}

export default function WebArtifactsPage() {
  const [artifactTitle, setArtifactTitle] = useState(
    "Interactive Task Kanban Card"
  );
  const [purpose, setPurpose] = useState(
    "Buat artifact HTML interaktif bergaya shadcn/ui berupa kartu manajemen tugas dengan filter status (All, Todo, Done) dan tombol tambah tugas cepat."
  );
  const [theme, setTheme] = useState("Neutral Zinc");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<WebArtifactResponse | null>(null);
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/web-artifacts/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          artifact_title: artifactTitle,
          purpose,
          theme,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal membuat artifact (HTTP ${res.status})`);
      }

      const data: WebArtifactResponse = await res.json();
      setResult(data);
      setActiveTab("preview");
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
    if (!result?.html_code) return;
    await navigator.clipboard.writeText(result.html_code);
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
            web-artifacts · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center shadow-lg border-2 border-purple-200/70">
            <Code2 className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Web Artifacts — shadcn HTML Generator
            </h1>
            <p className="text-amber-100/90 text-sm">
              Generate artifact HTML mandiri interaktif lengkap dengan live
              preview.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Spesifikasi Artifact
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Judul Artifact
                </label>
                <input
                  type="text"
                  required
                  value={artifactTitle}
                  onChange={(e) => setArtifactTitle(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Tujuan & Interaksi
                </label>
                <textarea
                  rows={4}
                  required
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Tema shadcn/ui
                </label>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>Neutral Zinc</option>
                  <option>Dark Slate</option>
                  <option>Warm Stone</option>
                  <option>Violet Accent</option>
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
                    Membangun Artifact...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate HTML Artifact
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
                <Code2 className="w-10 h-10 mx-auto text-purple-700 mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada artifact yang dibuat
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Isi spesifikasi di panel kiri lalu klik{" "}
                  <span className="font-semibold">Generate HTML Artifact</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-5 border-2 border-[#e5c294] shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <h2 className="text-lg font-extrabold text-[#2b180a]">
                      {result.artifact_title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-purple-700 mr-1" />
                      {result.shadcn_components_used.map((comp, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-purple-200 text-purple-900"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#4a2e16]">{result.summary}</p>
                </div>

                <div className="rounded-2xl bg-[#1e121a] p-4 border-2 border-purple-700/70 shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="inline-flex rounded-lg bg-[#120a0f] p-1 border border-purple-900/50">
                      <button
                        type="button"
                        onClick={() => setActiveTab("preview")}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md cursor-pointer ${
                          activeTab === "preview"
                            ? "bg-purple-600 text-white"
                            : "text-purple-200 hover:text-white"
                        }`}
                      >
                        <Eye className="w-3.5 h-3.5" /> Live Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("code")}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md cursor-pointer ${
                          activeTab === "code"
                            ? "bg-purple-600 text-white"
                            : "text-purple-200 hover:text-white"
                        }`}
                      >
                        <Code2 className="w-3.5 h-3.5" /> HTML Code
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-purple-500/25 hover:bg-purple-500/40 border border-purple-300/40 text-purple-100 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Disalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy HTML
                        </>
                      )}
                    </button>
                  </div>

                  {activeTab === "preview" ? (
                    <iframe
                      title={result.artifact_title}
                      srcDoc={result.html_code}
                      sandbox="allow-scripts"
                      className="w-full h-[460px] rounded-xl bg-white border border-purple-900/40"
                    />
                  ) : (
                    <pre className="text-xs font-mono leading-relaxed overflow-x-auto bg-[#120a0f] text-purple-50 p-4 rounded-xl border border-purple-900/50 max-h-[460px]">
                      <code>{result.html_code}</code>
                    </pre>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}