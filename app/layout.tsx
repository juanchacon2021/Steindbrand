import "@fontsource/bebas-neue";
import "@fontsource-variable/inter";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
export const metadata = { metadataBase: new URL("https://steindbrand.vercel.app"), alternates: { canonical: "/" }, twitter: { card: "summary_large_image" }, title: "Steinbrand | Quality Outdoor Gear", description: "Rugged, comfortable and reliable outdoor gear." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}<Analytics /></body></html>;
}
