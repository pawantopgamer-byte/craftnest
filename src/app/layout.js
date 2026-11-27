
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://craftnest-beta.vercel.app"),

  title: {
    default: "CraftNest | Easy DIY Crafts & Home Decor Ideas",
    template: "%s | CraftNest",
  },

  description:
    "Discover easy DIY crafts, creative paper crafts, handmade wall decor and beautiful room decoration ideas. Follow simple step-by-step guides and create something beautiful with CraftNest.",

  applicationName: "CraftNest",

  keywords: [
    "DIY crafts",
    "easy DIY projects",
    "home decoration ideas",
    "DIY home decor",
    "paper crafts",
    "handmade wall decor",
    "DIY room decor",
    "creative craft ideas",
    "easy paper flower making",
    "handmade decoration ideas",
    "step by step DIY crafts",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "CraftNest | Easy DIY Crafts & Home Decor Ideas",
    description:
      "Explore creative DIY crafts, handmade decorations, paper crafts and easy step-by-step home decor projects.",
    url: "https://craftnest-beta.vercel.app",
    siteName: "CraftNest",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "CraftNest | Easy DIY Crafts & Home Decor Ideas",
    description:
      "Explore creative DIY crafts, handmade decorations and beautiful home decor ideas with CraftNest.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  verification: {
    google: "O76N1WIClHEPGO_uo_6N_sxppCNs36g5aIEZPdacDGA",
  },

  other: {
    "p:domain_verify": "361cbd3f319d29caa8732ebabaa24133",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
