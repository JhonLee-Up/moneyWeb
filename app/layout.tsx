import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: {
    default: "MoneyKZ",
    template: "%s | MoneyKZ",
  },
  description: "Small-loan marketing site and H5 lending flow built with Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
