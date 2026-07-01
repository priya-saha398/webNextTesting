import type { Metadata } from "next";
import "./globals.css";
import { telenor } from "@/fonts";

export const metadata: Metadata = {
  title: "webNextTesting",
  description: "Next.js Turborepo with Tailwind CSS and shadcn/ui",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${telenor.variable} min-h-screen bg-background font-sans text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
