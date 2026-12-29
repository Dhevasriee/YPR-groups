export const SEQUENCE_FRAMES = Array.from({ length: 14 }, (_, index) => {
  const frameNumber = String(index + 1).padStart(3, "0");
  return `/sequence/ezgif-frame-${frameNumber}.jpg`;
});

export const SITE_CONFIG = {
  name: "YPR GROUPS",
  legalName: "YPR GROUPS",
  tagline: "Multi-Service Construction, Heritage Craftsmanship & Infrastructure Organization",
  description:
    "YPR GROUPS is a multi-service organization delivering construction & building works, temple construction, stone sculptures & idols, architectural design, real estate, earth movers, finance services, and catering services.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.yprgroups.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  // Clearly marked placeholders until updated via Admin Dashboard or environment config
  contact: {
    address: "[Company Registered Office Address — Update in Admin Dashboard]",
    cityRegion: "[City, State, India — Update in Admin Dashboard]",
    phonePrimary: "[+91 Primary Contact Number — Update in Admin Dashboard]",
    phoneSecondary: "[+91 Secondary Contact Number — Update in Admin Dashboard]",
    email: "[contact@yprgroups.com — Update in Admin Dashboard]",
    officeHours: "Monday – Saturday: 9:30 AM – 6:30 PM",
    mapEmbedUrl: "",
  },
  about: {
    founderName: "[Founder Name — Update in Admin Dashboard]",
    founderRole: "Founder & Managing Director",
    founderBio:
      "[Founder introduction and verified leadership background will be updated by the client via the Admin Dashboard.]",
    vision:
      "To build enduring residential, commercial, and sacred spaces while delivering dependable multi-sector services anchored in structural integrity, craftsmanship, and transparent execution.",
    mission:
      "To unite civil engineering, traditional temple artistry, architectural planning, logistics, and allied corporate services under one accountable organization committed to timely delivery and enduring quality.",
  },
  socials: {
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
  },
} as const;

