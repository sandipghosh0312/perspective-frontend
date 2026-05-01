/**
 * Static data constants for the Perspective application
 * All non-dynamic arrays should be defined here
 */

// ============================================================================
// EXAMPLES PAGE
// ============================================================================

export const EXAMPLE_PROMPTS: [string, string][] = [
  [
    "Should I study abroad or stay in India?",
    "Compare cost, opportunity, network effects, career upside, family factors, and long-term return.",
  ],
  [
    "Is remote work better than office work?",
    "Evaluate productivity, collaboration, flexibility, culture, and management trade-offs.",
  ],
  [
    "Should I start a business now or later?",
    "Understand timing, risk tolerance, capital readiness, market conditions, and opportunity cost.",
  ],
  [
    "Is AI a threat or an opportunity?",
    "Explore employment impact, productivity gains, ethics, regulation, and economic shifts.",
  ],
  [
    "Should I buy or rent a home?",
    "Compare financial logic, lifestyle flexibility, maintenance, leverage, and market timing.",
  ],
  [
    "Is social media helping or harming society?",
    "Analyse connection benefits, mental health costs, incentives, misinformation, and behaviour change.",
  ],
];

export const USE_CASES: string[] = [
  "Career and education decisions",
  "Startup and business strategy",
  "Politics and public issues",
  "Relationships and life choices",
  "Technology trends",
  "Complex trade-off analysis",
];

// ============================================================================
// FEATURES PAGE
// ============================================================================

export const FEATURES_LIST: [string, string][] = [
  [
    "Balanced Perspectives",
    "See multiple sides of complex issues rather than one-dimensional answers.",
  ],
  [
    "Structured Reasoning",
    "Receive summaries, pros, concerns, and deeper analysis in a clean format.",
  ],
  [
    "Bias Reduction",
    "Designed to interrupt confirmation loops and narrow thinking patterns.",
  ],
  [
    "Decision Support",
    "Use Perspective for careers, business moves, purchases, and life choices.",
  ],
  [
    "Fast, Intelligent Responses",
    "Powered by Gemini behind the hood for thoughtful synthesis at speed.",
  ],
  [
    "Premium Experience",
    "Minimal, elegant design built for focus and long-form thinking.",
  ],
];

export const USE_CASES_GRID: string[] = [
  "Career decisions",
  "University choices",
  "Startup strategy",
  "Political topics",
  "Relationship dilemmas",
  "Major purchases",
];

export const CORE_ENGINE_POINTS: string[] = [
  "• Compare upside vs downside",
  "• Recognise hidden assumptions",
  "• Explore long-term consequences",
  "• Improve judgement quality",
];

// ============================================================================
// PRICING PAGE
// ============================================================================

export const PRICING_PLANS = {
  starter: {
    title: "Starter",
    price: "Free",
    description: "Perfect for exploring Perspective and occasional use.",
    features: [
      "• Daily limited queries",
      "• Standard response speed",
      "• Balanced summaries",
      "• Basic deep dives",
    ],
  },
  pro: {
    title: "Pro",
    price: "$12",
    period: "/month",
    description: "For students, professionals, and power users who think deeply.",
    popular: true,
    features: [
      "• Higher daily limits",
      "• Faster responses",
      "• Advanced deep analysis",
      "• Priority model access",
      "• Save conversation history",
      "• Early feature access",
    ],
  },
  team: {
    title: "Team",
    price: "Custom",
    description: "For organisations that need collaborative decision intelligence.",
    features: [
      "• Shared workspaces",
      "• Admin controls",
      "• Team billing",
      "• Usage analytics",
      "• Priority support",
    ],
  },
};

export const PRICING_FAQ: { question: string; answer: string }[] = [
  { question: "Can I cancel anytime?", answer: "Yes. No lock-ins." },
  { question: "Is there a free plan?", answer: "Yes. Start free anytime." },
  {
    question: "Do you offer student pricing?",
    answer: "Planned for future releases.",
  },
];

// ============================================================================
// FAQ PAGE
// ============================================================================

