import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Standup Analyzer — Async Standup Quality & Engagement",
  description: "Parse Slack and Discord standups to identify blockers, track participation, and improve your remote team's async communication."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="13eaed36-0d09-4bc6-a3e1-6cacb3e16b98"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
