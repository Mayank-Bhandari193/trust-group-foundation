/**
 * CMS-Ready Data Layer for Trust Group Foundation.
 *
 * For Option 2 (Next.js + Headless CMS such as Sanity or Strapi):
 * Each exported collection below mirrors a CMS document/schema type, including
 * SEO & GEO Admin Dashboard fields (`pageTitle`, `slug`, `metaTitle`, `metaDescription`,
 * `focusKeyword`, `imageAlt`, `faqs`, `schemaType`, `authorName`, `publishedDate`,
 * `updatedDate`, `canonicalUrl`, `noIndex`).
 *
 * Note (Pre-Production Verification):
 * Statistics, addresses, trustee profiles, and compliance disclosures marked as
 * illustrative placeholders should be verified by the Foundation before final launch.
 */

import type { CmsSeoFields } from "@/lib/seo";

export const SITE_CONFIG = {
  name: "Trust Group Foundation",
  shortName: "TGF",
  tagline: "Building Resilient Communities Through Inclusion, Knowledge & Dignity.",
  description:
    "Trust Group Foundation supports social development across India through women empowerment, financial literacy, education, healthcare awareness and rural development initiatives.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://trust-group-foundation.vercel.app",
  email: "contact@trustgroupfoundation.org",
  careersEmail: "careers@trustgroupfoundation.org",
  phone: "+91 22 4000 0000",
  address: {
    street: "101 Institutional Wing, CSR Bhavan, Bandra Kurla Complex",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400051",
    country: "India",
  },
  registrationNote:
    "Registered Public Charitable Trust | Section 80G & CSR-1 Compliant (Illustrative Placeholder — Pending Client Verification)",
  verificationNotice:
    "Prototype Content Notice: Sample impact metrics, field stories, office details, and statutory disclosures are illustrative placeholders pending final Foundation verification.",
  socialHandles: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "X (Twitter)", href: "https://x.com" },
    { label: "YouTube", href: "https://www.youtube.com" },
    { label: "Instagram", href: "https://www.instagram.com" },
  ],
};

export const HOME_SEO = {
  metaTitle: "Trust Group Foundation | Social Development & Community Empowerment in India",
  metaDescription:
    "Trust Group Foundation supports social development across India through women empowerment, financial literacy, education, healthcare awareness and rural development initiatives.",
  h1: "Empowering Communities Through Social Development in India",
  secondaryTagline: "Building Resilient Communities Through Inclusion, Knowledge & Dignity.",
  focusKeyword: "social development foundation India",
};

export interface ImpactMetric {
  label: string;
  value: string;
  context: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    label: "Lives Touched",
    value: "2,40,000+",
    context: "Direct and indirect beneficiaries across urban and rural programmes",
  },
  {
    label: "Women Entrepreneurs",
    value: "18,500+",
    context: "Supported with livelihood skills, SHG collectives, and micro-enterprise training",
  },
  {
    label: "Districts Reached",
    value: "42",
    context: "Active community partnerships across 9 Indian states",
  },
  {
    label: "Literacy Workshops",
    value: "1,350+",
    context: "Structured financial, digital, and investor awareness sessions conducted",
  },
];

export interface ImpactDimension {
  title: string;
  summary: string;
  highlights: string[];
}

export const IMPACT_DIMENSIONS: ImpactDimension[] = [
  {
    title: "Social Impact",
    summary:
      "Measurable improvement in household financial resilience, school retention, and preventive healthcare access.",
    highlights: [
      "78% of financial literacy participants adopted formal savings instruments within 6 months.",
      "64% increase in women-led household income among SHG livelihood cohorts.",
    ],
  },
  {
    title: "Branding & Visibility",
    summary:
      "Recognised as a credible, non-commercial civic institution focused purely on transparent community outcomes.",
    highlights: [
      "Featured in national development forums and state CSR roundtables.",
      "Consistent public reporting aligned with national ESG and social impact benchmarks.",
    ],
  },
  {
    title: "Strengthening Relationship with Stakeholders",
    summary:
      "Long-term collaboration with Panchayati Raj institutions, district hospitals, schools, and grassroots NGOs.",
    highlights: [
      "55+ grassroots implementation partners and academic institutions.",
      "Quarterly community review circles ensuring local ownership.",
    ],
  },
  {
    title: "Beneficiaries",
    summary:
      "Prioritising underserved women, first-generation learners, rural artisans, and low-income families.",
    highlights: [
      "62% women and adolescent girls among total programme participants.",
      "Dedicated accessibility support in regional languages across field centres.",
    ],
  },
];

export interface Initiative {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  socialIssue: string;
  objectives: string[];
  programmeMethodology: string;
  programmeDetails: string[];
  geographicalCoverage: string[];
  beneficiariesAndOutcomes: {
    targetGroup: string;
    reach: string;
    outcomes: string[];
  };
  mediaCaption: string;
  relatedPublications: { title: string; type: string; year: string; insightSlug?: string }[];
  relatedInsightSlugs: string[];
  faqs: { question: string; answer: string }[];
  seo: CmsSeoFields;
}

