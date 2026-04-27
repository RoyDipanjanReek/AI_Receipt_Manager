import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";
import { Inter } from "next/font/google";
import { AppProviders } from "@/components/AppProviders";
import { AppHeader } from "@/components/AppHeader";
import { AppShell } from "@/components/AppShell";
import { Navbar } from "@/components/dashboard/Navbar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Receipt Manager",
  description: "Upload receipts, extract data with AI, and track spending.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${inter.className} min-h-full bg-background text-foreground`}>
        <AppProviders>
          <AppShell>
            <AppHeader />
            {/* <Navbar
              searchValue=""
              onSearchChange={() => {}}
              onSearchSubmit={() => {}}
              onOpenUpload={() => {}}
              userLabel=""
            /> */}
            <main className="flex-1 pb-12 pt-2">{children}</main>
          </AppShell>
        </AppProviders>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
