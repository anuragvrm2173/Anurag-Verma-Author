import type { Metadata } from "next";
import { LegalClient } from "@/components/LegalClient";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return <LegalClient kind="terms" />;
}
