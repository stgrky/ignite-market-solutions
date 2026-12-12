/**
 * Single source of truth for all site copy. Edit text here — no CMS needed for
 * the company's own marketing site. (Client sites get Sanity; this one doesn't
 * need the overhead.)
 *
 * Pricing, terms, and workflow mirror ims-ops/BUSINESS_PLAN.md — keep the two
 * in sync when either changes.
 */

export const site = {
  name: "Ignite Creative Co",
  shortName: "Ignite",
  // Written for what a therapist types into Google, not for how the business
  // describes itself. "Digital-services studio" is agency language nobody
  // searches; "websites for therapists" is the actual query. Austin is in the
  // description because it's a low-competition local term and the referral
  // network is here — the work itself is remote and nationwide.
  tagline: "Websites for therapists and private practices",
  /** The <title>. Kept separate from the tagline because it has to survive
   *  Google's ~60-character cut with the keyword still visible. 57 chars. */
  seoTitle: "Website design for therapists | Ignite Creative Co",
  description:
    "Websites for therapists and counseling practices in Austin and beyond. Pick a finished design, we tailor it to your practice, and you edit it yourself.",
  url: "https://ignitecreativeco.world",
  email: "grant@ignitecreativeco.world",
  phone: "(737) 420-2743",
  phoneHref: "tel:+17374202743",
  smsHref: "sms:+17374202743",
  location: "Austin, TX",
  /** Google Calendar appointment page. Public, so it lives here rather than in
   *  an environment variable: nothing to leak, and nothing to forget to set. */
  bookingUrl: "https://calendar.app.google/PViD291KT9WftXJv5",
  /** The same calendar in its embeddable form. The short link above redirects
   *  here; "?gv=true" is what renders it as a bookable grid rather than a full
   *  Google Calendar page. Kept separate so the plain link survives as the
   *  fallback when a browser blocks third-party frames. */
  bookingEmbedUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3Rerir1l5TbeRfobVMZe6SM1P4JqZd0giMb5r6nqo7MlazyW_E5jQx0qmSUSMzkyGdHvbXqesT?gv=true",
};

// Each of these is its own page, so each can rank for its own search.
export const nav = [
  { label: "Home", href: "/" },
  { label: "Examples", href: "/examples" },
  { label: "Pricing", href: "/pricing" },
  { label: "How it works", href: "/how-it-works" },
  { label: "About", href: "/about" },
];

/**
 * Footer-only links.
 *
 * Deliberately not in `nav`: the header is read by every visitor, and putting
 * "Supervisee pricing" there tells someone about to pay $330 that a cheaper
 * door exists. The footer gives the page a site-wide internal link that
 * search engines follow and that an associate can find on purpose, without
 * advertising the discount to people who aren't eligible for it.
 */
export const footerNav = [
  { label: "Supervisee pricing", href: "/supervisees" },
  // The intake had exactly one visible link on the whole site, on /book —
  // which only someone already committed to booking ever sees. Demoting it
  // from a card on the homepage was deliberate; making it findable only
  // after the decision it is supposed to inform was not.
  { label: "Getting Started form", href: "/get-started" },
];

/**
 * The offer bar above the header, and the matching line in the hero.
 *
 * Both read from here so the offer can never say two different things in two
 * places. Every figure below is the published rate in `pricing` further down
 * this file and in the signed agreements — $330 build, $120/year hosting.
 *
 * On the missing slot counter: scarcity is the strongest lever this bar has,
 * but only with a real number, and only while that number is small. The cap
 * is under review (Grant, 2026-11-08) and the client count is in single
 * digits, so "8 of 100 taken" would read as roomy and argue against urgency
 * rather than for it. Set `spotsLeft` to a number once the cap is settled and
 * it is genuinely low; the bar picks it up with no other edit.
 */
export const announcement = {
  badge: "Founding offer",
  headline: "Your website build is free.",
  detail: "Normally $330 \u2014 you pay hosting only, $120/year.",
  cta: { label: "See the websites", href: "/examples" },
  /** e.g. 6 \u2192 renders "only 6 spots left". null hides it entirely. */
  spotsLeft: null as number | null,
};

/**
 * The claim path — what to do, under the hero.
 *
 * Two steps, not three. An earlier version numbered browse / book / text
 * 1-2-3, which was wrong: nobody books a call AND texts, they do one or the
 * other. Numbering them in sequence claimed an order that does not exist and
 * made the last step look like extra work rather than the shortcut it is.
 * Numbers here encode the one thing that genuinely is sequential — you have
 * to pick a site before there is anything to talk about.
 *
 * The text option pre-fills the message. "Text me" opening an empty compose
 * window puts the burden of starting the conversation on a stranger, which
 * is the friction the option exists to remove.
 */
export const claimPath = {
  // "Two steps", not "two ways". These numbers describe a sequence — pick
  // something, then talk about it. They are not a count of the routes, and
  // calling them "ways to start" sat two lines under a subhead offering
  // three, which read as the page contradicting itself. (2026-12-06.)
  lead: "Two steps to start",
  step1: {
    n: "1",
    // Previously "Start from a finished site", which made the shelf the only
    // entry and silently excluded the two buyers the Tailored and
    // From-Scratch doors exist for — at the top of the highest-traffic page,
    // which is the exact funnel narrowing those doors were added to fix. The
    // link still goes to the shelf, where scratchNote offers the other two.
    label: "Choose your starting point",
    hint: "Browse the finished sites, or start from a blank page",
    href: "/examples",
    event: "claim_browse",
  },
  step2: {
    n: "2",
    label: "Tell me which one",
    options: [
      {
        label: "Book a call",
        hint: "15 minutes",
        href: "/book",
        event: "claim_book",
      },
      {
        // The intake is the highest-converting page on the site by a wide
        // margin — 24% of its visitors submit, against 1.4% of the
        // homepage's — and before this it was reachable only from one
        // footer link. It sits in step 2 rather than step 1 because the
        // 2026-10-08 decision was right: do not invite someone into a form
        // before they have chosen anything. This invites them after.
        label: "Start the Getting Started form",
        hint: "5 minutes, no call needed",
        href: "/get-started",
        event: "claim_intake",
      },
      {
        label: "Text me",
        hint: "Fastest",
        // `?&body=` is the form that works on both iOS and Android; iOS wants
        // the ampersand, Android tolerates it.
        href: `${site.smsHref}?&body=${encodeURIComponent(
          "Hi Grant — I'd like to claim a founding website spot."
        )}`,
        event: "claim_text",
      },
    ],
  },
};

