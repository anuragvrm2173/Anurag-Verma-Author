import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";
import { ContactClient } from "@/components/ContactClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact the Author",
  description:
    "Contact Anurag Verma for book enquiries, signed copies, literary talks, interviews, collaborations, and publisher or media requests.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; book?: string }>;
}) {
  const [settings, sp] = await Promise.all([getSiteSettings(), searchParams]);
  return (
    <ContactClient
      settings={settings}
      initialType={sp.type}
      initialBook={sp.book}
    />
  );
}
