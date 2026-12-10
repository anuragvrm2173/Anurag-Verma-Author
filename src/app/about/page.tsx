import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";
import { AboutClient } from "@/components/AboutClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About the Author",
  description:
    "Biography, literary philosophy, and inspiration behind Anurag Verma's English and Hindi writings.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  return <AboutClient settings={settings} />;
}