export const FAQ_DATA: [string, string][] = [
  [
    "What is Perspective?",
    "Perspective is an AI-powered platform designed to reduce bias, challenge echo chambers, and help users evaluate questions through multiple viewpoints.",
  ],
  [
    "How is it different from normal AI chatbots?",
    "Most tools optimise for direct answers. Perspective is designed for structured thinking, balanced reasoning, trade-off analysis, and nuanced decision support.",
  ],
  [
    "What powers Perspective?",
    "Perspective uses Gemini behind the hood for language understanding, synthesis, and intelligent reasoning workflows.",
  ],
  [
    "Who is Perspective for?",
    "Students, founders, professionals, researchers, teams, and curious individuals who want clearer thinking and better judgement.",
  ],
  [
    "Can Perspective help with life decisions?",
    "Yes. While no tool should replace human judgement, Perspective can help you compare options, recognise trade-offs, and think more clearly.",
  ],
  [
    "Is there a free plan?",
    "Yes. Users can begin with a free tier and upgrade later for higher limits and deeper analysis features.",
  ],
  [
    "Do you store my conversations?",
    "Privacy settings and data controls depend on product version and future releases. Transparent controls are a core priority.",
  ],
  [
    "Are you hiring?",
    "We are not hiring at the moment, but future opportunities may open as Perspective grows.",
  ],
  [
    "Can I use Perspective for my company or team?",
    "Yes. Team plans and collaborative workflows are part of the long-term roadmap.",
  ],
  [
    "Why does Perspective matter?",
    "Because modern life rewards fast opinions, while good outcomes often come from slow, balanced thinking.",
  ],
];

// ============================================================================
// HOW IT WORKS PAGE
// ============================================================================

export const STEPS: [string, string][] = [
  [
    "1. Ask Anything",
    "Type a decision, dilemma, idea, trend, or controversial topic.",
  ],
  [
    "2. AI Analysis",
    "Perspective uses Gemini behind the hood to analyse context, trade-offs, and multiple viewpoints.",
  ],
  [
    "3. Balanced Breakdown",
    "Receive summaries, advantages, concerns, and deeper reasoning in a structured format.",
  ],
  [
    "4. Think Better",
    "Use the output to make smarter decisions with greater clarity and less bias.",
  ],
];

export const DIFFERENTIATORS: string[] = [
  "• Not just answers — structured thinking.",
  "• Not just speed — thoughtful balance.",
  "• Not just opinions — multiple perspectives.",
  "• Not just information — judgement support.",
  "• Built for students, professionals, founders, and curious minds.",
];

// ============================================================================
// CAREERS PAGE
// ============================================================================

export const COMPANY_VALUES: [string, string][] = [
  [
    "Intellectual honesty",
    "We value truth-seeking over ego and curiosity over certainty.",
  ],
  [
    "Craftsmanship",
    "We care deeply about product quality, design, and user experience.",
  ],
  [
    "Ownership",
    "Small teams move fast when people take responsibility.",
  ],
  [
    "Calm ambition",
    "We aim high without unnecessary noise or chaos.",
  ],
];

// ============================================================================
// ABOUT PAGE
// ============================================================================

export const ABOUT_FEATURES: string[] = [
  "Balanced viewpoints",
  "Bias-aware responses",
  "Clear structured analysis",
];

export const ECHO_CHAMBER_EFFECTS: string[] = [
  "Increased polarisation and hostility.",
  "Overconfidence in incomplete information.",
  "Difficulty recognising nuance.",
  "Reduced creativity.",
  "Manipulation through repeated narratives.",
  "Stress and outrage fatigue.",
];

// ============================================================================
// FOOTER PAGE
// ============================================================================

export const FOOTER_PRODUCT_LINKS: [string, string][] = [
  ["How it works", "/how-it-works"],
  ["Examples", "/examples"],
  ["Pricing", "/pricing"],
  ["FAQ", "/faq"],
];

export const FOOTER_COMPANY_LINKS: [string, string][] = [
  ["About", "/about"],
  ["Careers", "/careers"],
  ["Contact", "/contact"],
  ["Sitemap", "/sitemap"],
];

export const FOOTER_LEGAL_LINKS: [string, string][] = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms of Use", "/terms-of-service"],
  ["Cookie Policy", "/cookie-policy"],
  ["Disclaimer", "/disclaimer"],
];

// ============================================================================
// NAVBAR PAGE
// ============================================================================

export const NAV_LINKS: { name: string; path: string }[] = [
  { name: "About", path: "/about" },
  { name: "Features", path: "/features" },
  { name: "Pricing", path: "/pricing" },
  { name: "How it works", path: "/how-it-works" },
];

// ============================================================================
// CONTACT PAGE
// ============================================================================

export const CONTACT_EMAILS: { title: string; email: string }[] = [
  { title: "General enquiries", email: "hello@perspective.ai" },
  { title: "Partnerships", email: "partners@perspective.ai" },
  { title: "Press & media", email: "press@perspective.ai" },
];