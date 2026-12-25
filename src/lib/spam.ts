import type { Intake } from "./intake-submission";

/**
 * Second line of defence behind BotID, for bots that drive a real browser.
 *
 * A match never discards a lead. The route holds it out of HubSpot, sends no
 * auto-reply, and emails Grant with the reasons, so a wrong guess costs a
 * glance and not a client.
 */

/** Faster than anyone can type a name and an email. */
const MIN_FILL_MS = 3000;

/** "qUDzLsIhpISzDDHjwQ": one long unbroken word that keeps switching case. */
function isGibberish(value: unknown): boolean {
  if (typeof value !== "string" || !/^[A-Za-z]{12,}$/.test(value)) return false;
  return (value.match(/[a-z][A-Z]/g) ?? []).length >= 3;
}

/**
 * One inbox, one key. Gmail ignores dots and anything after a plus, which is
 * how a bot makes a single address look like many.
 */
export function canonicalEmail(email: string): string {
  const [local = "", domain = ""] = email.toLowerCase().split("@");
  if (domain !== "gmail.com" && domain !== "googlemail.com") return `${local}@${domain}`;
  return `${local.split("+")[0].replaceAll(".", "")}@gmail.com`;
}

function isDotStuffed(email: string): boolean {
  const [local = "", domain = ""] = email.toLowerCase().split("@");
  return /^(gmail|googlemail)\.com$/.test(domain) && local.split(".").length > 4;
}

export function spamReasons(raw: unknown, intake: Intake): string[] {
  const { hp, elapsedMs } = (raw ?? {}) as { hp?: unknown; elapsedMs?: unknown };
  const reasons: string[] = [];

  if (hp) reasons.push("filled in a field people can't see");
  if (typeof elapsedMs === "number" && elapsedMs < MIN_FILL_MS) {
    reasons.push("sent within 3 seconds of the page opening");
  }
  if (isDotStuffed(String(intake.email))) reasons.push("Gmail address padded with dots");
  if (Object.values(intake).some(isGibberish)) reasons.push("random letters as an answer");
  if (/https?:|www\.|[<>]/i.test(String(intake.firstName))) reasons.push("link or code in the name");

  return reasons;
}

/**
 * The name, only if it is safe to repeat in an email we send to an address
 * nobody has verified. Otherwise the form could be used to mail a stranger a
 * link or HTML from our domain.
 */
export function greetingName(name: string): string {
  return /^[\p{L}\p{M}' ’-]{1,40}$/u.test(name) ? name : "";
}
