import "@fontsource/bebas-neue";
import "@fontsource-variable/inter";
import "./globals.css";
export const metadata = { title: "Steinbrand | Quality Outdoor Gear", description: "Rugged, comfortable and reliable outdoor gear." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
