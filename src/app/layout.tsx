import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Inter, Playfair_Display } from "next/font/google";
import "@/app/globals.css";
import { getSiteSettings } from "@/lib/settings";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  const brandStyles = settings ? {
    "--primary": settings.primary_color || "#D4AF37",
    "--secondary": settings.secondary_color || "#2C2C2C",
  } as React.CSSProperties : {};

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body
        className="bg-luxury-charcoal text-luxury-off-white selection:bg-luxury-gold selection:text-white"
        style={brandStyles}
      >
        <Navbar settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
