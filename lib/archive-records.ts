export interface ArchiveRecord {
  id: string;
  title: string;
  category: "Research" | "Publication" | "Institutional" | "Media" | "Academic" | "Historical" | "Speeches";
  description: string;
  href: string;
  year?: string;
  keywords: string[];
  source?: string;
  sourceUrl?: string;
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
  },
  {
    id: "quiz-11th-2026",
    title: "11th National Quiz Competition (2026)",
    category: "Media",
    description: "Grand finale held 9 Nov 2026 at NILDS Abuja. Six finalist schools from Nigeria's geopolitical zones; Model Secondary School, Akure won (75%, ₦1,000,000); runners-up Annunciation Catholic College, Irrua and Government Day Secondary School, Kuwiri, Jos. Source: nilds.gov.ng/nilds-holds-11th-national-quiz-competition-grand-finale-rewards-outstanding-secondary-schools.",
    href: "/library/national-quiz-competition",
    year: "2026",
    keywords: ["quiz", "youth", "competition", "legislative", "civic education", "2026"],
    source: "NILDS — nilds.gov.ng/nilds-holds-11th-national-quiz-competition-grand-finale-rewards-outstanding-secondary-schools",
    sourceUrl: "https://nilds.gov.ng/nilds-holds-11th-national-quiz-competition-grand-finale-rewards-outstanding-secondary-schools"
  },
  {
    id: "staff-phd-2026",
    title: "Five NILDS Staff Awarded PhDs (2026)",
    category: "Academic",
    description: "Five staff (Musibau Moshood, Andrawus Musa, Adebayo Jimoh, Stacy Igwe, Patrick Udefuna) obtained PhDs while serving the Institute. Announced 26 Aug 2026. Source: nilds.gov.ng/nilds-celebrates-five-staff-as-they-bag-ph-d-degrees.",
    href: "/library/academic-programmes",
    year: "2026",
    keywords: ["staff", "phd", "academic advancement", "human capital"],
    source: "NILDS — nilds.gov.ng/nilds-celebrates-five-staff-as-they-bag-ph-d-degrees",
    sourceUrl: "https://nilds.gov.ng/nilds-celebrates-five-staff-as-they-bag-ph-d-degrees"
  },
  {
    id: "end-of-year-2026",
    title: "NILDS End-of-Year Staff Celebration (Dec 2026)",
    category: "Institutional",
    description: "Staff excellence event, Dec 2026, Abuja. Awards: Best Staff Mr Aminu Dole (car), Academic Staff Mr Obot Etimbuk, Best Dressed Staff. 2027 priority: coordinated capacity-building framework. Source: nilds.gov.ng/nilds-celebrates-staff-excellence-at-end-of-year-event-awards-car-to-best-staff-of-the-year.",
    href: "/news/7-years-milestone",
    year: "2026",
    keywords: ["staff recognition", "awards", "welfare", "2026"],
    source: "NILDS — nilds.gov.ng/nilds-celebrates-staff-excellence-at-end-of-year-event-awards-car-to-best-staff-of-the-year",
    sourceUrl: "https://nilds.gov.ng/nilds-celebrates-staff-excellence-at-end-of-year-event-awards-car-to-best-staff-of-the-year"
  },
  {
    id: "yobe-assembly-training-2026",
    title: "Yobe State House of Assembly Staff Training (Dec 2026)",
    category: "Institutional",
    description: "NILDS trained 71 Yobe Assembly staff to strengthen legislative effectiveness. Dec 2026. Source: nilds.gov.ng/nilds-wraps-up-2026-staff-training-with-legislative-security-program-plans-coordinated-capacity-building-for-2027.",
    href: "/projects",
    year: "2026",
    keywords: ["training", "legislative capacity", "yobe", "2026"],
    source: "NILDS — nilds.gov.ng/nilds-wraps-up-2026-staff-training-with-legislative-security-program-plans-coordinated-capacity-building-for-2027",
    sourceUrl: "https://nilds.gov.ng/nilds-wraps-up-2026-staff-training-with-legislative-security-program-plans-coordinated-capacity-building-for-2027"
  },
  {
    id: "fulokoja-matriculation-2026",
    title: "FULOKOJA–NILDS PhD Partnership Matriculation (26 Aug 2026)",
    category: "Academic",
    description: "191 postgraduate matriculants (2023/2024 intake); 131 via FULOKOJA–NILDS partnership. 318 cumulative PhD admissions since Aug 2022. Matriculation, not graduation. Source: nilds.gov.ng/matriculation-vc-tasks-ph-d-students-on-societal-development-through-research.",
    href: "/library/academic-programmes",
    year: "2026",
    keywords: ["phd", "matriculation", "fulokoja", "partnership", "academic"],
    source: "NILDS — nilds.gov.ng/matriculation-vc-tasks-ph-d-students-on-societal-development-through-research",
    sourceUrl: "https://nilds.gov.ng/matriculation-vc-tasks-ph-d-students-on-societal-development-through-research"
  },
  {
    id: "nji-idea-2026",
    title: "NILDS–NJI and NILDS–International IDEA Engagements (Dec 2026)",
    category: "Institutional",
    description: "Exploratory/strategic engagements: NILDS–NJI (17 Dec 2026) on judicial/legislative capacity; NILDS–International IDEA (10 Dec 2026) on civil society engagement and democratic governance. Exploratory, not formal agreements. Source: nilds.gov.ng/news.",
    href: "/projects",
    year: "2026",
    keywords: ["partnership", "nji", "international idea", "civil society", "2026"],
    source: "NILDS — nilds.gov.ng/news",
    sourceUrl: "https://nilds.gov.ng/news"
  }
];
