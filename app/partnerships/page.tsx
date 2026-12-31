"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  FileCheck2,
  Search,
  ExternalLink,
  ShieldCheck,
  BookOpen,
  ChevronRight,
  Info,
  Calendar,
  Layers,
  ArrowRight,
  CheckCircle2,
  FileText,
  X
} from "lucide-react";

export interface PartnershipDossier {
  id: string;
  partnerName: string;
  shortName: string;
  domain: "ACA" | "LEG" | "INT" | "CSO" | "PRV" | "COM";
  domainLabel: string;
  tier: "Tier-A" | "Tier-B" | "Tier-C";
  tierDescription: string;
  continuity: "pre-2019-legacy-continued" | "pre-2019-legacy-expanded" | "sulaiman-era-originated" | "sulaiman-era-continued";
  continuityLabel: string;
  instruments: string[];
  effectiveDates: string;
  statutoryBasis: string;
  narrative: string;
  milestones: { date: string; title: string; detail: string }[];
  primarySources: { title: string; reference: string; tier: string; url?: string }[];
  documentedDevelopments: string[];
  externalUrl?: string;
  legacyUrl?: string;
}

const DOSSIERS: PartnershipDossier[] = [
  {
    id: "NILDS-ACA-001",
    partnerName: "University of Benin (UNIBEN)",
    shortName: "UNIBEN Academic Affiliation",
    domain: "ACA",
    domainLabel: "Academic & Capacity Building",
    tier: "Tier-A",
    tierDescription: "Official announcement of MoU renewal",
    continuity: "pre-2019-legacy-expanded",
    continuityLabel: "Pre-2019 Legacy (Significantly Expanded)",
    instruments: ["STAT", "MOU-R", "PROG"],
    effectiveDates: "Circa 2014 – Present (Renewed 18 June 2026)",
    statutoryBasis: "National Institute for Legislative and Democratic Studies Act 2011 (as amended 2018)",
    narrative: "Longstanding statutory academic affiliation established over a decade ago under NILS Act 2011 to deliver accredited postgraduate degrees in legislative studies. Renewed on June 18, 2026, by Director-General Prof. Abubakar O. Sulaiman and UNIBEN Vice-Chancellor Prof. Edoba B. Omoregie, expanding collaboration to launch two doctoral streams: PhD in Law, Policy & Legislation and PhD in Social Science, Politics & Governance.",
    milestones: [
      {
        date: "Circa 2014",
        title: "Initial Academic Affiliation Established",
        detail: "Formally instituted postgraduate diploma and Master's degree programmes in Legislative Drafting, Parliamentary Administration, and Legislative Studies."
      },
      {
        date: "26 January 2018",
        title: "Statutory Mandate Expansion (NILDS Act)",
        detail: "NILS Act amended to establish NILDS, widening academic mandate across democratic governance and public policy."
      },
      {
        date: "18 June 2026",
        title: "MoU Renewal & Doctoral Programme Announcement",
        detail: "Prof. Abubakar O. Sulaiman and VC Prof. Edoba B. Omoregie executed renewed MoU announcing PhD tracks in Law, Policy & Legislation and Social Science, Politics & Governance."
      }
    ],
    primarySources: [
      {
        title: "NILDS-UNIBEN Renew MoU & Launch PhD Programmes",
        reference: "NILDS Official Portal (June 2026)",
        tier: "Tier-A",
        url: "https://nilds.gov.ng/nilds-uniben-renew-mou-launch-phd-programmes-in-law-policy-and-governance/"
      },
      {
        title: "NILDS, UNIBEN Renew MoU To Offer PhD Programmes",
        reference: "Nigerian Tribune (June 18, 2026)",
        tier: "Tier-A",
        url: "https://tribuneonlineng.com/nilds-uniben-renew-mou-to-offer-phd-programmes-in-law-others/"
      }
    ],
    documentedDevelopments: [
      "Continuous delivery of accredited PGD and Master's degree programmes",
      "Formal renewal of institutional MoU on June 18, 2026",
      "Announced expansion into two doctoral degree tracks (Law & Social Science)",
      "Enrollment of international postgraduate students from regional parliaments"
    ],
    externalUrl: "https://nilds.gov.ng/nilds-uniben-renew-mou-launch-phd-programmes-in-law-policy-and-governance/",
    legacyUrl: "/library/uniben-partnership"
  },
  {
    id: "NILDS-LEG-003",
    partnerName: "Gauteng Provincial Legislature (South Africa)",
    shortName: "Gauteng Provincial Legislature",
    domain: "LEG",
    domainLabel: "Legislative & Inter-Parliamentary Exchange",
    tier: "Tier-A",
    tierDescription: "Officially reported signed agreement",
    continuity: "sulaiman-era-originated",
    continuityLabel: "Sulaiman Era (Originated)",
    instruments: ["MOU-S", "PROG"],
    effectiveDates: "27 March 2026 – Present",
    statutoryBasis: "NILDS Act 2018 Section 3(1)(d) International & Sub-National Legislative Cooperation",
    narrative: "Bilateral inter-parliamentary MoU signed on March 27, 2026, between NILDS Director-General Prof. Abubakar O. Sulaiman and Secretary to the Gauteng Provincial Legislature Adv. Mpho Maloka (witnessed by SA Deputy Head of Mission Lindi Mminele). The agreement establishes cooperation to support the creation of the Gauteng Provincial Legislature Training Institute, transferring NILDS's institutional capacity-building model to South Africa.",
    milestones: [
      {
        date: "27 March 2026",
        title: "Bilateral MoU Execution in Abuja",
        detail: "Formal signing ceremony establishing cooperation on institutional frameworks, funding models, sustainability, and parliamentary training."
      }
    ],
    primarySources: [
      {
        title: "NILDS Strengthens Pan-African Legislative Collaboration with South African Legislature",
        reference: "NILDS Official Portal (March 2026)",
        tier: "Tier-A",
        url: "https://nilds.gov.ng/nilds-strengthens-pan-african-legislative-collaboration-with-south-african-legislature/"
      },
      {
        title: "NILDS, South Africa's Gauteng Legislature Sign MoU",
        reference: "News Agency of Nigeria (NAN) (March 27, 2026)",
        tier: "Tier-A",
        url: "https://nannews.ng/partnership-2/"
      }
    ],
    documentedDevelopments: [
      "Executed bilateral MoU between NILDS and Gauteng Provincial Legislature",
      "Technical advisory framework established for Gauteng Training Institute",
      "Pan-African sub-national legislative knowledge transfer"
    ],
    externalUrl: "https://nilds.gov.ng/nilds-strengthens-pan-african-legislative-collaboration-with-south-african-legislature/"
  },
  {
    id: "NILDS-INT-002",
    partnerName: "UN Women (United Nations Entity for Gender Equality)",
    shortName: "UN Women Partnership",
    domain: "INT",
    domainLabel: "International Development & Gender Governance",
    tier: "Tier-A",
    tierDescription: "Publicly documented December 2019 agreement",
    continuity: "sulaiman-era-originated",
    continuityLabel: "Sulaiman Era (Originated & Expanded)",
    instruments: ["MOU-S", "PROG", "COAL"],
    effectiveDates: "December 2019 – Present",
    statutoryBasis: "NILDS Act 2018 & Gender & Inclusivity Unit (GIU) Mandate",
    narrative: "Flagship international partnership established via a formal MoU signed in December 2019 by NILDS Director-General Prof. Abubakar O. Sulaiman and UN Women Country Representative Comfort Lamptey. Collaboration centers on gender-responsive lawmaking, capacity building for female legislators, national gender-governance conferences, and advocacy for special seats legislation.",
    milestones: [
      {
        date: "December 2019",
        title: "Formal Bilateral MoU Signed",
        detail: "Signed by DG Prof. Sulaiman and UN Women Representative Comfort Lamptey establishing technical cooperation."
      },
      {
        date: "November 2021",
        title: "Legislative Inclusion Advocacy Summit",
        detail: "National Assembly leadership and UN Women convened high-level session on female political representation."
      },
      {
        date: "August 2023",
        title: "Women in Governance National Conference",
        detail: "Jointly hosted national conference reviewing gender quotas and elective representation in Nigeria."
      }
    ],
    primarySources: [
      {
        title: "Gbajabiamila, Others Advocate Increased Women Participation in Governance",
        reference: "THISDAY Live (November 25, 2021)",
        tier: "Tier-A",
        url: "https://www.thisdaylive.com/2021/11/25/gbajabiamila-others-advocate-increased-women-participation-in-governance/"
      },
      {
        title: "Below 7% of Nigerian Women Hold Elective/Appointive Offices",
        reference: "Leadership Newspaper (August 2023)",
        tier: "Tier-A",
        url: "https://leadership.ng/below-7-of-nigerian-women-hold-elective-appointive-offices/"
      }
    ],
    documentedDevelopments: [
      "Formal bilateral MoU active since December 2019",
      "Train-the-trainer gender mainstreaming workshops for parliamentary staff",
      "Co-hosted Women in Governance dialogues and Special Seats Bill advocacy"
    ],
    externalUrl: "https://www.thisdaylive.com/2021/11/25/gbajabiamila-others-advocate-increased-women-participation-in-governance/"
  },
  {
    id: "NILDS-INT-003",
    partnerName: "Westminster Foundation for Democracy (WFD)",
    shortName: "Westminster Foundation for Democracy",
    domain: "INT",
    domainLabel: "International & Democratic Governance",
    tier: "Tier-A",
    tierDescription: "Documented programme cooperation",
    continuity: "pre-2019-legacy-continued",
    continuityLabel: "Pre-2019 Legacy (Significantly Expanded)",
    instruments: ["PROG", "COAL"],
    effectiveDates: "2019 – Present",
    statutoryBasis: "NILDS Act 2018 Section 3(1) Capacity & Research Mandate",
    narrative: "Longstanding programme cooperation expanded during Prof. Sulaiman's administration. Focuses on institutionalizing Post-Legislative Scrutiny (PLS) methodologies in Nigeria, supporting state assemblies (such as the Oyo State House of Assembly PLS Unit), advancing inclusive politics, and technical public debt oversight. Note: A draft tripartite MoU with IPAC was prepared in July 2023.",
    milestones: [
      {
        date: "2019",
        title: "Expansion of PLS Capacity Building",
        detail: "Formalised structured collaboration on Post-Legislative Scrutiny tools for federal and state assemblies."
      },
      {
        date: "July 2023",
        title: "Drafting of Tripartite Political Party Inclusivity MoU",
        detail: "Jointly drafted tripartite agreement with Inter-Party Advisory Council (IPAC) to promote political inclusion."
      }
    ],
    primarySources: [
      {
        title: "WFD Nigeria Programme Overview",
        reference: "Westminster Foundation for Democracy Official Site",
        tier: "Tier-A",
        url: "https://www.wfd.org/where-we-work/nigeria"
      },
      {
        title: "Changing Political Landscape in Nigeria Through Inclusive Practices",
        reference: "WFD Impact Report",
        tier: "Tier-A",
        url: "https://www.wfd.org/story/changing-political-landscape-nigeria-through-inclusive-practices"
      }
    ],
    documentedDevelopments: [
      "Establishment of Post-Legislative Scrutiny (PLS) units and methodology",
      "Capacity development workshops across federal and sub-national assemblies",
      "Publication of inclusive political participation research and guidance"
    ],
    externalUrl: "https://www.wfd.org/where-we-work/nigeria"
  },
  {
    id: "NILDS-INT-007",
    partnerName: "African Group of Negotiators Experts Support (AGNES)",
    shortName: "AGNES Climate Governance Partnership",
    domain: "INT",
    domainLabel: "Pan-African Climate Policy Network",
    tier: "Tier-A",
    tierDescription: "Officially reported signed agreement",
    continuity: "sulaiman-era-originated",
    continuityLabel: "Sulaiman Era (Originated)",
    instruments: ["MOU-S", "PROG"],
    effectiveDates: "October 2024 – Present",
    statutoryBasis: "NILDS Act 2018 & Environmental Legislative Policy Mandate",
    narrative: "Pan-African climate governance partnership established via a formal MoU signed in October 2024 by AGNES Team Lead Dr. George Wamukoya and NILDS Director-General Prof. Abubakar O. Sulaiman (following preliminary collaboration at the May 2023 West Africa Parliament Conference on Climate Change in Lagos). The partnership supports the African Network of Parliamentarians on Climate Change (ANPCC), climate legislation modeling, and parliamentary monitoring toolkits.",
    milestones: [
      {
        date: "May 2023",
        title: "West Africa Parliament Climate Change Conference",
        detail: "Co-organised regional conference in Lagos with NCCC, establishing climate governance framework."
      },
      {
        date: "October 2024",
        title: "Bilateral Partnership MoU Executed",
        detail: "Formal MoU signed in Abuja establishing ANPCC support, Model Climate Change Law validation, and GIS/Remote Sensing accountability tools."
      }
    ],
    primarySources: [
      {
        title: "AGNES and NILDS Signed Partnership MoU",
        reference: "AGNES Africa Official Portal (October 2024)",
        tier: "Tier-A",
        url: "https://www.agnesafrica.org/agnes-and-nilds-signed-partnership-mou-during-a-working-visit-to-nigeria/"
      },
      {
        title: "NILDS, Others Move to Mainstream Environmental Issues in Parliaments",
        reference: "The Guardian Nigeria (May 2023)",
        tier: "Tier-A",
        url: "https://guardian.ng/news/nilds-others-move-to-mainstream-environmental-issues-in-parliaments/"
      }
    ],
    documentedDevelopments: [
      "Executed bilateral MoU signed in October 2024",
      "Support for African Network of Parliamentarians on Climate Change (ANPCC)",
      "Validation of Model Climate Change Law and GIS/Remote Sensing Tool 4.0"
    ],
    externalUrl: "https://www.agnesafrica.org/agnes-and-nilds-signed-partnership-mou-during-a-working-visit-to-nigeria/"
  },
  {
    id: "NILDS-INT-008",
    partnerName: "PARIS21 (Partnership in Statistics for Development)",
    shortName: "PARIS21 Parliamentary Data Literacy",
    domain: "INT",
    domainLabel: "Multilateral Statistical Partnership",
    tier: "Tier-A",
    tierDescription: "Partner-documented programme cooperation",
    continuity: "sulaiman-era-originated",
    continuityLabel: "Sulaiman Era (Originated)",
    instruments: ["PROG"],
    effectiveDates: "January 2026 – Present",
    statutoryBasis: "NILDS Evidence-Based Research & National Assembly Capacity Mandate",
    narrative: "Multilateral programme cooperation between NILDS, PARIS21, the National Bureau of Statistics (NBS), and the National Assembly of Nigeria. Initiated in January 2026 and reinforced in May 2026, the programme co-delivers specialized data-literacy workshops for legislators and committee staff, embedding microdata from the Nigeria Living Standards Survey into legislative decision-making.",
    milestones: [
      {
        date: "January 2026",
        title: "Inaugural Parliamentary Data Literacy Workshop",
        detail: "First joint workshop co-hosted by NBS, PARIS21, NASS, and NILDS on data-informed lawmaking."
      },
      {
        date: "14-15 May 2026",
        title: "Advanced Data Workshop for Committee Staff",
        detail: "Two-day workshop on utilizing statistical evidence and survey data in legislative oversight."
      }
    ],
    primarySources: [
      {
        title: "Supporting Parliaments Turning Data into Better Decisions in Nigeria",
        reference: "PARIS21 Official Portal (2026)",
        tier: "Tier-A",
        url: "https://www.paris21.org/news/supporting-parliaments-turning-data-better-decisions-nigeria"
      }
    ],
    documentedDevelopments: [
      "Co-delivered parliamentary data-literacy workshops in January and May 2026",
      "Integration of NBS Living Standards Survey data into parliamentary briefs",
      "Multi-agency technical coordination (NILDS-NBS-PARIS21-NASS)"
    ],
    externalUrl: "https://www.paris21.org/news/supporting-parliaments-turning-data-better-decisions-nigeria"
  }
];

