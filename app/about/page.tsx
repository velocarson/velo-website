import Link from "next/link";

export const metadata = { title: "The team" };

export default function Page() {
  return (
    <section className="revival-section legacy-editorial">
      <div className="eyebrow">THE TEAM</div>

      <h1>
        One person,
        <br />
        start to finish.
      </h1>

      <p className="section-copy">
        Velo Acquisition runs Meta ads and follow-up for practices that
        offer Invisalign.
      </p>

      <h2>Carson Dilks</h2>
      <p>Founder</p>
      <p>I run it myself.</p>

      <Link className="button" href="/#contact">
        Get your free Invisalign audit ↗
      </Link>
    </section>
  );
}
