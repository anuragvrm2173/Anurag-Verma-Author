import type { Metadata } from "next";
import { LegalClient } from "@/components/LegalClient";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return <LegalClient kind="privacy" />;
}
