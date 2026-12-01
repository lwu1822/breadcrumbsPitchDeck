/**
 * ─────────────────────────────────────────────────────────────
 *  BREADCRUMBS PITCH — ALL SLIDE CONTENT LIVES HERE
 * ─────────────────────────────────────────────────────────────
 *  Edit text, images and links in this file only. No JSX needed.
 *
 *  • Images: drop files into /public/images and set the `src`
 *    field, e.g. src: "/images/nicole.jpg". Empty src = placeholder.
 *  • Reorder slides by moving objects in the `slides` array.
 *  • `notes` = speaker notes (press N during the talk to toggle).
 *  • Status values for capabilities: "prototype" | "proposed"
 *  • Competitor cells: "yes" | "partial" | "no" | "planned" | "verify"
 *    ("verify" shows a "?" — confirm before presenting, never guess.)
 *  • Colors live in src/styles.css under :root — swap them for the
 *    exact Figma hex values.
 */

export const meta = {
  title: "Breadcrumbs",
  event: "UCLA ENGR 170 · Social Innovation Bootcamp",
  team: "Team 6",
  prototypeUrl: "https://www.figma.com/proto/REPLACE-WITH-YOUR-LINK",
};

export const slides = [
  // 1 ────────────────────────────────────────────────────────
  {
    id: "title",
    layout: "title",
    title: "Breadcrumbs",
    tagline: "Find your way. Discover more.",
    body: "An interactive indoor mapping platform that makes navigating complex venues simple, intuitive, and accessible.",
    notes: "Open with the tagline. Pause. Then the one-line description.",
  },

  // 2 ────────────────────────────────────────────────────────
  {
    id: "team",
    layout: "team",
    kicker: "Meet the Team",
    title: "Four builders, one trail.",
    members: [
      { name: "Nicole", role: "Role TBD", src: "" },
      { name: "Lexi", role: "Role TBD", src: "" },
      { name: "Jas", role: "Role TBD", src: "" },
      { name: "Lily", role: "Role TBD", src: "" },
    ],
    coaches: [
      { name: "Coach name", role: "Coach / mentor", src: "" },
      { name: "Coach name", role: "Coach / mentor", src: "" },
    ],
    notes: "",
  },

  // 3 ────────────────────────────────────────────────────────
  {
    id: "problem",
    layout: "problem",
    kicker: "The Navigation Problem",
    title: "GPS gets you to the building.",
    titleAccent: "What happens once you're inside?",
    points: [
      { icon: "signal", text: "Limited indoor GPS accuracy" },
      { icon: "maze", text: "Complex, unfamiliar venues" },
      { icon: "search", text: "Difficulty discovering amenities" },
      { icon: "badge", text: "Accessibility and accreditation restrictions" },
    ],
    callout: {
      label: "Initial design opportunity",
      text: "LA28 Olympic Village",
    },
    notes: "",
  },

  // 4 ────────────────────────────────────────────────────────
  {
    id: "personas",
    layout: "personas",
    kicker: "Who We Design For",
    title: "Three people. Three very different maps.",
    personas: [
      {
        icon: "athlete",
        tone: "mint",
        who: "Athletes",
        where: "Olympic Village",
        need: "Get around the Village independently: training, dining, rest.",
      },
      {
        icon: "clipboard",
        tone: "lavender",
        who: "Coaches & accredited staff",
        where: "Designated facilities",
        need: "Reach the spaces their credential allows, without guesswork.",
      },
      {
        icon: "visitor",
        tone: "peach",
        who: "Visitors",
        where: "Unfamiliar event venues",
        need: "Find seats, food, restrooms, and exits in a place they've never been.",
      },
    ],
    notes: "Personas are design hypotheses, not validated segments.",
  },

  // 5 ────────────────────────────────────────────────────────
  {
    id: "insights",
    layout: "insights",
    kicker: "What Olympians Told Us",
    title: "Customer discovery changed our direction.",
    insights: [
      "Olympic logistics are already generally well-organized.",
      "Independent navigation and amenity discovery remain opportunities for improvement.",
      "Accreditation determines which spaces individuals can access.",
    ],
    pivot: {
      from: "General Olympic navigation",
      to: "Independent, credential-aware indoor wayfinding",
    },
    interviewees: [
      // Only add quotes that the interviewee has approved, word for word.
      { name: "Tasha Danvers", detail: "Former Olympian", quote: "", src: "" },
      { name: "Prince Mumba", detail: "Former Olympian", quote: "", src: "" },
    ],
    notes: "",
  },

  // 6 ────────────────────────────────────────────────────────
  {
    id: "solution",
    layout: "solution",
    kicker: "Our Solution",
    title: ["Discover.", "Navigate.", "Explore."],
    body: "A visual breadcrumb trail plus directions built on things you can actually see.",
    steps: [
      { icon: "turnRight", text: "Turn right at the yellow pole." },
      { icon: "elevator", text: "Take the elevator to the fifth floor." },
      { icon: "door", text: "Walk past the double doors." },
    ],
    destination: "Athlete Dining Hall",
    hint: "Click a step to follow the trail",
    notes: "Click through the three steps live.",
  },

  // 7 ────────────────────────────────────────────────────────
  {
    id: "magic",
    layout: "magic",
    kicker: "The Underlying Magic",
    title: "Six ideas, one simple trail.",
    capabilities: [
      { icon: "trail", label: "Visual breadcrumb trails", status: "prototype" },
      { icon: "landmark", label: "Landmark-based directions", status: "prototype" },
      { icon: "people", label: "Crowdsourced updates", status: "proposed" },
      { icon: "globe", label: "Multilingual navigation", status: "proposed" },
      { icon: "access", label: "Accessibility-aware routing", status: "proposed" },
      { icon: "badge", label: "Credential-aware destination discovery", status: "proposed" },
    ],
    footnote: "Update each status to match what the Figma prototype actually shows.",
    notes: "",
  },

  // 8 ────────────────────────────────────────────────────────
  {
    id: "landscape",
    layout: "matrix",
    kicker: "Competitive Landscape",
    title: "Built for temporary, credentialed, changing spaces.",
    columns: ["Breadcrumbs", "Eyedog", "Mappedin", "Google Maps"],
    rows: [
      { label: "Indoor navigation", cells: ["planned", "verify", "verify", "verify"] },
      { label: "Landmark-based directions", cells: ["planned", "verify", "verify", "verify"] },
      { label: "Temporary event specialization", cells: ["planned", "verify", "verify", "verify"] },
      { label: "Dynamic community updates", cells: ["planned", "verify", "verify", "verify"] },
      { label: "Accreditation-aware navigation", cells: ["planned", "verify", "verify", "verify"] },
      { label: "Accessibility & multilingual support", cells: ["planned", "verify", "verify", "verify"] },
    ],
    footnote: "Competitor cells are marked “?” until verified from each product's own documentation.",
    notes: "",
  },

  // 9 ────────────────────────────────────────────────────────
  {
    id: "experience",
    layout: "experience",
    kicker: "Experience Breadcrumbs",
    title: "Try the prototype.",
    body: "Tap through the Figma prototype on your phone or laptop.",
    cta: "Open the Figma prototype",
    screens: [
      // Set src to a Figma export, e.g. "/images/screen-discover.png" (393 × 852)
      { label: "Discover", src: "" },
      { label: "Navigate", src: "" },
      { label: "Explore", src: "" },
    ],
    notes: "",
  },

  // 10 ───────────────────────────────────────────────────────
  {
    id: "architecture",
    layout: "architecture",
    kicker: "Data, Technology & AI",
    title: "From floor plans to a personal path.",
    inputs: [
      { icon: "floorplan", label: "Digital floor plans" },
      { icon: "info", label: "Venue information" },
      { icon: "badge", label: "User credentials" },
      { icon: "people", label: "Crowdsourced updates" },
    ],
    engine: "Mapping & routing engine",
    output: "Personalized indoor navigation",
    principles: [
      { icon: "key", label: "Role-based access", status: "design" },
      { icon: "lock", label: "Privacy by design", status: "design" },
      { icon: "shield", label: "Security", status: "design" },
      { icon: "spark", label: "AI-assisted navigation", status: "potential" },
    ],
    notes: "Architecture is a proposed design, not a built system.",
  },

  // 11 ───────────────────────────────────────────────────────
  {
    id: "business",
    layout: "business",
    kicker: "Business Model",
    title: "Two complementary revenue streams.",
    streams: [
      {
        tone: "peach",
        name: "Temporary venues",
        shape: "spike",
        items: ["Event-based licensing", "Implementation fees"],
      },
      {
        tone: "mint",
        name: "Permanent venues",
        shape: "steady",
        items: ["Recurring SaaS subscriptions", "Ongoing mapping & maintenance services"],
      },
    ],
    notes: "",
  },

  // 12 ───────────────────────────────────────────────────────
  {
    id: "gtm",
    layout: "roadmap",
    kicker: "Go-to-Market",
    title: "One venue type at a time.",
    stages: [
      { tag: "Now", title: "Design & validate", text: "Using the LA28 Olympic Village use case." },
      { tag: "Next", title: "Test & pilot", text: "MVP user testing and venue pilot partnerships." },
      { tag: "Later", title: "Expand", text: "Commercial rollout to other complex indoor environments." },
    ],
    notes: "Stage 2 partnerships are a goal, not secured.",
  },

  // 13 ───────────────────────────────────────────────────────
  {
    id: "beyond",
    layout: "beyond",
    kicker: "Beyond LA28",
    venues: [
      { icon: "university", label: "Universities" },
      { icon: "hospital", label: "Hospitals" },
      { icon: "plane", label: "Airports" },
      { icon: "convention", label: "Convention centers" },
      { icon: "stadium", label: "Stadiums" },
    ],
    closing: ["The Olympics are our starting point.", "A more navigable world is our destination."],
    notes: "End on the closing line. Then: thank you.",
  },
];
