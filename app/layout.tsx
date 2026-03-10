import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "MaxAuto | Instagram, WhatsApp & Email Automation Platform",
  description:
    "Automate Instagram DM, WhatsApp, and Email workflows from one modern SaaS platform to generate leads and grow faster on autopilot.",
  keywords: [
    "Instagram DM automation",
    "WhatsApp automation",
    "Email automation",
    "marketing automation platform",
    "SaaS landing page"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jakarta.variable} ${poppins.variable} bg-brand-bg text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
