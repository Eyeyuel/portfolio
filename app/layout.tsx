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
  title: "Eyuel Teklu - Full-Stack & Mobile Developer",
  description:
    "Portfolio of Eyuel Teklu, a passionate full-stack and mobile developer skilled in Next.js, NestJS, TypeScript, React, and more. Explore projects, skills, and get in touch.",
  keywords: [
    "Eyuel Teklu",
    "portfolio",
    "full-stack developer",
    "mobile developer",
    "Next.js",
    "NestJS",
    "TypeScript",
    "React",
    "software engineer",
  ],
  authors: [{ name: "Eyuel Teklu" }],
  openGraph: {
    title: "Eyuel Teklu - Full-Stack & Mobile Developer",
    description:
      "Passionate full-stack and mobile developer. Check out my projects and skills.",
    url: "https://eyuel-teklu-portfolio.vercel.app/",
    siteName: "Eyuel Teklu Portfolio",
    images: [
      {
        url: "/og-image.png", // a 1200×630 image in the public folder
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
      "Passionate full-stack and mobile developer. Check out my projects and skills.",
    images: ["/og-image.png"],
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

// export const metadata: Metadata = {
//   title: "Eyuel Teklu - Portfolio",
//   description:
//     "Welcome to my portfolio! I'm Eyuel Teklu, a passionate software developer with expertise in Next.js Nest.js, and TypeScript. Explore my projects, skills, and experience as you navigate through my work. Feel free to reach out for collaborations or inquiries. Let's create something amazing together!",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${firaCode.className} antialiased w-screen overflow-x-hidden relative flex flex-col items-center gap-60`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          // enableSystem
          disableTransitionOnChange
        >
          {/* Full Page Background Container */}
          <div className="fixed inset-0 -z-10 h-full w-full">
            <DotPattern
              width={15} // Slightly larger for a more professional look
              height={15}
              cx={1}
              cy={1}
              cr={1}
              className={cn(
                // This fade mask is the "professional" secret
                "mask-[radial-gradient(circle_at_center,white,transparent_80%)]",
                "text-gray-300 dark:text-white/10", // Very subtle opacity
              )}
            />
          </div>
          {/* topleft contacts */}
          <Contacts />
          <main className="w-full px-2 md:px-4 lg:px-0 md:w-4/5 lg:w-3/4">
            <NavBar />

            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
