import { EventItem } from "@/lib/types";

// Update this file for event cards, dynamic event pages, hero stats, and visual highlight assets.
export const events: EventItem[] = [
  {
    slug: "trading-simulation",
    name: "Trading Simulation",
    shortDescription: "Read the market, manage pressure, and make sharp calls in a live trading room.",
    overview:
      "Trading Simulation places participants inside a high-pressure market floor where every move must balance momentum, risk, timing, and conviction.",
    teamSize: "2-3 members",
    type: "Offline",
    icon: "TS",
    rules: [
      "All teams must trade only within the simulation window announced by the panel.",
      "Live market instructions released by the judges are binding for every participant.",
      "The final outcome must be backed by a clear trading logic during the closing review.",
    ],
    rounds: [
      { title: "Round 1", detail: "Opening bell decisions and first allocation strategy." },
      { title: "Round 2", detail: "Volatility phase with fast rebalancing and event shocks." },
      { title: "Round 3", detail: "Closing brief on performance, logic, and risk posture." },
    ],
    judgingCriteria: [
      { label: "Strategy", score: "30%" },
      { label: "Market Insight", score: "25%" },
      { label: "Risk Control", score: "25%" },
      { label: "Presentation", score: "20%" },
    ],
  },
  {
    slug: "budget-challenge",
    name: "Budget Making Challenge",
    shortDescription: "Build a disciplined budget that balances priorities, policy, and impact.",
    overview:
      "The Budget Making Challenge asks teams to think like policymakers and planners, making tough choices across welfare, growth, and fiscal discipline.",
    teamSize: "2-4 members",
    type: "Offline",
    icon: "BM",
    rules: [
      "All allocations must be justified in the final presentation.",
      "Mandatory sectors must receive the minimum required allocation.",
      "Budgets must stay within the fiscal cap shared in the case brief.",
    ],
    rounds: [
      { title: "Round 1", detail: "Draft the first allocation plan from the case brief." },
      { title: "Round 2", detail: "Rework the budget after a sudden policy disruption." },
      { title: "Round 3", detail: "Defend the final budget before the jury." },
    ],
    judgingCriteria: [
      { label: "Policy Balance", score: "30%" },
      { label: "Feasibility", score: "25%" },
      { label: "Financial Logic", score: "25%" },
      { label: "Clarity", score: "20%" },
    ],
  },
  {
    slug: "global-crisis",
    name: "Global Crisis Simulation",
    shortDescription: "Respond to a fast-changing crisis with composure, analysis, and strategy.",
    overview:
      "Global Crisis Simulation turns the room into a pressure chamber where teams must react to economic, geopolitical, and market shocks as they unfold.",
    teamSize: "3-4 members",
    type: "Offline",
    icon: "GC",
    rules: [
      "Responses must be submitted before the deadline announced for each phase.",
      "Only information released during the simulation may be used.",
      "Every team must nominate one spokesperson for the final response round.",
    ],
    rounds: [
      { title: "Round 1", detail: "Crisis memo and first-response strategy." },
      { title: "Round 2", detail: "Negotiation and recalibration under changing conditions." },
      { title: "Round 3", detail: "Final recovery plan and policy briefing." },
    ],
    judgingCriteria: [
      { label: "Strategic Depth", score: "30%" },
      { label: "Adaptability", score: "25%" },
      { label: "Economic Reasoning", score: "25%" },
      { label: "Communication", score: "20%" },
    ],
  },
  {
    slug: "forensic-turnaround",
    name: "Forensic Turnaround Challenge",
    shortDescription: "Diagnose a company in trouble and build a persuasive recovery blueprint.",
    overview:
      "This challenge brings together financial diagnosis, problem finding, and structured decision-making to revive a distressed business case.",
    teamSize: "2-3 members",
    type: "Offline",
    icon: "FT",
    rules: [
      "Use only the information supplied in the company dossier.",
      "All assumptions must be clearly stated during the recommendation phase.",
      "Teams must cover both financial and operational recovery levers.",
    ],
    rounds: [
      { title: "Round 1", detail: "Forensic reading of statements, ratios, and red flags." },
      { title: "Round 2", detail: "Turnaround framework and action priorities." },
      { title: "Round 3", detail: "Boardroom-style presentation of the recovery case." },
    ],
    judgingCriteria: [
      { label: "Analytical Rigor", score: "30%" },
      { label: "Diagnosis", score: "25%" },
      { label: "Execution Clarity", score: "25%" },
      { label: "Creativity", score: "20%" },
    ],
  },
  {
    slug: "auction",
    name: "Auction",
    shortDescription: "Value, bid, and outmaneuver your competition under time pressure.",
    overview:
      "Auction is a test of valuation instinct and decision confidence, where every bid reshapes the room and every overstep carries a cost.",
    teamSize: "2-4 members",
    type: "Offline",
    icon: "AU",
    rules: [
      "All confirmed bids are final.",
      "Teams must remain within the virtual capital assigned to them.",
      "Cross-team coordination or collusion is not allowed.",
    ],
    rounds: [
      { title: "Round 1", detail: "Open valuation round with base information." },
      { title: "Round 2", detail: "Blind decisions with hidden market variables." },
      { title: "Round 3", detail: "Portfolio defense before the judges." },
    ],
    judgingCriteria: [
      { label: "Valuation Sense", score: "30%" },
      { label: "Timing", score: "25%" },
      { label: "Portfolio Logic", score: "25%" },
      { label: "Negotiation", score: "20%" },
    ],
  },
  {
    slug: "ipo-pitch",
    name: "IPO Pitch Battle",
    shortDescription: "Shape an investor story with numbers, narrative, and market confidence.",
    overview:
      "Teams prepare and pitch a public listing narrative that combines business storytelling, financial discipline, and investor communication.",
    teamSize: "2-3 members",
    type: "Offline",
    icon: "IP",
    rules: [
      "Each team must present within the time allocated by the organizers.",
      "Financial assumptions must remain internally consistent throughout the pitch.",
      "A one-page investor summary must support the final presentation.",
    ],
    rounds: [
      { title: "Round 1", detail: "Company review and market positioning." },
      { title: "Round 2", detail: "Pitch deck and valuation narrative build." },
      { title: "Round 3", detail: "Investor-style Q and A with the jury." },
    ],
    judgingCriteria: [
      { label: "Financial Soundness", score: "30%" },
      { label: "Market Story", score: "25%" },
      { label: "Presentation", score: "25%" },
      { label: "Investor Appeal", score: "20%" },
    ],
  },
  {
    slug: "valuation-hackathon",
    name: "Corporate Valuation Challenge / Data Analytics Hackathon (Finance Edition)",
    shortDescription: "Connect data, valuation, and insight in a structured decision challenge.",
    overview:
      "This event blends financial reasoning and analytics, asking teams to interpret raw information, extract patterns, and build a credible recommendation.",
    teamSize: "2-4 members",
    type: "Offline",
    icon: "VH",
    rules: [
      "Teams must use the dataset and case prompt supplied by the organizers.",
      "The final recommendation must connect the data findings to business value.",
      "Methods, assumptions, and model logic must be explained clearly.",
    ],
    rounds: [
      { title: "Round 1", detail: "Problem framing and dataset reading." },
      { title: "Round 2", detail: "Model building and valuation interpretation." },
      { title: "Round 3", detail: "Final presentation of findings and recommendation." },
    ],
    judgingCriteria: [
      { label: "Data Insight", score: "30%" },
      { label: "Valuation Logic", score: "30%" },
      { label: "Innovation", score: "20%" },
      { label: "Clarity", score: "20%" },
    ],
  },
  {
    slug: "business-idea",
    name: "Pitch Your Business in 60 Seconds",
    shortDescription: "Say more with less in a one-minute entrepreneurial pitch.",
    overview:
      "This online entrepreneurship sprint rewards clarity, conviction, and originality by asking participants to pitch a business idea in exactly sixty seconds.",
    teamSize: "1-2 members",
    type: "Online",
    icon: "PB",
    rules: [
      "The pitch may not exceed 60 seconds.",
      "Ideas must be original and suitable for student-level presentation.",
      "The final clip or live pitch must follow the format announced by the organizers.",
    ],
    rounds: [
      { title: "Round 1", detail: "Initial pitch submission." },
      { title: "Round 2", detail: "Shortlisting based on clarity and originality." },
      { title: "Round 3", detail: "Final online showcase and jury review." },
    ],
    judgingCriteria: [
      { label: "Originality", score: "30%" },
      { label: "Business Potential", score: "30%" },
      { label: "Delivery", score: "20%" },
      { label: "Clarity", score: "20%" },
    ],
  },
  {
    slug: "meme-contest",
    name: "Finance Meme Contest",
    shortDescription: "Turn sharp observation into witty finance and business commentary.",
    overview:
      "The Finance Meme Contest blends humor with relevance, rewarding participants who can make markets, economics, and business culture instantly relatable.",
    teamSize: "1-2 members",
    type: "Online",
    icon: "MC",
    rules: [
      "Entries must be original and suitable for public display.",
      "The content must remain relevant to business, commerce, or economics.",
      "Submission dimensions and format must follow the organizer brief.",
    ],
    rounds: [
      { title: "Round 1", detail: "Open submission round." },
      { title: "Round 2", detail: "Shortlist based on wit and relevance." },
      { title: "Round 3", detail: "Final jury choice from the shortlisted entries." },
    ],
    judgingCriteria: [
      { label: "Relevance", score: "30%" },
      { label: "Creativity", score: "25%" },
      { label: "Humor", score: "25%" },
      { label: "Visual Appeal", score: "20%" },
    ],
  },
  {
    slug: "ad-campaign",
    name: "Ad Campaign",
    shortDescription: "Build a sharp communication idea with audience insight and brand clarity.",
    overview:
      "Ad Campaign tests how well participants can decode a brief, identify the audience, and shape a campaign that feels coherent, convincing, and memorable.",
    teamSize: "2-4 members",
    type: "Online",
    icon: "AC",
    rules: [
      "The campaign must respond directly to the brief supplied by the organizers.",
      "All creative concepts must be original student work.",
      "Both strategy and execution must be visible in the final submission.",
    ],
    rounds: [
      { title: "Round 1", detail: "Brief reading and concept outline." },
      { title: "Round 2", detail: "Campaign build and execution logic." },
      { title: "Round 3", detail: "Final online presentation to the jury." },
    ],
    judgingCriteria: [
      { label: "Brand Fit", score: "30%" },
      { label: "Creativity", score: "30%" },
      { label: "Audience Insight", score: "20%" },
      { label: "Presentation", score: "20%" },
    ],
  },
  {
    slug: "logo-branding",
    name: "Logo and Branding",
    shortDescription: "Craft an identity system that carries meaning, recall, and personality.",
    overview:
      "Logo and Branding brings design and strategy together, asking participants to shape a visual identity that feels coherent, distinct, and market-ready.",
    teamSize: "1-3 members",
    type: "Online",
    icon: "LB",
    rules: [
      "The final submission must include a logo and a short concept note.",
      "Plagiarism leads to disqualification.",
      "Identity applications should be shown in a clear presentation format.",
    ],
    rounds: [
      { title: "Round 1", detail: "Concept note and early identity draft." },
      { title: "Round 2", detail: "Identity refinement with applications." },
      { title: "Round 3", detail: "Final presentation and jury review." },
    ],
    judgingCriteria: [
      { label: "Visual Identity", score: "30%" },
      { label: "Brand Story", score: "25%" },
      { label: "Originality", score: "25%" },
      { label: "Execution", score: "20%" },
    ],
  },
];

export const stats = [
  { label: "Expected Participation", value: 300, suffix: "+" },
  { label: "Offline Strategic Events", value: 7, suffix: "" },
  { label: "Online Creative Challenges", value: 4, suffix: "" },
];

export const heroHighlights = [
  "Flagship inter-college finance and commerce fest of the Department of Commerce",
  "A platform where ideas meet strategy, competition, and real learning",
  "Finance simulations, strategic challenges, entrepreneurial pitches, and creative business competitions",
  "Powered by FINSTER BANK",
];

export const highlightImages = [
  "/images/highlight-1.svg",
  "/images/highlight-2.svg",
  "/images/highlight-3.svg",
  "/images/highlight-4.svg",
];
