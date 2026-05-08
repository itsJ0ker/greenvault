import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { RootProvider } from "@/providers/root-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  title: "GREENVAULT | Modern Cannabis Operations",
  description: "Enterprise-grade cannabis dispensary management platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${orbitron.variable} font-sans antialiased cyber-grid`}>
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
