import type { Metadata } from "next";
import { LegalClient } from "@/components/LegalClient";

export const metadata: Metadata = {
  title: "Copyright Notice",
};

export default function CopyrightPage() {
  return <LegalClient kind="copyright" />;
}
