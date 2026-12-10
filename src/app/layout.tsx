import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import {
  Cormorant_Garamond,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { isAdminAuthenticated } from "@/lib/auth";
import { getBooks, getSiteSettings } from "@/lib/db";
import { LOCALE_COOKIE } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { LocaleProvider } from "@/components/LocaleProvider";
import { AdminEditProvider } from "@/components/AdminEditProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VisitTracker } from "@/components/VisitTracker";

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FBF7F0",
};

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const devanagari = Noto_Serif_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: settings.seoTitle,
      template: "%s | Anurag Verma",
    },
    description: settings.seoDescription,
    keywords: [
      "Anurag Verma",
      "Author",
      "The Last Goodbye I Never Got",
      "Lessons of the Heart",
      "The Missing Chapters",
      "Indian Author",
      "Hindi Short Stories",
      "English Literary Fiction",
    ],
    openGraph: {
      title: settings.seoTitle,
      description: settings.seoDescription,
      type: "website",
      locale: "en_IN",
      alternateLocale: "hi_IN",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get(LOCALE_COOKIE)?.value;
  const initialLocale: Locale = rawLocale === "hi" ? "hi" : "en";

  const [settings, books, isAdmin] = await Promise.all([
    getSiteSettings(),
    getBooks(),
    isAdminAuthenticated(),
  ]);

  return (
    <html
      lang={initialLocale}
      className={`${cormorant.variable} ${jakarta.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#FBF7F0] text-[#1F1B18]">
        <LocaleProvider initialLocale={initialLocale}>
          <AdminEditProvider
            initialIsAdmin={isAdmin}
            initialSettings={settings}
          >
            <VisitTracker />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer books={books} />
          </AdminEditProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
