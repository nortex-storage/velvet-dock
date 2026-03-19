import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nortex App",
  description: "Built with Nortex Builder",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