export const INITIATIVES: Initiative[] = [
  {
    slug: "women-empowerment",
    title: "Women Empowerment",
    shortTitle: "Women Empowerment",
    category: "Livelihoods & Leadership",
    image: "/images/women-empowerment.jpg",
    imageAlt:
      "Rural women Self-Help Group artisans collaborating on handloom textiles and enterprise bookkeeping in India",
    summary:
      "Equipping women with vocational skills, Self-Help Group (SHG) leadership training, and market linkages for sustained economic independence.",
    socialIssue:
      "Limited access to formal capital, market networks, and vocational training keeps millions of women in informal, low-wage work despite high entrepreneurial potential.",
    objectives: [
      "Build self-sustaining women-led micro-enterprises and producer collectives.",
      "Strengthen leadership, negotiation, and digital bookkeeping capabilities within SHGs.",
      "Enable direct access to formal banking, credit linkages, and regional buyer networks.",
    ],
    programmeMethodology:
      "Co-designed with state livelihood missions and local NGOs, the programme follows a 3-stage cohort model: vocational & business readiness bootcamps, SHG collective formation with toolkit support, and 6-month post-training market linkage mentoring.",
    programmeDetails: [
      "12-week modular entrepreneurship and craft/service upskilling bootcamps.",
      "Seed toolkit grants and mentorship from local enterprise fellows.",
      "Digital payment onboarding and quality-standard certification workshops.",
    ],
    geographicalCoverage: [
      "Maharashtra (Pune, Nashik, Palghar)",
      "Rajasthan (Udaipur, Alwar)",
      "Odisha (Cuttack, Puri)",
    ],
    beneficiariesAndOutcomes: {
      targetGroup: "Rural & peri-urban women aged 18–50 and women-led SHGs",
      reach: "18,500+ women trained across 420 SHG clusters",
      outcomes: [
        "11,200+ micro-enterprises launched or formalised.",
        "Average 45% rise in monthly household discretionary income.",
        "92% bank account and digital-ledger adoption rate.",
      ],
    },
    mediaCaption: "Women producer collective exhibition & enterprise workshop in Maharashtra",
    relatedPublications: [
      {
        title: "SHG-to-Enterprise Transition Study 2025",
        type: "Impact Brief",
        year: "2025",
        insightSlug: "annual-impact-report-2025-26-42-districts",
      },
      {
        title: "Strengthening Last-Mile Cyber-Financial Safety for Rural Women",
        type: "Policy Brief",
        year: "2026",
        insightSlug: "cyber-financial-safety-rural-women-policy-brief",
      },
    ],
    relatedInsightSlugs: [
      "annual-impact-report-2025-26-42-districts",
      "cyber-financial-safety-rural-women-policy-brief",
    ],
    faqs: [
      {
        question: "How does Trust Group Foundation select participants for Women Empowerment?",
        answer:
          "Participants are identified in partnership with grassroots NGOs and state livelihood missions, prioritising low-income households and women-headed families.",
      },
      {
        question: "Does the Foundation provide ongoing mentorship after training?",
        answer:
          "Yes. Every cohort receives 6 months of post-training handholding covering product quality, packaging, and market linkages.",
      },
    ],
    seo: {
      pageTitle: "Women Empowerment",
      slug: "women-empowerment",
      metaTitle: "Women Empowerment & SHG Livelihood Programmes in India",
      metaDescription:
        "Learn how Trust Group Foundation supports rural women entrepreneurs across India through SHG leadership, vocational skills, and market linkages.",
      focusKeyword: "women empowerment NGO programmes India",
      imageAlt:
        "Rural women Self-Help Group artisans collaborating on handloom textiles and enterprise bookkeeping in India",
      schemaType: "Article",
      authorName: "Trust Group Foundation Programmes Team",
      publishedDate: "2026-04-15",
      updatedDate: "2026-12-30",
      noIndex: false,
    },
  },
  {
    slug: "financial-inclusion",
    title: "Financial Inclusion & Financial Literacy",
    shortTitle: "Financial Inclusion",
    category: "Economic Resilience",
    image: "/images/hero-community.jpg",
    imageAlt:
      "Community Sakhi financial educators conducting a vernacular household budgeting workshop in rural India",
    summary:
      "Demystifying banking, budgeting, insurance, and fraud protection so underserved households can participate safely in the formal economy.",
    socialIssue:
      "Low financial literacy exposes vulnerable families to predatory informal lending, digital payment fraud, and lack of emergency buffers.",
    objectives: [
      "Enable informed household budgeting, savings, and credit management.",
      "Increase awareness of government social security and micro-insurance schemes.",
      "Prevent cyber-financial fraud through practical digital safety drills.",
    ],
    programmeMethodology:
      "Delivered through trained local 'Sakhi' community educators embedded in gram panchayats using vernacular storyboards, simulated UPI safety drills, and assisted KYC and social-security enrolment camps.",
    programmeDetails: [
      "Vernacular community workshops using visual storyboards and interactive simulations.",
      "Dedicated 'Sakhi' community financial educators embedded in gram panchayats.",
      "Assistance camps for KYC updates, pension enrolment, and grievance redressal.",
    ],
    geographicalCoverage: ["Maharashtra", "Madhya Pradesh", "Uttar Pradesh", "Bihar"],
    beneficiariesAndOutcomes: {
      targetGroup: "First-time bank users, migrant workers, smallholder farmers, and youth",
      reach: "85,000+ citizens trained across 760 community camps",
      outcomes: [
        "61,000+ households completed household emergency budget plans.",
        "34,000+ individuals enrolled in formal insurance or pension coverage.",
      ],
    },
    mediaCaption: "Community financial literacy and digital fraud-awareness camp",
    relatedPublications: [
      {
        title: "Why Vernacular Visual Storytelling Outperforms Jargon in Financial Literacy",
        type: "Field Blog",
        year: "2026",
        insightSlug: "vernacular-visual-storytelling-financial-literacy-india",
      },
      {
        title: "Policy Brief: Cyber-Financial Safety for Rural Women",
        type: "Policy Paper",
        year: "2026",
        insightSlug: "cyber-financial-safety-rural-women-policy-brief",
      },
    ],
    relatedInsightSlugs: [
      "vernacular-visual-storytelling-financial-literacy-india",
      "cyber-financial-safety-rural-women-policy-brief",
    ],
    faqs: [
      {
        question: "Are any commercial financial products sold during literacy workshops?",
        answer:
          "No. All Foundation financial literacy programmes are strictly educational, product-neutral, and free of commercial solicitation.",
      },
      {
        question: "Where does Trust Group Foundation conduct financial literacy programmes?",
        answer:
          "Community financial literacy camps are conducted across gram panchayats and peri-urban settlements in Maharashtra, Madhya Pradesh, Uttar Pradesh, and Bihar.",
      },
    ],
    seo: {
      pageTitle: "Financial Inclusion & Financial Literacy",
      slug: "financial-inclusion",
      metaTitle: "Financial Inclusion & Rural Financial Literacy Programmes in India",
      metaDescription:
        "Discover Trust Group Foundation's non-commercial financial literacy workshops covering budgeting, digital payment safety, and formal banking across rural India.",
      focusKeyword: "financial literacy programmes rural India",
      imageAlt:
        "Community Sakhi financial educators conducting a vernacular household budgeting workshop in rural India",
      schemaType: "Article",
      authorName: "Trust Group Foundation Programmes Team",
      publishedDate: "2026-04-15",
      updatedDate: "2026-12-30",
      noIndex: false,
    },
  },
  {
    slug: "investment-awareness",
    title: "Investment Awareness",
    shortTitle: "Investment Awareness",
    category: "Citizen Education",
    image: "/images/hero-community.jpg",
    imageAlt:
      "Educators and young earners reviewing goal-based financial planning and scam-awareness workbooks",
    summary:
      "Building unbiased, long-term financial planning and scam-awareness habits among students, young professionals, and families.",
    socialIssue:
      "Rapid digital access without foundational investor education leads first-time earners toward unregulated schemes and short-term speculation.",
    objectives: [
      "Teach fundamentals of goal-based planning, compounding, inflation, and diversification.",
      "Train citizens to verify regulated intermediaries and spot Ponzi or phishing red flags.",
      "Partner with colleges and civic bodies for structured campus sessions.",
    ],
    programmeMethodology:
      "Campus-and-community seminar series led by independent financial educators, combining bilingual open-access workbooks, risk-simulation exercises, and regulatory verification checklists.",
    programmeDetails: [
      "Campus investor literacy series across tier-2 and tier-3 colleges.",
      "Open-access bilingual handbooks and self-paced myth-busting guides.",
      "Interactive risk-assessment and scam-detection workshops.",
    ],
    geographicalCoverage: ["Tier-2 & Tier-3 cities across 8 states", "50+ partner colleges"],
    beneficiariesAndOutcomes: {
      targetGroup: "College students, young earners, and working families",
      reach: "32,000+ participants across 290 institutional workshops",
      outcomes: [
        "84% post-session improvement in identifying unregulated investment traps.",
        "28 campus financial literacy clubs established.",
      ],
    },
    mediaCaption: "College campus investor awareness and scam-prevention seminar",
    relatedPublications: [
      {
        title: "Why Vernacular Visual Storytelling Outperforms Jargon in Financial Literacy",
        type: "Field Blog",
        year: "2026",
        insightSlug: "vernacular-visual-storytelling-financial-literacy-india",
      },
    ],
    relatedInsightSlugs: ["vernacular-visual-storytelling-financial-literacy-india"],
    faqs: [
      {
        question: "Who can invite Trust Group Foundation for an Investment Awareness session?",
        answer:
          "Universities, colleges, teacher associations, and civic organisations can request a free educational workshop via the Contact Us page.",
      },
    ],
    seo: {
      pageTitle: "Investment Awareness",
      slug: "investment-awareness",
      metaTitle: "Unbiased Investment Awareness & Youth Financial Education in India",
      metaDescription:
        "Trust Group Foundation conducts free, non-commercial investor education workshops for college students and families across tier-2 and tier-3 cities in India.",
      focusKeyword: "investment awareness education workshops India",
      imageAlt:
        "Educators and young earners reviewing goal-based financial planning and scam-awareness workbooks",
      schemaType: "Article",
      authorName: "Trust Group Foundation Education Desk",
      publishedDate: "2026-04-15",
      updatedDate: "2026-12-30",
      noIndex: false,
    },
  },
  {
    slug: "education-learning",
    title: "Education & Learning",
    shortTitle: "Education & Learning",
    category: "Foundational Learning",
    image: "/images/education-stem.jpg",
    imageAlt:
      "Government school students in India exploring hands-on STEM science kits and multilingual library books",
    summary:
      "Strengthening foundational literacy, STEM curiosity, and digital classrooms for children in underserved public and community schools.",
    socialIssue:
      "Learning gaps in foundational reading, numeracy, and digital fluency limit higher-education and career mobility for first-generation learners.",
    objectives: [
      "Improve grade-appropriate reading and mathematics outcomes in grades 3–8.",
      "Equip rural schools with smart learning kits, libraries, and science labs.",
      "Provide scholarships and mentorship for meritorious girl students.",
    ],
    programmeMethodology:
      "Baseline assessment of student learning levels followed by activity-based remedial sessions led by trained local youth fellows, supported by solar-powered digital corners and quarterly teacher pedagogy labs.",
    programmeDetails: [
      "Remedial learning centres led by trained local youth fellows.",
      "Solar-powered digital learning corners and multilingual reading libraries.",
      "Annual STEM discovery fairs and teacher capacity-building workshops.",
    ],
    geographicalCoverage: ["Maharashtra", "Gujarat", "Jharkhand", "Assam"],
    beneficiariesAndOutcomes: {
      targetGroup: "School students (Grades 1–12) and government school teachers",
      reach: "44,000+ students across 185 partner schools",
      outcomes: [
        "71% of remedial-cohort learners achieved grade-level numeracy within 1 academic year.",
        "94% school continuation rate among scholarship recipients.",
      ],
    },
    mediaCaption: "Community STEM lab and multilingual reading corner in action",
    relatedPublications: [
      {
        title: "Annual Impact Report 2025–26: Evidence from 42 Districts",
        type: "Annual Report",
        year: "2026",
        insightSlug: "annual-impact-report-2025-26-42-districts",
      },
      {
        title: "Quarterly Impact Dispatch — Q3 2026",
        type: "Newsletter",
        year: "2026",
        insightSlug: "quarterly-impact-dispatch-q3-2026",
      },
    ],
    relatedInsightSlugs: [
      "annual-impact-report-2025-26-42-districts",
      "quarterly-impact-dispatch-q3-2026",
    ],
    faqs: [
      {
        question: "How can schools partner for library or STEM lab support?",
        answer:
          "Government and aided schools can submit a partnership request with enrolment details through our General Enquiries form.",
      },
    ],
    seo: {
      pageTitle: "Education & Learning",
      slug: "education-learning",
      metaTitle: "Foundational Education, STEM Labs & Digital Learning in Rural India",
      metaDescription:
        "Supporting 44,000+ students across 185 partner schools with remedial literacy, STEM discovery labs, and girls' scholarships across India.",
      focusKeyword: "rural education STEM programmes India",
      imageAlt:
        "Government school students in India exploring hands-on STEM science kits and multilingual library books",
      schemaType: "Article",
      authorName: "Trust Group Foundation Education Desk",
      publishedDate: "2026-04-15",
      updatedDate: "2026-12-30",
      noIndex: false,
    },
  },
  {
    slug: "healthcare-awareness",
    title: "Healthcare & Health Services Awareness",
    shortTitle: "Healthcare Awareness",
    category: "Preventive Health",
    image: "/images/hero-community.jpg",
    imageAlt:
      "Community ASHA health workers and women volunteers preparing a rural preventive health screening camp",
    summary:
      "Promoting preventive health screenings, maternal nutrition, menstrual hygiene, and linkage to public healthcare entitlements.",
    socialIssue:
      "Delayed diagnosis and low awareness of preventive care cause avoidable out-of-pocket medical expenses for low-income households.",
    objectives: [
      "Conduct regular preventive screening camps for anaemia, diabetes, and hypertension.",
      "Improve maternal, child nutrition, and adolescent menstrual hygiene practices.",
      "Help families navigate public health insurance and primary health centre services.",
    ],
    programmeMethodology:
      "Mobile community screening camps executed jointly with district health authorities and ASHA/Anganwadi workers, paired with follow-up referral tracking to public hospitals and adolescent school health sessions.",
    programmeDetails: [
      "Mobile health screening camps in collaboration with district medical officers.",
      "Community health worker (ASHA/Anganwadi) refresher workshops.",
      "Clean menstrual hygiene distribution and school health education drives.",
    ],
    geographicalCoverage: ["Rural & tribal blocks in Maharashtra, Chhattisgarh, and Rajasthan"],
    beneficiariesAndOutcomes: {
      targetGroup: "Women, adolescent girls, senior citizens, and rural households",
      reach: "39,000+ residents screened across 210 health camps",
      outcomes: [
        "14,500+ individuals connected to follow-up public hospital care.",
        "68% reduction in school absenteeism among adolescent girls in menstrual hygiene partner schools.",
      ],
    },
    mediaCaption: "Preventive rural health check-up and maternal nutrition camp",
    relatedPublications: [
      {
        title: "Annual Impact Report 2025–26: Evidence from 42 Districts",
        type: "Annual Report",
        year: "2026",
        insightSlug: "annual-impact-report-2025-26-42-districts",
      },
    ],
    relatedInsightSlugs: ["annual-impact-report-2025-26-42-districts"],
    faqs: [
      {
        question: "Are the health screening camps free for community members?",
        answer:
          "Yes, all Foundation-supported screenings, counselling sessions, and referral support are provided at zero cost to participants.",
      },
    ],
    seo: {
      pageTitle: "Healthcare & Health Services Awareness",
      slug: "healthcare-awareness",
      metaTitle: "Preventive Healthcare Awareness & Rural Screening Camps in India",
      metaDescription:
        "Free preventive health screenings, maternal nutrition guidance, and menstrual hygiene programmes reaching 39,000+ residents across rural India.",
      focusKeyword: "preventive healthcare awareness NGO India",
      imageAlt:
        "Community ASHA health workers and women volunteers preparing a rural preventive health screening camp",
      schemaType: "Article",
      authorName: "Trust Group Foundation Health Advisory",
      publishedDate: "2026-04-15",
      updatedDate: "2026-12-30",
      noIndex: false,
    },
  },
  {
    slug: "rural-community-development",
    title: "Rural & Community Development",
    shortTitle: "Rural Development",
    category: "Water & Resilience",
    image: "/images/rural-watershed.jpg",
    imageAlt:
      "Restored stone check-dam and solar-powered community drinking water kiosk in a drought-prone Indian village",
    summary:
      "Supporting village water conservation, clean energy access, and climate-resilient community infrastructure.",
    socialIssue:
      "Erratic rainfall, depleted groundwater, and inadequate village infrastructure directly threaten rural livelihoods and dignity.",
    objectives: [
      "Restore village check-dams, ponds, and rainwater harvesting structures.",
      "Introduce solar micro-grids and energy-efficient community facilities.",
      "Strengthen Village Development Committees for long-term asset upkeep.",
    ],
    programmeMethodology:
      "Participatory watershed mapping with gram sabhas, community labour co-investment for check-dam rejuvenation, and formal handover of solar water assets with maintenance funds to trained Village Water & Sanitation Committees.",
    programmeDetails: [
      "Participatory watershed mapping with gram sabhas.",
      "Solar street lighting and solar-powered drinking water kiosks.",
      "Climate-smart agriculture demonstrations and soil health testing.",
    ],
    geographicalCoverage: ["Marathwada & Vidarbha (Maharashtra)", "Bundelkhand", "Kutch"],
    beneficiariesAndOutcomes: {
      targetGroup: "Smallholder farming families and drought-prone village communities",
      reach: "68 villages across 11 drought-prone blocks",
      outcomes: [
        "42 water harvesting structures rejuvenated, increasing local storage capacity by 180M+ litres.",
        "1,900+ households gained reliable solar-assisted drinking water access.",
      ],
    },
    mediaCaption: "Community watershed restoration and solar drinking water project",
    relatedPublications: [
      {
        title: "Quarterly Impact Dispatch — Q3 2026",
        type: "Newsletter",
        year: "2026",
        insightSlug: "quarterly-impact-dispatch-q3-2026",
      },
      {
        title: "Annual Impact Report 2025–26: Evidence from 42 Districts",
        type: "Annual Report",
        year: "2026",
        insightSlug: "annual-impact-report-2025-26-42-districts",
      },
    ],
    relatedInsightSlugs: [
      "quarterly-impact-dispatch-q3-2026",
      "annual-impact-report-2025-26-42-districts",
    ],
    faqs: [
      {
        question: "Who maintains the water and solar assets after completion?",
        answer:
          "Local Village Water & Sanitation Committees are trained and handed over maintenance funds and technical manuals before project handover.",
      },
    ],
    seo: {
      pageTitle: "Rural & Community Development",
      slug: "rural-community-development",
      metaTitle: "Rural Development, Watershed Conservation & Clean Energy in India",
      metaDescription:
        "Building climate-resilient villages through check-dam restoration, solar drinking water kiosks, and Village Development Committees across 68 Indian villages.",
      focusKeyword: "rural watershed development NGO India",
      imageAlt:
        "Restored stone check-dam and solar-powered community drinking water kiosk in a drought-prone Indian village",
      schemaType: "Article",
      authorName: "Trust Group Foundation Rural Resilience Team",
      publishedDate: "2026-04-15",
      updatedDate: "2026-12-30",
      noIndex: false,
    },
  },
  {
    slug: "cultural-preservation",
    title: "Cultural Preservation & Other Initiatives",
    shortTitle: "Cultural Preservation",
    category: "Heritage & Arts",
    image: "/images/women-empowerment.jpg",
    imageAlt:
      "Traditional Indian handloom weavers and master artisans training young craft apprentices",
    summary:
      "Documenting endangered folk arts, supporting traditional artisans, and nurturing intergenerational cultural knowledge.",
    socialIssue:
      "Rapid urbanisation and lack of documentation put traditional crafts, oral histories, and regional performing arts at risk of disappearing.",
    objectives: [
      "Create open digital archives of regional folk traditions, crafts, and oral literature.",
      "Provide fellowships and fair-trade showcases for master artisans.",
      "Integrate local heritage appreciation into youth and school programmes.",
    ],
    programmeMethodology:
      "Field archiving of craft techniques in partnership with regional cultural scholars, paired with master-apprentice stipends and fair-trade national craft exhibitions.",
    programmeDetails: [
      "Artisan-in-residence fellowships and youth apprenticeship stipends.",
      "High-resolution audio-visual documentation of regional craft techniques.",
      "Annual community heritage festivals and museum-school exchanges.",
    ],
    geographicalCoverage: ["Rajasthan", "Odisha", "Maharashtra", "West Bengal"],
    beneficiariesAndOutcomes: {
      targetGroup: "Traditional weavers, folk musicians, craftspeople, and youth apprentices",
      reach: "1,400+ artisans supported & 120+ art forms documented",
      outcomes: [
        "320+ young apprentices trained under master craftspersons.",
        "Open-access digital heritage archive launched for researchers and schools.",
      ],
    },
    mediaCaption: "Master artisan fellowship and traditional craft documentation",
    relatedPublications: [
      {
        title: "Annual Impact Report 2025–26: Evidence from 42 Districts",
        type: "Annual Report",
        year: "2026",
        insightSlug: "annual-impact-report-2025-26-42-districts",
      },
    ],
    relatedInsightSlugs: ["annual-impact-report-2025-26-42-districts"],
    faqs: [
      {
        question: "Can researchers access the Foundation's cultural archive?",
        answer:
          "Yes, documented monographs and non-commercial media recordings are made available for educators and cultural researchers.",
      },
    ],
    seo: {
      pageTitle: "Cultural Preservation & Other Initiatives",
      slug: "cultural-preservation",
      metaTitle: "Cultural Preservation, Folk Art Archives & Artisan Fellowships in India",
      metaDescription:
        "Preserving endangered Indian folk arts and crafts through master artisan fellowships, youth apprenticeships, and open digital archives.",
      focusKeyword: "cultural preservation artisan fellowships India",
      imageAlt:
        "Traditional Indian handloom weavers and master artisans training young craft apprentices",
      schemaType: "Article",
      authorName: "Trust Group Foundation Heritage Desk",
      publishedDate: "2026-04-15",
      updatedDate: "2026-12-30",
      noIndex: false,
    },
  },
];

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  isoDate: string;
  location: string;
  status: "upcoming" | "past";
  category: string;
  relatedInitiativeSlug: string;
  summary: string;
  registrationNote: string;
}

