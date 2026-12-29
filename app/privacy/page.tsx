import { site } from "../site";

export const metadata = { title: "Privacy policy" };

export default function Page() {
  return <section className="revival-section legacy-editorial">
    <div className="eyebrow">YOUR INFORMATION</div>
    <h1>Privacy, in plain words.</h1>
    <p>How this website handles your information. Updated December 29, 2026.</p>
    <h2>Your free audit request</h2>
    <p>The form asks for your name, practice name, email, phone number, and roughly how many Invisalign inquiries you get a month. When you press the last button, your answers go to Formspree, the company that runs our form. Formspree saves them and emails them to us. Nothing is sent before that.</p>
    <h2>What Formspree collects</h2>
    <p>Formspree may also collect technical details, such as your IP address, browser type, and the page you came from, and it handles information in the United States. You can read <a className="text-underline" href="https://formspree.io/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Formspree’s privacy policy</a>.</p>
    <h2>How we use your answers</h2>
    <p>We use your answers to do your audit and reply to you. Formspree keeps them for a limited time, and they stay in our email until we delete them. Please do not include patient records or medical information.</p>
    <h2>When you email us</h2>
    <p>If you email us directly, your email provider handles the message under its own terms. We use what you send to reply to you. Please do not include patient records or medical information.</p>
    <h2>Cookies and technical requests</h2>
    <p>This website does not add analytics or advertising cookies. The company that hosts the website may handle technical information needed to show it to you. The fonts come from Google Fonts, which may receive your IP address and browser information.</p>
    <h2>Contact</h2>
    <p>{site.name} · <a href={`mailto:${site.email}`}>{site.email}</a></p>
    <p>Email us if you want to know what we have about you, or want us to delete it.</p>
  </section>;
}
