import type { Metadata } from "next";
import localFont from 'next/font/local'
import "./globals.css";

const satoshi = localFont({
  src: [
    { path: '../../public/fonts/Satoshi-Regular.woff2', weight: '400' },
    { path: '../../public/fonts/Satoshi-Medium.woff2', weight: '500' },
    { path: '../../public/fonts/Satoshi-Bold.woff2', weight: '700' },
  ],
  variable: '--font-family-base',
  display: 'swap',
})

const integral = localFont({
  src: [
    { path: '../../public/fonts/IntegralCF-Bold.woff2', weight: '700' },
  ],
  variable: '--font-family-accent',
  display: 'swap',
})


export const metadata: Metadata = {
  title: "SHOP.CO",
  description: "Online clothing store",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${integral.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
