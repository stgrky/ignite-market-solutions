"use client";

import { sendGAEvent } from "@next/third-parties/google";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { announcement, site } from "@/lib/content";
import { buildRouteOptions, Field, intakeSteps, templateOptions } from "@/lib/intake-steps";

/**
 * The guided intake. One step per screen, everything after the first skippable.
 *
 * It exists to replace the discovery call: by the time Grant speaks to someone,
 * he has already read what they picked, what they'd change, how they want it to
 * feel and when they want to launch — so the call is fifteen minutes to confirm
 * and close, not an hour of scoping.
 *
 * Three decisions worth knowing:
 *
 * - **Only first name and email are required.** A half-finished intake from
 *   someone who got bored is worth incomparably more than a perfect one they
 *   abandoned, so every step offers Skip and step one offers "send it now".
 * - **The draft is kept in localStorage**, because people fill these in on a
 *   phone between sessions and will lose the tab. Every access is wrapped: a
 *   browser in private mode throws on read, and that must not break the form.
 * - **Nothing here is stored by us.** The draft lives in the visitor's own
 *   browser and is cleared on submit; the server passes answers to HubSpot
 *   without writing them anywhere.
 */

const DRAFT_KEY = "icc-intake-draft";

type Values = Record<string, string | string[] | number>;

type Draft = {
  values: Values;
  step: number;
  /** The lead has been sent, and this draft is the optional detail. */
  captured?: boolean;
};

/**
 * Drafts used to be a bare map of answers, which meant someone who left from
 * step 4 came back to step 1 with their answers filled in — while the banner
 * told them they had picked up where they left off. The step is stored now.
 * The old shape is still read, so a draft saved before this change survives.
 */
const readDraft = (): Draft => {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return { values: {}, step: 0 };
    const parsed = JSON.parse(raw) as Partial<Draft> & Values;
    if (parsed && typeof parsed === "object" && "values" in parsed) {
      return { values: parsed.values ?? {}, step: Number(parsed.step) || 0, captured: parsed.captured === true };
    }
    return { values: parsed as Values, step: 0 };
  } catch {
    return { values: {}, step: 0 };
  }
};

const writeDraft = (values: Values, step: number, captured: boolean) => {
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify({ values, step, captured }));
  } catch {
    /* private mode, or storage full — the form still works, just without a draft */
  }
};

const clearDraft = () => {
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    /* nothing to do */
  }
};

const inputClass = "field";
const labelClass = "field-label";

