"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { useRef, useState } from "react";

import { TrackedLink } from "@/components/site/TrackedLink";
import { useBotTrap } from "@/components/site/useBotTrap";
import { contact } from "@/lib/content";

/**
 * The short form on the home page: name, email, message.
 *
 * The long version of this used to live here — the branching intake with
 * templates, goals and existing-site questions. It moved to /get-started,
 * where it has room to be one question per screen instead of a wall.
 *
 * It asked five things until 2026-12-12. The two dropdowns (how to start, which
 * design) went, because /get-started asks them and a question should be easy.
 *
 * What's left is for someone who just wants to ask something. Anyone ready to
 * start is pointed at the full intake, which is the path that makes the call
 * short. Both post to the same endpoint; the intake simply sends more fields.
 */

type Status = "idle" | "sending" | "sent" | "error";

const inputClass = "field";
const labelClass = "field-label";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const { trap, readTrap } = useBotTrap();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    const form = formRef.current;
    // Native validation normally runs on submit; nothing here submits, so ask
    // for it explicitly — see the note on the form element below.
    if (!form || !form.reportValidity()) return;

    setStatus("sending");
    setError(null);

    const data = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.get("firstName"),
          email: data.get("email"),
          anythingElse: data.get("message"),
          completedStep: 1,
          ...readTrap(),
        }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(body.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      sendGAEvent("event", "generate_lead", { form_name: "contact_short" });
      setStatus("sent");
    } catch {
      setError("Something went wrong. Please try again, or email grant@ignitecreativeco.world.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="w-full rounded-[1.35rem] bg-[var(--color-background)] p-8">
        <p className="display-3">{contact.sentHeading}</p>
        <p className="mt-2 text-base leading-relaxed text-[var(--color-ink-soft)]">
          {contact.sentBody}
        </p>
        <TrackedLink href={contact.sentCta.href} event={contact.sentCta.event} params={{ location: "contact_form" }} className="btn btn-primary mt-6">
          {contact.sentCta.label}
        </TrackedLink>
      </div>
    );
  }

  return (
    /*
      Deliberately not submitted natively: HubSpot's collectedforms.js scrapes
      every submit event on the page into its own contact, alongside the one
      the API composes. See the longer note in IntakeForm.
    */
    <form
      ref={formRef}
      data-hs-do-not-collect="true"
      onSubmit={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key !== "Enter") return;
        if ((event.target as HTMLElement).tagName === "TEXTAREA") return;
        event.preventDefault();
        if (status !== "sending") void handleSubmit();
      }}
      className="w-full rounded-[1.35rem] bg-[var(--color-background)] p-6 text-left sm:p-9"
    >
      {trap}
      <p className="display-3">{contact.formHeading}</p>
      <p className="mt-1.5 text-base leading-relaxed text-[var(--color-ink-soft)]">
        {contact.formNote}
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <label className={labelClass} htmlFor="contact-firstName">
            First name
          </label>
          <input
            id="contact-firstName"
            name="firstName"
            required
            autoComplete="given-name"
            maxLength={100}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="contact-email">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={200}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="contact-message">
            What would you like to ask?
          </label>
          <textarea id="contact-message" name="message" rows={4} maxLength={5000} className={inputClass} />
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="button"
        onClick={() => void handleSubmit()}
        disabled={status === "sending"}
        className="btn btn-primary mt-7 w-full disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
