import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  FaArrowRight,
  FaBookOpen,
  FaCalendarAlt,
  FaGraduationCap,
  FaLandmark,
  FaLayerGroup,
  FaMicrophone,
} from "react-icons/fa"
import ArchiveSearch from "@/app/components/ArchiveSearch"
import { ARCHIVE_RECORDS } from "@/lib/archive-records"

export const metadata: Metadata = {
  title: "Archival Gateway",
  description:
    "Explore research publications, institutional milestones, speeches, programmes, historical records, and Knowledge Vault collections inside the Prof. Abubakar O. Sulaiman Digital Legacy Archive.",
}

const featuredCollections = [
  {
    title: "Knowledge Vault",
    eyebrow: "Programmes & Records",
    desc: "Browse the twelve documented archive modules spanning civic media, research, infrastructure, and postgraduate scholarship.",
    href: "/library",
    image: "/library-group.jpg",
    alt: "Researchers and participants documented in the archive Knowledge Vault",
  },
  {
    title: "CAEEP Executive Education",
    eyebrow: "Flagship Initiative",
    desc: "Explore the Centre for Advanced Executive Education Programme overview and 2026 executive training update.",
    href: "/initiatives/caeep",
    image: "/caeep-thumb.jpg",
    alt: "Centre for Advanced Executive Education Programme visual",
  },
  {
    title: "Speeches & Public Voice",
    eyebrow: "Lectures & Addresses",
    desc: "Access documented public lectures, keynote addresses, and civic governance engagements.",
    href: "/speeches",
    image: "/speeches-hero.jpg",
    alt: "Archival photograph from a public lecture and speech",
  },
  {
    title: "Living Timeline",
    eyebrow: "Chronology",
    desc: "Follow the archive across academic, ministerial, institutional, and philanthropic eras with audio narration.",
    href: "/timeline",
    image: "/timeline-banner.jpg",
    alt: "Chronological milestone banner of the digital archive",
  },
]

const archiveSections = [
  {
    title: "Research & Publications",
    description:
      "Scholarly outputs, policy studies, survey reports, and academic repository entries.",
    icon: <FaBookOpen aria-hidden="true" />,
    links: [
      { label: "Library Index", href: "/library-index" },
      { label: "Women in Governance Reader", href: "/library/women-in-governance" },
      { label: "National Elite Survey", href: "/library/national-elite-survey" },
      { label: "Security Analysis Centre (LeCeSA)", href: "/library/security-analysis-centre" },
      { label: "Academic Programmes", href: "/library/academic-programmes" },
    ],
  },
  {
    title: "Institutional Milestones",
    description:
      "Key organisational developments, campus infrastructure, and leadership reflections.",
    icon: <FaLandmark aria-hidden="true" />,
    links: [
      { label: "7 Years Milestone Dossier", href: "/news/7-years-milestone" },
      { label: "NILDS Permanent Site", href: "/library/nilds-permanent-site" },
      { label: "Institutional Reflection", href: "/library/institutional-reflection" },
      { label: "Strategic Planning Meeting", href: "/library/strategic-planning-meeting" },
      { label: "Major Projects & Initiatives", href: "/projects" },
    ],
  },
  {
    title: "Speeches & Lectures",
    description:
      "Public addresses, policy dialogues, academic lectures, and international engagements.",
    icon: <FaMicrophone aria-hidden="true" />,
    links: [
      { label: "Speeches Archive", href: "/speeches" },
      { label: "Federalism & Reform Lecture", href: "/news/federalism-lecture" },
      { label: "Oxford Strategy Session (2026)", href: "/news/oxford-2026" },
      { label: "Legislative Conference", href: "/library/legislative-conference" },
      { label: "Insights & Commentary", href: "/blog" },
    ],
  },
  {
    title: "Programmes & Initiatives",
    description:
      "Active and documented capacity-building, broadcast, youth, and partnership programmes.",
    icon: <FaGraduationCap aria-hidden="true" />,
    links: [
      { label: "CAEEP Initiative", href: "/initiatives/caeep" },
      { label: "CAEEP 2026 Update", href: "/news/caeep-2026" },
      { label: "AfCFTA Capacity Building", href: "/news/afcfta-2026" },
      { label: "National Quiz Competition", href: "/library/national-quiz-competition" },
      { label: "Democracy Radio Workshop", href: "/library/democracy-radio-workshop" },
      { label: "UNIBEN Partnership", href: "/library/uniben-partnership" },
    ],
  },
  {
    title: "Historical Records",
    description:
      "Biographical foundations, chronology, honours, reflections, and personal accounts.",
    icon: <FaCalendarAlt aria-hidden="true" />,
    links: [
      { label: "Biography", href: "/about/biography" },
      { label: "Living Timeline", href: "/timeline" },
      { label: "Legacy Wall", href: "/legacy-wall" },
      { label: "Retrospective", href: "/retrospective" },
      { label: "Quotes & Philosophy", href: "/quotes" },
      { label: "Voices of Amana", href: "/testimonials" },
    ],
  },
  {
    title: "Knowledge Vault Materials",
    description:
      "Cross-cutting thematic views, impact records, and showcase modules across the repository.",
    icon: <FaLayerGroup aria-hidden="true" />,
    links: [
      { label: "All Vault Modules", href: "/library" },
      { label: "Innovation Showcase", href: "/library/innovation-showcase" },
      { label: "Impact Dashboard", href: "/impact" },
      { label: "Visionary Reformer", href: "/themes/visionary-reformer" },
      { label: "Institutional Builder", href: "/themes/institutional-builder" },
      { label: "Global Connector", href: "/themes/global-connector" },
    ],
  },
]

