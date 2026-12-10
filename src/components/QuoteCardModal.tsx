"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download, Share2, Sparkles, X } from "lucide-react";
import { useLocale } from "./LocaleProvider";

export function QuoteCardButton({
  defaultQuote,
  sourceTitle,
  authorName = "Anurag Verma",
  buttonLabel,
  compact = false,
}: {
  defaultQuote: string;
  sourceTitle: string;
  authorName?: string;
  buttonLabel?: string;
  compact?: boolean;
}) {
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  const [quoteText, setQuoteText] = useState(defaultQuote);
  const [theme, setTheme] = useState<"midnight" | "ivory">("ivory");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1080;
    const h = 1350;
    canvas.width = w;
    canvas.height = h;

    // Background
    if (theme === "midnight") {
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.35, 80, w * 0.5, h * 0.5, 900);
      grad.addColorStop(0, "#292725");
      grad.addColorStop(1, "#121211");
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = "#F1EBDD";
    }
    ctx.fillRect(0, 0, w, h);

    const accent = theme === "midnight" ? "#D4C5A5" : "#6B5735";
    const textCol = theme === "midnight" ? "#F1EBDD" : "#1D1B19";
    const mutedCol =
      theme === "midnight" ? "rgba(241,235,221,0.65)" : "rgba(29,27,25,0.65)";

    // Double editorial frame
    ctx.strokeStyle =
      theme === "midnight" ? "rgba(212,197,165,0.35)" : "rgba(107,87,53,0.3)";
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 56, w - 112, h - 112);
    ctx.strokeRect(72, 72, w - 144, h - 144);

    // Top author eyebrow
    ctx.fillStyle = accent;
    ctx.font = "600 24px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(authorName.toUpperCase(), w / 2, 165);

    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 60, 195);
    ctx.lineTo(w / 2 + 60, 195);
    ctx.stroke();

    // Decorative quote mark
    ctx.fillStyle = accent;
    ctx.font = "italic 120px Georgia, serif";
    ctx.fillText("“", w / 2, 345);

    // Word-wrapped quote body
    ctx.fillStyle = textCol;
    ctx.font = "italic 46px Georgia, serif";
    const maxWidth = w - 240;
    const words = quoteText.trim().split(/\s+/);
    const lines: string[] = [];
    let currentLine = "";

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);

    const lineHeight = 68;
    const visibleLines = lines.slice(0, 10);
    const totalTextHeight = visibleLines.length * lineHeight;
    let startY = Math.max(430, (h - totalTextHeight) / 2 + 20);

    for (const line of visibleLines) {
      ctx.fillText(line, w / 2, startY);
      startY += lineHeight;
    }

    // Source Title & Footer
    ctx.strokeStyle = accent;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 48, h - 250);
    ctx.lineTo(w / 2 + 48, h - 250);
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = "600 28px Georgia, serif";
    ctx.fillText(sourceTitle, w / 2, h - 190);

    ctx.fillStyle = mutedCol;
    ctx.font = "400 20px sans-serif";
    ctx.fillText("STORIES THAT STAY · WORDS THAT REMEMBER", w / 2, h - 135);
  }, [open, quoteText, sourceTitle, authorName, theme]);

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `anurag-verma-quote.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function handleWhatsApp() {
    const text = `“${quoteText}”\n\n— ${authorName} (${sourceTitle})`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setQuoteText(defaultQuote);
          setOpen(true);
        }}
        className={`inline-flex items-center gap-2 rounded-full border border-[#7A3E8F]/30 bg-[#F5EEFA] text-xs font-semibold tracking-[0.14em] text-[#7A3E8F] uppercase transition hover:bg-[#7A3E8F] hover:text-white ${
          compact ? "px-4 py-2" : "px-5 py-2.5"
        }`}
      >
        <Sparkles className="h-3.5 w-3.5" />
        <span>
          {buttonLabel ||
            (locale === "hi" ? "उद्धरण कार्ड बनाएँ" : "Create Quote Card")}
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="grid max-h-[92vh] w-full max-w-4xl gap-6 overflow-y-auto rounded-2xl border border-[#D4C5A5]/35 bg-[#191817] p-6 text-[#F1EBDD] sm:p-8 md:grid-cols-12"
          >
            {/* Preview Canvas */}
            <div className="flex flex-col items-center md:col-span-6">
              <canvas
                ref={canvasRef}
                className="w-full max-w-[340px] rounded-xl border border-[#D4C5A5]/25 shadow-2xl"
              />
            </div>

            {/* Controls */}
            <div className="flex flex-col justify-between space-y-5 md:col-span-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] text-[#D4C5A5] uppercase">
                      Instagram & WhatsApp Poster
                    </p>
                    <h3 className="mt-1 font-literary text-2xl">
                      {locale === "hi"
                        ? "अपना उद्धरण कार्ड सजाएँ"
                        : "Shareable Quote Card"}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-[#D4C5A5]/25 p-1.5 text-[#F1EBDD]/70 hover:text-[#D4C5A5]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] tracking-wider text-[#D4C5A5] uppercase">
                    {locale === "hi"
                      ? "कार्ड के लिए पंक्तियाँ चुनें"
                      : "Quote Text"}
                  </label>
                  <textarea
                    rows={5}
                    value={quoteText}
                    onChange={(e) => setQuoteText(e.target.value)}
                    className="w-full rounded-lg border border-[#D4C5A5]/25 bg-[#151515] px-3.5 py-2.5 text-sm leading-relaxed text-[#F1EBDD] focus:border-[#D4C5A5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] tracking-wider text-[#D4C5A5] uppercase">
                    Card Theme
                  </label>
                  <div className="inline-flex rounded-full border border-[#D4C5A5]/25 bg-[#151515] p-1 text-xs">
                    <button
                      type="button"
                      onClick={() => setTheme("midnight")}
                      className={`rounded-full px-4 py-1.5 ${
                        theme === "midnight"
                          ? "bg-[#D4C5A5] font-semibold text-[#151515]"
                          : "text-[#F1EBDD]/70"
                      }`}
                    >
                      Midnight Gold
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme("ivory")}
                      className={`rounded-full px-4 py-1.5 ${
                        theme === "ivory"
                          ? "bg-[#D4C5A5] font-semibold text-[#151515]"
                          : "text-[#F1EBDD]/70"
                      }`}
                    >
                      Warm Ivory
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D4C5A5] px-5 py-3 text-xs font-semibold tracking-wider text-[#151515] uppercase hover:bg-[#e6d8ba]"
                >
                  <Download className="h-4 w-4" />
                  <span>
                    {locale === "hi" ? "PNG डाउनलोड करें" : "Download PNG"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4C5A5]/40 px-5 py-3 text-xs tracking-wider text-[#D4C5A5] uppercase hover:bg-[#D4C5A5]/10"
                >
                  <Share2 className="h-4 w-4" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