export function IntakeForm() {
  const [stepIndex, setStepIndex] = useState(0);
  const [values, setValues] = useState<Values>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [restored, setRestored] = useState(false);
  // Once the first screen is sent the lead is safe, and everything after it is extra.
  const [captured, setCaptured] = useState(false);
  const [detailSent, setDetailSent] = useState(false);

  /**
   * Funnel instrumentation. Distinct event names per step rather than one event
   * with a step parameter: GA4 only populates a custom dimension from the day
   * it is registered and never backfills, so a parameter nobody remembered to
   * register is a silent hole in the data. Event names need no setup.
   *
   * Nothing anyone typed is sent — only which step was reached.
   */
  const started = useRef(false);
  const furthestStep = useRef(0);

  // Reading the visitor's own storage can only happen after mount: it doesn't
  // exist on the server, and seeding it into the first client render would make
  // the hydrated inputs disagree with the server-rendered ones. This is the
  // case the rule exists to catch, and the one place it's the right thing.
  useEffect(() => {
    const draft = readDraft();

    // Someone arriving from a design's page or a price has already answered
    // one of these questions. The link wins over an older draft, because it is
    // the more recent choice. Values are checked against the real options, so
    // a mistyped or out-of-date link does nothing.
    const query = new URLSearchParams(window.location.search);
    const design = query.get("design");
    const route = query.get("route");
    const associate = query.get("status") === "associate";
    const prefill: Values = {};
    if (design && templateOptions.some((o) => o.value === design)) {
      prefill.template = design;
      prefill.buildRoute = draft.values.buildRoute || "adapted";
      // "From a blank page" hides the design question, so it cannot stand.
      if (prefill.buildRoute === "scratch") prefill.buildRoute = "adapted";
    }
    if (route && buildRouteOptions.some((o) => o.value === route)) {
      prefill.buildRoute = route;
    }

    if (associate) prefill.licensureStatus = "associate";

    const merged = { ...draft.values, ...prefill };
    if (Object.keys(merged).length === 0) return;
    /* eslint-disable react-hooks/set-state-in-effect */
    setValues(merged);
    // Only a prefill: nothing was restored, so the banner must not say so.
    if (!Object.keys(draft.values).some((k) => !["template", "buildRoute", "licensureStatus"].includes(k))) return;
    // Clamped: a draft written before a step was removed must not land out of range.
    setStepIndex(Math.min(Math.max(draft.step, 0), intakeSteps.length - 1));
    setCaptured(draft.captured === true);
    setRestored(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const set = useCallback(
    (name: string, value: string | string[] | number) => {
      if (!started.current) {
        started.current = true;
        // Separates "opened the page" from "actually began", which is the
        // denominator that makes an abandonment rate mean anything.
        sendGAEvent("event", "intake_start");
      }
      setValues((prev) => {
        const next = { ...prev, [name]: value };
        writeDraft(next, stepIndex, captured);
        return next;
      });
    },
    [stepIndex, captured],
  );

  // Moving between steps is itself worth saving: someone who fills step 3 and
  // then clicks through to step 4 before leaving should return to step 4.
  useEffect(() => {
    if (Object.keys(values).length > 0) writeDraft(values, stepIndex, captured);

    // Hooked here rather than on the buttons because three different things
    // advance the step — Next, the Enter key, and Skip — and this catches all
    // of them. Only a new furthest step counts, so going Back and forward
    // again cannot inflate the funnel.
    if (stepIndex > furthestStep.current) {
      furthestStep.current = stepIndex;
      sendGAEvent("event", `intake_step_${stepIndex + 1}`);
    }
    // Only the step crossing matters here; value edits already write above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex]);

  // Each screen is a different height, so without this a phone is left looking
  // at whatever slid up from below the form.
  const firstScreen = useRef(true);
  useEffect(() => {
    if (firstScreen.current) {
      firstScreen.current = false;
      return;
    }
    const form = document.getElementById("intake");
    if (form && (status === "sent" || status === "idle")) form.scrollIntoView({ block: "start" });
  }, [stepIndex, status]);

  const step = intakeSteps[stepIndex];
  const isLast = stepIndex === intakeSteps.length - 1;
  const progress = (stepIndex / (intakeSteps.length - 1)) * 100;

  const visibleFields = useMemo(
    () =>
      step.fields.filter(
        (field) =>
          !field.showWhen ||
          field.showWhen.equals.includes(String(values[field.showWhen.field] ?? "")),
      ),
    [step, values],
  );

  const missingRequired = step.fields.some(
    (field) => field.required && !String(values[field.name] ?? "").trim(),
  );

  async function submit(completedStep: number) {
    setStatus("sending");
    setError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, completedStep, followUp: captured }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(body.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      // One person is one lead: detail added afterwards has its own event.
      sendGAEvent("event", captured ? "intake_details_sent" : "generate_lead", {
        form_name: "intake",
        completed_step: completedStep,
      });
      clearDraft();
      setCaptured(true);
      setStatus("sent");
    } catch {
      setError("Something went wrong. Please try again, or email grant@ignitecreativeco.world.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <ThankYou
        firstName={String(values.firstName ?? "")}
        onAddDetail={
          isLast || detailSent
            ? undefined
            : () => {
                setDetailSent(true);
                setStatus("idle");
                setStepIndex((i) => i + 1);
              }
        }
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      {/* Progress. The first screen is a whole form in itself, so it does not
          announce that it is one of six. */}
      <div className={stepIndex === 0 ? "hidden" : "mb-8"}>
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-medium text-[var(--color-foreground)]">
            {step.title}
          </p>
          <p className="text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
            Step {stepIndex} of {intakeSteps.length - 1}
          </p>
        </div>
        <div
          className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-subtle)]"
          role="progressbar"
          aria-valuenow={stepIndex}
          aria-valuemin={1}
          aria-valuemax={intakeSteps.length - 1}
          aria-label="Intake progress"
        >
          <div
            className="h-full rounded-full transition-[width] duration-500"
            style={{ width: `${progress}%`, background: "var(--ignite-gradient)" }}
          />
        </div>
      </div>

      {restored && stepIndex === 0 ? (
        <p className="mb-6 rounded-lg bg-[var(--color-accent-soft)] px-4 py-3 text-sm text-[var(--color-accent-strong)]">
          Picked up where you left off. {captured ? "I already have your first message." : "Nothing has been sent yet."}
        </p>
      ) : null}

      {step.intro ? (
        <p className="mb-6 text-[var(--color-ink-soft)]">{step.intro}</p>
      ) : null}

      {step.caution ? (
        <p className="mb-6 rounded-lg border border-[var(--color-subtle)] bg-[var(--color-background)] px-4 py-3 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
          {step.caution}
        </p>
      ) : null}

      {/*
        Nothing in here is a submit button, and Enter is swallowed below, so a
        native submit event never fires. That is deliberate and load-bearing.

        HubSpot's tracking code includes collectedforms.js, which listens for
        submit events on every form on the page and scrapes the fields into a
        contact by itself. preventDefault() does not stop it — it runs off the
        same event. Because this wizard is one long form, a Next button that
        submitted made HubSpot create a contact the moment someone left step 1,
        with raw field names and none of the summary the API composes. The only
        submission that should reach HubSpot is the one submit() sends.
      */}
      <form
        data-hs-do-not-collect="true"
        onSubmit={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          if ((event.target as HTMLElement).tagName === "TEXTAREA") return;
          // Would otherwise be an implicit submission.
          event.preventDefault();
          if (missingRequired || status === "sending") return;
          if (isLast || stepIndex === 0) void submit(stepIndex + 1);
          else setStepIndex((i) => i + 1);
        }}
        className="space-y-6"
      >
        {visibleFields.map((field) => (
          <FieldInput key={field.name} field={field} value={values[field.name]} onChange={set} />
        ))}

        {error ? (
          <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {stepIndex > 1 || (stepIndex === 1 && !captured) ? (
            <button
              type="button"
              onClick={() => setStepIndex((i) => i - 1)}
              className="btn btn-quiet"
            >
              Back
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => {
              if (isLast || stepIndex === 0) void submit(stepIndex + 1);
              else setStepIndex((i) => i + 1);
            }}
            disabled={missingRequired || status === "sending"}
            className={`btn btn-primary disabled:opacity-60 ${stepIndex === 0 ? "w-full" : ""}`}
          >
            {status === "sending"
              ? "Sending…"
              : isLast
                ? "Send my answers"
                : stepIndex === 0
                  ? values.buildRoute === "scratch" || values.buildRoute === "tailored"
                    ? "Send my request"
                    : "Claim my free build"
                  : "Next"}
          </button>

          {/*
            Submitting from wherever they have got to, on every step.

            This is still the intake submitting an intake, not a contact form
            wearing its clothes: completedStep records how far they reached, so
            a partial arrives readable as a partial. The last step already is
            this button, so it does not appear twice there.
          */}
          {!isLast && stepIndex > 0 ? (
            <button
              type="button"
              disabled={missingRequired || status === "sending"}
              onClick={() => void submit(stepIndex + 1)}
              className="btn border border-[var(--color-accent)] text-[var(--color-accent-strong)] hover:bg-[var(--color-accent-soft)] disabled:opacity-60"
            >
              Send what I have
            </button>
          ) : null}

          {!isLast && stepIndex > 0 ? (
            <button
              type="button"
              onClick={() => {
                // Skipping and abandoning look identical in a funnel but need
                // opposite fixes: a skipped step asks too much, an abandoned
                // one comes too late.
                sendGAEvent("event", `intake_skip_${stepIndex + 1}`);
                setStepIndex((i) => i + 1);
              }}
              className="text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)] underline decoration-[var(--color-subtle)] underline-offset-4 transition hover:text-[var(--color-foreground)]"
            >
              Skip this step
            </button>
          ) : null}
        </div>

        {stepIndex === 0 ? (
          <p className="text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
            {announcement.reassurance} I reply the same day.
          </p>
        ) : null}
      </form>
    </div>
  );
}

/**
 * A way out of a question that can't be answered from this page — today just
 * the one asking which website they liked. Says the draft is kept, because the
 * reason people don't go and look is the fear of losing what they've typed.
 */
function FieldAction({ field }: { field: Field }) {
  if (!field.action) return null;
  const { label, href, newTab } = field.action;
  return (
    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
      <Link
        href={href}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="text-link"
      >
        {label}
      </Link>{" "}
      Your answers are saved on this device, so you&rsquo;ll come back to exactly where you left off.
    </p>
  );
}

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: Field;
  value: string | string[] | number | undefined;
  onChange: (name: string, value: string | string[] | number) => void;
}) {
  const id = `intake-${field.name}`;

  if (field.type === "textarea") {
    return (
      <div>
        <label className={labelClass} htmlFor={id}>
          {field.label}
        </label>
        {field.hint ? <p className="mt-1 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">{field.hint}</p> : null}
        <textarea
          id={id}
          rows={4}
          maxLength={field.maxLength}
          value={String(value ?? "")}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={inputClass}
        />
      </div>
    );
  }

  if (field.type === "select") {
    return (
      <div>
        <label className={labelClass} htmlFor={id}>
          {field.label}
        </label>
        <select
          id={id}
          value={String(value ?? "")}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={inputClass}
        >
          <option value="">Choose one…</option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <FieldAction field={field} />
      </div>
    );
  }

  if (field.type === "radio") {
    return (
      <fieldset>
        <legend className={labelClass}>{field.label}</legend>
        {field.hint ? <p className="mt-1 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">{field.hint}</p> : null}
        <div className="mt-2 space-y-0.5">
          {field.options?.map((option) => (
            <label
              key={option.value}
              className="flex min-h-11 cursor-pointer items-center gap-3 text-base text-[var(--color-foreground)]"
            >
              <input
                type="radio"
                name={field.name}
                value={option.value}
                checked={String(value ?? "") === option.value}
                onChange={() => onChange(field.name, option.value)}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  if (field.type === "checkboxes") {
    const selected = Array.isArray(value) ? value : [];
    return (
      <fieldset>
        <legend className={labelClass}>{field.label}</legend>
        {field.hint ? <p className="mt-1 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">{field.hint}</p> : null}
        <div className="mt-2 space-y-0.5">
          {field.options?.map((option) => (
            <label
              key={option.value}
              className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5 text-base text-[var(--color-foreground)]"
            >
              <input
                type="checkbox"
                value={option.value}
                checked={selected.includes(option.value)}
                onChange={(e) =>
                  onChange(
                    field.name,
                    e.target.checked
                      ? [...selected, option.value]
                      : selected.filter((v) => v !== option.value),
                  )
                }
                className="mt-0.5 h-4 w-4 accent-[var(--color-accent)]"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  if (field.type === "colors") {
    const colors = Array.isArray(value) ? value : [];
    return (
      <fieldset>
        <legend className={labelClass}>{field.label}</legend>
        {field.hint ? <p className="mt-1 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">{field.hint}</p> : null}
        <div className="mt-2.5 flex gap-3">
          {Array.from({ length: field.count ?? 4 }).map((_, i) => (
            <input
              key={i}
              type="color"
              aria-label={`${field.label} ${i + 1}`}
              value={colors[i] ?? "#f8f5ef"}
              onChange={(e) => {
                const next = [...colors];
                next[i] = e.target.value;
                onChange(field.name, next);
              }}
              className="h-11 w-14 cursor-pointer rounded-lg border border-[var(--color-subtle)] bg-transparent"
            />
          ))}
        </div>
      </fieldset>
    );
  }

  if (field.type === "slider") {
    const current = typeof value === "number" ? value : 50;
    return (
      <div>
        <label className={labelClass} htmlFor={id}>
          {field.label}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={5}
          value={current}
          onChange={(e) => onChange(field.name, Number(e.target.value))}
          className="mt-3 w-full accent-[var(--color-accent)]"
        />
        <div className="mt-1 flex justify-between text-xs text-[var(--color-ink-soft)]">
          <span>{field.ends?.[0]}</span>
          <span>{field.ends?.[1]}</span>
        </div>
      </div>
    );
  }

  const inputType =
    field.type === "email" ? "email" : field.type === "tel" ? "tel" : "text";

  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {field.label}
        {field.required ? <span aria-hidden className="text-[var(--color-ink-soft)]"> *</span> : null}
      </label>
      {field.hint ? <p className="mt-1 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">{field.hint}</p> : null}
      <input
        id={id}
        type={inputType}
        required={field.required}
        placeholder={field.placeholder}
        maxLength={field.maxLength}
        autoComplete={
          field.name === "firstName"
            ? "given-name"
            : field.name === "lastName"
              ? "family-name"
              : field.name === "email"
                ? "email"
                : field.name === "phone"
                  ? "tel"
                  : undefined
        }
        value={String(value ?? "")}
        onChange={(e) => onChange(field.name, e.target.value)}
        className={inputClass}
      />
    </div>
  );
}

function ThankYou({ firstName, onAddDetail }: { firstName: string; onAddDetail?: () => void }) {
  // Google Calendar appointment pages do not read name or email off the query
  // string, so there is nothing to prefill. The link goes as-is.
  const bookingUrl = site.bookingUrl;

  return (
    <div className="mx-auto w-full max-w-xl text-center">
      <h2 className="display-3">
        Thanks{firstName ? `, ${firstName}` : ""}. I&rsquo;ve got it.
      </h2>
      <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">
        The next step is a 15-minute call. Pick a time now, or I&rsquo;ll email you today to
        set one up.
      </p>
      {bookingUrl ? (
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          // The calendar is Google's, on Google's domain, so everything after
          // this click is invisible to our analytics. This is the last event
          // we can see, which makes it the end of the funnel we can measure.
          onClick={() => sendGAEvent("event", "booking_click")}
          className="btn btn-primary mt-8"
        >
          Book your 15 minutes
          <span aria-hidden>→</span>
        </a>
      ) : (
        <p className="mt-8 text-[var(--color-ink-soft)]">
          I&rsquo;ll be in touch within one business day to find a time.
        </p>
      )}
      {onAddDetail ? (
        <div className="rule mt-10 border-t pt-8">
          <p className="mx-auto max-w-md text-base leading-relaxed text-[var(--color-ink-soft)]">
            Want a shorter call? Tell me more about your practice. Every question is optional.
          </p>
          <button type="button" onClick={onAddDetail} className="btn btn-quiet mt-5">
            Add a few details
          </button>
        </div>
      ) : null}
      <p className="mt-8 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
        <Link href="/" className="underline decoration-[var(--color-subtle)] underline-offset-4">
          Back to the homepage
        </Link>
      </p>
    </div>
  );
}
