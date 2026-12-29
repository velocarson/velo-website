import { site } from "../site";

export const metadata = { title: "Privacy policy" };

export default function Page() {
  return <section className="revival-section legacy-editorial">
    <div className="eyebrow">YOUR INFORMATION</div>
    <h1>Privacy, in plain words.</h1>
    <p>How this website handles your information. Updated December 28, 2026.</p>
    <h2>Your free audit request</h2>
    <p>The form asks for your name, practice name, email, phone number, and roughly how many Invisalign inquiries you get a month. It puts your answers into an email in your own email app, and you decide whether to send it. The website does not save your answers or send them anywhere itself.</p>
    <h2>When you email us</h2>
    <p>If you send the email, your email provider handles it under its own terms. We use the details to reply to you and do your audit. Please do not include patient records or medical information.</p>
    <h2>Cookies and technical requests</h2>
    <p>This website does not add analytics or advertising cookies. The company that hosts the website may handle technical information needed to show it to you. The fonts come from Google Fonts, which may receive your IP address and browser information.</p>
    <h2>Contact</h2>
    <p>{site.name} · <a href={`mailto:${site.email}`}>{site.email}</a></p>
    <p>Email us if you want to know what we have about you, or want us to delete it.</p>
  </section>;
}