export const EVENTS: EventItem[] = [
  {
    id: "evt-1",
    slug: "national-roundtable-grassroots-financial-resilience-2027",
    title: "National Roundtable on Grassroots Financial Resilience",
    date: "18 February 2027",
    isoDate: "2027-02-18",
    location: "Mumbai & Live Stream",
    status: "upcoming",
    category: "Policy & Dialogue",
    relatedInitiativeSlug: "financial-inclusion",
    summary:
      "Bringing together state livelihood missions, civil society leaders, and researchers to share field learnings on household financial safety.",
    registrationNote: "Open for NGO partners, researchers, and civic institutions via Enquiry form.",
  },
  {
    id: "evt-2",
    slug: "sakhi-women-enterprise-mela-pune-2027",
    title: "Sakhi Women Enterprise Mela & SHG Showcase",
    date: "08 March 2027",
    isoDate: "2027-03-08",
    location: "Pune, Maharashtra",
    status: "upcoming",
    category: "Women Empowerment",
    relatedInitiativeSlug: "women-empowerment",
    summary:
      "International Women's Day regional showcase featuring 85 women-led micro-enterprises, craft demonstrations, and buyer-seller meets.",
    registrationNote: "Open to public visitors and institutional buyers.",
  },
  {
    id: "evt-3",
    slug: "rural-preventive-health-nutrition-camp-palghar-2027",
    title: "Rural Preventive Health & Nutrition Mega Camp",
    date: "22 March 2027",
    isoDate: "2027-03-22",
    location: "Palghar District, Maharashtra",
    status: "upcoming",
    category: "Healthcare Awareness",
    relatedInitiativeSlug: "healthcare-awareness",
    summary:
      "Multi-specialty screening camp in partnership with district health officials covering maternal nutrition, vision, and anaemia checks.",
    registrationNote: "Walk-in community registration at the Gram Panchayat ground.",
  },
  {
    id: "evt-4",
    slug: "annual-impact-conclave-report-release-2026",
    title: "Annual Impact Conclave & Report Release 2025–26",
    date: "14 November 2026",
    isoDate: "2026-11-14",
    location: "New Delhi",
    status: "past",
    category: "Annual Conclave",
    relatedInitiativeSlug: "rural-community-development",
    summary:
      "Presented audited programme outcomes across 42 districts, honoured 15 community changemakers, and published the Annual Impact Report.",
    registrationNote: "Summary report and photo highlights available in Media & Impact sections.",
  },
  {
    id: "evt-5",
    slug: "district-stem-digital-literacy-olympiad-udaipur-2026",
    title: "District STEM & Digital Literacy Olympiad",
    date: "05 September 2026",
    isoDate: "2026-09-05",
    location: "Udaipur, Rajasthan",
    status: "past",
    category: "Education & Learning",
    relatedInitiativeSlug: "education-learning",
    summary:
      "Over 1,200 government school students showcased low-cost science innovations and foundational numeracy projects.",
    registrationNote: "Event concluded — highlights archived.",
  },
];