export interface ServiceDefinition {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortDescription: string;
  heroImage: string;
  heroImageAlt: string;
  overview: string;
  detailedDescription: string[];
  offerings: string[];
  benefits: { title: string; detail: string }[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: "construction-building-works",
    title: "Construction & Building Works",
    shortTitle: "Construction & Building",
    tagline: "End-to-End Civil Engineering & Turnkey Execution",
    shortDescription:
      "Turnkey residential, commercial, and institutional building construction executed with structural discipline and site supervision.",
    heroImage: "/images/services/construction-building.jpg",
    heroImageAlt: "Contemporary reinforced concrete residential and commercial building construction by YPR GROUPS",
    overview:
      "YPR GROUPS undertakes residential, commercial, and institutional building projects from foundation excavation through structural framing, masonry, MEP coordination, and exterior finishing.",
    detailedDescription: [
      "Every building project requires disciplined site management, verified structural engineering, and transparent material procurement. Our civil execution teams coordinate structural consultants, site engineers, and skilled trades to deliver durable structures built for long-term performance.",
      "Whether developing independent residences, multi-storey commercial complexes, or institutional facilities, we follow stage-wise quality inspections, clear milestone reporting, and practical cost control.",
    ],
    offerings: [
      "Turnkey residential villas and apartment buildings",
      "Commercial buildings, office spaces, and retail complexes",
      "RCC structural works, foundations, and waterproofing",
      "Renovation, structural strengthening, and finishing contracts",
      "Boundary walls, site development, and utility infrastructure",
    ],
    benefits: [
      {
        title: "Single-Point Accountability",
        detail: "Unified coordination across earthwork, civil structure, and finishing stages.",
      },
      {
        title: "Material Transparency",
        detail: "Clear specification of steel, cement grades, and finishing materials prior to execution.",
      },
      {
        title: "Stage-Wise Inspection",
        detail: "Structured checks at footing, plinth, slab, and finishing milestones.",
      },
    ],
    seoTitle: "Construction & Building Works | YPR GROUPS",
    seoDescription:
      "Turnkey residential, commercial, and civil building construction services by YPR GROUPS. Reliable structural execution, site supervision, and quality craftsmanship.",
    keywords: [
      "construction and building works",
      "turnkey building contractors",
      "residential and commercial construction",
      "YPR GROUPS construction",
    ],
  },
  {
    slug: "temple-construction",
    title: "Temple Construction",
    shortTitle: "Temple Construction",
    tagline: "Sacred Architecture Rooted in Traditional Agama & Shilpa Principles",
    shortDescription:
      "Authentic stone and traditional temple architecture, gopurams, mandapams, and sanctum restoration crafted by master artisans.",
    heroImage: "/images/services/temple-construction.jpg",
    heroImageAlt: "Traditional carved stone Hindu temple gopuram and mandapam architecture crafted by YPR GROUPS",
    overview:
      "YPR GROUPS specializes in the planning, structural engineering, and traditional stone craftsmanship of new temples, Rajagopurams, Vimanas, and mandapams.",
    detailedDescription: [
      "Temple construction demands respect for sacred geometry, traditional proportions, and enduring natural stone masonry alongside sound structural engineering. Our team works alongside traditional Stapathis and trained stone artisans to bring sacred complexes to life.",
      "From sanctum sanctorum (Garbhagriha) and Ardha Mandapam construction to granite pillar carving and heritage temple renovation, every element is shaped with reverence and precision.",
    ],
    offerings: [
      "New temple complexes in granite, sandstone, and traditional masonry",
      "Garbhagriha, Vimana, and Rajagopuram construction",
      "Pillared Mandapams, Prakaram walls, and Kalyani works",
      "Heritage temple conservation, cleaning, and structural restoration",
      "Traditional ornamental stucco (Sudhai) and stone dressing",
    ],
    benefits: [
      {
        title: "Traditional Craftsmanship",
        detail: "Execution guided by experienced temple builders and skilled stone carvers.",
      },
      {
        title: "Enduring Natural Stone",
        detail: "Carefully selected granite and natural stones tested for structural longevity.",
      },
      {
        title: "Complete Site Execution",
        detail: "Integrated handling of foundation engineering, heavy stone hoisting, and finishing.",
      },
    ],
    seoTitle: "Temple Construction Specialists | YPR GROUPS",
    seoDescription:
      "Traditional Hindu temple construction, Rajagopuram, mandapam, and sacred stone restoration services by YPR GROUPS with experienced Stapathis and artisans.",
    keywords: [
      "temple construction",
      "stone temple builders",
      "rajagopuram construction",
      "mandapam stone construction",
      "YPR GROUPS temple works",
    ],
  },
  {
    slug: "stone-sculptures-idols",
    title: "Stone Sculptures & Idols",
    shortTitle: "Stone Sculptures & Idols",
    tagline: "Hand-Carved Granite & Natural Stone Murtis and Architectural Art",
    shortDescription:
      "Custom hand-carved temple deities, monolithic idols, carved pillars, and architectural stone sculptures in black granite and natural stone.",
    heroImage: "/images/services/stone-sculptures.jpg",
    heroImageAlt: "Intricately hand-carved black granite temple sculpture and stone idol craftsmanship by YPR GROUPS",
    overview:
      "Our sculpting division hand-carves sacred idols (Murtis), Dvarapalakas, temple pillars, and architectural stone artifacts to traditional iconographic proportions.",
    detailedDescription: [
      "Each sculpture begins with selecting flaw-free stone blocks—black granite (Krishna Shila), white marble, or red sandstone—evaluated for acoustic resonance and grain uniformity before chiseling begins.",
      "Whether commissioning sanctum deities for temples, ceremonial stone pillars, lotus pedestals, or bespoke architectural stone reliefs for institutional and private estates, our sculptors unite precision detailing with timeless grace.",
    ],
    offerings: [
      "Hand-carved sanctum idols and traditional temple deities",
      "Carved stone pillars, brackets, and ornamental doorways",
      "Dvarapalakas, Nandi, Garuda, and Vahana sculptures",
      "Custom architectural stone panels, reliefs, and landscape monoliths",
      "Protective packaging and careful transport to installation sites",
    ],
    benefits: [
      {
        title: "Iconographic Accuracy",
        detail: "Sculpted according to traditional proportional canons and client specifications.",
      },
      {
        title: "Inspected Stone Blocks",
        detail: "Sourced from reliable quarries and checked for structural soundness before carving.",
      },
      {
        title: "Bespoke Scale",
        detail: "Capable of intricate miniature pieces as well as monumental monolithic works.",
      },
    ],
    seoTitle: "Stone Sculptures & Temple Idols | YPR GROUPS",
    seoDescription:
      "Custom hand-carved granite idols, temple deities, architectural stone pillars, and bespoke stone sculptures crafted by skilled artisans at YPR GROUPS.",
    keywords: [
      "stone sculptures and idols",
      "hand carved granite temple idols",
      "krishna shila murti makers",
      "architectural stone carving",
    ],
  },
  {
    slug: "architectural-design",
    title: "Architectural Design",
    shortTitle: "Architectural Design",
    tagline: "Functional Space Planning, 3D Visualization & Structural Blueprints",
    shortDescription:
      "Comprehensive architectural planning, Vastu-aligned layouts, 3D elevation concepts, and working construction drawings.",
    heroImage: "/images/services/architectural-design.jpg",
    heroImageAlt: "Architectural drafting studio with blueprints, wooden material samples, and scale building model at YPR GROUPS",
    overview:
      "YPR GROUPS provides practical, buildable architectural design solutions combining spatial efficiency, natural ventilation, daylighting, and refined exterior aesthetics.",
    detailedDescription: [
      "Great construction starts with thoughtful architectural planning. Our design practice bridges aesthetic vision and real-world constructability so designs transition cleanly from concept sketches to site execution without costly mid-build revisions.",
      "We prepare detailed floor plans, 3D architectural elevations, interior spatial layouts, and coordinated working drawings tailored to site topography, climate, and client budget.",
    ],
    offerings: [
      "Architectural concept design and master site planning",
      "2D floor plans, working drawings, and municipal approval drawings",
      "Photorealistic 3D exterior elevations and walkthroughs",
      "Vastu-compliant residential and commercial layout planning",
      "Interior space planning and material finish schedules",
    ],
    benefits: [
      {
        title: "Build-Ready Drawings",
        detail: "Detailed dimensions and structural coordination that reduce site ambiguities.",
      },
      {
        title: "Climate-Responsive Layouts",
        detail: "Emphasis on cross-ventilation, natural light, and thermal comfort.",
      },
      {
        title: "Design-to-Build Synergy",
        detail: "Seamless alignment between our architectural studio and civil construction teams.",
      },
    ],
    seoTitle: "Architectural Design & Planning | YPR GROUPS",
    seoDescription:
      "Professional architectural design, 2D/3D elevations, floor planning, and build-ready working drawings by YPR GROUPS for residential and commercial spaces.",
    keywords: [
      "architectural design services",
      "3d elevation and floor plans",
      "building architecture consultants",
      "YPR GROUPS architecture",
    ],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    shortTitle: "Real Estate",
    tagline: "Transparent Property Development, Land Advisory & Plot Ventures",
    shortDescription:
      "Residential layouts, commercial property development, land acquisition guidance, and transparent real estate transactions.",
    heroImage: "/images/services/real-estate.jpg",
    heroImageAlt: "Developed residential layout and modern architectural estate managed by YPR GROUPS Real Estate",
    overview:
      "YPR GROUPS assists families, investors, and businesses with plotted developments, residential properties, commercial spaces, and clear-title real estate guidance.",
    detailedDescription: [
      "Navigating property decisions requires clarity on legal documentation, site connectivity, infrastructure readiness, and long-term neighborhood growth. Our real estate division focuses on transparent dealings and verified property opportunities.",
      "Backed by our civil engineering and architectural expertise, we evaluate land quality, drainage, road access, and development feasibility before presenting properties or launching plotted layouts.",
    ],
    offerings: [
      "Residential plot developments with planned roads and utilities",
      "Ready-to-occupy and under-construction homes and villas",
      "Commercial land and built-up space sourcing",
      "Site feasibility, layout development, and boundary demarcation",
      "Transparent documentation coordination and client site visits",
    ],
    benefits: [
      {
        title: "Technical Due Diligence",
        detail: "Sites evaluated with real construction and land-development insight.",
      },
      {
        title: "Clear Documentation Focus",
        detail: "Commitment to transparent title verification and straightforward communication.",
      },
      {
        title: "End-to-End Continuity",
        detail: "Ability to transition directly from plot purchase to architectural design and build.",
      },
    ],
    seoTitle: "Real Estate & Property Development | YPR GROUPS",
    seoDescription:
      "Trusted real estate advisory, plotted developments, residential properties, and commercial land services by YPR GROUPS.",
    keywords: [
      "real estate development",
      "residential plots and properties",
      "commercial property advisory",
      "YPR GROUPS real estate",
    ],
  },
  {
    slug: "transportation-earth-movers",
    title: "Transportation & Earth Movers",
    shortTitle: "Transportation & Earth Movers",
    tagline: "Heavy Equipment Fleet, Site Grading & Material Logistics",
    shortDescription:
      "Excavators, JCBs, tippers, site clearance, bulk aggregate haulage, and heavy construction logistics on schedule.",
    heroImage: "/images/services/earth-movers.jpg",
    heroImageAlt: "Heavy earth moving excavator and construction transport fleet operating at site for YPR GROUPS",
    overview:
      "Our Transportation & Earth Movers division supports infrastructure, residential, and commercial projects with dependable earthmoving machinery and material haulage.",
    detailedDescription: [
      "Ground preparation and timely material movement set the pace for any construction site. YPR GROUPS deploys well-maintained excavators, backhoe loaders, tipper trucks, and transport vehicles operated by trained personnel.",
      "From bulk earth excavation, rock breaking, and plot leveling to transporting aggregates, stone blocks, and construction machinery, we keep project sites supplied and moving cleanly.",
    ],
    offerings: [
      "Site clearance, land leveling, and grading works",
      "Foundation trenching and bulk basement excavation",
      "Tipper fleet for sand, gravel, soil, and aggregate transport",
      "Heavy stone and sculpture logistics support",
      "Equipment deployment for short-term and contract projects",
    ],
    benefits: [
      {
        title: "Maintained Fleet & Operators",
        detail: "Reliable machinery paired with experienced operators focused on site safety.",
      },
      {
        title: "Punctual Dispatch",
        detail: "Scheduled haulage and earthwork to prevent costly construction delays.",
      },
      {
        title: "Integrated Site Support",
        detail: "Direct coordination with building and temple construction schedules.",
      },
    ],
    seoTitle: "Transportation & Earth Movers | YPR GROUPS",
    seoDescription:
      "Reliable earthmoving equipment, excavation, land leveling, and construction material transportation services by YPR GROUPS.",
    keywords: [
      "transportation and earth movers",
      "excavation and site grading",
      "construction material transport",
      "earthmoving machinery rental",
    ],
  },
  {
    slug: "finance-services",
    title: "Finance Services",
    shortTitle: "Finance Services",
    tagline: "Structured Project Funding Advisory & Financial Facilitation",
    shortDescription:
      "Practical guidance on construction finance, property loan facilitation, business capital planning, and structured financial coordination.",
    heroImage: "/images/services/finance-services.jpg",
    heroImageAlt: "Clean modern corporate financial advisory desk at YPR GROUPS",
    overview:
      "YPR GROUPS offers structured financial facilitation and project funding advisory to help individual homeowners, builders, and enterprises align capital with project milestones.",
    detailedDescription: [
      "Sound financial planning ensures construction and property investments proceed smoothly without mid-project cash flow bottlenecks. Our finance services team guides clients through documentation readiness, project cost estimation, and institutional loan coordination.",
      "We maintain strict confidentiality, clear terms communication, and structured milestone alignment tailored to genuine residential, commercial, and business requirements.",
    ],
    offerings: [
      "Home construction and property loan documentation guidance",
      "Project cost estimation and phased disbursement planning",
      "Commercial expansion and equipment finance coordination",
      "Financial feasibility support for real estate and civil ventures",
      "Dedicated client assistance for application and verification stages",
    ],
    benefits: [
      {
        title: "Clear Documentation Support",
        detail: "Organized financial paperwork aligned with construction estimates and schedules.",
      },
      {
        title: "Milestone-Aligned Planning",
        detail: "Cash flow mapping matched to actual site progress and material stages.",
      },
      {
        title: "Confidential & Transparent",
        detail: "Straightforward advisory without hidden terms or unrealistic promises.",
      },
    ],
    seoTitle: "Finance Services & Project Advisory | YPR GROUPS",
    seoDescription:
      "Construction finance guidance, property loan facilitation, and structured project funding advisory from YPR GROUPS.",
    keywords: [
      "construction finance services",
      "project funding advisory",
      "property loan assistance",
      "YPR GROUPS finance",
    ],
  },
  {
    slug: "catering-services",
    title: "Catering Services",
    shortTitle: "Catering Services",
    tagline: "Hygienic Traditional & Corporate Event Catering",
    shortDescription:
      "Full-service culinary catering for temple ceremonies, housewarmings, weddings, corporate gatherings, and large community events.",
    heroImage: "/images/services/catering-services.jpg",
    heroImageAlt: "Refined traditional and corporate event catering presentation by YPR GROUPS Catering Services",
    overview:
      "YPR GROUPS Catering Services delivers disciplined, hygienic, and flavour-rich hospitality for auspicious ceremonies, temple festivals, weddings, and corporate occasions.",
    detailedDescription: [
      "From sacred temple consecrations (Kumbhabhishekam) and Grihapravesham ceremonies to corporate inaugurations and family celebrations, gracious hospitality leaves a lasting impression. Our culinary team prepares fresh menus using quality ingredients and strict kitchen hygiene.",
      "We manage everything from custom menu curation and traditional banana-leaf dining to buffet setups, disciplined service staff, and spotless post-event cleanup.",
    ],
    offerings: [
      "Traditional vegetarian feasts for temple ceremonies & housewarmings",
      "Wedding receptions and family celebration catering",
      "Corporate lunches, foundation-stone ceremonies, and inaugurals",
      "Large-scale Annadanam and community event meal management",
      "Trained uniformed serving staff and complete dining setup",
    ],
    benefits: [
      {
        title: "Strict Hygiene Standards",
        detail: "Clean food preparation, filtered water usage, and organized serving protocols.",
      },
      {
        title: "Authentic Flavors",
        detail: "Seasoned cooks specializing in traditional regional and contemporary menus.",
      },
      {
        title: "Punctual Event Execution",
        detail: "Timely setup and seamless dining flow for intimate or high-volume gatherings.",
      },
    ],
    seoTitle: "Catering Services for Events & Ceremonies | YPR GROUPS",
    seoDescription:
      "Hygienic, full-service event catering by YPR GROUPS for temple ceremonies, weddings, housewarmings, and corporate occasions.",
    keywords: [
      "catering services",
      "temple ceremony catering",
      "corporate event catering",
      "traditional wedding catering YPR GROUPS",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
