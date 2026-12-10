"use client";

import React, { useRef, useState } from "react";
import { Headphones, Pause, Play, Trash2, Upload } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { useAdminEdit } from "./AdminEditProvider";

export function AudioReadingPlayer({
  audioUrl,
  title,
  onSaveAudio,
}: {
  audioUrl?: string;
  title: string;
  onSaveAudio?: (nextUrl: string) => Promise<void> | void;
}) {
  const { locale } = useLocale();
  const { editMode, uploadImage } = useAdminEdit();
  const audioRef = useRef<HTMLAudioElement>(null);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [uploading, setUploading] = useState(false);

  if (!audioUrl && !editMode) return null;

  function formatTime(sec: number) {
    if (!Number.isFinite(sec) || sec <= 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  function togglePlay() {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !onSaveAudio) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      if (url) await onSaveAudio(url);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="rounded-2xl border border-[#DFD1BE] bg-gradient-to-r from-[#FFF7EE] via-white to-[#EEF4FC]/50 p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {audioUrl ? (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause audio" : "Play audio"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C2592B] text-white shadow-sm transition hover:bg-[#a94b22]"
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="ml-0.5 h-4 w-4" />
              )}
            </button>
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C2592B]/30 bg-[#FFF1E6] text-[#C2592B]">
              <Headphones className="h-4 w-4" />
            </div>
          )}

          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C2592B] uppercase">
              {locale === "hi"
                ? "लेखक की आवाज़ में सुनें"
                : "Listen to the Author"}
            </p>
            <p className="text-sm font-semibold text-[#1F1B18]">
              {audioUrl
                ? title
                : locale === "hi"
                ? "ऑडियो रिकॉर्डिंग जोड़ें (MP3 / M4A)"
                : "Attach Author Audio Reading (MP3 / M4A / WAV)"}
            </p>
          </div>
        </div>

        {editMode && onSaveAudio && (
          <div className="flex items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C2592B]/35 bg-[#FFF1E6] px-3.5 py-1.5 text-[11px] font-medium text-[#C2592B] uppercase hover:bg-[#C2592B] hover:text-white">
              <Upload className="h-3 w-3" />
              <span>
                {uploading
                  ? "Uploading..."
                  : audioUrl
                  ? "Replace Audio"
                  : "Upload Audio"}
              </span>
              <input
                type="file"
                accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac"
                onChange={handleUpload}
                className="hidden"
              />
            </label>
            {audioUrl && (
              <button
                type="button"
                onClick={() => onSaveAudio("")}
                className="rounded-full border border-rose-400/30 p-1.5 text-rose-300 hover:bg-rose-950/40"
                title="Remove audio"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {audioUrl && (
        <div className="mt-3 flex items-center gap-3">
          <span className="w-10 text-[11px] text-[#D4C5A5]/80">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={(e) => {
              const next = Number(e.target.value);
              if (audioRef.current) audioRef.current.currentTime = next;
              setCurrentTime(next);
            }}
            className="h-1 flex-1 cursor-pointer accent-[#D4C5A5]"
          />
          <span className="w-10 text-right text-[11px] text-[#F1EBDD]/60">
            {formatTime(duration)}
          </span>
          <audio
            ref={audioRef}
            src={audioUrl}
            onTimeUpdate={() =>
              setCurrentTime(audioRef.current?.currentTime || 0)
            }
            onLoadedMetadata={() =>
              setDuration(audioRef.current?.duration || 0)
            }
            onEnded={() => setPlaying(false)}
          />
        </div>
      )}
    </div>
  );
}
