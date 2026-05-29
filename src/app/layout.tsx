import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'HabitFlow - Master Your Daily Habits with Our Mobile App',
  description: 'Track, manage, and optimize your daily routines with HabitFlow, the intuitive mobile app designed to help you build lasting habits and achieve your goals.',
  keywords: ["habit tracker app, daily habits, mobile app, productivity, goal setting, routine builder"],
  openGraph: {
    "title": "HabitFlow - Master Your Daily Habits with Our Mobile App",
    "description": "Track, manage, and optimize your daily routines with HabitFlow, the intuitive mobile app designed to help you build lasting habits and achieve your goals.",
    "url": "https://www.habitflow.com",
    "siteName": "HabitFlow",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/luxurious-boardroom-space-within-multinational-company-used-meetings_482257-124520.jpg",
        "alt": "HabitFlow app screenshot"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "HabitFlow - Master Your Daily Habits with Our Mobile App",
    "description": "Track, manage, and optimize your daily routines with HabitFlow, the intuitive mobile app designed to help you build lasting habits and achieve your goals.",
    "images": [
      "http://img.b2bpic.net/free-photo/luxurious-boardroom-space-within-multinational-company-used-meetings_482257-124520.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} ${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
