import { ReactNode } from "react";

export interface ArchiveRecord {
  id: string;
  title: string;
  category: "Research" | "Publication" | "Institutional" | "Media" | "Academic" | "Historical" | "Speeches";
  description: string;
  href: string;
  year?: string;
  keywords: string[];
  source?: string;
}

export const ARCHIVE_RECORDS: ArchiveRecord[] = [
  {
    id: "women-governance-reader",
    title: "Women in Governance Scientific Reader",
    category: "Publication",
    description: "An 836-page landmark publication advancing gender inclusion and democratic representation.",
    href: "/library/women-in-governance",
    year: "2025",
    keywords: ["gender", "inclusion", "democracy", "reader", "publication"],
    source: "Hawea Heritage"
  },
  {
    id: "national-elite-survey",
    title: "National Survey on Elite Consensus",
    category: "Research",
    description: "A groundbreaking national study shaping reform dialogue and elite agreement on national priorities.",
    href: "/library/national-elite-survey",
    year: "2025",
    keywords: ["survey", "elite", "consensus", "reform", "research"],
    source: "Hawea Heritage"
  },
  {
    id: "democracy-radio-archive",
    title: "Democracy Radio Broadcast Archive",
    category: "Media",
    description: "A curated collection of civic education broadcasts aired nationwide on 104.9 FM.",
    href: "/library/democracy-radio-workshop",
    year: "2020–2025",
    keywords: ["radio", "media", "broadcast", "civic education"],
    source: "NILDS Democracy Radio"
  },
  {
    id: "security-reform-briefs",
    title: "Legislative Security Reform Briefs",
    category: "Research",
    description: "Evidence-based briefs from LeCeSA on national and regional security sector reform.",
    href: "/library/security-analysis-centre",
    year: "2023–2025",
    keywords: ["security", "reform", "briefs", "lecesa", "legislative"],
    source: "LeCeSA"
  },
  {
    id: "uniben-theses",
    title: "NILDS–UNIBEN Postgraduate Theses",
    category: "Academic",
    description: "A growing repository of postgraduate research focused on governance and legislative studies.",
    href: "/library/uniben-partnership",
    year: "2015–2025",
    keywords: ["academic", "theses", "postgraduate", "governance", "research"],
    source: "NILDS-UNIBEN"
  },
  {
    id: "caeep-initiative",
    title: "CAEEP Executive Education",
    category: "Academic",
    description: "Advanced executive courses and professional certifications for leaders who influence policy and institutions.",
    href: "/initiatives/caeep",
    year: "2025",
    keywords: ["executive", "education", "caeep", "leadership", "policy"],
    source: "NILDS"
  },
  {
    id: "national-quiz",
    title: "National Quiz Competition",
    category: "Media",
    description: "Empowering youth through the 10th edition of our legislative & civic competition.",
    href: "/library/national-quiz-competition",
    year: "2022",
    keywords: ["quiz", "youth", "competition", "legislative"],
    source: "NILDS"
  },
  {
    id: "nilds-site",
    title: "NILDS Permanent Site",
    category: "Institutional",
    description: "The architectural legacy and world-class campus of the Institute in Abuja.",
    href: "/library/nilds-permanent-site",
    year: "2023",
    keywords: ["infrastructure", "campus", "abuja", "nilds", "institutional"],
    source: "NILDS"
  },
  {
    id: "innovation-showcase",
    title: "Innovation Showcase",
    category: "Institutional",
    description: "Digital transformation, AI-integrated lawmaking, and paperless parliamentary tools.",
    href: "/library/innovation-showcase",
    year: "2024",
    keywords: ["innovation", "digital", "ai", "modernization", "parliamentary"],
    source: "NILDS"
  },
  {
    id: "academic-foundation",
    title: "Phase I — Academic Foundation",
    category: "Historical",
    description: "The Scholar Emerges (1990–2013). A journey of intellectual rigor at ABU and UniAbuja.",
    href: "/timeline",
    year: "1990–2013",
    keywords: ["academic", "foundation", "scholar", "abu", "uniabuja"],
    source: "Personal Archive"
  },
  {
    id: "national-service",
    title: "Phase II — National Executive Service",
    category: "Historical",
    description: "Scholarship Meets Governance (2014–2018). Service at the highest levels of the Federal Executive.",
    href: "/timeline",
    year: "2014–2018",
    keywords: ["executive", "service", "minister", "governance", "national planning"],
    source: "Federal Government of Nigeria"
  },
  {
    id: "nilds-transformation",
    title: "Phase III — Institutional Transformation",
    category: "Institutional",
    description: "The NILDS Revolution (2019–Present). Turning a legislative institute into a world-class hub.",
    href: "/timeline",
    year: "2019–Present",
    keywords: ["nilds", "transformation", "revolution", "director general"],
    source: "NILDS"
  },
  {
    id: "speeches-gender",
    title: "The Case for Inclusion (Speech)",
    category: "Speeches",
    description: "2025 Africa Women Conference address on gender parity and the Special Seats Bill.",
    href: "/speeches",
    year: "2025",
    keywords: ["speech", "gender", "inclusion", "africa women conference"],
    source: "Africa Women Conference"
  },
  {
    id: "7-years-milestone",
    title: "7 Years Milestone Dossier",
    category: "Institutional",
    description: "Comprehensive record of seven years of institutional leadership and development.",
    href: "/news/7-years-milestone",
    year: "2024",
    keywords: ["milestone", "dossier", "leadership", "development"],
    source: "Institutional Records"
  }
];
