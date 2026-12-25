import { initBotId } from "botid/client/core";

/**
 * Vercel BotID, the invisible alternative to a CAPTCHA. It attaches proof of a
 * real browser to the requests listed here, and the route checks it.
 *
 * Any route that calls checkBotId() must be listed, or it rejects everyone.
 */
initBotId({ protect: [{ path: "/api/contact", method: "POST" }] });
