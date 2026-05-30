import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://auto-blogging-site.vercel.app';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AutoBlog — AI-Powered News & Insights",
    template: "%s | AutoBlog",
  },
  description: "The latest AI, tech, and trending news — powered by automation. Fresh articles published daily from top industry voices.",
  keywords: ["AI news", "technology blog", "artificial intelligence", "tech trends", "automated blog"],
  authors: [{ name: "AutoBlog AI" }],
  creator: "AutoBlog AI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "AutoBlog",
    title: "AutoBlog — AI-Powered News & Insights",
    description: "The latest AI, tech, and trending news — powered by automation.",
    images: [
      {
        url: `${siteUrl}/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: "AutoBlog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoBlog — AI-Powered News & Insights",
    description: "The latest AI, tech, and trending news — powered by automation.",
    creator: "@AutoBlogAI",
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

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="app-wrapper">
            <Navbar />
            <main style={{ minHeight: 'calc(100vh - 300px)' }}>
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
