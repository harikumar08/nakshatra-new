import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Nakshatra Transformers and Switchgears Pvt. Ltd. | Powering Reliability",
    template: "%s | Nakshatra Transformers and Switchgears Pvt. Ltd.",
  },
  description:
    "Manufacturer of Oil Cooled Transformers, Dry Type Transformers, Power Distribution Panels, and Load Break Switches in Hyderabad, India. Team experienced since 2010.",
  icons: {
    icon: "/images/nakshatra-icon.png",
    apple: "/images/nakshatra-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-dark-text font-body antialiased min-h-screen flex flex-col">
        <SiteHeader />
        <main id="top" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
