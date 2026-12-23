import { composeIntakeSummary, type Intake } from "./intake-submission";

/**
 * HubSpot delivery, through the Forms API only.
 *
 * Every answer goes into the contact's standard `message` field, labelled. The
 * account is on HubSpot's free tier, which allows ten custom properties across
 * the entire portal, so one property per question is impossible.
 *
 * Don't switch this to the CRM API. A CRM write isn't counted as a form
 * submission, and those counts are where ICC's conversion numbers come from.
 * An earlier version tried the CRM first with custom `icc_*` properties that
 * never existed, so HubSpot rejected every attempt and this route did all the
 * work anyway. See ims-ops/INTAKE_FORM_HUBSPOT_MAPPING.md.
 *
 * Only send fields that are on the HubSpot form.
 *
 * Nothing here logs a request body. HubSpot's error responses can echo
 * submitted values, so failures record a status and a short reason only.
 */

const PORTAL_ID = "246937212";
const FORM_ID = "ea2ce8f5-2cbf-478f-b1e9-dc952a6b35bf";
const FORMS_URL = `https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_ID}`;

export type DeliveryResult = { ok: true } | { ok: false; status: number; reason: string };

/** HubSpot's error bodies can contain submitted values — never return one raw. */
function safeReason(status: number): string {
  if (status === 401 || status === 403) return "authentication rejected";
  if (status === 429) return "rate limited";
  if (status >= 500) return "HubSpot server error";
  return "request rejected";
}

export async function deliverToHubSpot(intake: Intake, hutk?: string): Promise<DeliveryResult> {
  const fields = [
    { name: "firstname", value: String(intake.firstName) },
    { name: "lastname", value: String(intake.lastName ?? "") },
    { name: "email", value: String(intake.email) },
    { name: "phone", value: String(intake.phone ?? "") },
    { name: "message", value: composeIntakeSummary(intake) },
  ];
  const response = await fetch(FORMS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fields,
      context: {
        ...(hutk ? { hutk } : {}),
        pageUri: "https://ignitecreativeco.world/get-started",
        pageName: "Ignite Creative Co — intake",
      },
    }),
  });
  return response.ok
    ? { ok: true }
    : { ok: false, status: response.status, reason: safeReason(response.status) };
}
