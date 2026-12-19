"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Film,
  Sparkles,
  Download,
  Copy,
  Check,
  Loader2,
  Lightbulb,
} from "lucide-react";

interface SlackGifResponse {
  emoji_name: string;
  style: string;
  summary: string;
  slack_tips: string[];
  svg_animation_code: string;
}

export default function SlackGifPage() {
  const [emojiName, setEmojiName] = useState("ship-it-rocket");
  const [concept, setConcept] = useState(
    "Roket ungu-emas meluncur naik turun dengan api berkedip di belakangnya, bergaya playful dan loop halus."
  );
  const [style, setStyle] = useState("Playful Flat Vector");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<SlackGifResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/slack-gif/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emoji_name: emojiName,
          concept,
          style,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal membuat animasi (HTTP ${res.status})`);
      }

      const data: SlackGifResponse = await res.json();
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
    if (!result?.svg_animation_code) return;
    await navigator.clipboard.writeText(result.svg_animation_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSvg = () => {
    if (!result?.svg_animation_code) return;
    const blob = new Blob([result.svg_animation_code], {
      type: "image/svg+xml",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${result.emoji_name.toLowerCase().replace(/\s+/g, "-")}.svg`;
    a.click();
    URL.revokeObjectURL(url);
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
            slack-gif · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center shadow-lg border-2 border-purple-200/70">
            <Film className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Slack GIF — Animated Emoji & Motion
            </h1>
            <p className="text-amber-100/90 text-sm">
              Generate animasi SVG looping 128×128px untuk reaksi Slack dan
              stiker tim.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Brief Animasi
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Nama Emoji (Slack)
                </label>
                <input
                  type="text"
                  required
                  value={emojiName}
                  onChange={(e) => setEmojiName(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Konsep Gerakan & Warna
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
                  Gaya Visual
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>Playful Flat Vector</option>
                  <option>Bouncy Sticker</option>
                  <option>Neon Pulse</option>
                  <option>Minimalist Line Motion</option>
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
                    Membuat Animasi...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Animated Emoji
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
                <Film className="w-10 h-10 mx-auto text-purple-700 mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada animasi yang dibuat
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Tentukan nama emoji dan gerakan di panel kiri lalu klik{" "}
                  <span className="font-semibold">Generate Animated Emoji</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <h2 className="text-xl font-extrabold font-mono text-[#2b180a]">
                        :{result.emoji_name}:
                      </h2>
                      <p className="text-xs text-[#6b4423]">
                        {result.style} · {result.summary}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleDownloadSvg}
                        className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#2b180a] cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" /> Download SVG
                      </button>
                      <button
                        type="button"
                        onClick={handleCopy}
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

                  {/* Preview */}
                  <div className="rounded-xl bg-[#1e121a] p-8 flex flex-col sm:flex-row items-center justify-center gap-8 border border-purple-900/40">
                    <div className="text-center">
                      <div
                        className="w-32 h-32 mx-auto rounded-2xl overflow-hidden shadow-lg bg-black/20 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                        dangerouslySetInnerHTML={{
                          __html: result.svg_animation_code,
                        }}
                      />
                      <span className="block text-[11px] text-purple-200 mt-2 font-mono">
                        128×128 Preview
                      </span>
                    </div>
                    <div className="text-center">
                      <div
                        className="w-10 h-10 mx-auto rounded-lg overflow-hidden bg-black/20 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                        dangerouslySetInnerHTML={{
                          __html: result.svg_animation_code,
                        }}
                      />
                      <span className="block text-[11px] text-purple-200 mt-2 font-mono">
                        Slack Reaction Size
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase text-[#6b4423]">
                    <Lightbulb className="w-3.5 h-3.5" /> Tips Slack Emoji
                  </div>
                  <ul className="mt-1 space-y-1 text-xs text-[#4a2e16] list-disc list-inside">
                    {result.slack_tips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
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