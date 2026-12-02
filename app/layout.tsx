import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata } from "next";
import { Fira_Code } from "next/font/google";
import "./globals.css";

import Footer from "@/components/footer";
import NavBar from "@/components/navbar";
import Contacts from "@/components/top-left-corner-contats";
import { DotPattern } from "@/components/ui/dot-pattern";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL("https://eyuel-teklu-portfolio.vercel.app"),
  title: "Eyuel Teklu - Full-Stack & Mobile Developer",
  description:
    "Portfolio of Eyuel Teklu, a Full-Stack Developer with 3 years of experience building scalable web applications, AI-powered backends, Telegram bots, and mobile apps using React, Next.js, NestJS, TypeScript, Flutter, and Kotlin.",
  keywords: [
    "Eyuel Teklu",
    "portfolio",
    "full-stack developer",
    "mobile developer",
    "Next.js",
    "NestJS",
    "React",
    "TypeScript",
    "Flutter",
    "Kotlin",
    "Jetpack Compose",
    "AI integrations",
    "Telegram bots",
    "software engineer",
  ],
  authors: [{ name: "Eyuel Teklu" }],
  openGraph: {
    title: "Eyuel Teklu - Full-Stack & Mobile Developer",
    description:
      "Full-Stack Developer specializing in React, Next.js, NestJS, AI integrations, Telegram bots, and mobile apps.",
    url: "https://eyuel-teklu-portfolio.vercel.app/",
    siteName: "Eyuel Teklu Portfolio",
    images: [
      {
        url: "/screenshot.png",
        width: 1200,
        height: 630,
        alt: "Eyuel Teklu Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eyuel Teklu - Full-Stack & Mobile Developer",
    description:
      "Full-Stack Developer specializing in React, Next.js, NestJS, AI integrations, Telegram bots, and mobile apps.",
    images: ["/screenshot.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const firaCode = Fira_Code({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${firaCode.className} antialiased min-h-screen w-screen overflow-x-hidden relative flex flex-col items-center gap-24 lg:gap-40`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-background focus:text-foreground focus:border focus:border-purple focus:px-4 focus:py-2"
          >
            Skip to content
          </a>

          <div className="fixed inset-0 -z-10 h-full w-full" aria-hidden="true">
            <DotPattern
              width={15}
              height={15}
              cx={1}
              cy={1}
              cr={1}
              className={cn(
                "mask-[radial-gradient(circle_at_center,white,transparent_80%)]",
                "text-gray-300 dark:text-white/10",
              )}
            />
          </div>

          <Contacts />

          <div className="w-full px-2 md:px-4 lg:px-0 md:w-4/5 lg:w-3/4 flex-1 flex flex-col">
            <NavBar />
            <main id="main-content" tabIndex={-1} className="flex-1">
              {children}
            </main>
          </div>

          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