/**
 * The floating ask widget.
 *
 * It leads with a form rather than with links. `mailto:` and `sms:` are
 * handoffs to software the visitor may not have: on a desktop with no mail
 * client registered, clicking an email link does nothing visible at all, and
 * the only conclusion available to the visitor is that the site is broken.
 * The form posts to the same endpoint as the homepage contact form, so it
 * works regardless of what is installed, and the number and address below it
 * are copyable text as well as links.
 */
export const askWidget = {
  label: "Ask Grant",
  heading: "Ask me anything",
  // His own promise, already published in `WaysToStart`. Keep the two in step.
  note: "I read every message myself and reply the same day.",
  closeLabel: "Close",
  form: {
    submitLabel: "Send",
    sendingLabel: "Sending\u2026",
    sentHeading: "Message sent.",
    sentNote: "I'll get back to you within a day \u2014 usually sooner.",
    error: "That didn't send. Text or email me instead \u2014 both are below.",
  },
  directLead: "Or reach me directly",
  /** Shown as plain text with a copy button, not only as a link. */
  direct: [
    {
      key: "phone",
      value: site.phone,
      hint: "Tap to text",
      href: `${site.smsHref}?&body=${encodeURIComponent(
        "Hi Grant \u2014 I have a question about a website."
      )}`,
      event: "ask_widget_text",
    },
    {
      key: "email",
      value: site.email,
      hint: "Opens your mail app",
      href: `mailto:${site.email}?subject=${encodeURIComponent(
        "Question about a website"
      )}`,
      event: "ask_widget_email",
    },
  ],
};

export const hero = {
  eyebrow: "Websites for therapists, counselors & private practices",
  headlineLead: "Therapist websites that give",
  headlineAccent1: "personality",
  headlineMid: "to your",
  headlineAccent2: "practice.",
  // Reframed 2026-11-21. The old line read "Pick one of the finished sites
  // below" and sat directly above a trust line promising "No cookie-cutter
  // templates" — two sentences arguing with each other, which a skeptical
  // reader settles against us. Leading with the choice removes the argument.
  subhead:
    "Websites built for therapists and private practices — yours to own, yours to edit, with no rising platform fees. Take one of the finished sites below as it stands, build on it until it is exactly what you pictured, or start from a blank page.",
  // The cheap ask leads. Sending the first thing a visitor sees to a six-step
  // form asks for ten minutes from someone who has read one headline.
  //
  // Swapped 2026-11-08, same principle applied one step further: browsing the
  // finished sites costs a visitor nothing, while "Get in touch" asks a
  // stranger to start a conversation before they have seen a single thing we
  // made. The first paid traffic averaged 8 seconds on this page, so the
  // opening ask has to be the one with no cost attached.
  primaryCta: { label: "See the websites", href: "/examples" },
  secondaryCta: { label: "Get in touch", href: "/#ask" },
  trustLine:
    "Yours to own, and yours to take with you. No monthly platform ransom. No code degree required to update it. No surprise billing or shady sales tactics.",
};

export const marquee = [
  "Therapists",
  "Counselors",
  "Coaches",
  "Wellness practitioners",
  "Psychotherapy",
  "Holistic health",
  "Mindfulness",
  "Private practice",
  "Yoga instructors",
];

export const manifesto = {
  line: "You've put a lot of thought into your practice.",
  sub: "We build websites that are just as thoughtful, so your energy can go where it actually matters — your clients.",
};

export const problems = {
  heading: "Sound familiar?",
  intro:
    "Countless practitioners get stuck with expensive, bloated website platforms, webmasters, and hosting providers that try to get an extra dime out of them at every turn.",
  items: [
    "Your site does not reflect the quality of work you actually do.",
    "You pay Squarespace, Wix, or WordPress every month, still aren't satisfied, and get asked for more money every time you want to do anything remotely useful. We call this being stuck in \"plugin hell.\"",
    "When something breaks, there's no real person to call. Just unanswered emails and calls.",
    "Someone built it once, disappeared, and now you can't change a single word. Meanwhile it loads slowly, breaks on phones, and never shows up on Google.",
  ],
  closer: "That's exactly what we fix.",
};

export const value = {
  heading: "A website that earns its place in your business",
  intro:
    "Everything is built around one goal: making the right people feel confident reaching out to you.",
  cards: [
    {
      title: "Designed around your practice",
      body: "Built for your business and the people you work with — not a theme thousands of other businesses are already running.",
    },
    {
      title: "Calm by design",
      body: "Clear pages and quiet layouts, so someone who's nervous about reaching out can find what they need without friction.",
    },
    {
      title: "You own it, fully",
      body: "The site is yours — files, domain, content. No platform lock-in: cancel anytime and the whole site comes with you.",
    },
    {
      title: "Edit it yourself",
      body: "Change your hours, prices, or photos in minutes with a simple editor. No developer, no waiting, no extra invoice.",
    },
    {
      title: "Fast & found on Google",
      body: "Loads in milliseconds, looks flawless on phones, and ships with the SEO basics built in from day one.",
    },
    {
      title: "A real human, not a ticket queue",
      body: "You work directly with me from first call to launch and beyond. Questions get answered by the person who built it.",
    },
  ],
};

export const system = {
  eyebrow: "We keep it fast & affordable",
  heading: "Start from a real website, and take it as far as you want",
  intro:
    "Every site in the collection is one we designed and built ourselves, and each one is only ever used once. Start from the one closest to your vision and we tailor it to your brand; once it's claimed we retire it and build something new to take its place. That's how a site arrives in about a week or two at a price a practice can justify. Many practices launch on exactly that and change nothing else. If you want to go further, we keep building on it for as long as it takes — quoted as one agreed number first. And if you would rather start from nothing, that's the $650 route: the same five pages designed around your brief.",
  included: {
    title: "Customized to you",
    items: [
      "Your color palette",
      "Your fonts",
      "Your imagery and content layout",
      "Section sizing and arrangement",
    ],
  },
  excluded: {
    // "A brand-new concept designed from scratch around your specific brief"
    // used to head this list. It was the single most expensive line on the
    // site: it told anyone who wanted their own design that we do not do it,
    // and they left rather than asking. It is now a priced option — see
    // pricing.buildScratch — so what remains here is genuinely out of scope.
    title: "Kept out of scope at this price (it's how the price stays low)",
    items: [
      "Unlimited open-ended revisions",
      "Ongoing content writing or copywriting",
    ],
  },
  note: "Want something beyond this? That is the second route below — we scope exactly what you want, quote it as one number, and you approve it before any of it is built. Nothing is ever invoiced that you did not agree to in writing first.",
};

