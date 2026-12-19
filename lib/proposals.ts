import { capabilities } from "./brand";

export type ProposalStatus = "template" | "draft" | "sent" | "accepted";
export type SectionStatus = "ready" | "soon";
export type SectionIcon =
  | "sparkles"
  | "compass"
  | "layers"
  | "map"
  | "calendar"
  | "investment"
  | "check";

export type ProposalSection = {
  id: string;
  title: string;
  status: SectionStatus;
  icon: SectionIcon;
};

export type ScopeDutyIcon =
  | "users"
  | "sparkles"
  | "disc"
  | "calendar"
  | "waypoints"
  | "heart"
  | "audio"
  | "share"
  | "megaphone"
  | "palette"
  | "handshake"
  | "ticket"
  | "dollar"
  | "usercog"
  | "chart"
  | "radar"
  | "globe";

export type ScopeItem = {
  capabilityId?: (typeof capabilities)[number]["id"];
  title?: string;
  icon?: ScopeDutyIcon;
  included: boolean;
  notes: string;
  /** Concrete work inside this service. Falls back to the capability includes list. */
  includes?: string[];
};

export type ProposalVisual = {
  stats?: { value: string; label: string }[];
  tags?: { label: string; items: string[] };
  releases?: {
    label: string;
    items: { artist: string; slate: string }[];
  };
  modes?: { kicker: string; title: string; body: string }[];
  modesConnector?: string;
};

export type TimelinePhase = {
  name: string;
  window: string;
  detail: string;
};

export type InvestmentModel = {
  name: string;
  amount?: string;
  bestFor: string;
  howWeScope: string;
};

export type InvestmentHighlight = {
  label: string;
  amount: string;
  cadence: string;
  detail: string;
  secondary?: { amount: string; label: string };
  /** Costs billed on top of the headline amount, shown under it. */
  extras?: { amount: string; label: string }[];
};

export type Proposal = {
  slug: string;
  clientName: string;
  clientUrl?: string;
  clientIndustry: string;
  summary: string;
  preparedFor: string;
  preparedDate: string;
  validUntil?: string;
  status: ProposalStatus;
  isTemplate?: boolean;
  heroEyebrow: string;
  heroTitle: string;
  heroAccent: string;
  intro: string;
  visual?: ProposalVisual;
  opportunity: {
    title: string;
    body: string;
    bullets: string[];
  };
  why: {
    title: string;
    body: string;
    points: { title: string; body: string }[];
  };
  approach: {
    title: string;
    body: string;
    steps: { number: string; title: string; body: string }[];
  };
  scope: {
    title: string;
    body: string;
    items: ScopeItem[];
  };
  timeline: {
    title: string;
    body: string;
    phases: TimelinePhase[];
  };
  investment: {
    title: string;
    body: string;
    highlight?: InvestmentHighlight;
    models: InvestmentModel[];
    note: string;
  };
  success: {
    title: string;
    body: string;
    metrics: string[];
  };
  nextSteps: {
    title: string;
    body: string;
    steps: string[];
  };
  sections: ProposalSection[];
};

export const DEFAULT_SECTIONS: ProposalSection[] = [
  { id: "opportunity", title: "The Opportunity", status: "ready", icon: "sparkles" },
  { id: "why", title: "Why Thinkswell", status: "ready", icon: "compass" },
  { id: "approach", title: "How We Work", status: "ready", icon: "layers" },
  { id: "scope", title: "Scope of Work", status: "ready", icon: "map" },
  { id: "timeline", title: "Timeline", status: "ready", icon: "calendar" },
  { id: "investment", title: "Investment", status: "ready", icon: "investment" },
  { id: "next", title: "Next Steps", status: "ready", icon: "check" },
];

/**
 * Duplicate this object (or call `createProposal`) to add a client proposal.
 * Register it in `proposals` below. The hub and /p/[slug] pick it up automatically.
 */
export function createProposal(
  input: Omit<Proposal, "sections"> & { sections?: ProposalSection[] },
): Proposal {
  return {
    ...input,
    sections: input.sections ?? DEFAULT_SECTIONS,
  };
}

