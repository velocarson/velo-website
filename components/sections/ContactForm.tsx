"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { site } from "@/app/site";
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Check, Mail, Phone, TrendingUp, UserRound } from "lucide-react";

const questions = [
  { name: "name", label: "What’s your name?", helper: "Let’s start with you.", placeholder: "Your full name", type: "text", autoComplete: "name", maxLength: 100, icon: UserRound },
  { name: "practice", label: "What’s your practice called?", helper: "The dental practice you’d like us to look at.", placeholder: "Your practice name", type: "text", autoComplete: "organization", maxLength: 160, icon: Building2 },
  { name: "email", label: "What’s your email address?", helper: "Use the best email for your audit request.", placeholder: "you@yourpractice.com", type: "email", autoComplete: "email", maxLength: 200, icon: Mail },
  { name: "phone", label: "What’s the best phone number?", helper: "Your practice or direct contact number.", placeholder: "Your phone number", type: "tel", autoComplete: "tel", maxLength: 40, icon: Phone },
  { name: "inquiries", label: "How many Invisalign inquiries do you get a month?", helper: "A rough estimate is fine. Enter 0 if you’re just getting started.", placeholder: "e.g. 30", type: "number", autoComplete: "off", icon: TrendingUp },
] as const;

type Answers = Record<(typeof questions)[number]["name"], string>;

/** True only when Formspree confirms that it accepted the request. */
async function send(answers: Answers) {
  const data = new FormData();
  data.set("subject", "Free Invisalign audit request");
  for (const { name } of questions) data.set(name, answers[name].trim());
  data.set("_gotcha", "");
  try {
    const response = await fetch(site.formEndpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
      signal: AbortSignal.timeout(20000),
    });
    const result = await response.json();
    return response.ok && !result.error && !result.errors;
  } catch {
    return false;
  }
}

export default function ContactForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ name: "", practice: "", email: "", phone: "", inquiries: "" });
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"editing" | "sending" | "failed" | "sent">("editing");
  const fieldRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const trapRef = useRef<HTMLInputElement>(null);
  const focusRequested = useRef(false);
  const id = useId();
  const question = questions[step];
  const Icon = question.icon;
  const isLast = step === questions.length - 1;
  const sent = status === "sent";
  const sending = status === "sending";

  useEffect(() => {
    if (focusRequested.current) {
      if (sent) resultRef.current?.focus({ preventScroll: true });
      else fieldRef.current?.focus({ preventScroll: true });
      focusRequested.current = false;
    }
  }, [step, sent]);

  function moveTo(next: number) {
    setError("");
    setStatus("editing");
    focusRequested.current = true;
    setStep(next);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const input = fieldRef.current;
    if (!input) return;
    if (!input.checkValidity() || !answers[question.name].trim()) {
      setError(input.validationMessage || "Please enter an answer before continuing.");
      input.focus({ preventScroll: true });
      return;
    }
    if (!isLast) { moveTo(step + 1); return; }

    // A person never sees the trap field, so an answer in it means a spam bot.
    if (trapRef.current?.value) { setStatus("failed"); return; }
    setStatus("sending");
    const accepted = await send(answers);
    focusRequested.current = accepted;
    setStatus(accepted ? "sent" : "failed");
  }

  return <form className="form-panel report-form audit-wizard" onSubmit={submit} noValidate>
    <input ref={trapRef} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
    <div className="audit-wizard-header">
      <span className="audit-eyebrow">YOUR FREE AUDIT</span>
      <span className="audit-step-count" aria-live="polite">{sent ? "Request sent" : `Question ${step + 1} of ${questions.length}`}</span>
    </div>
    <progress className="audit-progress" aria-label="Audit request progress" max={questions.length} value={sent ? questions.length : step + 1} />

    {sent ? <div className="audit-success">
      <span className="audit-question-icon" aria-hidden="true"><Check size={28} /></span>
      <h3 ref={resultRef} tabIndex={-1}>Thank you. Your request was sent.</h3>
      <p>I’ll take a look and send you a short video of what I found.</p>
    </div> : <>
      <div className="audit-question" key={question.name}>
        <span className="audit-question-icon" aria-hidden="true"><Icon size={26} strokeWidth={1.5} /></span>
        <label htmlFor={`${id}-answer`}>{question.label}</label>
        <p id={`${id}-hint`} className="audit-question-hint">{question.helper}</p>
        <input
          ref={fieldRef}
          id={`${id}-answer`}
          name={question.name}
          type={question.type}
          autoComplete={question.autoComplete}
          maxLength={"maxLength" in question ? question.maxLength : undefined}
          min={question.type === "number" ? 0 : undefined}
          step={question.type === "number" ? 1 : undefined}
          inputMode={question.type === "number" ? "numeric" : undefined}
          enterKeyHint={isLast ? "done" : "next"}
          placeholder={question.placeholder}
          required
          readOnly={sending}
          value={answers[question.name]}
          aria-describedby={`${id}-hint${error ? ` ${id}-error` : ""}`}
          aria-invalid={!!error}
          onChange={(event) => {
            setAnswers((previous) => ({ ...previous, [question.name]: event.target.value }));
            if (error) setError("");
          }}
        />
        <div className="audit-error-space">{error && <p id={`${id}-error`} role="alert" className="audit-error">{error}</p>}</div>
      </div>
      <div className="audit-actions">
        {step > 0 && <button type="button" className="audit-back" disabled={sending} onClick={() => moveTo(step - 1)}><ArrowLeft size={17} aria-hidden="true" /> Back</button>}
        <button className="button audit-next" type="submit" aria-disabled={sending}>{!isLast ? "Continue" : sending ? "Sending…" : status === "failed" ? "Try again" : "Get your free audit"}{isLast ? <ArrowUpRight size={18} aria-hidden="true" /> : <ArrowRight size={18} aria-hidden="true" />}</button>
      </div>
      {status === "failed" && <p role="alert" className="audit-error audit-send-error">Sorry, your request didn’t send. Your answers are still here. Try again, or email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>}
      <p className="audit-enter-hint">{isLast ? "This sends your request." : "You can also press Enter to continue."}</p>
      <p className="report-reassurance">You’ll get a short video of what I found.</p>
      <p className="form-note audit-delivery-note">Your answers are sent to us through Formspree.</p>
    </>}
    <p className="form-note audit-privacy">Please don’t include patient or medical information. <Link href="/privacy">Privacy policy ↗</Link></p>
  </form>;
}
