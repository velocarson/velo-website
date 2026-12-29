export const content = {
  hero: {
    headline: "10 more people showing up for Invisalign consults.",
    // Exact words from the headline that get the accent color.
    headlineAccent: "Invisalign consults.",
    subheadline: "We run your Invisalign ads on Meta, text every new lead back within a minute, remind people before their consult, and follow up with anyone who misses it.",
    cta: "Get your free Invisalign audit",
  },
  promise: "10 more people showing up for Invisalign consults within 90 days of your ads going live. If we don’t hit 10, we pay you back 10% of our fee for each one we miss.",
  steps: [
    { title: "Before launch", body: "We set up the ads and texts. You approve the wording." },
    { title: "Launch day", body: "Your ads go live and the 90 days start." },
    { title: "Every new lead", body: "They get a text back within a minute." },
    { title: "Before each consult", body: "We send reminders, and follow up if they miss it." },
    { title: "Day 90", body: "We count who showed up. If we don’t hit 10, we pay you back 10% of our fee for each one we miss." },
  ],
  services: [
    { title: "Meta ads from your own account", body: "We run your Invisalign ads from your practice’s own ad account. You pay Meta directly." },
    { title: "Every new lead texted back", body: "Every new lead gets a text back within a minute, so nobody is left waiting for an answer." },
    { title: "Missed-call text-back", body: "When your team can’t pick up, the caller gets a text so the conversation can keep going." },
    { title: "Old Invisalign leads", body: "We follow up with people who asked you about Invisalign before and never went ahead." },
    { title: "Reminders and no-show follow-up", body: "We remind people before their consult, and follow up with anyone who misses it." },
    { title: "Google review texts", body: "We text the people who come in from us a link to leave you a Google review." },
  ],
  teamDuties: [
    "Keep Invisalign consult times open.",
    "Approve the wording of the ads and texts before launch.",
    "Pay Meta directly for the ads.",
    "Tell us who showed up for their consult.",
  ],
  audience: "Private dental and orthodontic practices with 1 or 2 owners that offer Invisalign and have room for more cases. You don’t need to be running marketing already. If your schedule is full, we’re not the right fit yet.",
  founder: "I’m Carson, the founder of Velo Acquisition. I run it myself.",
  why: "An ad only gets someone to ask. They still need a quick answer, a reminder, and a follow-up if they miss their consult. So we do that part too.",
  questions: [
    { question: "Do we have to fire our current marketing agency?", answer: "No. We run your Invisalign ads and the follow-up. Whoever handles the rest of your marketing can keep doing it.", showConditions: false },
    { question: "How much work is this for my front desk?", answer: "We handle the first text back, the reminders and the no-show follow-up. Your team keeps consult times open and tells us who showed up.", showConditions: false },
    { question: "How do you handle patient information?", answer: "We sign a business associate agreement with your practice before we handle any patient information.", showConditions: false },
    { question: "Will this annoy our patients?", answer: "You approve the wording before anything goes out, and anyone who asks us to stop won’t be texted again.", showConditions: false },
    { question: "Do you run our ads?", answer: "Yes. We run Meta ads from your practice’s own ad account, and you pay Meta directly. You don’t need to be running ads already.", showConditions: false },
    { question: "What if fewer than 10 more people show up?", answer: "On day 90 we count who showed up. If we don’t hit 10, we pay you back 10% of our fee for each one we miss.", showConditions: true },
  ],
  audit: "It’s free. I look at your website, your Google reviews, and how a new Invisalign inquiry gets handled. Then I send you a short video of what I found.",
} as const;