/**
 * The live inventory. Add or remove an entry here and every "how many are
 * available" mention across the site updates itself — headline, eyebrow, and
 * the pricing blurb all count this array rather than hardcoding a number.
 */
export type Design = {
  name: string;
  vibe: string;
  swatch: string;
  /** 800x560 thumbnail. Always set this; it is the fallback everywhere. */
  shot?: string;
  href?: string;
  /**
   * Larger captures for the hero stage and the gallery, in public/shop/full:
   * desktop 1920x1280, the top of the home page 1200 wide (and tall), and
   * phone 640x1385. Optional: a site added with only `shot` still appears in
   * both places, shown with its thumbnail and no phone.
   */
  full?: { desktop: string; page: string; phone: string };
};

const full = (slug: string): Design["full"] => ({
  desktop: `/shop/full/${slug}-desktop.webp`,
  page: `/shop/full/${slug}-page.webp`,
  phone: `/shop/full/${slug}-phone.webp`,
});

const availableWebsites: Design[] = [
  {
    name: "Meridian",
    shot: "/shop/meridian.jpg",
    full: full("meridian"),
    vibe: "Clean & clinical",
    swatch: "#1e4d6b",
    href: "https://icc-meridian-demo.vercel.app",
  },
  {
    name: "Bloom",
    shot: "/shop/bloom.jpg",
    full: full("bloom"),
    vibe: "Warm & editorial",
    swatch: "#c4623f",
    href: "https://icc-bloom-demo.vercel.app",
  },
  {
    name: "Commons",
    shot: "/shop/commons.jpg",
    full: full("commons"),
    vibe: "Collective & grounded",
    swatch: "#7a4f63",
    href: "https://icc-commons-demo.vercel.app",
  },
  {
    // The only dark layout on the shelf, and the only one not built around a
    // therapy practice — it opens on an evening yoga teacher and its
    // centrepiece is a weekly class schedule. Listed because the swatch row is
    // six variations on soft daylight and this is the one that looks like a
    // different decision rather than a different hue.
    name: "Vesper",
    shot: "/shop/vesper.jpg",
    full: full("vesper"),
    vibe: "Dark & candlelit",
    swatch: "#e0a35c",
    href: "https://icc-vesper-demo.vercel.app",
  },
  {
    // The showpiece: arches, gilt linework and engraved ornaments, with the
    // most built-in features of any layout (fee estimator, grounding
    // exercise, per-service pages, a dark reading mode).
    name: "Atrium",
    shot: "/shop/atrium.jpg",
    full: full("atrium"),
    vibe: "Ornate & gilded",
    swatch: "#b08d4a",
    href: "https://icc-atrium-demo.vercel.app",
  },
];

// Spelled-out numbers read better in a headline than digits do.
const NUMBER_WORDS = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six",
  "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
];

const availableCount = availableWebsites.length;
const countWord = NUMBER_WORDS[availableCount] ?? String(availableCount);
const s = availableCount === 1 ? "" : "s";

export const styleDirections = {
  eyebrow: `${countWord} available website${s}`,
  headingCount: countWord,
  headingRest: ` website${s} currently available, ready to become yours`,
  intro: `${countWord} complete website${s}, built here and live right now — click any of them and you are on the real thing. Pick the one that already feels like your practice and we'll tailor it to your brand — your colors, your fonts, your photography, your words, and the order and sizing of every section — until you're happy to put your name on it. It is a finished website, not a starting point you are obliged to improve. Once a site is claimed it's retired for good and we build a new one to take its place — so what's available here changes regularly. If one feels like yours, reach out before someone else claims it.`,
  scopeLinkLabel: "See exact scope & pricing",
  designs: availableWebsites,
  note: "Every website above is real, live, and available right now. Feel free to click through and explore.",
  // The exit the shelf never had. Someone who has scrolled all of these and
  // liked none of them previously had nothing to do but leave, because the
  // only other thing the site said about a bespoke design was that it was
  // out of scope.
  scratchNote: "None of them quite yours? One of these can be the foundation and we build it out until it is — scoped and quoted before anything starts. Or skip the shelf entirely: a site designed from scratch around your brief is $650.",
};

/**
 * The client journey, start to finish.
 *
 * Eight steps rather than four: the old version compressed everything after
 * "pay a deposit" into one box, which is exactly where a prospective client's
 * questions live. The two footnotes it carried (deposit, revisions) are kept
 * and still appear beneath the section.
 */
