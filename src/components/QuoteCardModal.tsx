"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download, Share2, Sparkles, X } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useDialogA11y } from "@/lib/useDialogA11y";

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
  const dialogRef = useDialogA11y(open, () => setOpen(false));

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
          aria-label="Quote Card Generator"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1F1B18]/45 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="grid max-h-[92vh] w-full max-w-4xl gap-6 overflow-y-auto rounded-3xl border border-[#DFD1BE] bg-[#FFFDF9] p-6 text-[#1F1B18] shadow-[0_28px_70px_-20px_rgba(31,27,24,0.3)] sm:p-8 md:grid-cols-12"
          >
            {/* Preview Canvas */}
            <div className="flex flex-col items-center md:col-span-6">
              <canvas
                ref={canvasRef}
                className="w-full max-w-[340px] rounded-xl border border-[#DFD1BE] shadow-xl"
              />
            </div>

            {/* Controls */}
            <div className="flex flex-col justify-between space-y-5 md:col-span-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
                      Instagram & WhatsApp Poster
                    </p>
                    <h3 className="mt-1 font-literary text-2xl font-semibold text-[#1F1B18]">
                      {locale === "hi"
                        ? "अपना उद्धरण कार्ड सजाएँ"
                        : "Shareable Quote Card"}
                    </h3>
                  </div>
                  <button
                    type="button"
                    aria-label="Close quote generator"
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-[#DFD1BE] bg-[#FBF7F0] p-1.5 text-[#7A6F64] transition hover:border-[#C2592B] hover:text-[#C2592B]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#C2592B] uppercase">
                    {locale === "hi"
                      ? "कार्ड के लिए पंक्तियाँ चुनें"
                      : "Quote Text"}
                  </label>
                  <textarea
                    rows={5}
                    value={quoteText}
                    onChange={(e) => setQuoteText(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD1BE] bg-[#FBF7F0] px-3.5 py-2.5 text-sm leading-relaxed text-[#1F1B18] focus:border-[#C2592B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#2B4C7E] uppercase">
                    Card Theme
                  </label>
                  <div className="inline-flex rounded-full border border-[#DFD1BE] bg-[#F4ECE0] p-1 text-xs">
                    <button
                      type="button"
                      onClick={() => setTheme("midnight")}
                      className={`rounded-full px-4 py-1.5 transition ${
                        theme === "midnight"
                          ? "bg-[#1F1B18] font-semibold text-[#F1EBDD] shadow-xs"
                          : "text-[#4E463F]"
                      }`}
                    >
                      Midnight Gold
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme("ivory")}
                      className={`rounded-full px-4 py-1.5 transition ${
                        theme === "ivory"
                          ? "bg-white font-semibold text-[#1F1B18] shadow-xs"
                          : "text-[#4E463F]"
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
                  className="gold-shimmer-btn inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wider uppercase"
                >
                  <Download className="h-4 w-4" />
                  <span>
                    {locale === "hi" ? "PNG डाउनलोड करें" : "Download PNG"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2E6F5E]/35 bg-[#EAF6F1] px-5 py-3 text-xs font-semibold tracking-wider text-[#2E6F5E] uppercase transition hover:bg-[#2E6F5E] hover:text-white"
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