export interface StoryItem {
  id: string;
  type: "story-of-change" | "beneficiary";
  name: string;
  location: string;
  initiative: string;
  initiativeSlug: string;
  headline: string;
  quote: string;
  outcome: string;
}

export const STORIES: StoryItem[] = [
  {
    id: "st-1",
    type: "story-of-change",
    name: "Savita Deshmukh & Unnati SHG",
    location: "Nashik, Maharashtra",
    initiative: "Women Empowerment",
    initiativeSlug: "women-empowerment",
    headline: "From Home-Based Tailoring to a 24-Woman Apparel Collective",
    quote:
      "The enterprise training helped us standardise our sizing, keep clean accounts, and supply school uniforms directly to six local schools.",
    outcome: "Collective revenue grew 3x within 14 months, creating steady livelihoods for 24 rural families.",
  },
  {
    id: "st-2",
    type: "beneficiary",
    name: "Rameshwar Meena",
    location: "Alwar, Rajasthan",
    initiative: "Financial Inclusion & Financial Literacy",
    initiativeSlug: "financial-inclusion",
    headline: "Protecting Harvest Earnings Through Formal Savings & Fraud Literacy",
    quote:
      "After attending the village camp, I stopped relying on high-interest informal loans and learned how to spot fake payment links.",
    outcome: "Opened a family savings buffer and enrolled in government crop & health protection.",
  },
  {
    id: "st-3",
    type: "story-of-change",
    name: "Zilla Parishad School Cluster",
    location: "Palghar, Maharashtra",
    initiative: "Education & Learning",
    initiativeSlug: "education-learning",
    headline: "Solar Reading Corners Transform Attendance in Tribal Hamlets",
    quote:
      "Children who once hesitated to read aloud now lead weekly storytelling circles and science experiments.",
    outcome: "Foundational reading fluency improved from 38% to 79% across Grade 4 students in one year.",
  },
  {
    id: "st-4",
    type: "beneficiary",
    name: "Anjali Behera",
    location: "Puri, Odisha",
    initiative: "Cultural Preservation & Other Initiatives",
    initiativeSlug: "cultural-preservation",
    headline: "Preserving Pattachitra Craft for the Next Generation",
    quote:
      "The artisan fellowship gave our youth a dignified stipend so they could learn traditional natural-dye painting without migrating.",
    outcome: "18 young apprentices completed certification and exhibited at two national craft fairs.",
  },
];

