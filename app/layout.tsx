import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ritambhara Singh | Finance, Research & Strategy Portfolio",
  description:
    "Portfolio of Ritambhara Singh — MBA candidate at Lovely Professional University, BBA (Finance) graduate, former Finance Intern at Macs and Co., published corporate finance author, and founder of Animora Creations.",
  authors: [
    {
      name: "Ritambhara Singh",
      url: "https://www.linkedin.com/in/ritambhara-singh",
    },
  ],
  keywords: [
    "Ritambhara Singh",
    "Finance Portfolio",
    "MBA Candidate",
    "Lovely Professional University",
    "CCS University",
    "Corporate Finance",
    "Auditing",
    "Power BI",
    "MS Excel",
    "BNY Spectrum Programme",
    "Animora Creations",
    "Blue Star Limited",
  ],
  openGraph: {
    title: "Ritambhara Singh | Finance, Research & Strategy Portfolio",
    description:
      "Finance-focused MBA candidate combining audit rigor, corporate finance research, Power BI analytics, and hands-on brand building.",
    url: "https://www.linkedin.com/in/ritambhara-singh",
    siteName: "Ritambhara Singh Portfolio",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
