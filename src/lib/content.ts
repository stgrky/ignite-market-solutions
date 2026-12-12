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
  { label: "Claim a free build", href: "/get-started" },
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
/** The one ask, worded the same way everywhere it appears. */
export const claimCta = { label: "Claim a free build", short: "Free build", href: "/get-started" };

export const announcement = {
  badge: "Founding offer",
  headline: "Your website build is free.",
  detail: "Normally $330 \u2014 you pay hosting only, $120/year.",
  cta: { label: "See the websites", href: "/examples" },
  /** The same offer wherever a price is shown. CSA section 3.9: the five-page
   *  build is $0, and the first year of hosting is paid in two halves. */
  price: "$0",
  was: "$330",
  priceNote: "Free for founding clients, normally $330.",
  payment: "$120 for the first year of hosting: $60 to start, $60 when you go live.",
  reassurance: "Nothing to pay until we\u2019ve talked and you\u2019ve signed off on the plan.",
  /** e.g. 6 \u2192 renders "only 6 spots left". null hides it entirely. */
  spotsLeft: null as number | null,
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
    sentNote: "I’ll get back to you within a day \u2014 usually sooner.",
    error: "That didn’t send. Text or email me instead \u2014 both are below.",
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
  subhead:
    "Pick a finished design and I tailor it to your practice, or have one designed from scratch. You own the site, and you can edit every word yourself.",
  /**
   * One filled button, one quiet one, then a line of text for people who would
   * rather talk. The event names are the ones GA has been collecting since
   * 2026-11, so they must not change.
   */
  primaryCta: { label: "See the websites", href: "/examples", event: "claim_browse" },
  secondaryCta: {
    label: "Claim a free build",
    href: "/get-started",
    event: "claim_intake",
  },
  talk: {
    lead: "Prefer to talk?",
    book: { label: "Book a 15-minute call", href: "/book", event: "claim_book" },
    text: {
      label: "text me",
      // `?&body=` is the form that works on both iOS and Android.
      href: `${site.smsHref}?&body=${encodeURIComponent(
        "Hi Grant \u2014 I’d like to claim a founding website spot."
      )}`,
      event: "claim_text",
    },
  },
};

/** The four numbers people look for first, directly under the hero. */
export const facts = [
  { value: announcement.price, was: announcement.was, label: "to build your site, for founding clients" },
  { value: "$120", label: "a year for hosting and care" },
  { value: "1\u20132 weeks", label: "from deposit to your finished site" },
  { value: "All yours", label: "the site, the domain and the content" },
];

/** Each complaint sits beside what replaces it. */
export const problems = {
  heading: "Sound familiar?",
  beforeLabel: "Now",
  afterLabel: "With Ignite",
  items: [
    {
      before: "Your site doesn’t reflect the quality of your work.",
      after: "A design tailored to your brand, your photos and your words.",
    },
    {
      before: "Your platform bill keeps growing, and anything useful costs extra.",
      after: "One hosting price, $120 a year, with nothing to upgrade to.",
    },
    {
      before: "When something breaks, nobody answers.",
      after: "You email me and I fix it.",
    },
    {
      before: "You can’t change a word without a developer.",
      after: "You log in and change it yourself.",
    },
  ],
};

/**
 * The live inventory. Add or remove an entry here and every "how many are
 * available" mention across the site updates itself — headline, eyebrow, and
 * the pricing blurb all count this array rather than hardcoding a number.
 */
export type Design = {
  name: string;
  /** The page at /examples/<slug>, and the value the intake form prefills. */
  slug: string;
  vibe: string;
  /** Who it suits, short enough for a gallery card. */
  bestFor: string;
  /** Everything on the design's own page. Features are read off the live demo. */
  detail: {
    heading: string;
    metaTitle: string;
    metaDescription: string;
    summary: string;
    suits: string[];
    features: { title: string; body: string }[];
    look: string;
  };
  swatch: string;
  /** 800x560 thumbnail. Always set this; it is the fallback everywhere. */
  shot?: string;
  href?: string;
  /**
   * Larger captures for the hero stage and the gallery, in public/shop/full:
   * desktop 1920x1280, the top of the home page 1200 wide (and tall), and
   * phone 640x1385. `phoneLong` (640x5580) and `desktopLong` (1440x5200) are
   * the same pages carried on down, for the pictures that scroll. Optional: a
   * site added with only `shot` still appears everywhere, with its thumbnail.
   */
  full?: { desktop: string; page: string; phone: string; phoneLong: string; desktopLong: string };
};