export interface InsightItem {
  id: string;
  slug: string;
  kind: "publication" | "blog" | "newsletter" | "policy";
  title: string;
  date: string;
  author: string;
  summary: string;
  readTimeOrFormat: string;
  body: string[];
  keyTakeaways: string[];
  relatedInitiativeSlugs: string[];
  seo: CmsSeoFields;
}

export const INSIGHTS: InsightItem[] = [
  {
    id: "ins-1",
    slug: "annual-impact-report-2025-26-42-districts",
    kind: "publication",
    title: "Social Impact Report India 2025–26: Outcomes Across 42 Districts",
    date: "November 2026",
    author: "Impact & Monitoring Team, TGF",
    summary:
      "Comprehensive review of social outcomes, beneficiary demographics, audited CSR deployment, and third-party programme evaluations across 9 Indian states.",
    readTimeOrFormat: "PDF Report • 48 Pages",
    body: [
      "Trust Group Foundation's Annual Impact Report 2025–26 documents field outcomes from 42 districts across Maharashtra, Rajasthan, Odisha, Madhya Pradesh, Uttar Pradesh, Bihar, Gujarat, Jharkhand, and Chhattisgarh.",
      "Across seven core social development programmes, monitoring teams tracked household income resilience, SHG enterprise formalisation, foundational student numeracy, preventive health referrals, and village water storage capacity.",
      "Every dataset undergoes quarterly community review circles and third-party verification before publication to ensure complete transparency for grassroots partners, regulators, and citizens.",
    ],
    keyTakeaways: [
      "2,40,000+ lives touched across 9 Indian states through non-commercial community programmes.",
      "18,500+ women supported via 420 SHG livelihood clusters with 92% digital-ledger adoption.",
      "42 village water harvesting structures restored, adding 180M+ litres of community storage capacity.",
    ],
    relatedInitiativeSlugs: [
      "women-empowerment",
      "education-learning",
      "healthcare-awareness",
      "rural-community-development",
      "cultural-preservation",
    ],
    seo: {
      pageTitle: "Social Impact Report India 2025–26",
      slug: "annual-impact-report-2025-26-42-districts",
      metaTitle: "Social Impact Report India 2025–26 | Trust Group Foundation",
      metaDescription:
        "Read Trust Group Foundation's Annual Social Impact Report covering 42 districts across India in women empowerment, education, healthcare, and rural resilience.",
      focusKeyword: "CSR social impact report India 2025-26",
      imageAlt: "Annual Social Impact Report cover summary for Trust Group Foundation",
      schemaType: "Article",
      authorName: "Impact & Monitoring Team, TGF",
      publishedDate: "2026-11-14",
      updatedDate: "2026-12-30",
      noIndex: false,
    },
  },
  {
    id: "ins-2",
    slug: "vernacular-visual-storytelling-financial-literacy-india",
    kind: "blog",
    title: "How Vernacular Visual Storytelling Improves Rural Financial Literacy in India",
    date: "December 2026",
    author: "Meera Nair, Head of Programmes",
    summary:
      "Field observations from 760 community camps showing how local-language roleplay builds lasting household savings and digital payment safety habits.",
    readTimeOrFormat: "6 min read",
    body: [
      "Traditional classroom presentations filled with banking jargon rarely change financial behaviour among first-time bank users. Across 760 community financial literacy camps in Maharashtra, Madhya Pradesh, Uttar Pradesh, and Bihar, local-language visual storyboards outperformed text manuals by a wide margin.",
      "By training embedded 'Sakhi' community educators to run hands-on household budgeting games and live UPI scam-recognition drills, families immediately connect abstract concepts like emergency funds and OTP safety to daily harvest and wage cycles.",
      "Within six months of attending a Sakhi-led camp, 78% of surveyed participants adopted formal savings instruments and over 34,000 individuals completed micro-insurance or pension enrolment.",
    ],
    keyTakeaways: [
      "Local-language roleplay improves retention of digital fraud red flags.",
      "Product-neutral, non-commercial education builds long-term community trust.",
      "Embedded village educators ensure follow-up support for KYC and pension enrolment.",
    ],
    relatedInitiativeSlugs: ["financial-inclusion", "investment-awareness"],
    seo: {
      pageTitle: "Vernacular Financial Literacy in India",
      slug: "vernacular-visual-storytelling-financial-literacy-india",
      metaTitle: "How Vernacular Storytelling Improves Rural Financial Literacy in India",
      metaDescription:
        "Field insights from 760 community camps on how local-language visual storytelling builds household savings and digital safety in rural India.",
      focusKeyword: "rural financial literacy India strategies",
      imageAlt: "Community financial literacy field observations",
      schemaType: "Article",
      authorName: "Meera Nair, Head of Programmes",
      publishedDate: "2026-12-10",
      updatedDate: "2026-12-30",
      noIndex: false,
    },
  },
  {
    id: "ins-3",
    slug: "quarterly-impact-dispatch-q3-2026",
    kind: "newsletter",
    title: "Quarterly Impact Dispatch Q3 2026: Watersheds, STEM Labs & Health Camps",
    date: "October 2026",
    author: "TGF Editorial Desk",
    summary:
      "Highlights from monsoon watershed restoration in Marathwada, new solar STEM labs in Jharkhand, and upcoming winter preventive health camps.",
    readTimeOrFormat: "Newsletter • Issue #14",
    body: [
      "Issue #14 of the Quarterly Impact Dispatch covers post-monsoon check-dam storage measurements across 68 villages in Marathwada, Vidarbha, Bundelkhand, and Kutch.",
      "In Jharkhand and Assam, 24 partner government schools inaugurated solar-powered reading and STEM corners, supporting foundational numeracy in grades 3–8.",
      "The dispatch also outlines preparations for winter preventive health and maternal nutrition screening camps with district medical officers.",
    ],
    keyTakeaways: [
      "180M+ litres of restored village water storage capacity recorded post-monsoon.",
      "24 new solar STEM and reading corners launched in partner schools.",
      "District health partnerships expanded for winter anaemia and nutrition screenings.",
    ],
    relatedInitiativeSlugs: ["rural-community-development", "education-learning", "healthcare-awareness"],
    seo: {
      pageTitle: "Quarterly Impact Dispatch — Q3 2026",
      slug: "quarterly-impact-dispatch-q3-2026",
      metaTitle: "Quarterly Impact Dispatch Q3 2026 | Trust Group Foundation",
      metaDescription:
        "Read Q3 2026 field updates on rural watershed conservation, school STEM labs, and preventive health camps across India.",
      focusKeyword: "Trust Group Foundation quarterly impact report",
      imageAlt: "Quarterly Impact Dispatch Q3 2026 highlights",
      schemaType: "Article",
      authorName: "TGF Editorial Desk",
      publishedDate: "2026-10-15",
      updatedDate: "2026-12-30",
      noIndex: false,
    },
  },
  {
    id: "ins-4",
    slug: "cyber-financial-safety-rural-women-policy-brief",
    kind: "policy",
    title: "Policy Brief: Digital Financial Safety & Fraud Literacy for Rural Women SHGs",
    date: "September 2026",
    author: "TGF Policy & Research Cell",
    summary:
      "Actionable recommendations for state livelihood missions and district administration on integrating practical cyber-financial safety into SHG onboarding.",
    readTimeOrFormat: "Policy Paper • 18 Pages",
    body: [
      "As Self-Help Groups rapidly transition to digital ledgers and UPI merchant transactions, rural women entrepreneurs face growing exposure to phishing links, impersonation calls, and unregulated lending apps.",
      "This policy brief synthesises evidence from 420 SHG clusters and proposes integrating a mandatory 3-hour vernacular fraud-simulation module into district SHG onboarding calendars.",
      "It also recommends standardising grievance-redressal helpdesks at block resource centres in coordination with local banking correspondents.",
    ],
    keyTakeaways: [
      "Embed practical UPI and phishing drills directly into SHG onboarding.",
      "Establish block-level non-commercial digital safety helpdesks.",
      "Measure digital confidence alongside bank account activation metrics.",
    ],
    relatedInitiativeSlugs: ["women-empowerment", "financial-inclusion"],
    seo: {
      pageTitle: "Digital Financial Safety Policy Brief",
      slug: "cyber-financial-safety-rural-women-policy-brief",
      metaTitle: "Policy Brief: Cyber-Financial Safety for Rural Women SHGs in India",
      metaDescription:
        "Policy recommendations for integrating digital fraud literacy and safe banking practices into rural women Self-Help Group onboarding in India.",
      focusKeyword: "digital financial safety rural women SHG policy",
      imageAlt: "Policy brief on cyber-financial safety for rural women",
      schemaType: "Article",
      authorName: "TGF Policy & Research Cell",
      publishedDate: "2026-09-20",
      updatedDate: "2026-12-30",
      noIndex: false,
    },
  },
];

