import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { ThemeProvider } from "../../components/theme-provider";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ILTIZAAM",
  description: "Your Committed Companion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
