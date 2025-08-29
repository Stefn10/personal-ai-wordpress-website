import type { Metadata } from "next";
import { dmSans, dmMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stefan - Website Creation & AI Automation Specialist",
  description: "Professional website creation, custom AI chatbots, automation workflows, lead generation, and CRM setup. Transform your business with cutting-edge technology solutions.",
  keywords: ["website creation", "AI chatbots", "automation", "lead generation", "CRM setup", "business automation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${dmMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
