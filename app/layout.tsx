import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { AuthModal } from "@/components/auth/AuthModal";
import { PageViewTracker } from "@/components/PageViewTracker";
import { AffiliateRefCapture } from "@/components/AffiliateRefCapture";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Martellar | Bulk Messaging & Customer Engagement Platform",
    template: "%s",
  },
  description:
    "Reach customers with bulk WhatsApp, SMS and Email messaging. AI helps you answer email enquiries and identify interested leads from WhatsApp and SMS replies.",
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("marteller-theme");
    // Public marketing pages default to the light theme; the dashboard keeps
    // following the OS preference. An explicit toggle choice always wins.
    var inDashboard = location.pathname.indexOf("/dashboard") === 0;
    var theme = stored || (inDashboard && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    if (theme === "dark") document.documentElement.classList.add("dark");
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="theme-wow min-h-full flex flex-col bg-cream text-ink">
        <AuthProvider>
          <PageViewTracker />
          <AffiliateRefCapture />
          {children}
          <AuthModal />
        </AuthProvider>
      </body>
    </html>
  );
}
