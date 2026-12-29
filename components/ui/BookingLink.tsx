import { ArrowUpRight } from "lucide-react";
import { site } from "@/app/site";

/** Hidden until bookingUrl is filled in in app/site.ts. */
export default function BookingLink() {
  if (!site.bookingUrl) return null;
  return <a className="button" href={site.bookingUrl} target="_blank" rel="noopener noreferrer">Book a call <ArrowUpRight size={18} aria-hidden="true" /></a>;
}