const full = (slug: string): Design["full"] => ({
  desktop: `/shop/full/${slug}-desktop.webp`,
  page: `/shop/full/${slug}-page.webp`,
  phone: `/shop/full/${slug}-phone.webp`,
  phoneLong: `/shop/full/${slug}-phone-long.webp`,
  desktopLong: `/shop/full/${slug}-desktop-long.webp`,
});

const availableWebsites: Design[] = [
  {
    name: "Meridian",
    slug: "meridian",
    bestFor: "Psychologists and assessment practices",
    detail: {
      heading: "A clean, clinical website for psychologists",
      metaTitle: "Meridian: a psychologist website design",
      metaDescription:
        "Meridian is a clean, clinical website design for psychologists and assessment practices. See the live demo, then have it tailored to your practice.",
      summary:
        "Meridian puts your credentials and your method first. It’s for practices where people arrive with a referral or a specific question and want to know you’re qualified to answer it.",
      suits: ["Psychologists and neuropsychologists", "Assessment and testing practices", "Specialists in OCD, anxiety or trauma"],
      features: [
        { title: "Credentials beside your photo", body: "License, focus, format and availability sit in a panel next to your portrait." },
        { title: "Who you treat, and who you refer", body: "A two-column section helps the wrong fit find someone else before they call." },
        { title: "A step-by-step first visit", body: "Intake, assessment and treatment are laid out in order." },
        { title: "Fees and insurance", body: "The practical questions get their own section on the home page." },
      ],
      look: "White and cool blue, with plain sans-serif headings and generous spacing.",
    },
    shot: "/shop/meridian.jpg",
    full: full("meridian"),
    vibe: "Clean & clinical",
    swatch: "#1e4d6b",
    href: "https://icc-meridian-demo.vercel.app",
  },
  {
    name: "Bloom",
    slug: "bloom",
    bestFor: "Dietitians, coaches and warm, personal practices",
    detail: {
      heading: "A warm, editorial website for personal practices",
      metaTitle: "Bloom: a website design for dietitians and coaches",
      metaDescription:
        "Bloom is a warm, editorial website design for dietitians, coaches and therapists with a personal voice. See the live demo, then have it tailored to you.",
      summary:
        "Bloom reads like a person wrote it. It’s for practitioners whose personality is the reason people choose them, and for anyone who writes or runs programs.",
      suits: ["Registered dietitians", "Health and life coaches", "Therapists with a strong personal voice"],
      features: [
        { title: "Three steps to starting", body: "What happens on the first call and after it, in plain language." },
        { title: "Programs and pricing", body: "Packages are listed side by side with what each one includes." },
        { title: "Writing up front", body: "Your articles are grouped into named columns on the home page." },
        { title: "A quotes section", body: "Space for client words. If your ethics code rules those out, I use the space for something else." },
      ],
      look: "Terracotta and cream, with a soft serif and large photography.",
    },
    shot: "/shop/bloom.jpg",
    full: full("bloom"),
    vibe: "Warm & editorial",
    swatch: "#c4623f",
    href: "https://icc-bloom-demo.vercel.app",
  },
  {
    name: "Commons",
    slug: "commons",
    bestFor: "Group practices",
    detail: {
      heading: "A website for group therapy practices",
      metaTitle: "Commons: a group therapy practice website design",
      metaDescription:
        "Commons is a website design for group therapy practices, with clinician profiles, availability and specialties. See the live demo, then have it tailored to you.",
      summary:
        "Commons answers the question every group practice gets: which of you should I see? It’s for practices with several clinicians and different specialties.",
      suits: ["Group practices", "Counseling collectives", "Practices with supervised associates"],
      features: [
        { title: "Clinician cards with availability", body: "Each person has a photo, specialties, a bio, and a label for who is taking new clients." },
        { title: "Specialties matched to people", body: "A list of what you treat shows which clinicians do that work." },
        { title: "How matching works", body: "An example message and reply shows people what to send and what comes back." },
        { title: "Fees and practical details", body: "Insurance, rates and logistics in one place." },
      ],
      look: "Plum and soft gray, with open, unfussy headings and warm interiors.",
    },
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
    slug: "vesper",
    bestFor: "Yoga, meditation and evening classes",
    detail: {
      heading: "A dark, candlelit website for yoga and wellness teachers",
      metaTitle: "Vesper: a yoga and wellness website design",
      metaDescription:
        "Vesper is a dark, candlelit website design for yoga teachers and wellness practitioners, with a weekly class schedule. See the live demo, then make it yours.",
      summary:
        "Vesper is the dark one. It’s for people who teach classes or run groups, and want the site to feel as quiet as the room.",
      suits: ["Yoga and meditation teachers", "Breathwork and somatic practitioners", "Anyone running weekly groups or classes"],
      features: [
        { title: "A weekly schedule", body: "Days, times, class length and number of spots, readable at a glance." },
        { title: "Class types explained", body: "Each class says how long it is, what it feels like and who it suits." },
        { title: "Answers for first-timers", body: "The questions people are too shy to ask get their own section." },
        { title: "Prices for every visit type", body: "First class, drop-in, packs and monthly, side by side." },
      ],
      look: "Near-black and candle gold, with a light serif.",
    },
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
    slug: "atrium",
    bestFor: "Established private practices",
    detail: {
      heading: "An ornate, literary website for private practice",
      metaTitle: "Atrium: a private practice website design",
      metaDescription:
        "Atrium is an ornate website design for established private practices, with a fee estimator and a page per service. See the live demo, then make it yours.",
      summary:
        "Atrium is the most detailed design here. It’s for established practices that want the site to feel like their office, and have a lot to say about how they work.",
      suits: ["Established private practices", "Depth-oriented and couples therapists", "Practices that consult with other clinicians"],
      features: [
        { title: "A page for every service", body: "Individual, couples, EMDR and grief work each have room to explain themselves." },
        { title: "A fee estimator", body: "Visitors can work out what sessions might cost with their benefits." },
        { title: "A guided way in", body: "People choose what is bringing them here and get pointed to the right service." },
        { title: "A grounding exercise", body: "A short five-senses exercise, built into the page." },
      ],
      look: "Cream, deep green and gilt, with arches and engraved details.",
    },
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
  designs: availableWebsites,
};

/** The gallery page, and the parts every design page shares. */
export const examples = {
  heading: "Therapist website examples",
  intro: `${countWord} finished website${s}, all live and all available. Pick the one closest to your practice and I tailor it to you.`,
  tailored: {
    heading: "What changes when it becomes yours",
    items: ["Your color palette", "Your fonts", "Your photos and words", "The size and order of every section"],
    note: "Each design is sold once. When a practice claims it, I retire it and build a new one.",
  },
  other: {
    heading: "None of them quite right?",
    routes: [
      {
        title: "Build one out",
        body: "Start from the closest design and add the sections, pages and features you need. I quote it as one price before I start.",
        price: "$330+",
        cta: { label: "Get a quote", href: "/get-started?route=tailored" },
      },
      {
        title: "Start from a blank page",
        body: "The same five pages, designed around your brief, with a concept review before the build.",
        price: "$650",
        cta: { label: "Start from scratch", href: "/get-started?route=scratch" },
      },
    ],
  },
  detail: {
    live: "Open the live site",
    claim: "Choose this design",
    suits: "Who it suits",
    features: "What’s built in",
    look: "The look",
    included:
      "Every build includes five pages: Home, About, Services, Blog and Contact. Extra pages are $50 each. The people and practices shown in the demo are fictional.",
    more: "More designs",
  },
};

/**
 * How it works, in four phases.
 *
 * It was eight equal steps. Grouped, each phase answers one question: what
 * happens before I pay, how long the build takes, what I do with the finished
 * site, and what happens after. Every term here matches the agreement.
 */
export const process = {
  heading: "How I build your therapy website",
  intro:
    "You make the decisions and I do the technical work. Your site is ready about one to two weeks after the deposit.",
  phases: [
    {
      name: "Choose",
      time: "Nothing to pay yet",
      visual: "browsers",
      steps: [
        { title: "Browse the designs", body: "Every one is a live website you can click through." },
        {
          title: "Fill out the form",
          body: "Your name, your email and the design you like. You can add more detail if you want to.",
        },
        { title: "Have a 15-minute call", body: "I’ll have read your form. We confirm the scope, any add-ons and the timing." },
      ],
    },
    {
      name: "Build",
      time: "1\u20132 weeks",
      visual: "palette",
      steps: [
        {
          title: "Sign and pay the deposit",
          body: "You get a written summary and a simple agreement. Founding clients pay $60 to start, plus 25% of any add-ons.",
        },
        {
          title: "I build your site",
          body: "I tailor the design to your brand and move your existing content across, up to six pages.",
        },
      ],
    },
    {
      name: "Review",
      time: "Two weeks with your site",
      visual: "comments",
      steps: [
        {
          title: "Try it on a private link",
          body: "The site is finished and editable. Up to 2 hours of revisions are included, by email.",
        },
        {
          title: "Decide",
          body: "Pay the balance and it’s yours. If it isn’t right, tell me within the two weeks and you don’t owe the balance.",
        },
      ],
    },
    {
      name: "Launch",
      time: "When you’re ready",
      visual: "live",
      steps: [
        { title: "Go live on your domain", body: "I connect the domain and walk you through editing everything yourself." },
        {
          title: "I look after it",
          body: "Hosting, backups, monitoring and fixes are $120 a year. Quick questions and small changes are included.",
        },
      ],
    },
  ],
  split: {
    heading: "Who does what",
    you: {
      title: "You",
      items: [
        "Pick a design",
        "Share access to your current site, if you have one",
        "Send your photos and logo",
        "Write anything new you want to say",
        "Tell me what to change",
      ],
    },
    me: {
      title: "Me",
      items: [
        "Design and build all five pages",
        "Move your existing content across",
        "Connect your domain and keep your email running",
        "Set up your editor and show you how to use it",
        "Host it, back it up and fix it if it breaks",
      ],
    },
  },
  get: {
    heading: "What you end up with",
    items: [
      { title: "A site that’s yours", body: "The files, the domain and the content. If you leave, it all comes with you." },
      { title: "An editor you can use", body: "Change your hours, rates, photos or a whole page in minutes." },
      { title: "Calm, clear pages", body: "Someone nervous about reaching out can find what they need." },
      { title: "One person to call", body: "The person who built your site is the person who answers." },
    ],
  },
};

export const pricing = {
  heading: "What a therapist website costs",
  intro:
    "A finished design tailored to your practice is normally $330, and free for founding clients right now. One designed from scratch is $650. Hosting is $120 a year either way.",
  /**
   * The three ways in. The names match the agreements, so do not rename them.
   *
   * The middle one is a fixed quote on purpose: $60 an hour is how it is
   * worked out, but an open meter makes a nervous buyer imagine the worst
   * number, so the buyer only ever sees one agreed price.
   */
  builds: [
    {
      name: "Initial Build",
      price: "$330",
      founding: true,
      blurb: "One of my finished designs, tailored to your practice.",
      points: [
        "Your colors, fonts, photos and layout",
        "Up to 2 hours of revisions",
        "Ready in 1\u20132 weeks",
      ],
      firstYear: "$450 for the first year, with hosting",
      cta: { label: "Choose a design", href: "/examples" },
    },
    {
      name: "Tailored Build",
      price: "$330+",
      blurb: "A finished design, built out as far as you want to take it.",
      points: [
        "New sections, pages and features",
        "One fixed quote before I start",
        "Say no to the quote and the $330 build still stands",
      ],
      firstYear: "From $450 for the first year, with hosting",
      cta: { label: "Get a quote", href: "/get-started?route=tailored" },
    },
    {
      name: "Designed From Scratch",
      price: "$650",
      blurb: "The same five pages, designed around your brief.",
      points: [
        "A concept made for your practice, reviewed with you first",
        "Up to 3 hours of revisions",
        "Ready in 2\u20133 weeks",
      ],
      firstYear: "$770 for the first year, with hosting",
      cta: { label: "Start from scratch", href: "/get-started?route=scratch" },
    },
  ],
  included: {
    heading: "Every build includes",
    items: [
      "Five pages: Home, About, Services, Blog and Contact",
      "Your existing content moved across, up to six pages",
      "Your domain connected, with your email left running",
      "Your own login to edit every word, photo and post",
      "A walkthrough at launch",
    ],
  },
  hosting: {
    heading: "Hosting and care",
    price: "$120",
    cadence: "a year",
    alt: "or $12 a month",
    body: "One plan, with nothing to upgrade to. If something breaks, I fix it.",
    items: [
      "Hosting and SSL (the padlock in the address bar)",
      "Security updates and monitoring",
      "Automated backups",
      "Outage and domain-expiry alerts",
      "Bugs and errors fixed",
      "Quick questions and small changes by email",
    ],
    note: "Your domain is separate. It’s about $15 a year, and you own it.",
  },
  addOnsHeading: "Optional extras",
  addOnsIntro:
    "Most practices don’t need these on day one. Open any of them for details.",
  addOns: [
    {
      label: "Extra page",
      price: "$50 / page",
      what: "A page beyond the base five — a specialties breakdown, a telehealth explainer, a resource library.",
      why: "Sometimes one page can’t carry everything a visitor needs to know. Extra pages give specific topics room to breathe.",
      whoFor: "Practitioners with multiple specialties or services, group practices, or anyone cramming three topics into one section.",
    },
    {
      label: "Legal / disclaimer pages",
      price: "$30 / page",
      what: "Privacy policy, HIPAA notice, terms of service, accessibility statement — placed and formatted from copy you or your attorney provide.",
      why: "Cheaper than a regular page because we’re placing your provided copy into a clean template — regulators and insurance carriers like to see these.",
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
      why: "Most people looking for a nearby practitioner start in Google Maps. Without a claimed, complete profile you’re effectively invisible to local search.",
      whoFor:
        "Anyone with a physical office who wants to show up in Google Map searches for their practice. Telehealth-only practices benefit less.",
    },
    {
      label: "Complicated domain moves",
      price: "$60/hour",
      what: "Pointing your domain at your new site is included, and so is the first hour of doing it. Most moves take well under that: sign in where your domain lives, read the settings, change two of them. If yours turns out to need longer, I stop and tell you what is left and what it would cost, and nothing continues until you say so.",
      why: "A domain usually has more than a website attached to it. Your email almost certainly runs on the same name, and one wrong setting can stop mail arriving for days before anyone notices. The awkward ones are awkward because of how they were set up years ago, which is nobody’s fault and not something you can tell in advance.",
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
      whoFor: "Practitioners spending on marketing who want to know what’s pulling its weight.",
    },
    {
      label: "Custom logo design",
      price: "$100",
      what: "A simple, professional wordmark or lockup for your practice, with a round or two of revisions.",
      why: "A logo signals you’re a real practice, not a side project — used in your header, favicon, and email signature.",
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
    heading: "Under supervision? It’s half price.",
    body: "Associates and pre-licensed clinicians pay half for the build and half for every add-on. It’s the same site. If you’re not an associate but the money doesn’t work right now, tell me.",
    cta: { label: "See supervisee pricing", href: "/supervisees" },
  },
  terms: {
    heading: "The terms, in plain English",
    items: [
      {
        title: "Pay in two parts",
        body: "25% to start. The balance is due two weeks after I hand you the finished site, so you see it before you pay for it. Founding clients pay $60 to start and $60 at launch instead.",
      },
      {
        title: "If it isn’t right",
        body: "Tell me within those two weeks and you don’t owe the balance. The deposit covers the work already done, and the site stays with me.",
      },
      {
        title: "No surprise bills",
        body: "Work beyond your included scope is $60 an hour. You approve it in writing before I start.",
      },
      {
        title: "Leave anytime",
        body: "Cancel hosting whenever you like. The site is yours to take to any developer.",
      },
    ],
  },
  addOnsNote:
    "Want to swap something, or need something that isn’t listed? Ask. You’ll get a price in writing before I start.",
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
  heading: "Half price while you’re under supervision",
  intro:
    "The same website a fully licensed therapist gets. Built by hand, yours to edit, no student tier and nothing stripped out. Half the build price and half off every add-on, for as long as you’re working toward licensure.",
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
      note: "Build plus your first year of hosting. The hosting half doesn’t change, and the next section says why.",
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
    "If you recognize yourself in any of these, you qualify. There’s no category you have to argue your way into.",
  who: [
    {
      title: "Working toward licensure",
      body: "LPC Associate, LMSW, AMFT, APCC, pre-licensure under any other initials. If a supervisor signs off on your hours, this is you.",
    },
    {
      title: "Paying for your own supervision",
      body: "Supervision is expensive and it comes out of the same money a website would. I’d rather not be the thing you choose against.",
    },
    {
      title: "Just opened and it’s quiet",
      body: "A practice with no caseload yet is a practice with no income yet. The site is supposed to fix that, so pricing it out of reach is backwards.",
    },
    {
      title: "Something else entirely",
      // Steven's own words, 2026-10-09, tidied rather than rewritten. The
      // list of examples this replaced ("leaving an agency, coming back
      // after a break") named situations instead of naming the feeling, and
      // anyone whose situation wasn't on the list read it as a closed set.
      body: "Want a site but you have other financial obligations that make this decision tough? I get it. I promise I’ll work with you to the best of my ability to get you a site that doesn’t break your bank or mine.",
    },
  ],

  sameHeading: "What you don’t give up",
  sameIntro:
    "Half price is a discount on my time, not on your website. Everything below is identical to what a fully licensed client gets.",
  same: [
    "The same templates. You pick from the same collection, not a smaller one.",
    "The same five pages, written and built the same way.",
    "The same editor, so you change your hours, rates, and photos yourself without calling me.",
    "The same hand-built site. Nothing is generated and then handed over.",
    "The same agreement, the same deposit, and the same cancellation terms.",
    "The same support once you’re live.",
  ],
  /**
   * Steven's words, 2026-10-09, lightly copy-edited at his invitation. Closes
   * the section by naming what the discount actually costs him, which is the
   * only answer to the suspicion the whole section exists to address: if it's
   * identical, what's the catch? Saying "less profit margin for me" is the
   * catch, stated plainly, and it reads as generous rather than defensive.
   */
  sameClose:
    "Literally the same website, hosting, and customer service as if you were paying full price. Just less profit margin for me, because I’d rather see your business have a website you love.",

  addOnsHeading: "Add-ons, also half",
  addOnsIntro:
    "Everything on the add-on menu is half price too. These are optional, and most people start with none of them.",
  addOnsNote:
    "The half-price build is locked in whenever you buy it, and it’s a one-time thing, so licensure doesn’t claw it back. Add-ons stay half price for as long as you’re under supervision. After you’re licensed they return to list price, and your hosting never moves either way.",

  /**
   * Stated outright because the page was silent on it, and silence is what
   * turns into an argument at invoice time. Steven's call 2026-10-09, when
   * asked whether to cap the hourly discount: "it should stay half rate.
   * There is virtually no supervisee that will have some wildly elaborate
   * site." The exposure is theoretical, the goodwill is not.
   */
  hourlyHeading: "Hourly work is half too",
  hourlyBody:
    "Anything outside your included scope is normally $60 an hour. For supervisees it’s $30, and that covers complicated domain moves, content work, and anything custom you ask for later. Same rule as everything else here: it’s still scoped and agreed in writing before any of it happens, so you never get a bill you didn’t see coming.",

  hostingHeading: "Hosting stays $120 a year, and here’s the honest reason",
  hostingBody:
    "The build price is my time, so I can halve it. Hosting isn’t. It pays for the servers your site runs on, the editor you log into, security updates, and someone (me) noticing when something breaks at 2am. Those are real invoices from other companies, and I can’t discount someone else’s bill. $120 a year, or $12 a month if that’s easier. It’s the same price everyone pays.",

  claimHeading: "How to claim it",
  claimIntro: "There is no application and no means test.",
  claimSteps: [
    "Tell me you’re under supervision, in a message or on the call. A sentence is plenty.",
    "I quote you at the supervisee rate in writing before anything starts.",
    "You approve the quote, pay the 25% deposit, and we build.",
  ],
  claimNote:
    "I’m not going to ask for your supervision agreement or a pay stub. If you say you’re an associate, you’re an associate.",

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
    "The same promise applies. If full price isn’t realistic right now and you’d still like a decent site, book some time and tell me what’s going on. We can usually work something out, and I’d much rather hear it than have you quietly decide this isn’t for you.",
  otherCta: { label: "Book fifteen minutes", href: "/book" },

  /** BUSINESS_PLAN: the founding offer covers supervisees too. */
  foundingNote: "Right now the build is free for founding clients, and that includes you. Add-ons are still half price.",

  ctaHeading: "Want to talk it through first?",
  ctaBody:
    "Fifteen minutes, no pitch. Bring your questions about money, timing, or whether you even need a site yet. I’ll tell you if the answer is no.",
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

/** Split by the page that answers them, so nobody reads nine to find one. */
export const faqs = {
  pricing: [
    {
      q: "Why is the build free right now?",
      a: "I\u2019m building up my first group of clients, so I\u2019m waiving the $330 build fee for them. You still pay for hosting, which is $60 to start and $60 when you go live, and for any extras you choose. It\u2019s the same website either way. The offer ends once the founding group is full.",
    },
    {
      q: "What does it cost to keep running?",
      a: "$120/year for hosting, maintenance, and support — or $12/month if you’d rather. Plus your domain, about $15/year, which you own. No surprise platform fees, ever."
    },
    {
      q: "What if I want changes after the included revisions?",
      a: "Up to 2 hours of revisions are included with the build. Beyond that, work is $60/hour — always quoted and agreed in writing before it happens. Once you’re on hosting, quick questions and small changes are on the house; just email me."
    },
    {
      q: "What if I change my mind?",
      a: "No problem at all — the deposit is the only thing you’re committed to. You see your finished site on a private link first, and you get two weeks with it. If you decide it isn’t right, tell me and the balance is never invoiced; the deposit covers the consultation and scoping already done, and the site stays with me. If you say nothing, the balance is due at the end of those two weeks. It’s written into the agreement, not buried in fine print.",
    },
    {
      q: "Do I need to buy anything else?",
      a: "Just your domain (about $15/year). You buy it so that you own it, and pointing it at your new site is something I do for you, not something you have to work out.",
    },
    {
      q: "Do you have a referral offer?",
      a: "Yes. If you send someone my way and they sign up, you both get three months of hosting free.",
    },
  ],
  process: [
    {
      q: "How long does it take?",
      a: "About a week or two from your deposit to the site coming back to you, once I have access to your current site and anything new you want added, like a logo or fresh photos. From there you review, we refine, and we launch on your schedule. This is a productized build, not a three-month agency project.",
    },
    {
      q: "Can I see something you’ve built?",
      a: "Every website on the Examples page is live, so you can click through the whole thing. For a site that’s out in the world with a client running it day to day, have a look at dateableaf.com: custom design, and a content editor the founders update themselves without touching code.",
    },
    {
      q: "Do I need to be technical?",
      a: "Not at all. If you can use email, you can update your site. You get your own secure login and a walkthrough at launch.",
    },
    {
      q: "Who writes the website copy?",
      a: "If you already have a website, I move your existing words across for you — your bio, your services, your voice, as you wrote them. Anything new is yours to bring, because nobody knows your practice like you do. Want help writing it? That’s quoted separately — just ask. (Blog posts you write later publish through your own editor in minutes.)",
    },
    {
      q: "I already have a website — can you help?",
      a: "Yes — and moving your existing content across is included. I’ll carry over up to six pages from your current site as a first pass, so you’re reviewing a real draft instead of starting from a blank page. Bigger sites or long blog archives get a straight quote first.",
    },
  ],
};

/** The contact page, and the closing section of the home page. */
export const contact = {
  heading: "Tell me about your practice",
  body: "Send a message and I’ll reply the same day. I read every one myself.",
  formHeading: "Ask me anything",
  formNote: "It takes a minute, and there\u2019s nothing to commit to.",
  sentHeading: "Message sent",
  sentBody: "I\u2019ll reply the same day. If you\u2019d rather not wait, pick a time to talk now.",
  sentCta: { label: "Book a 15-minute call", href: "/book", event: "sent_book_click" },
  routesHeading: "Other ways to reach me",
  routes: {
    book: { label: "Book a 15-minute call", note: "Pick a time that suits you", href: "/book" },
    intake: { label: "Claim a free build", note: "Best if you\u2019ve seen a design you like", href: "/get-started" },
    text: { label: "Text me", note: site.phone },
    email: { label: "Email me", note: site.email },
  },
};

/** The last thing on each inner page: one heading, one line, two buttons. */
export const nextSteps = {
  examples: {
    heading: "Seen one you like?",
    body: "Tell me which one. It takes about a minute, and I reply the same day.",
    primary: { label: "Claim a free build", href: "/get-started", event: "shop_intake_click" },
    secondary: { label: "Book a call", href: "/book", event: "next_step_book" },
  },
  pricing: {
    heading: "Not sure which one you need?",
    body: "That’s what the 15-minute call is for. You’ll have the scope and the price in writing before you pay anything.",
    primary: { label: "Book a call", href: "/book", event: "next_step_book" },
    secondary: { label: "Send a message", href: "/contact", event: "next_step_contact" },
  },
  process: {
    heading: "Start by picking a design",
    body: "It takes a few minutes and there’s nothing to pay.",
    primary: { label: "See the websites", href: "/examples", event: "next_step_examples" },
    secondary: { label: "Book a call", href: "/book", event: "next_step_book" },
  },
};

export const home = {
  examples: {
    heading: "Pick one to start from",
    link: { label: "Compare all the designs", href: "/examples" },
  },
  steps: {
    heading: "Four steps to a finished site",
    items: [
      { title: "Pick a design", body: "Or tell me you’d rather start from a blank page." },
      { title: "Have a short call", body: "Fifteen minutes to agree on the scope and the price." },
      { title: "I build it", body: "One to two weeks, with your content moved across." },
      { title: "Try it, then go live", body: "You get two weeks with the finished site before the balance is due." },
    ],
    link: { label: "How it works", href: "/how-it-works" },
  },
  pricing: {
    heading: "Three prices, all published",
    offer: "The Initial Build is free for founding clients right now.",
    link: { label: "See everything that’s included", href: "/pricing" },
  },
  founder: {
    heading: "You work with me, start to finish",
    body: "I’m Grant. I design your site, build it, and answer when you email. There’s no account manager and no ticket queue.",
    link: { label: "More about me", href: "/about" },
  },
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
        "Google Calendar — the booking page at /book embeds Google’s own appointment calendar so you can pick a time without leaving this site. That embed is served by Google and sets Google’s cookies. Anything you enter to book a call goes to Google Calendar, under Google’s privacy policy, not ours. You can open the calendar on Google’s own site instead; the link is on that page.",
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
        "We keep contact form submissions for as long as needed to respond to you and maintain our business records. Analytics data is retained according to each provider’s standard retention period. You can ask us to delete your information at any time.",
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
