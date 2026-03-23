import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "../components/ui/cursor";
import Navbar from "../components/ui/navbar";

// Define font variables for Geist fonts
const fontVariables = {
  sans: "--font-geist-sans",
  mono: "--font-geist-mono",
};

export const metadata: Metadata = {
  title: "Ethereal Futurism Portfolio",
  description: "Award-winning creative developer portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/Geist-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/GeistMono-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <style>{`
          @font-face {
            font-family: 'Geist Sans';
            src: url('/Geist-Regular.woff2') format('woff2');
            font-weight: normal;
            font-style: normal;
            font-display: swap;
          }
          
          @font-face {
            font-family: 'Geist Mono';
            src: url('/GeistMono-Regular.woff2') format('woff2');
            font-weight: normal;
            font-style: normal;
            font-display: swap;
          }
        `}</style>
      </head>
<body
        className={`font-['Geist_Sans'] antialiased bg-background text-foreground min-h-screen`}
      >
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
