import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "@/app/globals.css";
import { EventRibbon } from "@/components/EventRibbon";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteMeta } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${siteMeta.name} | ${siteMeta.host}`,
  description: siteMeta.summary,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-[var(--font-inter)] antialiased">
        <Navbar />
        <main className="min-h-screen overflow-x-clip pt-24 md:pt-28">{children}</main>
        <EventRibbon />
        <Footer />
      </body>
    </html>
  );
}