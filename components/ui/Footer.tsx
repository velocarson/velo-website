import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { site } from "@/app/site";
export default function Footer() {
return <footer className="revival-footer"><div className="footer-top"><div><Link href="/" className="logo" aria-label={`${site.name} home`}><BrandLogo place="footer" /></Link><p>{site.name}<br/>Meta ads and follow-up for Invisalign consults.</p></div><div className="footer-links"><span className="eyebrow">EXPLORE</span>{[["Your first 90 days","how-it-works"],["What we do","what-we-do"],["Your team","the-program"],["Questions","questions"],["Your free audit","contact"]].map(([label,id])=><Link key={id} href={"/#"+id}>{label}</Link>)}</div><div className="footer-contact"><span className="eyebrow">CONTACT</span><a href={`mailto:${site.email}`}>{site.email}</a></div></div><div className="footer-bottom"><span>© 2026 {site.name}</span><Link href="/privacy">Privacy policy ↗</Link></div><p className="trademark-note">Invisalign is a trademark of Align Technology, Inc. {site.name} is not affiliated with Align Technology or Invisalign. Meta is a trademark of Meta Platforms, Inc.</p></footer>;
}