export interface MediaItem {
  id: string;
  kind: "news" | "media" | "announcement" | "still" | "video" | "podcast";
  title: string;
  date: string;
  sourceOrFormat: string;
  summary: string;
}

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: "med-1",
    kind: "news",
    title: "Trust Group Foundation Expands Solar Learning & Water Resilience to 15 New Villages",
    date: "12 December 2026",
    sourceOrFormat: "Press Release",
    summary:
      "New multi-year community partnership approved by the Board of Trustees to strengthen schools and drinking water security.",
  },
  {
    id: "med-2",
    kind: "media",
    title: "Feature: How Grassroots SHGs Are Driving Rural Financial Inclusion",
    date: "28 November 2026",
    sourceOrFormat: "National Social Sector Daily",
    summary:
      "Coverage spotlighting the Foundation's Sakhi financial educator network and its non-commercial community curriculum.",
  },
  {
    id: "med-3",
    kind: "announcement",
    title: "Call for Grassroots NGO Implementation Partners — FY 2027–28",
    date: "01 December 2026",
    sourceOrFormat: "Official Announcement",
    summary:
      "Registered CSR-1 compliant non-profits working in education, preventive health, or watershed development are invited to submit proposals.",
  },
  {
    id: "med-4",
    kind: "still",
    title: "Photo Essay: Monsoon Check-Dam Rejuvenation in Marathwada",
    date: "October 2026",
    sourceOrFormat: "Still Gallery • 18 Photographs",
    summary:
      "Visual documentation of community-led desilting and groundwater recharge before and after the monsoon.",
  },
  {
    id: "med-5",
    kind: "video",
    title: "Documentary Short: Voices from the Unnati Women Collective",
    date: "September 2026",
    sourceOrFormat: "Video • 08:40 mins",
    summary: "Short documentary profiling three rural women entrepreneurs building local supply chains.",
  },
  {
    id: "med-6",
    kind: "podcast",
    title: "Podcast Ep. 07: Designing Trustworthy Digital Literacy for First-Time Users",
    date: "November 2026",
    sourceOrFormat: "Audio Podcast • 26 mins",
    summary: "Conversation with field educators and behavioural researchers on simplifying digital safety.",
  },
];

