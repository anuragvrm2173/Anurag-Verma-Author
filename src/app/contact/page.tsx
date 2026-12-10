import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";
import { ContactClient } from "@/components/ContactClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact the Author",
  description:
    "Contact Anurag Verma for book enquiries, interviews, collaborations, and publisher or media requests.",
};

export default function ContactPage() {
  const settings = getSiteSettings();
  return <ContactClient settings={settings} />;
}
