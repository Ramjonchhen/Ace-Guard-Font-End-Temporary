import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Rajdhani } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AceGuard - Bot Detection Infrastructure",
  description: "Decentralized Bot Detection for Digital Trust. The Behavior Validation Layer for Human Activity on Bittensor.",
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },

  // ROBOTS
  robots: {
    index: true,      // WHY: Allow Google to index this page
    follow: true,     // WHY: Allow Google to follow links
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',  // WHY: Show full images in search
      'max-snippet': -1,              // WHY: No limit on text preview
    },
  },

  // ============================================
  // OPEN GRAPH (Facebook, Discord, LinkedIn)
  // ============================================
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aceguard87.com',
    siteName: 'AceGuard',
    title: 'AceGuard - Bot Detection on Bittensor',
    description: 'The first bot detection subnet on Bittensor. Protecting digital trust through AI-powered detection.',
    images: [
      {
        url: 'https://aceguard87.com/og-image.png?v=20241218',
        width: 1200,
        height: 630,
        alt: 'AceGuard - Bot Detection Platform',
        type: 'image/png',
      },
    ],
  },

  // ============================================
  // TWITTER CARD
  // ============================================
  twitter: {
    card: 'summary_large_image',
    site: '@Aceguard87',
    creator: '@Aceguard87',
    title: 'AceGuard - Bot Detection on Bittensor',
    description: 'Protecting digital trust through AI-powered bot detection.',
    images: {
      url: 'https://aceguard87.com/twitter-image.png?v=20241218',
      alt: 'AceGuard - Bot Detection Platform',
      type: 'image/png',
      width: 1200,
      height: 630,
    },
  },

  // ============================================
  // OTHER META TAGS
  // ============================================
  category: 'Technology',

  // ============================================
  // MOBILE & PWA
  // ============================================
  themeColor: '#0061B8',                // Browser UI color on mobile
  colorScheme: 'dark',                   // Prefer dark theme
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,                     // Allow zoom for accessibility
  },
  other: {
    'twitter:card': 'summary_large_image',
    'twitter:site': '@Aceguard87',
    'twitter:creator': '@Aceguard87',
    'twitter:title': 'AceGuard - Bot Detection on Bittensor',
    'twitter:description': 'Protecting digital trust through AI-powered bot detection.',
    'twitter:image': 'https://aceguard87.com/twitter-image.png?v=20241218',
    'twitter:image:alt': 'AceGuard - Bot Detection Platform',
    'twitter:image:height': '630',
    'twitter:image:width': '1200',
    'twitter:image:type': 'image/png',
  },

  manifest: '/manifest.json',

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${rajdhani.variable} font-inter min-h-screen bg-aceguard-dark-bg text-white selection:bg-aceguard-blue-primary selection:text-white overflow-x-hidden`}>
        {/* Global Tech Texture Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-50" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,_#002A54_0%,_transparent_60%)]" />
        </div>

        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}