export interface TrusteeProfile {
  name: string;
  role: string;
  credentials: string;
  bio: string;
}

export const TRUSTEES: TrusteeProfile[] = [
  {
    name: "Dr. Arvind Kulkarni",
    role: "Chairperson, Board of Trustees",
    credentials: "Ph.D. Development Economics • 28+ Years in Social Policy",
    bio: "Former policy advisor on rural livelihoods and institutional governance; oversees Foundation strategy and impact transparency.",
  },
  {
    name: "Nandini Deshpande",
    role: "Managing Trustee",
    credentials: "M.A. Social Work (TISS) • 22+ Years in Grassroots CSR",
    bio: "Leads programme design, partner due diligence, and community-owned implementation across all 7 Foundation initiatives.",
  },
  {
    name: "Raghavendra Iyer",
    role: "Independent Trustee & Audit Chair",
    credentials: "Chartered Accountant • Non-Profit Governance Specialist",
    bio: "Chairs the Audit and Compliance Committee, ensuring statutory CSR disclosures, financial integrity, and independent reviews.",
  },
  {
    name: "Dr. Sunita Verma",
    role: "Trustee — Health & Education Advisory",
    credentials: "MD Community Medicine • Public Health Researcher",
    bio: "Guides preventive health camps, adolescent nutrition frameworks, and school health partnerships.",
  },
];