export const process = {
  heading: "How it works",
  intro:
    "From first hello to a site you own, with the scope, the price, and the process in writing at every step.",
  /** Shown under the section, keyed by marker, exactly as before. */
  notes: [
    {
      marker: "†",
      note: "Your 25% deposit covers the consultation and scoping work that happens before your build starts, so it isn't refundable. If you see your finished site and decide it isn't right for you, that's completely fine — you simply don't owe the remaining balance, and the site stays with me.",
    },
    {
      marker: "*",
      note: "Your build includes up to 2 hours of back-and-forth on revisions. The balance is due at the end of the two weeks you spend with your site. Anything beyond the included time gets noted as a separate request. We'll quote it, and nothing extra happens until you approve it.",
    },
  ],
  steps: [
    {
      title: "Browse the collection",
      body:
        "Click through the live websites and find the one that already feels like your practice. Every one is a real, finished site, and once it's claimed it's retired for good.",
      badge: "Take your time",
      visual: "browsers",
    },
    {
      title: "Fill out the Getting Started form",
      body:
        "Tell me which site you picked, what you'd keep, what you'd change, and how your brand should look and sound: colors, fonts, the works. Skip anything you're unsure about.",
      badge: "About 10 minutes",
      visual: "form",
      cta: { label: "Get in touch →", href: "/#ask" },
    },
    {
      title: "A quick 15-minute call",
      body:
        "I'll have already read your form, so we skip the small talk and confirm your scope, any add-ons, and timing.",
      badge: "15 minutes",
      visual: "calendar",
    },
    {
      title: "Agreement & deposit",
      body:
        "You get a written summary and a simple agreement. A 25% deposit starts your build, and along with it you'll share access to your current site and any photos or logo. That deposit is the only thing you're committed to.",
      badge: "Everything in writing",
      visual: "document",
      marker: "†",
    },
    {
      title: "I build your site",
      body:
        "Your chosen site is tailored to your brand, and the content from your current site is moved across for you.",
      badge: "About 1–2 weeks",
      visual: "palette",
    },
    {
      title: "You review and refine",
      body:
        "Your site comes back to you, fully editable, on a private preview link. Up to 2 hours of revisions are included, handled over email. You get two weeks with it to decide: pay the balance and it's yours, or tell me it isn't right and you owe nothing further.",
      badge: "2 hours of revisions included",
      visual: "comments",
      marker: "*",
    },
    {
      title: "Go live on your schedule",
      body:
        "We launch on your domain whenever you're ready, and I walk you through editing everything yourself. Your hosting starts that day.",
      badge: "Your timing",
      visual: "live",
    },
    {
      title: "Ongoing care",
      body:
        "Hosting, backups, monitoring, and fixes are handled. Quick questions and small changes are on the house; just email me.",
      badge: "$120/year, cancel anytime",
      visual: "shield",
    },
  ],
  primaryCta: { label: "Book a call →", href: "/book" },
  secondaryCta: { label: "Browse the websites ↑", href: "/examples" },
};

