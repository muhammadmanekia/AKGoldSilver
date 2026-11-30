import type { Metadata } from "next";
import { DM_Sans, Sora } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gold & Jewelry Exchange | AK Gold & Silver | Carrollton, TX",
  description:
    "Sell your gold, jewelry & watches with confidence. Get honest valuations & immediate payment. Contact us today!",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <div className="flex flex-1 flex-col pt-[var(--header-h)]">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
