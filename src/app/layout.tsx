import type { Metadata, Viewport } from "next";
import "./globals.css";
import ToastProvider from "@/components/ui/ToastProvider";

export const viewport: Viewport = {
  themeColor: "#2563EB",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Hammad Ur Rehman — Associate Software Quality Assurance Engineer",
  description:
    "Associate Software Quality Assurance Engineer at CureMD testing the Avalon EHR iOS application. Software Engineering graduate from UMT Lahore, -e-Quran. Specializing in manual testing, test case design, iOS mobile QA, defect tracking in Jira, and REST API testing with Postman.",
  keywords: [
    "Hammad Ur Rehman",
    "Quality Assurance Engineer",
    "QA Engineer",
    "Associate Software Quality Assurance Engineer",
    "CureMD",
    "Avalon EHR",
    "iOS Testing",
    "TestFlight",
    "Manual Testing",
    "Test Cases",
    "Bug Reports",
    "API Testing",
    "Postman",
    "Swagger",
    "Software Engineer",
    "UMT Lahore",

    "Lahore",
    "Pakistan",
  ],
  authors: [{ name: "Hammad Ur Rehman" }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: [{ url: "/icon.svg" }],
  },
  openGraph: {
    title: "Hammad Ur Rehman — Associate Software Quality Assurance Engineer",
    description:
      "Associate Software QA Engineer at CureMD. Helping make software work the way it should.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hammad Ur Rehman — Associate Software Quality Assurance Engineer",
    description:
      "Associate Software QA Engineer at CureMD. Helping make software work the way it should.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body className="antialiased bg-[#F8FAFC] text-slate-900 selection:bg-blue-100 selection:text-blue-900 min-h-screen">
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