export const pricing = {
  heading: "Simple, transparent pricing",
  intro:
    "It works in three steps: choose where to start, keep it running, add anything extra. That's the whole model — you'll know your full cost before you pay a cent, and there are no hidden fees or surprise invoices six months in.",
  buildStep: "Step 1",
  buildHeading: "Choose where to start",
  // Reframed 2026-11-21. The offer was one door: pick a finished site. A
  // brand-new concept was listed under "kept out of scope", so anyone who
  // wanted their own thing read that and concluded we do not do it. Most
  // people will still start from a finished site — it is faster and cheaper
  // — but it has to be their choice rather than our constraint.
  buildStepIntro:
    "Three ways in. Take one of the finished websites and we tailor it to your practice. Keep going from there, and we build it out until it matches what you had in mind. Or start from a blank page and we design yours around your brief. Whichever you pick, the site is yours to own and yours to edit, and you know the full price before anything begins.",
  buildStepBackLink: {
    label: `Browse the ${countWord.toLowerCase()} available website${s}`,
    href: "/examples",
  },
  build: {
    label: "One-time · Start from a finished site",
    name: "Initial Build",
    price: "$330",
    blurb:
      `A 5-page professional website — Home, About, Services, Blog, and Contact — customized from one of our ${countWord.toLowerCase()} available website${s} and delivered in about a week or two.`,
    features: [
      "Five pages: Home, About, Services, Blog, Contact",
      "Customized to your brand: palette, fonts, imagery, layout",
      "Your existing content moved across for you (up to 6 pages)",
      "Your domain pointed at the new site, with your email left running",
      "The first hour of that work included, whatever it turns out to involve",
      "Up to 2 hours of revisions included (async)",
      "Your own secure login — manage every word, photo, and post",
    ],
    overageNote:
      "This is a finished website, not a trial version. Plenty of practices launch on exactly this and change nothing else. If you want it to do more, that is the next card over — not an overage.",
  },

  /**
   * The middle door, added 2026-12-01.
   *
   * It existed before this only as an "overage note" at the bottom of the
   * $330 card: extra work at $60/hour. That framing cost deals. It read as a
   * penalty for wanting more rather than a way in, so a buyer who wanted a
   * genuinely custom site saw a cheap template with a meter attached and went
   * somewhere else. Grant, 2026-12-01: "some customers want a way more
   * customized experience."
   *
   * Priced as a scoped fixed quote, never an exposed hourly rate. The $650
   * door is flat for exactly this reason — an open meter makes a nervous
   * buyer imagine the worst number — and putting one in the middle door would
   * reintroduce the fear the flat price was created to remove. $60/hour is
   * still how the quote is built internally; it is simply not what the buyer
   * is asked to agree to.
   */
  buildTailored: {
    label: "One-time · Start from a finished site, then keep going",
    name: "Tailored Build",
    price: "$330+",
    blurb:
      "One of the finished websites as your foundation, then built out until it matches what you actually had in mind. New sections, new pages, features built for how your practice works — as far as you want to take it.",
    features: [
      "Everything in the Initial Build",
      "New sections, pages, and features designed around your practice",
      "Layout and structure reworked as far as you want to take them",
      "Scoped with you first, then quoted as one agreed number",
      "No hourly meter — you approve the price before anything is built",
    ],
    overageNote:
      "There is no ceiling on this one. If you can describe it, we will scope it and tell you what it costs before any of it exists. Say no to the number and you still keep the finished website at $330.",
  },

  /**
   * The third door, added 2026-11-21.
   *
   * Before this, "a brand-new concept designed from scratch around your
   * specific brief" appeared only in the excluded list, under the heading
   * "Kept out of scope (it's how the price stays low)". So the site did not
   * merely fail to sell custom work — it told people we do not do it, and
   * anyone who wanted their own design left without asking.
   *
   * Flat price rather than hourly on purpose: an open meter makes a nervous
   * buyer imagine the worst number, which is the objection this is meant to
   * remove.
   */
  buildScratch: {
    label: "One-time · Start from a blank page",
    name: "Designed From Scratch",
    price: "$650",
    blurb:
      "The same five pages, designed around your brief rather than adapted from an existing site. We start with what your practice is, who you work with, and how you want it to feel, and build from there.",
    features: [
      "Everything in the Initial Build",
      "A design concept made for your practice, not adapted from another",
      "Layout and structure shaped around your content, not the other way round",
      "A round of concept review before the build starts",
      "Up to 3 hours of revisions included (async)",
      "Roughly two to three weeks, rather than one to two",
    ],
    overageNote:
      "Most practices do not need this, and that is not a sales line — starting from a finished site is faster, costs less, and ends up just as much yours. This is here for when you have something specific in mind.",
  },
  tiersStep: "Step 2",
  tiersHeading: "Keep it running",
  tiersIntro:
    "One plan, one price. Everything your site needs to stay online, secure, and healthy — with no tiers to compare and nothing to upgrade into later.",
  tiers: [
    {
      tierLabel: "Hosting & care",
      name: "Everything included",
      price: "$120",
      cadence: "/year",
      altPrice: "or $12/month",
      blurb:
        "Your site stays fast, secure, and backed up — and if anything breaks, it's on me to fix it.",
      features: [
        "Hosting and infrastructure",
        "Security monitoring and updates",
        "Outage monitoring and alerts",
        "Domain and SSL expiry monitoring",
        "Automated backups, so nothing is ever lost",
        "Maintenance — bugs, errors, and outages fixed",
        "Quick questions and small changes, on the house — just email, no ticket queue",
      ],
      bestFor:
        "Cancel or change it whenever you like. Your site is yours either way — it comes with you.",
      featured: true,
    },
  ],
  addOnsStep: "Step 3",
  addOnsStepNote: "optional",
  addOnsHeading: "Add anything extra",
  addOnsIntro:
    "À la carte, chosen when you fill out the Getting Started form and billed once. The base package covers what most practices actually need — tap any add-on for the what, the why, and who it's for.",
  addOns: [
    {
      label: "Extra page",
      price: "$50 / page",
      what: "A page beyond the base five — a specialties breakdown, a telehealth explainer, a resource library.",
      why: "Sometimes one page can't carry everything a visitor needs to know. Extra pages give specific topics room to breathe.",
      whoFor: "Practitioners with multiple specialties or services, group practices, or anyone cramming three topics into one section.",
    },
    {
      label: "Legal / disclaimer pages",
      price: "$30 / page",
      what: "Privacy policy, HIPAA notice, terms of service, accessibility statement — placed and formatted from copy you or your attorney provide.",
      why: "Cheaper than a regular page because we're placing your provided copy into a clean template — regulators and insurance carriers like to see these.",
      whoFor: "Every licensed practice eventually. Often required for ad networks and some referral directories.",
    },
    {
      label: "Contact form",
      price: "$50",
      what: "A proper inquiry form on your site — visitors write to you without opening their email app, and submissions land in your inbox.",
      why: "For an anxious first-time visitor, a quiet form is a lower bar than composing an email. Lower bar, more inquiries.",
      whoFor: "Anyone whose contact page is currently just an email address."
    },
    {
      label: "Scheduling integration (Calendly / Cal.com)",
      price: "$50",
      what: "Your booking widget embedded directly on the site so visitors can pick a consult time without leaving.",
      why: "Removes the click between “interested” and “booked.” For a hesitant prospective client, that click is the conversion-killer.",
      whoFor: "Anyone who already uses a scheduler — or can spare 10 minutes to set one up.",
    },
    {
      label: "Google Business Profile setup",
      price: "$80",
      what: "We claim or optimize your Google Business Profile — photos, hours, service area, categories — and add local-business structured data to your site so search engines understand your practice.",
      why: "Most people looking for a nearby practitioner start in Google Maps. Without a claimed, complete profile you're effectively invisible to local search.",
      whoFor:
        "Anyone with a physical office who wants to show up in Google Map searches for their practice. Telehealth-only practices benefit less.",
    },
    {
      label: "Complicated domain moves",
      price: "$60/hour",
      what: "Pointing your domain at your new site is included, and so is the first hour of doing it. Most moves take well under that: sign in where your domain lives, read the settings, change two of them. If yours turns out to need longer, I stop and tell you what is left and what it would cost, and nothing continues until you say so.",
      why: "A domain usually has more than a website attached to it. Your email almost certainly runs on the same name, and one wrong setting can stop mail arriving for days before anyone notices. The awkward ones are awkward because of how they were set up years ago, which is nobody's fault and not something you can tell in advance.",
      whoFor:
        "Usually nobody. It comes up when a previous web designer still controls the domain, the company it was bought from has disappeared, or the settings live somewhere other than where you bought it. You will never get a bill for this without agreeing to it first.",
    },
    {
      label: "SEO setup",
      price: "$100",
      what: "Five things: meta titles and descriptions for every page, an XML sitemap (a file that helps Google find every page on your site), keyword research built around how your ideal clients actually search for someone like you, a dedicated FAQ section on your site, and structured data — hidden code added to that FAQ and your practice info so Google reads and understands it accurately.",
      why: "Helps the right kind of clients find you on Google, and gives visitors quick, honest answers before they ever have to email you. Most of the work is one-time; the payoff compounds.",
      whoFor: "Practices that want long-term organic traffic instead of paying for ads forever.",
    },
    {
      label: "Advanced Analytics setup",
      price: "$100",
      what: "Google Analytics 4 with conversion goals and event tracking for the actions that matter — booking clicks, form submissions, calls.",
      why: "You can finally answer “is the site actually working?” with data instead of guesses.",
      whoFor: "Practitioners spending on marketing who want to know what's pulling its weight.",
    },
    {
      label: "Custom logo design",
      price: "$100",
      what: "A simple, professional wordmark or lockup for your practice, with a round or two of revisions.",
      why: "A logo signals you're a real practice, not a side project — used in your header, favicon, and email signature.",
      whoFor: "New practices, rebrands, or anyone still using a Canva template.",
    },
  ],
  /**
   * Sits directly after the add-on prices, which is where cost doubt actually
   * lands rather than at the build price on its own.
   *
   * "Sliding scale" is deliberate. It is the phrase these therapists use with
   * their own clients every week, so it needs no explaining and it signals that
   * the same principle is being offered back to them. The heading speaks to the
   * situation rather than the discount, so it reads as understanding a stage of
   * a career rather than as a sale.
   */
  /**
   * Was "Sliding scale", a vague offer to "bring the cost down considerably".
   * Replaced 2026-10-09 with a published number, because a named discount is
   * something a supervisee can act on and a vague one is something they have
   * to ask for. Asking is the step people skip when money is the problem.
   *
   * Still covers the old sliding-scale ground through "unique situations", so
   * nobody outside the supervisee case reads this and assumes the door is shut.
   */
  slidingScale: {
    eyebrow: "Supervisees & unique situations",
    heading: "Under supervision? It's half price.",
    body: "Associates and pre-licensure clinicians pay half for the build and half for every add-on. Not a cut-down version of the site, the same one, for half. And if you're outside that but the money genuinely doesn't work right now, say so anyway. That conversation stays open.",
    cta: { label: "See the supervisee pricing", href: "/supervisees" },
    note: "Nothing to prove and no form to fill in. Tell me you're under supervision and that's the price.",
  },
  terms: {
    heading: "Straight terms, in writing",
    items: [
      {
        title: "Pay in two simple steps",
        body: "A 25% deposit gets your build started, and the balance is due two weeks after your site is handed back to you — so you see the finished thing before you pay for it. Your hosting starts the day you go live. Launching on your domain happens on your schedule and never holds up the build. One secure Stripe link each time, no installment juggling.",
      },
      {
        title: "Fair cancellation",
        body: "See your site and decide it isn't for you? You simply don't pay the remaining balance. The 25% deposit stays with us to cover the consultation and scoping already done, and the site stays with us too. It's in the agreement, not fine print.",
      },
      {
        title: "No surprise overages",
        body: "Anything beyond your included scope is $60/hour — always scoped and agreed in writing before the work happens.",
      },
      {
        title: "Leave anytime",
        body: "Switch between monthly and annual, or cancel, whenever you like. You own your code — your site can offboard to any developer or agency you choose.",
      },
    ],
  },
  addOnsCustomNote:
    "Need something that isn't listed? Content writing, SEO, and most other digital work fall well within what I do — they're quoted per project rather than listed here, because scope varies too much to put a fixed number on. Mention it on the Getting Started form and you'll get a straight price in writing before anything starts.",
  addOnsNote:
    "Not planning to blog, but you'd like a contact form? Want a photo gallery on your services page? Just ask. We're glad to discuss swaps and small additions that keep the same overall scope and structure. The goal is a site you're genuinely happy with, not a rigid checklist.",
  footnote:
    "Not sure what you need? Say so on the form — that's what our 15-minute call is for. You'll have the full scope and final price in writing before you pay anything.",
};