export const thinkswellPartnership = createProposal({
  slug: "thinkswell-partnership",
  clientName: "Thinkswell Partnership",
  clientUrl: "https://thinkswell.com",
  clientIndustry: "Entertainment & hospitality",
  summary:
    "Thinkswell's standard engagement template for entertainment and hospitality brands: strategy, paid media, brand, web, music, and social.",
  preparedFor: "A Thinkswell partner",
  preparedDate: "2026-08-20",
  validUntil: "2026-09-19",
  status: "template",
  isTemplate: true,
  heroEyebrow: "Partnership proposal",
  heroTitle: "A marketing partner for the brands that keep Nashville busy.",
  heroAccent: "Think smart.",
  intro:
    "This is Thinkswell's standard partnership proposal. Duplicate it for a client, fill in the opportunity and investment, and send a shareable link from proposal.thinkswell.com.",
  opportunity: {
    title:
      "The brands that fill rooms, move tickets, and build fans need a partner who knows the calendar.",
    body: "Entertainment and hospitality marketing is a different sport. The calendar is live. The product is a night, a tour, a table, a stream. The audience is emotional, local, and impatient. Thinkswell exists for that work: a Nashville agency that treats strategy, media, brand, and web as one system, not a stack of vendors.",
    bullets: [
      "Audience, offer, creative, and measurement in one line of sight.",
      "Media that respects the calendar: onsales, residencies, festival weekends, and slow Tuesdays.",
      "A brand that still means something when the campaign ends: identity, site, and social that hold up.",
    ],
  },
  why: {
    title: "Nashville isn't just where we sit. It shows up in the work.",
    body: "Thinkswell is a full-service marketing agency in Nashville built for entertainment and hospitality brands. We keep a small roster on purpose so every brand gets senior attention. Strategy, paid media, brand, and web live under one roof.",
    points: [
      {
        title: "A small roster on purpose.",
        body: "We take on fewer clients so the work stays sharp. If we take the meeting, we mean it.",
      },
      {
        title: "Entertainment is home turf.",
        body: "Artists, venues, live events, and hospitality. We know what moves tickets, fills seats, and turns a good night into a lasting brand.",
      },
      {
        title: "One team across six services.",
        body: "Strategy, paid, brand, web, music, and social sit in the same room. You are not bouncing between shops that do not talk to each other.",
      },
    ],
  },
  approach: {
    title: "How an engagement runs.",
    body: "We do not drop a 40-page deck and disappear. Discovery first, then the system, then we prove it in market. The shape flexes. The sequence does not.",
    steps: [
      {
        number: "01",
        title: "Listen",
        body: "What you sell, who you are talking to, what already works, and where the money is leaking. We leave with a point of view, not a stack of slides.",
      },
      {
        number: "02",
        title: "Build",
        body: "Positioning, creative, media, site, content: whatever the brief needs, in one pass, so it holds together.",
      },
      {
        number: "03",
        title: "Prove",
        body: "Launch, measure, adjust. Reporting you can read. Next moves that come from the numbers, not a hunch.",
      },
    ],
  },
  scope: {
    title: "Six services, one team. Here's what sits in each.",
    body: "Toggle what's in-scope for the client. Everything below is available. Include only what the engagement needs.",
    items: [
      {
        capabilityId: "strategy",
        included: true,
        notes:
          "The playbook the rest of the engagement runs on: audience, offer, architecture, and the KPI board. Nothing launches until this is honest.",
      },
      {
        capabilityId: "paid",
        included: true,
        notes:
          "Always-on and calendar-led campaigns across Meta, Google, TikTok, and programmatic as the brief requires. Media spend sits with the client. We recommend and run it.",
      },
      {
        capabilityId: "brand",
        included: true,
        notes:
          "Identity, messaging, and guidelines, or a sharpening pass if the brand already has a system. Built to still mean something when the campaign ends.",
      },
      {
        capabilityId: "web",
        included: true,
        notes:
          "Site, landing experiences, and conversion work tied to the campaigns we're running: tickets, covers, lists, merch, bookings.",
      },
      {
        capabilityId: "music",
        included: false,
        notes:
          "Turn on for artists, tours, labels, and live-music events. Release campaigns, DSP posture, fanbase, and onsale support.",
      },
      {
        capabilityId: "social",
        included: true,
        notes:
          "Content system, community, and amplification so organic and paid pull in the same direction. The calendar matches the live calendar.",
      },
    ],
  },
  timeline: {
    title: "A typical first 90 days.",
    body: "Exact dates move with the client's calendar. This is the default partnership rhythm. Swap in onsales, residencies, or opening night as needed.",
    phases: [
      {
        name: "Days 1-14 · Discovery",
        window: "Weeks 1-2",
        detail:
          "Stakeholder interviews, audience and competitive read, channel audit, and a written roadmap. Nothing launches until we agree on the why.",
      },
      {
        name: "Days 15-45 · Build",
        window: "Weeks 3-6",
        detail:
          "Creative system, tracking, site or landing work, and media structure. First campaigns and content calendar go live with a clear test plan.",
      },
      {
        name: "Days 46-90 · Prove",
        window: "Weeks 7-12",
        detail:
          "Optimize against the KPIs we set in discovery. Monthly readout, creative iteration, and a recommendation for the next quarter.",
      },
    ],
  },
  investment: {
    title: "Priced to the work.",
    body: "Fill in numbers before you send this to a client. The models below are how Thinkswell usually structures an engagement. Discovery is how we land the right one.",
    models: [
      {
        name: "Partnership retainer",
        bestFor: "Ongoing growth for a venue, hospitality group, or artist brand",
        howWeScope:
          "Monthly after a 30-day discovery. Scope covers strategy plus the in-scope capabilities above.",
      },
      {
        name: "Campaign sprint",
        bestFor: "Tours, festival weekends, openings, and launches with a hard date",
        howWeScope:
          "Fixed scope, typically 4-8 weeks. Media budget sits with the client. We recommend and run it.",
      },
      {
        name: "Build project",
        bestFor: "Brand systems, websites, and identity work with a defined finish line",
        howWeScope:
          "Milestone-based. Discovery, design, build, launch, invoiced against deliverables.",
      },
    ],
    note: "Media spend is separate from Thinkswell fees. Replace this note with the investment, payment schedule, and what's out of scope before sharing.",
  },
  success: {
    title: "What good looks like.",
    body: "We pick a few numbers that move the business and watch those. The rest is noise.",
    metrics: [
      "Tickets, covers, bookings, and revenue influenced",
      "Cost per result on the campaigns we run",
      "Owned-channel growth that still matters after the flight",
      "Creative and landing performance: what the audience responded to, and what we kill",
    ],
  },
  nextSteps: {
    title: "If this sounds right.",
    body: "We respond within one business day. No spam.",
    steps: [
      "Reply with the dates that matter: onsale, opening, tour, or the quarter you want to own.",
      "We schedule a working session to pressure-test goals and constraints. Not a pitch theater.",
      "Thinkswell returns a scoped version of this proposal with investment, timeline, and in-scope capabilities locked.",
      "Kickoff begins with discovery. Nothing launches until we agree on the why.",
    ],
  },
});

