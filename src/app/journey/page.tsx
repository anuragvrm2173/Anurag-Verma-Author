import type { Metadata } from "next";
import { getJourney } from "@/lib/db";
import { JourneyClient } from "@/components/JourneyClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Journey",
  description:
    "Chronological literary journey of Anurag Verma — from early notebooks to published books and forthcoming stories.",
};

export default async function JourneyPage() {
  const milestones = await getJourney();
  return <JourneyClient milestones={milestones} />;
}