/**
 * Parked, not deleted.
 *
 * A section headed "Recent work" that holds a single project reads as "one
 * client" — worse than showing nothing. The proof itself still appears, as an
 * answer to "Can I see something you've built?" in the FAQ, which is where a
 * skeptic looks anyway and which doesn't promise a portfolio.
 *
 * Restore the section on the homepage once there are enough projects that the
 * heading is telling the truth (Steven's bar: ~10 clients).
 */
/**
 * The supervisee offer, 2026-10-09.
 *
 * Steven's reasoning: an associate cannot afford $330 today but will be
 * licensed in two years and needs a site the whole time. Half price now buys a
 * client who stays, and the hosting (which is where the recurring revenue
 * lives) is never discounted, so the economics hold.
 *
 * Deliberately a published number rather than "ask me". The people this is for
 * are the least likely to negotiate, so a discount they have to request is a
 * discount most of them never get.
 *
 * Add-on figures are NOT written here. The page halves `pricing.addOns` at
 * render time via `halfPrice()`, so this cannot fall out of step with the real
 * menu. See src/lib/half-price.ts.
 */
export const supervisees = {
  eyebrow: "For associates and supervisees",
  heading: "Half price while you're under supervision",
  intro:
    "The same website a fully licensed therapist gets. Built by hand, yours to edit, no student tier and nothing stripped out. Half the build price and half off every add-on, for as long as you're working toward licensure.",
  /**
   * Two payment routes behind a toggle, yearly first.
   *
   * These were stacked blocks until 2026-10-09. Steven on seeing it: "this is
   * very wordy". He was right. The monthly route needed four sentences of
   * explanation sitting under the headline price, which buried the number
   * this page exists to show. A toggle gives each route the same two cards
   * and one line, and nobody reads the half they are not choosing.
   *
   * Yearly is the default because it is the cheaper route, and defaulting to
   * the dearer one to make the monthly figure look small is the kind of thing
   * this page is otherwise arguing against.
   *
   * The $309-vs-$285 gap stays on the monthly side, cut from a paragraph to a
   * clause. Hosting is $12 monthly but $120 yearly, so the two routes really
   * do cost different amounts, and a therapist who finds that out later has
   * been misled by us.
   */
  plans: {
    yearly: {
      id: "yearly",
      label: "Pay yearly",
      cards: [
        // `extra` is the hosting line, set in the same serif as the price so
        // the two read as one figure rather than a price and a footnote.
        // `under` sits outside the card: the comparison is context, and
        // inside the box it competed with the number it was comparing.
        {
          label: "The build",
          amount: "$165",
          extra: "+ $120/yr hosting",
          under: "$330 for everyone else",
        },
        { label: "Your first year, all in", amount: "$285", featured: true },
      ],
      note: "Build plus your first year of hosting. The hosting half doesn't change, and the next section says why.",
    },
    monthly: {
      id: "monthly",
      label: "Pay monthly",
      cards: [
        { label: "To start", amount: "$41.25", sub: "The same 25% deposit everyone pays" },
        { label: "Then", amount: "$22.31", unit: "/mo", sub: "$10.31 build, $12 hosting", featured: true },
      ],
      note: "The build clears after twelve payments and you drop to $12 a month. Monthly comes to around $309 for the year, against $285 paid up front.",
    },
  },

  whoHeading: "Who this is for",
  whoIntro:
    "If you recognize yourself in any of these, you qualify. There's no category you have to argue your way into.",
  who: [
    {
      title: "Working toward licensure",
      body: "LPC Associate, LMSW, AMFT, APCC, pre-licensure under any other initials. If a supervisor signs off on your hours, this is you.",
    },
    {
      title: "Paying for your own supervision",
      body: "Supervision is expensive and it comes out of the same money a website would. I'd rather not be the thing you choose against.",
    },
    {
      title: "Just opened and it's quiet",
      body: "A practice with no caseload yet is a practice with no income yet. The site is supposed to fix that, so pricing it out of reach is backwards.",
    },
    {
      title: "Something else entirely",
      // Steven's own words, 2026-10-09, tidied rather than rewritten. The
      // list of examples this replaced ("leaving an agency, coming back
      // after a break") named situations instead of naming the feeling, and
      // anyone whose situation wasn't on the list read it as a closed set.
      body: "Want a site but you have other financial obligations that make this decision tough? I get it. I promise I'll work with you to the best of my ability to get you a site that doesn't break your bank or mine.",
    },
  ],

  sameHeading: "What you don't give up",
  sameIntro:
    "Half price is a discount on my time, not on your website. Everything below is identical to what a fully licensed client gets.",
  same: [
    "The same templates. You pick from the same collection, not a smaller one.",
    "The same five pages, written and built the same way.",
    "The same editor, so you change your hours, rates, and photos yourself without calling me.",
    "The same hand-built site. Nothing is generated and then handed over.",
    "The same agreement, the same deposit, and the same cancellation terms.",
    "The same support once you're live.",
  ],
  /**
   * Steven's words, 2026-10-09, lightly copy-edited at his invitation. Closes
   * the section by naming what the discount actually costs him, which is the
   * only answer to the suspicion the whole section exists to address: if it's
   * identical, what's the catch? Saying "less profit margin for me" is the
   * catch, stated plainly, and it reads as generous rather than defensive.
   */
  sameClose:
    "Literally the same website, hosting, and customer service as if you were paying full price. Just less profit margin for me, because I'd rather see your business have a website you love.",

  addOnsHeading: "Add-ons, also half",
  addOnsIntro:
    "Everything on the add-on menu is half price too. These are optional, and most people start with none of them.",
  addOnsNote:
    "The half-price build is locked in whenever you buy it, and it's a one-time thing, so licensure doesn't claw it back. Add-ons stay half price for as long as you're under supervision. After you're licensed they return to list price, and your hosting never moves either way.",

  /**
   * Stated outright because the page was silent on it, and silence is what
   * turns into an argument at invoice time. Steven's call 2026-10-09, when
   * asked whether to cap the hourly discount: "it should stay half rate.
   * There is virtually no supervisee that will have some wildly elaborate
   * site." The exposure is theoretical, the goodwill is not.
   */
  hourlyHeading: "Hourly work is half too",
  hourlyBody:
    "Anything outside your included scope is normally $60 an hour. For supervisees it's $30, and that covers complicated domain moves, content work, and anything custom you ask for later. Same rule as everything else here: it's still scoped and agreed in writing before any of it happens, so you never get a bill you didn't see coming.",

  hostingHeading: "Hosting stays $120 a year, and here's the honest reason",
  hostingBody:
    "The build price is my time, so I can halve it. Hosting isn't. It pays for the servers your site runs on, the editor you log into, security updates, and someone (me) noticing when something breaks at 2am. Those are real invoices from other companies, and I can't discount someone else's bill. $120 a year, or $12 a month if that's easier. It's the same price everyone pays.",

  claimHeading: "How to claim it",
  claimIntro: "There is no application and no means test.",
  claimSteps: [
    "Tell me you're under supervision, in a message or on the call. A sentence is plenty.",
    "I quote you at the supervisee rate in writing before anything starts.",
    "You approve the quote, pay the 25% deposit, and we build.",
  ],
  claimNote:
    "I'm not going to ask for your supervision agreement or a pay stub. If you say you're an associate, you're an associate.",

  /**
   * The other door, added 2026-10-09 at Steven's request. The three steps
   * above describe one specific person, and anyone who doesn't match them
   * reads a page full of discounts that visibly aren't theirs. This is where
   * the old sliding scale actually lands: no published number, because the
   * situations vary, but an explicit invitation so nobody has to work out
   * whether asking is allowed.
   */
  otherHeading: "Not a supervisee, but your situation is unique?",
  otherBody:
    "The same promise applies. If full price isn't realistic right now and you'd still like a decent site, book some time and tell me what's going on. We can usually work something out, and I'd much rather hear it than have you quietly decide this isn't for you.",
  otherCta: { label: "Book fifteen minutes", href: "/book" },

  ctaHeading: "Want to talk it through first?",
  ctaBody:
    "Fifteen minutes, no pitch. Bring your questions about money, timing, or whether you even need a site yet. I'll tell you if the answer is no.",
};

