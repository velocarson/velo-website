import { Fragment } from "react";
import Link from "next/link";
import { content } from "../content";

export const metadata = { title: "Conditions for our promise" };

const conditions = [
  ["What it covers", "This applies to our 90-day Invisalign ads program."],
  ["When the 90 days start", "The 90 days start the day your ads go live."],
  ["Who we count", "We count people who book through our ads or our follow-up and show up for an Invisalign consult. That includes your old inquiries that we follow up with."],
  ["What you get back", "For each one short of 10, you get back 10% of the fee you paid Velo Acquisition. The most you can get back is the full fee."],
  ["When it’s settled", "It’s settled after day 90."],
  ["What you pay Meta", "You pay Meta directly for the ads, and ad spend isn’t refunded."],
  ["If you leave early", "There’s no refund if you leave before the 90 days are up."],
  ["The full terms", "The signed agreement has the full terms."],
];

export default function Page() {
  return <section className="revival-section legacy-editorial">
    <div className="eyebrow">CONDITIONS</div>
    <h1>How our promise works.</h1>
    <p>{content.promise}</p>
    {conditions.map(([title, body]) => <Fragment key={title}><h2>{title}</h2><p>{body}</p></Fragment>)}
    <Link className="button" href="/#contact">{content.hero.cta} ↗</Link>
  </section>;
}
