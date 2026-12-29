import type { Metadata } from "next";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";
import BackToTop from "@/components/ui/BackToTop";
import BrandLogo from "@/components/ui/BrandLogo";
import { getIcon } from "@/lib/logo";
import { site } from "./site";
import { content } from "./content";
import "./globals.css";
import "./revival.css";
import "./palette.css";
import "./hero-console.css";
import "./home.css";
import "./roadmap.css";
import "./audit-form.css";
export async function generateMetadata(): Promise<Metadata> {
  const { version } = await getIcon();
  const iconUrl = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/tab-icon.png?v=${version}`;
  return {
    title: {
      default: `${site.name} | More people showing up for Invisalign consults`,
      template: `%s | ${site.name}`,
    },
    description: content.hero.subheadline,
    icons: { icon: iconUrl, apple: iconUrl },
  };
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar logo={<BrandLogo place="header" />} />
        <main id="main">{children}</main>
        <ScrollReveal />
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
