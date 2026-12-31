import type { HeroSlide } from "@/components/HeroSlider";
import type { SliderPhoto } from "@/components/ImageSlider";
import { HOME_SEO, SITE_CONFIG } from "./foundation";

/**
 * 5-Slide Homepage Hero Carousel featuring real documentary photography across India.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    eyebrow: "Trust Group Foundation • India",
    headline: HOME_SEO.h1,
    tagline: HOME_SEO.secondaryTagline,
    description: SITE_CONFIG.description,
    image: "/images/hero-1.jpg",
    imageAlt: "Rural women participating in community development discussions in India",
    ctaLabel: "Explore Our Initiatives",
    ctaHref: "/initiatives",
    secondaryLabel: "Read More About Us",
    secondaryHref: "/about",
  },
  {
    eyebrow: "Education & Learning • 185 Partner Schools",
    headline: "Strengthening Foundational Learning & School Classrooms",
    tagline: "Supporting 44,000+ students with libraries, STEM labs, and remedial learning.",
    description:
      "Local youth fellows and solar reading corners help first-generation learners build confidence in literacy and mathematics across four states.",
    image: "/images/hero-2.jpg",
    imageAlt: "Young girls learning together inside a school classroom in India",
    ctaLabel: "View Education Initiative",
    ctaHref: "/initiatives/education-learning",
    secondaryLabel: "Impact Stories",
    secondaryHref: "/impact/stories-of-change",
  },
  {
    eyebrow: "Rural & Community Development • 68 Villages",
    headline: "Water Conservation & Climate-Resilient Village Communities",
    tagline: "Restoring check-dams, solar drinking water kiosks, and rural livelihoods.",
    description:
      "Participatory watershed mapping with gram sabhas strengthens groundwater security and long-term village resilience.",
    image: "/images/hero-3.jpg",
    imageAlt: "Rural family and community life in India",
    ctaLabel: "View Rural Development",
    ctaHref: "/initiatives/rural-community-development",
    secondaryLabel: "Our Approach",
    secondaryHref: "/about/approach",
  },
  {
    eyebrow: "Preventive Healthcare • 210+ Screening Camps",
    headline: "Bringing Preventive Health Screening Closer to Every Village",
    tagline: "Partnering with ASHA workers and district medical teams across rural India.",
    description:
      "Free community screenings, maternal nutrition guidance, and hospital referral support reduce avoidable out-of-pocket medical expenses.",
    image: "/images/hero-4.jpg",
    imageAlt: "Medical team providing healthcare support at a rural clinic",
    ctaLabel: "View Healthcare Initiative",
    ctaHref: "/initiatives/healthcare-awareness",
    secondaryLabel: "Upcoming Health Camps",
    secondaryHref: "/events/upcoming",
  },
  {
    eyebrow: "Women Empowerment & Vocational Skills • 420 SHGs",
    headline: "Enabling Women Entrepreneurs & Self-Help Collectives",
    tagline: "18,500+ women equipped with vocational training, bookkeeping, and market linkages.",
    description:
      "Twelve-week enterprise bootcamps and six-month mentoring help women collectives transition into sustainable micro-enterprises.",
    image: "/images/hero-5.jpg",
    imageAlt: "Vocational training and second-chance skill development in India",
    ctaLabel: "View Women Empowerment",
    ctaHref: "/initiatives/women-empowerment",
    secondaryLabel: "Partner With Us",
    secondaryHref: "/contact/enquiries",
  },
];

/**
 * Multi-photo field documentation slider for Homepage & Media Gallery.
 */
export const FIELD_GALLERY_SLIDES: SliderPhoto[] = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Rural village landscape in northern India",
    caption: "Community-first rural outreach across drought-prone blocks and remote hamlets.",
    category: "Rural Outreach",
    href: "/initiatives/rural-community-development",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Distribution of books and notebooks at a government school in India",
    caption: "Multilingual reading kits and notebooks distributed across partner government schools.",
    category: "Education",
    href: "/initiatives/education-learning",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Traditional bamboo craft weaving in Purulia, West Bengal",
    caption: "Artisan fellowships supporting traditional bamboo and handloom craftspeople.",
    category: "Cultural Preservation",
    href: "/initiatives/cultural-preservation",
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "Farmer standing with bullocks in an Indian agricultural field",
    caption: "Supporting smallholder farming families with water security and savings literacy.",
    category: "Rural Livelihoods",
    href: "/initiatives/financial-inclusion",
  },
  {
    src: "/images/gallery-5.jpg",
    alt: "Indian college students participating in campus education",
    caption: "Campus investment awareness and financial literacy workshops across tier-2 and tier-3 colleges.",
    category: "Youth Awareness",
    href: "/initiatives/investment-awareness",
  },
  {
    src: "/images/gallery-6.jpg",
    alt: "Village life and rural natural environment in India",
    caption: "Long-term village development committees overseeing shared water and solar assets.",
    category: "Village Resilience",
    href: "/initiatives/rural-community-development",
  },
  {
    src: "/images/init-women-1.jpg",
    alt: "Women working with sewing machines in tailoring training",
    caption: "Vocational tailoring and micro-enterprise collectives led by women SHG members.",
    category: "Women Empowerment",
    href: "/initiatives/women-empowerment",
  },
  {
    src: "/images/init-culture-1.jpg",
    alt: "Pattachitra artist working in Odisha, India",
    caption: "Documenting traditional Pattachitra mineral-dye painting in Puri, Odisha.",
    category: "Living Heritage",
    href: "/impact/stories/anjali-behera-preserving-pattachitra-craft-odisha",
  },
];

