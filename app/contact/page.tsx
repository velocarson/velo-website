import ContactForm from "@/components/sections/ContactForm";
import BookingLink from "@/components/ui/BookingLink";
import { content } from "../content";
export const metadata = { title: "Your free Invisalign audit" };
export default function Page() {return <section className="revival-section report-layout standalone-report"><div><div className="eyebrow">YOUR FREE AUDIT</div><h1>Get your free Invisalign audit.</h1><p className="section-copy">{content.audit}</p><BookingLink/></div><ContactForm/></section>}