export default function PartnershipsObservatoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<string>("ALL");
  const [selectedContinuity, setSelectedContinuity] = useState<string>("ALL");
  const [selectedTier, setSelectedTier] = useState<string>("ALL");
  const [activeModalDossier, setActiveModalDossier] = useState<PartnershipDossier | null>(null);

  const filteredDossiers = useMemo(() => {
    return DOSSIERS.filter((dossier) => {
      const matchesSearch =
        searchTerm === "" ||
        dossier.partnerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dossier.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dossier.narrative.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dossier.statutoryBasis.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDomain = selectedDomain === "ALL" || dossier.domain === selectedDomain;
      const matchesContinuity = selectedContinuity === "ALL" || dossier.continuity === selectedContinuity;
      const matchesTier = selectedTier === "ALL" || dossier.tier === selectedTier;

      return matchesSearch && matchesDomain && matchesContinuity && matchesTier;
    });
  }, [searchTerm, selectedDomain, selectedContinuity, selectedTier]);

  return (
    <div className="min-h-screen bg-[#DFDCD3] text-[#10243A] selection:bg-[#C5A15A] selection:text-[#10243A]">
      {/* HEADER SECTION */}
      <section className="relative bg-[#10243A] text-[#F7F5EF] pt-12 pb-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#C5A15A] overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A15A_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C5A15A]/20 border border-[#C5A15A]/40 text-[#C5A15A] text-xs font-semibold tracking-wider uppercase">
              <ShieldCheck className="w-4 h-4 text-[#C5A15A]" />
              Provenance-Graded Archival Registry
            </div>
            <div className="text-xs text-[#F7F5EF]/70 font-mono">
              Registry Status: Verified Pilot (Milestone 6A-1E)
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#F7F5EF] tracking-tight mb-4">
            Institutional Partnerships Observatory
          </h1>
          <p className="max-w-3xl text-base sm:text-lg text-[#F7F5EF]/90 font-sans leading-relaxed mb-8">
            An auditable public repository documenting the institutional, academic, inter-parliamentary, and international partnerships of the National Institute for Legislative and Democratic Studies (NILDS) under Prof. Abubakar O. Sulaiman.
          </p>

          {/* KEY METRICS SUMMARY */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#F7F5EF]/20">
            <div className="bg-[#10243A]/80 p-4 rounded-lg border border-[#C5A15A]/30">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#C5A15A]">6</div>
              <div className="text-xs text-[#F7F5EF]/80 font-medium">Pilot Dossiers</div>
            </div>
            <div className="bg-[#10243A]/80 p-4 rounded-lg border border-[#C5A15A]/30">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#C5A15A]">6</div>
              <div className="text-xs text-[#F7F5EF]/80 font-medium">Source-Documented Dossiers</div>
            </div>
            <div className="bg-[#10243A]/80 p-4 rounded-lg border border-[#C5A15A]/30">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#C5A15A]">5</div>
              <div className="text-xs text-[#F7F5EF]/80 font-medium">Partnership Domains</div>
            </div>
            <div className="bg-[#10243A]/80 p-4 rounded-lg border border-[#C5A15A]/30">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#C5A15A]">6</div>
              <div className="text-xs text-[#F7F5EF]/80 font-medium">Source-Linked Records</div>
            </div>
          </div>
        </div>
      </section>

      {/* PROVENANCE TIER TAXONOMY & EXPLANATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-[#EEECE5] rounded-xl p-6 shadow-sm border border-[#10243A]/10 mb-8">
          <h2 className="text-lg font-serif font-bold text-[#10243A] mb-3 flex items-center gap-2">
            <Info className="w-5 h-5 text-[#C5A15A]" />
            Provenance Grading Standard & Methodology
          </h2>
          <p className="text-sm text-[#10243A]/80 mb-4 font-sans leading-relaxed">
            Every entry in the Partnerships Observatory is evaluated using a rigorous three-tier provenance framework. Official institutional announcements support historical claims but do not establish that executed agreement copies were inspected:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-lg bg-[#10243A]/5 border-l-4 border-[#10243A]">
              <span className="font-bold text-[#10243A] block mb-1">Tier-A: Official Institutional Evidence</span>
              <span>Supported by relevant official institutional announcements, reports or documented agreements. Executed copies are identified separately where available.</span>
            </div>
            <div className="p-3.5 rounded-lg bg-[#C5A15A]/10 border-l-4 border-[#C5A15A]">
              <span className="font-bold text-[#10243A] block mb-1">Tier-B: Official Secondary Source</span>
              <span>Supported by published institutional communiques, conference proceedings, or official multilateral training logs.</span>
            </div>
            <div className="p-3.5 rounded-lg bg-amber-50 border-l-4 border-amber-500">
              <span className="font-bold text-amber-900 block mb-1">Tier-C: Unverified Assertion</span>
              <span>Media reports or uncorroborated public claims awaiting primary document index matching (None in current pilot).</span>
            </div>
          </div>
        </div>

        {/* SEARCH AND FILTER BAR */}
        <div className="bg-[#EEECE5] rounded-xl p-6 shadow-sm border border-[#10243A]/10 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#10243A]/50" />
              <input
                type="text"
                placeholder="Search dossiers by partner, record ID, or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#10243A]/20 bg-[#EEECE5]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A15A] focus:border-transparent transition-all"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#10243A]/60 hover:text-[#10243A]"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Domain Filter */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#10243A]/70 font-mono">Domain:</span>
                <select
                  value={selectedDomain}
                  onChange={(e) => setSelectedDomain(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-[#10243A]/20 bg-[#EEECE5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#C5A15A]"
                >
                  <option value="ALL">All Domains</option>
                  <option value="ACA">Academic (ACA)</option>
                  <option value="LEG">Legislative (LEG)</option>
                  <option value="INT">International (INT)</option>
                </select>
              </div>

              {/* Continuity Filter */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#10243A]/70 font-mono">Continuity:</span>
                <select
                  value={selectedContinuity}
                  onChange={(e) => setSelectedContinuity(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-[#10243A]/20 bg-[#EEECE5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#C5A15A]"
                >
                  <option value="ALL">All Continuity Types</option>
                  <option value="pre-2019-legacy-expanded">Pre-2019 (Expanded)</option>
                  <option value="pre-2019-legacy-continued">Pre-2019 (Continued)</option>
                  <option value="sulaiman-era-originated">Sulaiman Era (Originated)</option>
                  <option value="sulaiman-era-continued">Sulaiman Era (Substantially Expanded)</option>
                </select>
              </div>

              {/* Tier Filter */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#10243A]/70 font-mono">Tier:</span>
                <select
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-[#10243A]/20 bg-[#EEECE5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#C5A15A]"
                >
                  <option value="ALL">All Tiers</option>
                  <option value="Tier-A">Tier-A (Official Evidence)</option>
                  <option value="Tier-B">Tier-B (Secondary Source)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#10243A]/70 pt-3 border-t border-[#10243A]/10">
            <span>Showing <strong>{filteredDossiers.length}</strong> of <strong>{DOSSIERS.length}</strong> pilot dossiers</span>
            {(searchTerm || selectedDomain !== "ALL" || selectedContinuity !== "ALL" || selectedTier !== "ALL") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedDomain("ALL");
                  setSelectedContinuity("ALL");
                  setSelectedTier("ALL");
                }}
                className="text-[#C5A15A] hover:underline font-medium"
              >
                Reset All Filters
              </button>
            )}
          </div>
        </div>

        {/* DOSSIERS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredDossiers.map((dossier) => (
            <div
              key={dossier.id}
              className="bg-[#EEECE5] rounded-xl border border-[#10243A]/15 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-6">
                {/* CARD TOP META */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs font-bold text-[#10243A]/70 px-2.5 py-1 rounded bg-[#10243A]/5 border border-[#10243A]/10">
                    {dossier.id}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                      dossier.tier === "Tier-A"
                        ? "bg-[#10243A] text-[#F7F5EF] border-[#10243A]"
                        : "bg-[#C5A15A]/20 text-[#10243A] border-[#C5A15A]/40"
                    }`}
                  >
                    {dossier.tier}
                  </span>
                </div>

                {/* PARTNER TITLE */}
                <h3 className="text-xl font-serif font-bold text-[#10243A] group-hover:text-[#C5A15A] transition-colors mb-2 leading-snug">
                  {dossier.partnerName}
                </h3>

                {/* DOMAIN & CONTINUITY BADGES */}
                <div className="space-y-1.5 mb-4">
                  <div className="text-xs font-medium text-[#10243A]/80 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#C5A15A]" />
                    <span>{dossier.domainLabel}</span>
                  </div>
                  <div className="text-xs text-[#10243A]/70 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#10243A]/60" />
                    <span>{dossier.continuityLabel}</span>
                  </div>
                </div>

                {/* NARRATIVE SUMMARY */}
                <p className="text-xs text-[#10243A]/80 font-sans line-clamp-3 mb-4 leading-relaxed">
                  {dossier.narrative}
                </p>

                {/* EFFECTIVE DATES & INSTRUMENTS */}
                <div className="pt-3 border-t border-[#10243A]/10 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[#10243A]/70">
                    <span className="font-mono">Effective:</span>
                    <span className="font-semibold text-[#10243A]">{dossier.effectiveDates}</span>
                  </div>
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="text-[11px] font-mono text-[#10243A]/60 mr-1">Instruments:</span>
                    {dossier.instruments.map((inst) => (
                      <span
                        key={inst}
                        className="px-1.5 py-0.5 rounded bg-[#EEECE5]/70 border border-[#10243A]/15 text-[10px] font-mono text-[#10243A]"
                      >
                        {inst}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* CARD FOOTER ACTIONS */}
              <div className="px-6 py-4 bg-[#EEECE5]/70 border-t border-[#10243A]/15 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveModalDossier(dossier)}
                  className="text-xs font-semibold text-[#10243A] hover:text-[#C5A15A] inline-flex items-center gap-1 transition-colors"
                >
                  View Complete Dossier <ChevronRight className="w-3.5 h-3.5" />
                </button>

                {dossier.legacyUrl && (
                  <Link
                    href={dossier.legacyUrl}
                    className="text-xs font-semibold text-[#C5A15A] hover:underline inline-flex items-center gap-1"
                  >
                    Archive Page <ExternalLink className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* DETAILED DOSSIER MODAL */}
        {activeModalDossier && (
          <div className="fixed inset-0 z-50 bg-[#10243A]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#C5A15A]/40 text-[#10243A] relative">
              {/* MODAL HEADER */}
              <div className="sticky top-0 bg-[#10243A] text-[#F7F5EF] p-6 border-b-2 border-[#C5A15A] flex items-start justify-between gap-4 z-10">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#C5A15A]/20 border border-[#C5A15A]/40 text-[#C5A15A] font-bold">
                      {activeModalDossier.id}
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-[#F7F5EF] text-[#10243A] font-semibold">
                      {activeModalDossier.tier}
                    </span>
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-[#F7F5EF]">
                    {activeModalDossier.partnerName}
                  </h2>
                  <p className="text-xs text-[#F7F5EF]/80 font-sans mt-1">
                    {activeModalDossier.domainLabel} • {activeModalDossier.continuityLabel}
                  </p>
                </div>
                <button
                  onClick={() => setActiveModalDossier(null)}
                  className="p-2 rounded-lg bg-[#F7F5EF]/10 hover:bg-[#F7F5EF]/20 text-[#F7F5EF] transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* MODAL BODY */}
              <div className="p-6 space-y-6 font-sans">
                {/* STATUTORY BASIS */}
                <div className="bg-[#EEECE5] p-4 rounded-xl border border-[#10243A]/10">
                  <h4 className="text-xs font-mono uppercase font-bold text-[#10243A]/70 mb-1 flex items-center gap-1.5">
                    <FileCheck2 className="w-4 h-4 text-[#C5A15A]" />
                    Statutory & Authority Basis
                  </h4>
                  <p className="text-sm font-medium text-[#10243A]">
                    {activeModalDossier.statutoryBasis}
                  </p>
                </div>

                {/* HISTORICAL NARRATIVE */}
                <div>
                  <h4 className="text-sm font-serif font-bold text-[#10243A] mb-2">
                    Archival Summary & Institutional Context
                  </h4>
                  <p className="text-sm text-[#10243A]/80 leading-relaxed bg-[#E8E4D8] p-4 rounded-xl border border-[#10243A]/15">
                    {activeModalDossier.narrative}
                  </p>
                </div>

                {/* VERIFIABLE MILESTONES */}
                <div>
                  <h4 className="text-sm font-serif font-bold text-[#10243A] mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C5A15A]" />
                    Verifiable Chronological Milestones
                  </h4>
                  <div className="space-y-3">
                    {activeModalDossier.milestones.map((m, idx) => (
                      <div key={idx} className="flex gap-4 p-3.5 rounded-lg bg-[#EEECE5]/60 border border-[#10243A]/10">
                        <span className="font-mono text-xs font-bold text-[#C5A15A] whitespace-nowrap pt-0.5">
                          {m.date}
                        </span>
                        <div>
                          <h5 className="text-xs font-bold text-[#10243A] mb-0.5">{m.title}</h5>
                          <p className="text-xs text-[#10243A]/80 leading-normal">{m.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* PRIMARY SOURCE DOCUMENTS */}
                <div>
                  <h4 className="text-sm font-serif font-bold text-[#10243A] mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#C5A15A]" />
                    Primary Sources & Physical Archival Records
                  </h4>
                  <div className="space-y-2">
                    {activeModalDossier.primarySources.map((ps, idx) => (
                      <div key={idx} className="p-3 rounded-lg border border-[#10243A]/10 bg-white flex items-center justify-between text-xs">
                        <div>
                          <span className="font-bold text-[#10243A] block">{ps.title}</span>
                          <span className="text-[#10243A]/60 font-mono text-[11px]">{ps.reference}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-[#10243A]/5 border border-[#10243A]/10 text-[10px] font-mono font-semibold text-[#10243A]">
                          {ps.tier}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* VERIFIED OUTCOMES */}
                <div>
                  <h4 className="text-sm font-serif font-bold text-[#10243A] mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A15A]" />
                    Documented Developments & Commitments
                  </h4>
                  <ul className="space-y-2 text-xs text-[#10243A]/80">
                    {activeModalDossier.documentedDevelopments.map((out, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A15A] mt-1.5 shrink-0" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* MODAL FOOTER */}
              <div className="p-4 bg-[#EEECE5] border-t border-[#10243A]/10 flex justify-end gap-3 rounded-b-2xl">
                {activeModalDossier.legacyUrl && (
                  <Link
                    href={activeModalDossier.legacyUrl}
                    className="px-4 py-2 text-xs font-bold rounded-lg bg-[#10243A] text-[#F7F5EF] hover:bg-[#10243A]/90 transition-colors inline-flex items-center gap-1.5"
                  >
                    View Dedicated Archive Page <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
                <button
                  onClick={() => setActiveModalDossier(null)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#10243A]/20 bg-white hover:bg-gray-50 text-[#10243A] transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* FOOTER CALLOUT */}
      <section className="bg-[#10243A] text-[#F7F5EF] py-12 border-t-4 border-[#C5A15A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-serif font-bold text-[#F7F5EF] mb-3">
            Academic & Institutional Legacy Verification
          </h2>
          <p className="max-w-2xl mx-auto text-sm text-[#F7F5EF]/80 mb-6 font-sans">
            The Institutional Partnerships Observatory is maintained under strict historical accuracy protocols. Unverified statistics and unsourced metrics are strictly omitted.
          </p>
          <div className="inline-flex gap-4">
            <Link
              href="/library"
              className="px-5 py-2.5 rounded-lg bg-[#C5A15A] text-[#10243A] font-bold text-xs uppercase tracking-wider hover:bg-[#C5A15A]/90 transition-colors"
            >
              Explore Knowledge Vault
            </Link>
            <Link
              href="/impact"
              className="px-5 py-2.5 rounded-lg bg-[#10243A] text-[#F7F5EF] border border-[#C5A15A]/40 font-bold text-xs uppercase tracking-wider hover:bg-[#C5A15A]/20 transition-colors"
            >
              View Institutional Impact
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