/**
 * Per-initiative 2 to 3 photo galleries used on /initiatives/[slug] sliders.
 */
export const INITIATIVE_GALLERIES: Record<string, SliderPhoto[]> = {
  "women-empowerment": [
    {
      src: "/images/init-women-1.jpg",
      alt: "Women tailors working on sewing machines during skill training",
      caption: "Vocational tailoring and apparel production cohort training.",
    },
    {
      src: "/images/init-women-2.jpg",
      alt: "Rural women harvesting agricultural crops together",
      caption: "Women producer collectives strengthening agricultural and rural value chains.",
    },
    {
      src: "/images/init-women-3.jpg",
      alt: "Community members participating in sustainable rural construction",
      caption: "Women-led enterprise and sustainable community infrastructure initiatives.",
    },
  ],
  "financial-inclusion": [
    {
      src: "/images/init-finance-1.jpg",
      alt: "Family strengthening and community meeting in Varanasi",
      caption: "Vernacular household budgeting and savings workshop in rural clusters.",
    },
    {
      src: "/images/init-finance-2.jpg",
      alt: "Community members participating in grassroots literacy outreach",
      caption: "Interactive digital safety and formal banking awareness drills.",
    },
  ],
  "investment-awareness": [
    {
      src: "/images/init-invest-1.jpg",
      alt: "Youth and families in education and awareness outreach",
      caption: "Helping first-time earners understand goal-based savings and fraud red flags.",
    },
    {
      src: "/images/init-invest-2.jpg",
      alt: "Community setting at Yellampalli village",
      caption: "Campus and community investor literacy seminars across tier-2 and tier-3 towns.",
    },
  ],
  "education-learning": [
    {
      src: "/images/init-edu-1.jpg",
      alt: "Community school health and learning camp in an Indian village",
      caption: "Partner school engagement connecting classrooms with holistic child wellbeing.",
    },
    {
      src: "/images/init-edu-2.jpg",
      alt: "Government school building and learners in Yellampalli village",
      caption: "Strengthening public and government school learning environments.",
    },
    {
      src: "/images/init-edu-3.jpg",
      alt: "Rural solar panel supporting clean energy for learning",
      caption: "Solar-powered digital learning corners in off-grid rural schools.",
    },
  ],
  "healthcare-awareness": [
    {
      src: "/images/init-health-1.jpg",
      alt: "Rural community health outreach session",
      caption: "Community preventive screening and health entitlement awareness camp.",
    },
    {
      src: "/images/init-health-2.jpg",
      alt: "Children receiving nutritious mid-day meals at a rural school in Uttar Pradesh",
      caption: "Maternal and child nutrition awareness coordinated with Anganwadi centres.",
    },
  ],
  "rural-community-development": [
    {
      src: "/images/init-rural-1.jpg",
      alt: "Rural village landscape in Madhya Pradesh",
      caption: "Participatory village planning and solar infrastructure mapping.",
    },
    {
      src: "/images/init-rural-2.jpg",
      alt: "Rural children walking along a village pathway to school",
      caption: "Improving everyday rural village connectivity, water, and clean energy access.",
    },
    {
      src: "/images/init-rural-3.jpg",
      alt: "Rural village school and community hub in Solan, Himachal Pradesh",
      caption: "Village Development Committees maintaining shared community assets.",
    },
  ],
  "cultural-preservation": [
    {
      src: "/images/init-culture-1.jpg",
      alt: "Pattachitra traditional artist at work in Odisha, India",
      caption: "Master Pattachitra artist mentoring apprentices in Odisha.",
    },
    {
      src: "/images/init-culture-2.jpg",
      alt: "Community learning centre in Dharamkot, Himachal Pradesh",
      caption: "Integrating regional arts and cultural heritage into youth learning.",
    },
  ],
};