export default function ArchiveLandingPage() {
  return (
    <div className="bg-heritage-navy text-heritage-ivory min-h-screen">
      {/* Header */}
      <section className="border-b border-heritage-gold/20 bg-[radial-gradient(ellipse_at_top_right,rgba(25,54,83,0.9)_0%,rgba(16,36,58,1)_62%,rgba(11,25,40,1)_100%)] py-16 sm:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="w-8 h-px bg-heritage-gold" />
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-heritage-gold">
                Archival Gateway
              </p>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-heritage-ivory">
              Prof. Abubakar O. Sulaiman Digital Legacy Archive
            </h1>
            <p className="mt-5 text-base sm:text-lg text-heritage-ivory-muted leading-relaxed">
              A curated gateway connecting existing research records, speeches, institutional
              milestones, programmes, and historical documentation under{" "}
              <span className="italic text-heritage-gold-soft">The Sulaiman Standard</span>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link href="/library" className="btn-primary group">
                Enter Knowledge Vault
                <FaArrowRight
                  aria-hidden="true"
                  className="text-xs group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link href="/library-index" className="btn-secondary">
                Open Library Index
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Searchable Archive Index */}
      <section className="max-w-7xl mx-auto px-6 py-12 sm:py-16">
        <ArchiveSearch records={ARCHIVE_RECORDS} />
      </section>

      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-6 py-16 sm:py-20">
        <div className="max-w-2xl mb-10">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-heritage-gold mb-2.5">
            Featured Access Points
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-heritage-ivory">
            Core Collections
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCollections.map((collection) => (
            <Link
              key={collection.href}
              href={collection.href}
              className="heritage-card group flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] bg-heritage-navy-deep border-b border-heritage-gold/20 overflow-hidden">
                <Image
                  src={collection.image}
                  alt={collection.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-heritage-gold mb-2">
                  {collection.eyebrow}
                </p>
                <h3 className="font-serif text-xl font-semibold text-heritage-ivory group-hover:text-heritage-gold-soft transition-colors mb-2.5">
                  {collection.title}
                </h3>
                <p className="text-sm text-heritage-ivory-muted leading-relaxed mb-5">
                  {collection.desc}
                </p>
                <span className="mt-auto pt-4 border-t border-heritage-gold/15 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-heritage-ivory-subtle group-hover:text-heritage-gold transition-colors">
                  Open Collection
                  <FaArrowRight
                    aria-hidden="true"
                    className="text-[10px] group-hover:translate-x-1 transition-transform"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Complete Section Directory */}
      <section className="bg-heritage-navy-deep/75 border-y border-heritage-gold/18 py-16 sm:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-heritage-gold mb-2.5">
              Archive Directory
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-heritage-ivory mb-4">
              Browse by Record Category
            </h2>
            <p className="text-sm sm:text-base text-heritage-ivory-muted leading-relaxed">
              Navigate directly to existing archival records, dossiers, lectures, and thematic
              pages across the repository.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {archiveSections.map((section) => (
              <div key={section.title} className="heritage-surface p-6 sm:p-7 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 shrink-0 border border-heritage-gold/30 bg-heritage-navy flex items-center justify-center text-heritage-gold">
                    {section.icon}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-heritage-ivory leading-snug">
                    {section.title}
                  </h3>
                </div>
                <p className="text-sm text-heritage-ivory-muted leading-relaxed mb-5">
                  {section.description}
                </p>
                <ul className="space-y-2 mt-auto pt-4 border-t border-heritage-gold/15">
                  {section.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between gap-2 text-sm text-heritage-ivory-muted hover:text-heritage-gold transition-colors py-1"
                      >
                        <span>{item.label}</span>
                        <FaArrowRight
                          aria-hidden="true"
                          className="text-[10px] text-heritage-ivory-subtle group-hover:text-heritage-gold group-hover:translate-x-0.5 transition-all shrink-0"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 border-l-2 border-heritage-gold bg-heritage-navy-light/60 border-y border-r border-y-heritage-gold/18 border-r-heritage-gold/18 p-6 max-w-4xl">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-heritage-gold mb-2">
              Editorial &amp; Verification Status
            </h3>
            <p className="text-sm text-heritage-ivory-muted leading-relaxed">
              This gateway consolidates existing archive routes curated independently under{" "}
              <span className="text-heritage-ivory font-medium">Hawea Heritage</span>. A unified
              searchable research catalogue with formal source citations and verification flags is
              scheduled for the next modernisation phase.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
