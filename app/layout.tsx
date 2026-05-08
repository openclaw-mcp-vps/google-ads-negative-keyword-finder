import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Negative Keyword Finder — Stop Wasting Google Ads Spend",
  description: "Automatically identify wasteful search terms and generate negative keyword suggestions to improve your Google Ads ROI."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0ab29c52-a24e-441a-bf7a-e33745f779c0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
