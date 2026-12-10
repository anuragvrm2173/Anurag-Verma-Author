"use client";

import { useEffect } from "react";

export function VisitTracker() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const key = "anurag_visit_recorded";
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    fetch("/api/analytics", { method: "POST" }).catch(() => {});
  }, []);

  return null;
}
