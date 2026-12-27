import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "../../components/theme-provider";

export const metadata: Metadata = {
  title: "ILTIZAAM",
  description: "Your Committed Companion",
  icons: {
    icon: "/Iltizaam-logo.png",
    apple: "/Iltizaam-logo.png",
  },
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
