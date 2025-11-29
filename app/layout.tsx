import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Greensouq",
  description: "Replica of GreenSouq using Next.js",
  icons: {
    icon: "https://greensouq.ae/cdn/shop/files/cropped-logo-Copy_32x32.png?v=1755848735",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