export const work = {
  heading: "Recent work",
  intro: "Real sites, built to be owned and run by the people who use them.",
  projects: [
    {
      name: "dateable()af",
      tag: "Brand site · CMS · Podcast hub",
      body: "A relationships-podcast brand with a bold editorial design, a custom content editor the founders run themselves, and a built-in Spotify podcast hub.",
      href: "https://dateableaf.com",
      linkLabel: "View site",
    },
  ],
};

export const faqs = {
  heading: "Good questions",
  items: [
    {
      q: "How long does it take?",
      a: "About a week or two from your deposit to the site coming back to you, once I have access to your current site and anything new you want added, like a logo or fresh photos. From there you review, we refine, and we launch on your schedule. This is a productized build, not a three-month agency project.",
    },
    {
      q: "Can I see something you've built?",
      a: "Every website in the collection above is a real, finished site — not a mockup or a screenshot. Click any of them and you're on the live build. For a site that's out in the world with a client running it day to day, have a look at dateableaf.com: custom design, and a content editor the founders update themselves without touching code.",
    },
    {
      q: "Do I need to be technical?",
      a: "Not at all. If you can use email, you can update your site. You get your own secure login and a walkthrough at launch.",
    },
    {
      q: "Who writes the website copy?",
      a: "If you already have a website, I move your existing words across for you — your bio, your services, your voice, as you wrote them. Anything new is yours to bring, because nobody knows your practice like you do. Want help writing it? That's quoted separately — just ask. (Blog posts you write later publish through your own editor in minutes.)",
    },
    {
      q: "What does it cost to keep running?",
      a: "$330 once, then $120/year for hosting, maintenance, and support — or $12/month if you'd rather. Plus your domain, about $15/year, which you own. No surprise platform fees, ever."
    },
    {
      q: "What if I want changes after the included revisions?",
      a: "Up to 2 hours of revisions are included with the build. Beyond that, work is $60/hour — always quoted and agreed in writing before it happens. Once you're on hosting, quick questions and small changes are on the house; just email me."
    },
    {
      q: "What if I change my mind?",
      a: "No problem at all — the 25% deposit is the only thing you're committed to. You see your finished site on a private link first, and you get two weeks with it. If you decide it isn't right, tell me and the balance is never invoiced; the deposit covers the consultation and scoping already done, and the site stays with me. If you say nothing, the balance is due at the end of those two weeks. It's written into the agreement, not buried in fine print.",
    },
    {
      q: "I already have a website — can you help?",
      a: "Yes — and moving your existing content across is included. I'll carry over up to six pages from your current site as a first pass, so you're reviewing a real draft instead of starting from a blank page. Bigger sites or long blog archives get a straight quote first.",
    },
    {
      q: "Do I need to buy anything else?",
      a: "Just your domain (about $15/year). You buy it so that you own it, and pointing it at your new site is something I do for you, not something you have to work out.",
    },
  ],
};

