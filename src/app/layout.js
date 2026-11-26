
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
    default: "CraftNest | DIY Crafts & Home Decoration Ideas",
    template: "%s | CraftNest",
  },
  description:
    "Explore creative DIY crafts, handmade home decoration ideas, paper crafts, and step-by-step project guides with CraftNest.",
  applicationName: "CraftNest",
  keywords: [
    "DIY crafts",
    "home decoration ideas",
    "paper crafts",
    "handmade decoration",
    "DIY room decor",
    "easy craft projects",
  ],
  openGraph: {
    title: "CraftNest | DIY Crafts & Home Decoration Ideas",
    description:
      "Discover creative DIY crafts and handmade home decoration projects with easy step-by-step guides.",
    siteName: "CraftNest",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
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
