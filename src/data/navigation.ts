export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  subItems: NavSubItem[];
}

/**
 * Primary 8-section navigation structure with dedicated routes for every section and sub-section.
 * Commercial fintech products and services are excluded to maintain an independent Foundation identity.
 */
export const MAIN_NAVIGATION: NavItem[] = [
  {
    label: "About Us",
    href: "/about",
    subItems: [
      { label: "Our Story", href: "/about/story", description: "Origins and founding purpose of the Foundation" },
      { label: "Vision & Mission", href: "/about/vision-mission", description: "Long-term commitment to inclusive social development" },
      { label: "Leadership & Key Management", href: "/about/leadership", description: "Trustees and leadership guiding our programmes" },
      { label: "Our Approach", href: "/about/approach", description: "Community-first execution and review model" },
    ],
  },
  {
    label: "Our Initiatives",
    href: "/initiatives",
    subItems: [
      { label: "Women Empowerment", href: "/initiatives/women-empowerment" },
      { label: "Financial Inclusion & Financial Literacy", href: "/initiatives/financial-inclusion" },
      { label: "Investment Awareness", href: "/initiatives/investment-awareness" },
      { label: "Education & Learning", href: "/initiatives/education-learning" },
      { label: "Healthcare & Health Services Awareness", href: "/initiatives/healthcare-awareness" },
      { label: "Rural & Community Development", href: "/initiatives/rural-community-development" },
      { label: "Cultural Preservation & Other Initiatives", href: "/initiatives/cultural-preservation" },
    ],
  },
  {
    label: "Events & Activities",
    href: "/events",
    subItems: [
      { label: "Upcoming Events & Programmes", href: "/events/upcoming" },
      { label: "Event Highlights & Photo Gallery", href: "/events/highlights" },
    ],
  },
  {
    label: "Our Impact",
    href: "/impact",
    subItems: [
      { label: "Impact at a Glance", href: "/impact/at-a-glance" },
      { label: "Stories of Change", href: "/impact/stories-of-change" },
      { label: "Beneficiary Stories", href: "/impact/beneficiary-stories" },
      { label: "Annual Impact Reports", href: "/impact/reports" },
    ],
  },
  {
    label: "Insight",
    href: "/insights",
    subItems: [
      { label: "Publications", href: "/insights/publications" },
      { label: "Blogs", href: "/insights/blogs" },
      { label: "Newsletters", href: "/insights/newsletter" },
      { label: "Policy & Recommendations", href: "/insights/policy" },
    ],
  },
  {
    label: "Press / Media",
    href: "/media",
    subItems: [
      { label: "Latest News", href: "/media/news" },
      { label: "Media Coverage", href: "/media/coverage" },
      { label: "Announcements", href: "/media/announcements" },
      { label: "Gallery (Photos, Video & Podcast)", href: "/media/gallery" },
    ],
  },
  {
    label: "Governance & Disclosures",
    href: "/governance",
    subItems: [
      { label: "CSR Policy", href: "/governance/csr-policy" },
      { label: "Board of Trustees", href: "/governance/trustees" },
      { label: "Financial Statements & Disclosures", href: "/governance/disclosures" },
    ],
  },
  {
    label: "Contact Us",
    href: "/contact",
    subItems: [
      { label: "General Enquiries", href: "/contact/enquiries" },
      { label: "Careers & Volunteering", href: "/contact/career" },
      { label: "Office Address & Social Media", href: "/contact/location" },
    ],
  },
];