export const referral = {
  heading: "Know someone who needs a site?",
  body: "Send them my way. If they sign up, you both get three months of hosting free. No limits, no catches, no fine print.",
  cards: [
    { label: "You get", amount: "3 months free", note: "on your hosting" },
    { label: "They get", amount: "3 months free", note: "on their hosting" },
  ],
};

export const finalCta = {
  heading: "Ready to ignite your online presence?",
  body: "Fill out the Getting Started form and we'll take fifteen minutes to confirm the details. No pressure, no jargon, no obligation. It reaches me directly, btw.",
  primaryCta: { label: "Get in touch", href: "/#ask" },
  cta: { label: "Text me" },
  secondaryCta: { label: "Email me" },
};

export const privacy = {
  heading: "Privacy Policy",
  lastUpdated: "August 7, 2026",
  intro:
    "This policy explains what information Ignite Creative Co collects when you visit this website, why we collect it, and what choices you have. We keep this deliberately plain — no dense legal hedging.",
  sections: [
    {
      title: "Who we are",
      body: [
        "Ignite Creative Co LLC is a web design and digital services studio based in Austin, Texas. For any privacy question, or to request access to or deletion of your information, email grant@ignitecreativeco.world.",
      ],
    },
    {
      title: "Information you give us directly",
      body: [
        "If you fill out the contact form on this site, we collect what you type into it:",
      ],
      bullets: [
        "Your first and last name",
        "Your email address",
        "Your phone number, if you choose to provide it",
        "The content of your message",
      ],
    },
    {
      title: "Information collected automatically",
      body: [
        "Like most websites, this site collects some information automatically as you browse. This includes pages you view, how long you spend on them, the approximate region you are visiting from, the type of device and browser you use, and the site or search that referred you.",
        "Our hosting provider also keeps standard server logs, which include IP addresses, as part of delivering and securing the site.",
      ],
    },
    {
      title: "Cookies and tracking",
      body: [
        "This site uses two analytics services and one embedded booking calendar, all of which set cookies in your browser:",
      ],
      bullets: [
        "Google Analytics — measures overall site traffic and which pages people find useful.",
        "HubSpot — our customer relationship system. Its cookie lets us connect a contact form submission to the pages that visitor viewed beforehand, so we understand what someone was looking for before they reached out.",
        "Google Calendar — the booking page at /book embeds Google's own appointment calendar so you can pick a time without leaving this site. That embed is served by Google and sets Google's cookies. Anything you enter to book a call goes to Google Calendar, under Google's privacy policy, not ours. You can open the calendar on Google's own site instead; the link is on that page.",
      ],
    },
    {
      title: "How we use this information",
      body: [
        "We use the information above to respond to your inquiry, to understand which parts of the site are working, and to improve the site over time.",
        "We do not sell your information. We do not run advertising on this site. We do not add you to a marketing email list or automated drip campaign from a contact form submission — if you hear from us, it is a real person replying to you directly.",
      ],
    },
    {
      title: "Who we share it with",
      body: [
        "We share information only with the service providers that make this site work, and only so they can provide their service to us. These include our website host, our analytics providers, our customer relationship system, our email provider, and — if you become a client — our payment processor.",
        "Each of these providers handles data under its own privacy terms. We may also disclose information if required by law.",
      ],
    },
    {
      title: "How long we keep it",
      body: [
        "We keep contact form submissions for as long as needed to respond to you and maintain our business records. Analytics data is retained according to each provider's standard retention period. You can ask us to delete your information at any time.",
      ],
    },
    {
      title: "Your choices",
      body: [
        "You can browse this site without submitting any personal information. Most browsers let you block or delete cookies through their settings, and Google offers a browser add-on that opts you out of Google Analytics entirely.",
        "You may also email us at grant@ignitecreativeco.world to ask what information we hold about you, to correct it, or to have it deleted. Depending on where you live, you may have additional rights under laws such as the Texas Data Privacy and Security Act, the CCPA, or the GDPR. We honor these requests regardless of where you live.",
      ],
    },
    {
      title: "Security",
      body: [
        "We use reputable providers and industry-standard measures to protect the information we hold. That said, no method of transmitting or storing data online is completely secure, and we cannot guarantee absolute security.",
      ],
    },
    {
      title: "Children",
      body: [
        "This site is intended for business owners and practitioners. It is not directed at children under 13, and we do not knowingly collect information from them.",
      ],
    },
    {
      title: "Changes to this policy",
      body: [
        "If we change how we handle information, we will update this page and revise the date at the top. Material changes will be reflected here before they take effect.",
      ],
    },
    {
      title: "Contact",
      body: [
        "Questions about this policy, or about your information, can go to grant@ignitecreativeco.world.",
      ],
    },
  ],
};

/**
 * The opening of each inner page. One per search the page is meant to answer,
 * so the h1 says what the page is in the words someone would type.
 */
export const pageIntros = {
  examples: {
    heading: "Therapist website examples",
    intro:
      "Finished websites I designed and built for therapy and wellness practices. Click any of them to see the real thing, then make one yours.",
  },
  pricing: {
    heading: "What a therapist website costs",
    intro:
      "Every price is published here: the build, the hosting and the add-ons.",
  },
  howItWorks: {
    heading: "How I build your therapy website",
    intro:
      "What happens from your first message to a live site, and what you get at the end.",
  },
};

export const homeTeasers = {
  examples: {
    heading: "See the websites",
    link: "View all therapist website examples",
  },
  pricing: {
    heading: "Clear pricing",
    link: "See full pricing and add-ons",
    processLink: "How it works",
  },
};