export const blackRiverEntertainment = createProposal({
  slug: "black-river-entertainment",
  clientName: "Black River Entertainment",
  clientUrl: "https://www.blackriverent.com",
  clientIndustry: "Record label · Music",
  summary:
    "Marketing Consultant for Black River's remaining 2026 priority releases at $11,500 a month. Digital marketing support and strategic social direction, all-in for campaign planning, reporting, content, creative, brand development, and campaign-specific web.",
  preparedFor: "Black River Entertainment",
  preparedDate: "2026-08-21",
  validUntil: "2026-09-19",
  status: "draft",
  heroEyebrow: "Partnership proposal",
  heroTitle:
    "A Marketing Consultant on the remaining 2026 slate, working with the teams already in the building.",
  heroAccent: "Think smart.",
  intro:
    "Black River asked for digital marketing support and strategic social direction on the remaining 2026 priority releases: John Cooper Albright, Matt Stell, MaRynn Taylor, and a TBA male artist. Thinkswell would sit as Marketing Consultant for that slate at $11,500 a month. Campaign planning, reporting, content, creative, brand development, and campaign-specific web are in the retainer. Social strategy is in. Daily social media management is not. The Orchard currently advises and admins paid media, and we can take that when you're ready.",
  visual: {
    stats: [
      { value: "$11,500", label: "All-in monthly" },
      { value: "$138,000", label: "Annualized" },
      { value: "4 artists", label: "Digital + social" },
    ],
    releases: {
      label: "2026 priority releases",
      items: [
        { artist: "John Cooper Albright", slate: "1 single" },
        { artist: "Matt Stell", slate: "2-3 singles" },
        { artist: "MaRynn Taylor", slate: "1 single + 1 EP" },
        { artist: "TBA male artist", slate: "TBD, as discussed" },
      ],
    },
    modesConnector: "All-in",
    modes: [
      {
        kicker: "In the retainer",
        title: "Digital marketing",
        body: "A written plan per release, paid strategy The Orchard can buy against, DSP and conversion, budget recs, and a readout after impact week.",
      },
      {
        kicker: "In the retainer",
        title: "Strategic social",
        body: "Strategy, a quality bar, campaign content, and a calendar that doesn't let four campaigns step on each other. Daily posting, comments, and DMs are not in this retainer.",
      },
    ],
  },
  opportunity: {
    title: "The rest of 2026 has a slate. It needs a digital and social plan the building can run.",
    body: "Black River named the work: digital marketing support and strategic social direction on the priority releases still on the board this year. John Cooper Albright has a single. Matt Stell has two, maybe three. MaRynn Taylor has a single and an EP. A TBA male artist is in conversation. The Orchard currently advises and admins paid media, and Black River is open to shifting that in the coming months. Thinkswell will sit as Marketing Consultant for this slate: a point of view per release, a calendar the building can work from, and a partner who can sit with management, publicity, radio, digital, The Orchard, and creative without stepping on them.",
    bullets: [
      "Digital and social built around the named 2026 releases: Albright, Stell, Taylor, and the TBA male artist.",
      "All-in for campaign planning, reporting, content, creative, brand development, and campaign-specific web. Social strategy is in. Daily social media management is not.",
      "Paid can stay with The Orchard until Black River wants to move it. We write the brief they buy against, and we plan for a clean handoff if you shift.",
    ],
  },
  why: {
    title: "Nashville isn't just where we work. It's in the work.",
    body: "Thinkswell is a full-service marketing agency in Nashville built for entertainment brands. We keep a small roster on purpose, so Black River gets senior attention instead of a junior bench rotating through a giant account list. Music marketing is native here: artists, tours, live events, and the unglamorous work of making a campaign hold.",
    points: [
      {
        title: "A small roster on purpose.",
        body: "We don't run a factory of retainers. Black River gets senior people on the 2026 slate: strategy, judgment, content, and follow-through.",
      },
      {
        title: "Entertainment is home turf.",
        body: "Twenty-plus years marketing country artists, tours, and live events in this town. We know how label, management, radio, digital, and touring fit together.",
      },
      {
        title: "We work with the teams you already have.",
        body: "That includes The Orchard on paid until you want that to move. We don't replace publicity, radio, or a manager. We make sure digital and social have a point of view and a plan.",
      },
    ],
  },
  approach: {
    title: "One Marketing Consultant for digital and social.",
    body: "Thinkswell sits as Black River's Marketing Consultant for the remaining 2026 priority releases. Digital marketing support and strategic social direction, with campaign planning, reporting, content, creative, brand development, and campaign-specific web in the $11,500 retainer. Daily social media management is not included.",
    steps: [
      {
        number: "01",
        title: "Lock the slate.",
        body: "Confirm street dates, assets, goals, and who's already on each campaign for Albright, Stell, Taylor, and the TBA male artist. Map what's in motion with label staff, each artist's team, and The Orchard. Nothing useful starts until that's honest.",
      },
      {
        number: "02",
        title: "Install the campaign cadence.",
        body: "A written plan per priority release: digital, social, brand, campaign web, DSP, content, creative, and reporting. Shared calendar across the four campaigns. Weekly working session with Tanya and whoever owns the next Friday. Campaigns get a plan before they spend.",
      },
      {
        number: "03",
        title: "Run the rest of 2026. Stand ready on paid.",
        body: "Ship digital and social on each release. Readout after impact week. Adjust the next one before the last one goes cold. The Orchard stays on paid until Black River wants to shift. Then Thinkswell can take buying without ripping up the rest of the engagement.",
      },
    ],
  },
  scope: {
    title: "What the $11,500 retainer covers, named in full.",
    body: "Black River asked for digital marketing support and strategic social direction on the remaining 2026 priority releases. The $11,500 retainer is all-in for campaign planning, reporting, content, creative, brand development, and campaign-specific web, plus the weekly cadence to run it. Social strategy is in. Daily social media management is not. Buying stays with The Orchard until you move it. Full artist sites and daily community can be added. They are not in this retainer.",
    items: [
      {
        title: "2026 priority-release slate",
        icon: "disc",
        included: true,
        notes:
          "Digital and social are built around these campaigns for the balance of 2026. Dates, assets, and goals lock in kickoff. If a date moves, the plan moves with it.",
        includes: [
          "John Cooper Albright: 1 single",
          "Matt Stell: 2-3 singles",
          "MaRynn Taylor: 1 single + 1 EP",
          "TBA male artist: TBD, as discussed",
          "Shared calendar so the four campaigns don't stack on the same Friday",
          "Priority and resourcing so every named release gets a real plan, including the ones with less infrastructure",
        ],
      },
      {
        title: "Digital marketing support",
        icon: "audio",
        included: true,
        notes:
          "How digital supports radio and live on each priority release. We write the plan, the conversion path, and the brief for the teams already running the channels. The Orchard still buys until Black River shifts it.",
        includes: [
          "Written digital plan per priority release, locked before anything spends",
          "Campaign architecture across singles, EPs, and the story between them",
          "Street-date timeline: pre-save, impact week, week 2-4 sustain, catalog hold",
          "Paid mix, testing plan, and budget recommendations. The Orchard still buys",
          "Audience build: listeners, lookalikes, geo by touring, exclusions so we aren't paying for existing fans twice",
          "DSP posture: editorial vs algorithmic, pitch calendar, converting a listen into a save, follow, or pre-save",
          "Smart-link and landing path so a hear becomes a save, follow, ticket, or buy",
          "Budget allocation across the slate and inside each campaign",
          "Briefs for label digital, The Orchard, and any artist-side digital lead",
          "Radio-week alignment so digital supports the add date instead of fighting it",
          "Coordination with touring, management, and promoters on onsales and routing",
          "Competitive read on country and adjacent formats that changes the next move",
          "One marketing plan A&R, publicity, radio, digital, sales, and management can work from",
        ],
      },
      {
        title: "Strategic social direction",
        icon: "share",
        included: true,
        notes:
          "Strategy is in this retainer. Daily social media management is not. We set the system, the brief, the quality bar, and campaign content for each named release. We work with existing content teams rather than replacing them. Daily posting, comments, DMs, and always-on community stay where they already live, or as an add-on.",
        includes: [
          "Social system and quality bar per artist. Each one is different",
          "Artist positioning that holds between campaigns, not only the week of a single",
          "Campaign content for each named 2026 release",
          "Content calendar and sequencing so the four campaigns don't cannibalize each other",
          "Always-on vs campaign-week distinction so the feed doesn't go quiet between singles",
          "Platform-native direction: Reels, TikTok, Shorts, Stories, YouTube, community posts",
          "UGC, stitch, and duet briefs the existing team can shoot",
          "Creator and partnership ideas that serve the artist. Talent fees sit with Black River",
          "Cover art and crop system for square, 9:16, and Stories",
          "Voice and community guidelines the existing team can run",
          "Briefs for the teams already making content",
          "Review of in-flight social so the quality bar holds after week one",
        ],
      },
      {
        title: "Brand development",
        icon: "sparkles",
        included: true,
        notes:
          "Campaign and artist identity for the 2026 slate. Positioning, visual system, voice, and guidelines so each named release has a look that holds. Sharpen existing identities where they already work. A full Black River label rebrand is a separate project.",
        includes: [
          "Positioning and messaging for each named artist",
          "Visual identity: logo, type, color, photography and art direction",
          "Voice and copy guidelines the rest of the team can write from",
          "Brand guidelines the team can open and use",
          "Launch kit for social, web, and campaign applications",
          "Sharpening pass if the identity already exists and just needs to hold up",
          "Full Black River label rebrand sits outside this retainer",
        ],
      },
      {
        title: "Web development",
        icon: "globe",
        included: true,
        notes:
          "As needed for a named 2026 campaign. Landing pages, pre-save and smart-link destinations, conversion and tracking when a release needs them. Not a full artist site rebuild.",
        includes: [
          "Campaign landing pages when a release needs a destination",
          "Pre-save and smart-link destinations tied to the release",
          "Conversion and tracking wired to the readout",
          "Analytics, pixels, and event tracking for the campaign",
          "Handoff so label digital can run it after launch",
          "Full artist or label site rebuilds sit outside this retainer",
        ],
      },
      {
        title: "Campaign planning",
        icon: "calendar",
        included: true,
        notes:
          "All-in. A written plan per priority release: digital, social, brand, campaign web, content, creative, and reporting. Campaigns get a plan before they spend.",
        includes: [
          "Kickoff to lock dates, assets, and goals for Albright, Stell, Taylor, and the TBA artist",
          "Map of what's already in motion with label staff, each artist's team, and The Orchard",
          "Written campaign brief per release: objective, audience, offer, channels, KPIs",
          "Shared marketing calendar across the 2026 slate",
          "Friday street-date planning and an impact-week run-of-show",
          "Asset checklist and deadlines so creative isn't the bottleneck",
          "Working rhythm with Tanya, label staff, and each artist's team",
          "Decision log so last week's call is still the call",
          "Priorities and resourcing so every priority release gets a real plan",
        ],
      },
      {
        title: "Content & creative",
        icon: "palette",
        included: true,
        notes:
          "All-in. Campaign content and creative from concept through deliverables for these releases. Existing partners and in-house teams can still make work. Thinkswell can too. Photography crews and video production days sit outside this retainer.",
        includes: [
          "Campaign concept and art direction for each priority release",
          "Social and digital assets to run the campaign: static, short-form, covers, ads, Stories",
          "Copy, captions, and talking points in each artist's voice",
          "Ad variations for testing: hooks, first three seconds, offers",
          "Lyric-card, visualizer, and Canvas treatments from existing assets",
          "Templates and a quality bar existing teams can produce against",
          "Production of campaign content when the artist doesn't already have a maker",
          "Review and polish of work coming from management or in-house",
          "File naming, specs, and handoff so The Orchard and label digital can traffic without hunting for files",
          "Photography crews and video production days sit outside this retainer",
        ],
      },
      {
        title: "Reporting",
        icon: "chart",
        included: true,
        notes:
          "All-in. What moved streams, audience, tickets, and why, per release. The label should be able to use the readout in a marketing meeting.",
        includes: [
          "Measurement plan at kickoff: what we count, where the data lives, what we skip",
          "Access plan for Spotify for Artists, social, ads, and whatever Black River can grant",
          "Per-release readout the label can walk through after impact week",
          "Monthly view of what's working, what's not, and where recommended spend went",
          "Creative notes: what the audience responded to, and what we kill",
          "Stream, audience, save, follow, and live-support movement where marketing has a lever",
          "Recommendation for the next campaign before the last one goes cold",
          "A short appendix for anything that doesn't belong in the meeting",
        ],
      },
      {
        title: "Marketing Consultant cadence",
        icon: "usercog",
        included: true,
        notes:
          "How Thinkswell sits in the building. One senior owner on the slate, a weekly working session, and a place for in-week decisions. We don't replace publicity, radio, or a manager.",
        includes: [
          "One Thinkswell owner on the 2026 slate",
          "Weekly working session with Tanya and whoever owns the next release",
          "Slack or email for in-week calls so a Friday doesn't stall on a meeting",
          "Kickoff packet: contacts, access, what's already booked",
          "Agenda each week: dates, assets, blockers, next Friday",
          "Written recap so label staff and artist teams can catch up without sitting in the room",
          "Coordination across management, publicity, radio, digital, The Orchard, and creative",
        ],
      },
      {
        capabilityId: "paid",
        included: false,
        notes:
          "The Orchard currently advises and admins paid. Strategy, mix, and briefs are in this retainer. When Black River wants to shift buying, Thinkswell can take it as a separate SOW or fold it into the retainer.",
        includes: [
          "Handoff from The Orchard without a gap week: accounts, pixels, audiences, in-flight ads",
          "Buying and trafficking on Meta, Google, TikTok, YouTube, and programmatic as needed",
          "Pixel and conversion cleanup so we can trust the numbers",
          "Always-on plus release flights around street date and onsales",
          "In-platform creative testing and pacing against the plan",
          "Audience hygiene: exclusions, lookalikes, geo by routing",
          "Weekly spend-vs-plan reporting the label can use",
        ],
      },
      {
        title: "Daily social media management",
        included: false,
        notes:
          "Not in this retainer. Social strategy, campaign content, and the quality bar already are. Add this when an artist needs someone in comments, DMs, and the feed between campaigns.",
        includes: [
          "Daily posting, comments, and DMs",
          "Always-on community management between campaigns",
          "Community calendar that matches touring and radio weeks",
          "Creator and community programs beyond a single release",
          "Inbox and comment triage with a weekly recap",
        ],
      },
    ],
  },
  timeline: {
    title: "The balance of 2026, mapped to the releases you named.",
    body: "Exact dates move with Black River's calendar. The rest of this year is to lock the slate, get the first campaign in market, then plan and ship digital and social on Albright, Stell, Taylor, and the TBA male artist. We stay ready if paid moves off The Orchard.",
    phases: [
      {
        name: "Now · Lock the slate",
        window: "Weeks 1-2",
        detail:
          "Kickoff with Tanya, label staff, and each artist's team. Confirm street dates, assets, goals, and access for John Cooper Albright, Matt Stell, MaRynn Taylor, and the TBA male artist. Map what's already booked with The Orchard. Leave with a written calendar and owners.",
      },
      {
        name: "First campaign in market",
        window: "Weeks 3-6",
        detail:
          "Written plan, content kit, and briefs for the first priority release. Digital and social live before street. Paid brief to The Orchard. First readout after impact week so we learn something before the next Friday.",
      },
      {
        name: "Through Q4 · Run the 2026 slate",
        window: "Balance of 2026",
        detail:
          "Digital marketing and strategic social on each remaining priority release. Brand development and campaign-specific web as the slate needs them. Weekly working session. Campaign planning, content, creative, and reporting, all-in.",
      },
      {
        name: "When you're ready · Paid shift",
        window: "Coming months",
        detail:
          "The Orchard stays on paid until Black River wants to move. Thinkswell can take buying and trafficking without ripping up the rest of the engagement. Handoff is a plan, not a scramble.",
      },
    ],
  },
  investment: {
    title: "One monthly retainer. All-in for planning, brand, campaign web, content, creative, and cadence.",
    body: "The $11,500 monthly retainer covers digital marketing support and strategic social direction on the 2026 priority slate: campaign planning, reporting, content, creative, brand development, campaign-specific web, and the weekly cadence to run it. Social strategy is in. Daily social media management is not. Media spend stays with Black River. The Orchard currently advises and admins paid. Thinkswell can take that when you want to shift.",
    highlight: {
      label: "Proposed retainer",
      amount: "$11,500",
      cadence: "per month, all-in",
      detail:
        "Campaign planning, reporting, content, creative, brand development, campaign-specific web, and weekly cadence across the remaining 2026 priority releases. Proposed for the balance of 2026.",
      secondary: { amount: "$138,000", label: "annualized" },
    },
    models: [
      {
        name: "Monthly retainer",
        amount: "$11,500",
        bestFor: "Digital marketing and strategic social on the 2026 priority slate",
        howWeScope:
          "All-in for campaign planning, reporting, content, creative, brand development, campaign-specific web, and cadence. Social strategy is in. Daily social media management is not. Marketing Consultant for Albright, Stell, Taylor, and the TBA male artist.",
      },
      {
        name: "Paid media takeover",
        amount: "When you shift",
        bestFor: "If and when paid moves off The Orchard",
        howWeScope:
          "Buying, trafficking, pixels, and always-on. Written as a separate SOW or folded into the retainer. Not assumed on day one.",
      },
      {
        name: "Pass-through",
        amount: "At cost",
        bestFor: "Media spend, photography, video, influencers, radio promo",
        howWeScope:
          "Sits with Black River or the artist. We recommend and brief. We don't mark it up.",
      },
    ],
    note: "Proposed retainer: $11,500 per month, all-in for campaign planning, reporting, content, creative, brand development, campaign-specific web, and cadence ($138,000 annualized). Daily social media management is not included. Media spend, photography, video production, influencers, and radio promo buys sit with Black River or the artist. The Orchard continues to advise and admin paid until Black River wants that to move. Term and notice to be confirmed at kickoff.",
  },
  success: {
    title: "We measure whether each priority release had a plan, and whether it moved something.",
    body: "The 2026 slate is the scoreboard. A few numbers the label can use in a marketing meeting.",
    metrics: [
      "Albright, Stell, Taylor, and the TBA male artist each have a written digital and social plan before street",
      "Campaigns have a strategy, a content kit, and a paid brief before they spend",
      "Content and creative ship on the campaign calendar",
      "A readout the label can walk through after each impact week",
      "Weekly working session is on the calendar and someone owns the next Friday",
      "The Orchard relationship is clear: stay, or a written plan to shift paid",
      "Movement on streams, saves, follows, audience, and live support where marketing has a lever",
    ],
  },
  nextSteps: {
    title: "If this is the seat, here's how we start.",
    body: "We respond within one business day. No spam.",
    steps: [
      "Walk the remaining 2026 slate together: Albright, Stell, Taylor, and the TBA male artist. Dates, assets, what's already booked.",
      "Map what's already in motion with The Orchard, Tanya, and each artist's team.",
      "Confirm the $11,500 all-in monthly retainer, a start date, and who sits in the weekly working session.",
      "Kickoff begins with the first priority release. Nothing launches until we agree on the why.",
    ],
  },
  sections: DEFAULT_SECTIONS.map((section) =>
    section.id === "investment" ? { ...section, title: "Budget" } : section,
  ),
});