export interface DisclosureDocument {
  title: string;
  category: string;
  period: string;
  format: string;
  summary: string;
}

export const DISCLOSURES: DisclosureDocument[] = [
  {
    title: "Corporate Social Responsibility (CSR) Policy",
    category: "Policy Framework",
    period: "Updated FY 2026–27",
    format: "PDF • 1.2 MB",
    summary:
      "Board-approved CSR charter outlining focus areas, Schedule VII alignment, partner selection, and monitoring.",
  },
  {
    title: "Audited Financial Statements & Utilization Certificate",
    category: "Financial Disclosure",
    period: "FY 2025–26",
    format: "PDF • 2.4 MB",
    summary:
      "Independently audited balance sheet, income & expenditure statement, and programme-wise fund utilisation.",
  },
  {
    title: "Annual CSR Impact Assessment & Form CSR-2 Summary",
    category: "Statutory Compliance",
    period: "FY 2025–26",
    format: "PDF • 1.8 MB",
    summary: "Third-party impact assessment summary and statutory governance disclosures.",
  },
  {
    title: "Whistleblower, Safeguarding & Ethical Conduct Policy",
    category: "Governance Charter",
    period: "Effective 2026",
    format: "PDF • 840 KB",
    summary: "Zero-tolerance safeguarding policy protecting beneficiaries, staff, and community partners.",
  },
];

/**
 * GEO-optimised Institutional FAQs aligned with AI Answer Engine discovery.
 */
export const GENERAL_FAQS = [
  {
    question: "What does Trust Group Foundation do?",
    answer:
      "Trust Group Foundation is an independent social development and CSR institution in India. It operates strictly non-commercial community programmes focused on livelihoods, financial literacy, foundational education, preventive healthcare, rural water security, and cultural preservation.",
  },
  {
    question: "Which social development programmes does the Foundation operate?",
    answer:
      "The Foundation operates seven dedicated initiatives: Women Empowerment, Financial Inclusion & Financial Literacy, Investment Awareness, Education & Learning, Healthcare & Health Services Awareness, Rural & Community Development, and Cultural Preservation & Other Initiatives.",
  },
  {
    question: "How does the Foundation support women empowerment in India?",
    answer:
      "Through its Women Empowerment initiative across Maharashtra, Rajasthan, and Odisha, the Foundation delivers 12-week vocational and entrepreneurship bootcamps, Self-Help Group (SHG) leadership training, digital bookkeeping onboarding, seed toolkit grants, and 6 months of market-linkage mentorship.",
  },
  {
    question: "Where does the Foundation conduct financial literacy programmes?",
    answer:
      "Product-neutral financial literacy and digital fraud-awareness camps are conducted across gram panchayats and peri-urban settlements in Maharashtra, Madhya Pradesh, Uttar Pradesh, and Bihar, alongside college Investment Awareness seminars across 8 Indian states.",
  },
  {
    question: "How is the Foundation's social impact measured?",
    answer:
      "Social impact is tracked through baseline and endline cohort assessments, quarterly community review circles, and independent third-party evaluations overseen by the Board of Trustees and Audit Committee, with outcomes published in Annual Impact Reports.",
  },
  {
    question: "How can organisations collaborate with the Foundation?",
    answer:
      "CSR-1 compliant NGOs, government and aided schools, colleges, gram panchayats, and civic institutions can submit partnership, workshop, or implementation proposals through the General Enquiries form on the Contact Us page.",
  },
];
