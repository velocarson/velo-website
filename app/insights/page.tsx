import Link from "next/link";
export const metadata = { title: "Articles" };
const posts = [
  [
    "patient-journey",
    "STRATEGY",
    "Your next Invisalign patient may already be in your inbox.",
    "Why following up on inquiries deserves as much attention as your ad spend.",
  ],
  [
    "responsible-ai",
    "AI & AUTOMATION",
    "A more human way to use artificial intelligence.",
    "Where automation helps a dental team, and where people should lead.",
  ],
  [
    "measure-what-matters",
    "MEASURING",
    "Clicks are a signal. Conversations are a starting point.",
    "How to tell whether your marketing is working.",
  ],
];
export default function Page() {
  return (
    <>
      <section className="page-intro">
        <div className="eyebrow muted">VELO ACQUISITION ARTICLES</div>
        <h1>
          Short articles.
          <br />
          <em>Plain advice.</em>
        </h1>
        <p>
          For dentists, about marketing, follow-up, and where automation
          helps.
        </p>
      </section>
      <section className="section insights-grid">
        {posts.map(([slug, tag, title, desc], i) => (
          <Link className="insight-card" href={"/insights/" + slug} key={slug}>
            <div className={"insight-art art-" + i}>
              <span>{["↗", "✳", "◉"][i]}</span>
              <small>VELO ACQUISITION / ARTICLE 0{i + 1}</small>
            </div>
            <div className="eyebrow muted">{tag} · 1 MIN READ</div>
            <h2>{title}</h2>
            <p>{desc}</p>
            <span className="text-link dark">Read the article ↗</span>
          </Link>
        ))}
      </section>
    </>
  );
}