export const carlyleGriffin = createProposal({
  slug: "carlyle-griffin",
  clientName: "Carlyle Griffin",
  clientUrl: "https://carlyle-griffin.myshopify.com",
  clientIndustry: "Americana singer-songwriter · Nashville",
  summary:
    "Social strategy, tour and show graphics, social design, content ideation, and engagement and trend support for Carlyle Griffin at $2,000 a month, built around Q1 new music and the lead single “Surprise Myself.”",
  preparedFor: "Carlyle Griffin and Woods Management Co.",
  preparedDate: "2026-12-19",
  validUntil: "2027-01-18",
  status: "draft",
  heroEyebrow: "Artist partnership proposal",
  heroTitle:
    "A social and design partner for Carlyle Griffin, built around new music in Q1 and “Surprise Myself.”",
  heroAccent: "Think smart.",
  intro:
    "“CHAOS / CONTROL” is out, Carlyle is on the road with Hunter Flynn, and new music lands in Q1, led by “Surprise Myself.” Thinkswell would sit as Carlyle's social and design partner at $2,000 a month: the social plan, the graphics for tour, shows, and the feed, a steady supply of content ideas, and help staying on top of engagement and trends. Carlyle stays the voice. We make it easier to show up well, every week.",
  visual: {
    stats: [
      { value: "$2,000", label: "Monthly retainer" },
      { value: "Q1 2027", label: "New music" },
      { value: "5 services", label: "One team" },
    ],
    releases: {
      label: "What we're building around",
      items: [
        { artist: "“Surprise Myself”", slate: "Lead single · Q1 2027" },
        { artist: "New music", slate: "Q1 rollout after the single" },
        { artist: "On the road", slate: "Hunter Flynn run + headline dates" },
        { artist: "“CHAOS / CONTROL”", slate: "Latest release · keep it working" },
      ],
    },
    modesConnector: "Every month",
    modes: [
      {
        kicker: "Plan & ideas",
        title: "Social strategy",
        body: "A monthly plan, a calendar that follows the music and the shows, 10-15 content ideas a month Carlyle can film on a phone, and a weekly read on trends worth jumping on.",
      },
      {
        kicker: "Make & show up",
        title: "Design & engagement",
        body: "Tour, show, release, and social graphics in one look. Plus help in the comments and with fans on the weeks that matter most.",
      },
    ],
  },
  opportunity: {
    title: "New music in Q1 is the moment to tighten how Carlyle shows up online.",
    body: "Carlyle is a Nashville-based Americana singer-songwriter from Walterboro, South Carolina, with a sound pulled from church, theater, Motown, 70s folk rock, and Broadway. That is a lot of story to tell, and social is where most new fans will hear it first. “Surprise Myself” leads new music in Q1, which gives the feed a reason to build: a tease, a release week, and the weeks after where most singles go quiet. Support dates like the Hunter Flynn run put Carlyle in front of rooms full of people who don't know her yet, and every one of those nights should send someone to Instagram, Spotify, or the merch table. That is the job here: a plan, a look, a pipeline of ideas, and a second set of eyes on engagement, sized for an artist on the way up.",
    bullets: [
      "A social rollout for “Surprise Myself” and the Q1 music after it, with “CHAOS / CONTROL” still working in the background: tease, pre-save, release week, and the sustain weeks most singles skip.",
      "One visual system across tour, support dates, headline shows, release, merch, and the feed, so every post looks like Carlyle and every new room becomes a follow.",
      "Content ideas, trend picks, and engagement support every week, so the feed keeps moving and fans hear back without Carlyle living in the comments.",
    ],
  },
  why: {
    title: "Nashville music marketing, sized for an artist on the way up.",
    body: "Thinkswell is a full-service marketing agency in Nashville built for entertainment brands. We keep a small roster on purpose, so Carlyle gets senior people making the plan and the graphics instead of a rotating junior bench.",
    points: [
      {
        title: "Music is home turf.",
        body: "Twenty-plus years marketing artists, tours, and live events in this town. We know how a single, a show calendar, and a merch store fit together.",
      },
      {
        title: "Strategy and design in one place.",
        body: "The person planning the rollout sits next to the person making the graphics. The feed and the tour poster come out looking like the same artist.",
      },
      {
        title: "Built to work with Carlyle's team.",
        body: "We work alongside Woods Management, the WME booking team, and anyone already making content. We don't replace them. We give them a plan and assets to work from.",
      },
    ],
  },
  approach: {
    title: "One monthly rhythm, built around the music and the shows.",
    body: "Each month starts with a plan and ends with a short readout. In between: graphics, ideas, trend picks, and engagement support. Release weeks and show weeks get more attention. Quiet weeks still get a plan so the feed doesn't disappear.",
    steps: [
      {
        number: "01",
        title: "Get the lay of the land.",
        body: "Kickoff with Carlyle and Woods Management. Accounts, past posts that worked, how “CHAOS / CONTROL” landed, upcoming shows, the “Surprise Myself” date, assets, and the merch store. We leave with a calendar and one look for everything we make.",
      },
      {
        number: "02",
        title: "Build the kit.",
        body: "Social strategy and content pillars. A visual system for the release, tour, shows, and merch. Templates so a new city or a sold-out show turns around the same day. A rollout plan for “Surprise Myself.”",
      },
      {
        number: "03",
        title: "Run it every month.",
        body: "Monthly plan and calendar. Graphics on deadline. 10-15 content ideas a month and a weekly list of trends worth trying. Engagement support on release and show weeks. A short readout and what we'd change next month.",
      },
    ],
  },
  scope: {
    title: "What the $2,000 a month covers, named in full.",
    body: "Five pieces of work, one team, one monthly retainer. Volumes below are the monthly baseline. Release weeks and heavy tour stretches can flex inside it, and we'll tell you before anything would go past it.",
    items: [
      {
        title: "Social media strategy",
        icon: "share",
        included: true,
        notes:
          "The plan the rest of the work runs on. What Carlyle posts, where, how often, and why, built around the Q1 music and the show calendar.",
        includes: [
          "Platform plan for Instagram, TikTok, Facebook, and YouTube: what each one is for and how often it posts",
          "Content pillars so the feed has a shape between releases: the songs and the stories behind them, live, the road, South Carolina roots and influences, merch",
          "Monthly content calendar that follows the music, shows, and merch drops",
          "Social rollout plan for “Surprise Myself”: tease, pre-save, release week, and weeks 2-6",
          "Rollout plan for the rest of the Q1 music so each piece has its own moment",
          "Profile clean-up: bios, links, highlights, pinned posts, link-in-bio destinations, and a TikTok link added to the website",
          "Plan for keeping “CHAOS / CONTROL” in the feed so the catalog keeps earning between drops",
          "Posting times and frequency based on where Carlyle's audience actually is",
          "Monthly strategy check-in with Carlyle and the team",
        ],
      },
      {
        title: "Tour & concert graphics",
        icon: "ticket",
        included: true,
        notes:
          "One look for the road, whether Carlyle is headlining or opening. Built as templates so a new date, a venue change, or a sold-out show goes out fast and still looks right.",
        includes: [
          "Tour or run admat with all dates, plus updated versions as dates are added on Seated",
          "Support-date graphics with the headliner and venue tagged, like the Hunter Flynn run, so their audiences can find Carlyle",
          "Per-show graphics: announce, on sale now, this week, tonight, and thank you",
          "Low tickets and sold-out versions for each show",
          "Sized for feed, Stories, Reels covers, Facebook events, and ticketing pages",
          "Venue and promoter-ready files when they ask for artwork",
          "Show recap templates for photo and video from the night",
          "Merch table and QR signage when needed for shows",
          "Print-ready poster files on request. Printing costs sit outside the retainer",
        ],
      },
      {
        title: "Social & release graphics",
        icon: "palette",
        included: true,
        notes:
          "The day-to-day design that keeps the feed looking like one artist. A monthly baseline of up to 20 finished graphics, plus the templates above.",
        includes: [
          "“Surprise Myself” launch kit: announce, pre-save, out now, and streaming link graphics",
          "Cover art crops and adaptations for square, 4:5, 9:16, and Canvas",
          "Lyric cards and quote graphics from the new music",
          "Carousel posts for announcements, stories behind the songs, and recaps",
          "Story frames, highlight covers, and YouTube thumbnails",
          "Merch graphics for the tee, long sleeve, hat, sweatshirts, koozie, and new items, plus Laylo drop announcements",
          "Text and caption overlays for Reels and TikToks Carlyle shoots",
          "Editable templates so the team can turn around simple posts without us",
        ],
      },
      {
        title: "Content ideation",
        icon: "sparkles",
        included: true,
        notes:
          "10-15 ideas a month that fit Carlyle, written so they can be filmed on a phone in a few minutes. We bring the ideas. Carlyle brings the face and the music.",
        includes: [
          "10-15 content ideas a month, tied to the calendar",
          "Hooks and first-three-seconds openers for short-form video",
          "Simple shot lists Carlyle can film on a phone, on the road, or at a show",
          "Release-week content plan for “Surprise Myself” and each Q1 drop",
          "Show-day content ideas: soundcheck, crowd, meet and greet, merch table, and the drive between cities",
          "Story-behind-the-song ideas that lean on Carlyle's songwriting, which is what Americana fans come for",
          "Ideas for using a song snippet before release to test which part lands",
          "Captions and copy drafts in Carlyle's voice, ready to edit",
          "Fan participation ideas: duets, stitches, sound challenges, covers",
        ],
      },
      {
        title: "Engagement & trend monitoring",
        icon: "radar",
        included: true,
        notes:
          "Help staying on top of fans and the feed. Engagement support on the weeks that matter, plus a weekly read on trends worth jumping on. Carlyle stays the voice. We help keep up.",
        includes: [
          "Weekly trend report: sounds, formats, and memes that fit an Americana songwriter, plus what to skip",
          "Same-week ideas when a trend fits, with a hook and a shot list",
          "Comment replies and fan engagement in release weeks and show weeks",
          "Two engagement passes a week the rest of the month: comments, mentions, tags",
          "Outbound engagement with fans, peers, venues, and accounts that matter",
          "Watch for fan-made content and UGC worth sharing or reposting",
          "Flag anything that needs Carlyle personally, like DMs from press, venues, or brands",
          "Reply and voice guide so anyone on the team answers the same way",
        ],
      },
      {
        title: "Monthly rhythm & reporting",
        icon: "chart",
        included: true,
        notes:
          "How the work runs. One Thinkswell owner, a monthly plan, and a readout that says what worked and what we'll change.",
        includes: [
          "One Thinkswell owner on the account",
          "Monthly planning call with Carlyle and the team",
          "Shared calendar and an asset folder everyone can find",
          "Text or email for quick calls during release and show weeks",
          "Monthly readout: follower growth, reach, engagement, top posts, and what drove saves and streams where we can see it",
          "Recap after “Surprise Myself” release week with what to change before the next drop",
          "Next month's plan before the current month ends",
        ],
      },
      {
        title: "Ad management",
        icon: "megaphone",
        included: false,
        notes:
          "Available on top of the retainer. Ad management is 15% of ad spend. Carlyle sets the monthly ad budget, and both the spend and the 15% fee are billed on top of the $2,000 retainer.",
        includes: [
          "Ad account and pixel setup on Meta and TikTok",
          "Pre-save and streaming campaigns for “Surprise Myself” and the Q1 music",
          "Show and ticket campaigns targeted by city around each date",
          "Boosting the posts that are already working",
          "Creative testing and budget pacing against the plan",
          "Monthly spend and results report",
          "Fee: 15% of ad spend. Ad spend is billed at cost",
        ],
      },
      {
        title: "Daily community management & video production",
        icon: "users",
        included: false,
        notes:
          "Not in this retainer. Engagement support is in. Daily DM and inbox management, posting on Carlyle's behalf every day, photo shoots, and video editing beyond simple text overlays can be quoted if needed.",
        includes: [
          "Daily posting, inbox, and DM management",
          "Photo shoots and show photography",
          "Music video, visualizer, and long-form video editing",
          "Short-form video editing for Reels and TikTok at volume",
          "Website or store redesign",
        ],
      },
    ],
  },
  timeline: {
    title: "From kickoff to “Surprise Myself” and the rest of Q1.",
    body: "Exact dates move with the release and the show calendar. This assumes a January start and a Q1 date for “Surprise Myself” that we lock at kickoff.",
    phases: [
      {
        name: "Kickoff · Get the lay of the land",
        window: "Weeks 1-2",
        detail:
          "Meet Carlyle and Woods Management. Account access, what's worked before, how “CHAOS / CONTROL” performed, upcoming shows, release date and assets for “Surprise Myself,” and the merch store. Leave with a calendar and owners.",
      },
      {
        name: "Build the kit",
        window: "Weeks 2-4",
        detail:
          "Social strategy and pillars. Visual system and templates for release, tour, shows, and merch. Profile clean-up. Written rollout plan for “Surprise Myself.” First content ideas and trend report.",
      },
      {
        name: "“Surprise Myself” rollout",
        window: "Q1 2027",
        detail:
          "Tease, pre-save, release week, and weeks 2-6 of sustain. Launch kit and lyric cards live. Release-week engagement support. Recap after release week and adjustments before the next drop.",
      },
      {
        name: "Q1 new music and the road",
        window: "Balance of Q1 and ongoing",
        detail:
          "Rollout for the rest of the Q1 music. Tour and show graphics as dates go up. Monthly plan, ideas, trend picks, engagement passes, and a readout every month.",
      },
    ],
  },
  investment: {
    title: "One monthly retainer for strategy, design, ideas, and engagement.",
    body: "$2,000 a month covers social strategy, tour and concert graphics, social and release graphics, content ideation, and engagement and trend support, plus the monthly plan and readout. Ad management is available at 15% of ad spend. Ad spend and that fee are billed on top of the retainer. Printing, photography, and video production sit outside it too.",
    highlight: {
      label: "Proposed retainer",
      amount: "$2,000",
      cadence: "per month",
      detail:
        "Social strategy, tour and concert graphics, social and release graphics (up to 20 a month plus templates), content ideation, and engagement and trend monitoring. Proposed through Q1 2027 and the “Surprise Myself” rollout, then month to month.",
      secondary: { amount: "$6,000", label: "Q1 retainer total" },
      extras: [
        { amount: "+15%", label: "of ad spend for ad management, if added" },
        { amount: "At cost", label: "ad spend itself, paid to the platforms" },
      ],
    },
    models: [
      {
        name: "Monthly retainer",
        amount: "$2,000",
        bestFor: "Social, design, ideas, and engagement around Q1 music and the show calendar",
        howWeScope:
          "Social strategy, tour and concert graphics, social and release graphics, content ideation, engagement and trend monitoring, and a monthly readout. Three-month starting term through the Q1 rollout, then month to month.",
      },
      {
        name: "Ad management",
        amount: "15% of ad spend",
        bestFor: "Meta and TikTok campaigns for releases, shows, and merch",
        howWeScope:
          "On top of the retainer. Carlyle sets the monthly ad budget. We run it and bill 15% of spend as the management fee. For example, $1,000 in ad spend adds a $150 fee.",
      },
      {
        name: "Ad spend",
        amount: "At cost",
        bestFor: "The media budget itself on Meta and TikTok",
        howWeScope:
          "On top of the retainer and the management fee. Paid to the platforms at cost. No markup.",
      },
      {
        name: "Other add-ons",
        amount: "Quoted as needed",
        bestFor: "Daily community management, video editing, photo shoots, printing",
        howWeScope:
          "Scoped per project when Carlyle needs it. Printing and outside crews are billed at cost. Nothing gets added without a yes first.",
      },
    ],
    note: "Proposed retainer: $2,000 per month, billed monthly in advance, with a three-month starting term covering the Q1 2027 rollout of “Surprise Myself” ($6,000), then month to month with 30 days' notice. Includes up to 20 finished social graphics a month plus tour, show, and release templates, and 10-15 content ideas a month. Ad management, if added, is 15% of ad spend. Ad spend and the management fee are billed on top of the retainer. Printing, photography, video production, and daily DM and inbox management are not included.",
  },
  success: {
    title: "We measure whether the feed got better and the music got heard.",
    body: "A few numbers Carlyle can look at every month. The rest is noise.",
    metrics: [
      "“Surprise Myself” has a full rollout plan and launch kit before the tease starts",
      "Every show has graphics out on time: announce, on sale, this week, tonight, thank you",
      "The feed posts on plan, including the quiet weeks between releases",
      "Follower growth, reach, and engagement rate moving month over month",
      "Pre-saves, saves, and streams on “Surprise Myself” where we can see them",
      "Fans hearing back in release and show weeks",
      "Merch and Laylo drop posts driving store visits and signups",
      "Support dates turning into new followers in each city",
    ],
  },
  nextSteps: {
    title: "If this feels right, here's how we start.",
    body: "We respond within one business day. No spam.",
    steps: [
      "Share the “Surprise Myself” release date, the Q1 music plan, and the show calendar from WME.",
      "Confirm the $2,000 monthly retainer, a start date, and who at Woods Management we work with day to day.",
      "Get us access to the social accounts and any existing artwork, photos, and fonts.",
      "Kickoff in January. The “Surprise Myself” rollout plan comes first.",
    ],
  },
  sections: DEFAULT_SECTIONS.map((section) =>
    section.id === "investment" ? { ...section, title: "Budget" } : section,
  ),
});

export const proposals: Proposal[] = [
  carlyleGriffin,
  blackRiverEntertainment,
  thinkswellPartnership,
];

export function getProposal(slug: string) {
  return proposals.find((proposal) => proposal.slug === slug);
}

export function listProposals() {
  return proposals;
}

export function sectionProgress(proposal: Proposal) {
  const ready = proposal.sections.filter((section) => section.status === "ready").length;
  return { ready, total: proposal.sections.length };
}
