import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Salary Data Leak Monitor — Know If Your Pay Is Exposed",
  description: "Monitor dark web marketplaces and public breach databases for your salary data exposure. Get instant alerts when your compensation info is found being sold or leaked."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="dc6eaceb-47fd-489f-ad20-0cb8930751aa"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
