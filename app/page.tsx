"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { MotionConfig, motion } from "framer-motion"
import {
  FaArrowRight,
  FaAward,
  FaBookOpen,
  FaCalendarAlt,
  FaChartLine,
  FaGavel,
  FaGraduationCap,
  FaHandshake,
  FaLandmark,
  FaBuilding,
  FaMicrophone,
  FaNewspaper,
  FaSearch,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa"

const achievements = [
  {
    value: "11th",
    label: "National Quiz Competition (Nov 2026)",
    detail: "Grand finale 9 Nov 2026: Model Secondary School, Akure won (75%, ₦1,000,000). Source: nilds.gov.ng.",
    href: "/library/national-quiz-competition",
    icon: <FaUsers aria-hidden="true" />,
  },
  {
    value: "5 PhDs",
    label: "Staff academic advancement (2026)",
    detail: "Five NILDS staff obtained PhDs while serving the Institute. Announced 26 Aug 2026.",
    href: "/library/academic-programmes",
    icon: <FaGraduationCap aria-hidden="true" />,
  },
  {
    value: "131",
    label: "FULOKOJA–NILDS PhD matriculants",
    detail: "Of 191 postgraduate matriculants (26 Aug 2026); 318 cumulative PhD admissions since Aug 2022.",
    href: "/library/academic-programmes",
    icon: <FaBookOpen aria-hidden="true" />,
  },
  {
    value: "Dec 2026",
    label: "Staff excellence celebration",
    detail: "Best Staff: Mr Aminu Dole (car award); Academic Staff: Mr Obot Etimbuk. Source: nilds.gov.ng.",
    href: "/news/7-years-milestone",
    icon: <FaAward aria-hidden="true" />,
  },
]

const pathways = [
  {
    title: "The Life of Stewardship Standard",
    eyebrow: "Biography",
    desc: "Trace the academic, public service, family, and philanthropic foundations behind the archive.",
    href: "/about/biography",
    image: "/biography-hero.jpg",
    alt: "Prof. Abubakar O. Sulaiman seated in his library office",
    icon: <FaGraduationCap aria-hidden="true" />,
  },
  {
    title: "Impact Pillars",
    eyebrow: "Leadership Themes",
    desc: "Explore the five clear pillars: reform, academia, inclusion, institution-building, and global partnership.",
    href: "/themes/visionary-reformer",
    image: "/theme-institutional-hero.jpg",
    alt: "Institutional leadership and reform programme archive",
    icon: <FaLandmark aria-hidden="true" />,
  },
  {
    title: "Knowledge Vault",
    eyebrow: "Library",
    desc: "Browse programmes, publications, media, partnerships, research, and institutional milestones.",
    href: "/library",
    image: "/library-group.jpg",
    alt: "Archive library and research community gathering",
    icon: <FaBookOpen aria-hidden="true" />,
  },
  {
    title: "Living Timeline",
    eyebrow: "Journey",
    desc: "Follow the phases of scholarship, governance, NILDS transformation, and civic impact.",
    href: "/timeline",
    image: "/timeline-banner.jpg",
    alt: "Chronological milestone banner from the digital archive",
    icon: <FaCalendarAlt aria-hidden="true" />,
  },
]

const spotlights = [
  {
    title: "Director-General's Social and Sports Day",
    tag: "Workers' Day 2026",
    date: "1 May 2026",
    image: "/spotlight/workers-day-aerobics.jpeg",
    href: "/testimonials",
    fit: "cover" as const,
    summary:
      "Staff wellness, collegiality, and shared institutional purpose documented during the May 2026 Workers' Day gathering.",
  },
  {
    title: "Build and Secure the Future Today",
    tag: "Children's Day 2026",
    date: "25 May 2026",
    image: "/spotlight/children-day-bsft.jpeg",
    href: "/themes/inclusive-leader",
    fit: "contain" as const,
  },
  {
    title: "CAEEP Virtual Open Day",
    tag: "Executive Education",
    date: "13 May 2026",
    image: "/spotlight/caeep-virtual-open-day-retouched.png",
    href: "/news/caeep-2026",
    fit: "contain" as const,
  },
  {
    title: "Menstrual Hygiene Day Outreach",
    tag: "Community Development",
    date: "21 May 2026",
    image: "/spotlight/menstrual-hygiene-retouched.png",
    href: "/themes/inclusive-leader",
    fit: "contain" as const,
  },
  {
    title: "Security Sector Financing Lecture",
    tag: "Sabbatical Valedictory Lecture",
    date: "14 May 2026",
    image: "/spotlight/security-financing-lecture.jpeg",
    href: "/news/federalism-lecture",
    fit: "contain" as const,
  },
]

const cultureMoments = [
  {
    title: "Wellness as institutional strength",
    image: "/spotlight/workers-day-aerobics.jpeg",
    desc: "Workers' Day became a visible statement that public institutions are powered by people, morale, and shared purpose.",
  },
  {
    title: "Leadership without distance",
    image: "/spotlight/workers-day-prize-presentation.jpeg",
    desc: "The DG's presence in staff activities turned recognition into a culture-building instrument.",
  },
  {
    title: "Teams beyond departments",
    image: "/spotlight/workers-day-board-games.jpeg",
    desc: "Recreation, board games, and friendly competition created informal bonds across professional lines.",
  },
]

const caeepHighlights = [
  "16 short executive courses",
  "6 professional certifications",
  "3–4 day leadership intensives",
  "4 months to 3 years certification pathways",
]

interface BriefingItem {
  title: string
  category: string
  location: string
  image: string
  href: string
  desc: string
}

const briefings: BriefingItem[] = [
  {
    title: "7 Years in Office",
    category: "Institutional",
    location: "NILDS",
    image: "/news/7-years-award.jpg",
    href: "/news/7-years-milestone",
    desc: "Celebrating a legacy of academic architecture and legislative reform.",
  },
  {
    title: "AfCFTA Capacity Building",
    category: "Global",
    location: "Abuja",
    image: "/news/afcfta-2026.jpg",
    href: "/news/afcfta-2026",
    desc: "Translating Africa's economic integration into practical legislative readiness.",
  },
  {
    title: "Oxford Strategy Session",
    category: "Global",
    location: "United Kingdom",
    image: "/news/oxford-group.jpg",
    href: "/news/oxford-2026",
    desc: "Positioning NILDS in world-class governance and executive education conversations.",
  },
  {
    title: "Federalism and Reform Dialogue",
    category: "National",
    location: "Abuja",
    image: "/news/federalism-lecture.jpg",
    href: "/news/federalism-lecture",
    desc: "Interrogating Nigeria's federal structure through scholarship and public policy.",
  },
  {
    title: "Executive Education Pathway",
    category: "Training",
    location: "NILDS",
    image: "/news/caeep-2026.jpg",
    href: "/news/caeep-2026",
    desc: "Strengthening leadership capacity through advanced certification and civic learning.",
  },
]

const filters = ["All", "Global", "National", "Training", "Institutional"]

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("All")
  const filteredBriefings =
    activeFilter === "All" ? briefings : briefings.filter((item) => item.category === activeFilter)

  const featuredSpotlight = spotlights[0]
  const secondarySpotlights = spotlights.slice(1)

  const showLeadBriefing = activeFilter === "All" && filteredBriefings.length === 5
  const leadBriefing = showLeadBriefing ? filteredBriefings[0] : null
  const gridBriefings = showLeadBriefing ? filteredBriefings.slice(1) : filteredBriefings

  const briefingGridCols =
    gridBriefings.length === 1
      ? "grid-cols-1 max-w-xl"
      : gridBriefings.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : gridBriefings.length === 3
          ? "grid-cols-1 md:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"

  return (
    <MotionConfig reducedMotion="user">
      <div className="heritage-home bg-heritage-navy text-heritage-ivory min-h-screen overflow-x-clip">
        {/* 1. EDITORIAL HERO SECTION */}
        <section className="relative overflow-hidden border-b border-heritage-gold/20 bg-[radial-gradient(ellipse_at_top_right,rgba(25,54,83,0.92)_0%,rgba(16,36,58,1)_58%,rgba(11,25,40,1)_100%)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-heritage-gold/45 to-transparent"
          />

          <div className="max-w-7xl mx-auto px-6 py-14 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="lg:col-span-7"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span aria-hidden="true" className="w-10 h-px bg-heritage-gold shrink-0" />
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-heritage-gold">
                    Digital Legacy Archive
                  </p>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-heritage-gold border border-heritage-gold/30 px-3 py-1 rounded-full">
                    2027 Heritage Edition
                  </span>
                </div>

                <h1 className="font-serif font-semibold text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] tracking-[-0.02em] leading-[1.06] text-heritage-ivory">
                  Prof. Abubakar
                  <span className="block text-heritage-gold-soft mt-1">O. Sulaiman</span>
                </h1>

                <p className="mt-7 text-base sm:text-lg lg:text-[1.18rem] text-heritage-ivory-muted max-w-xl leading-relaxed font-normal">
                  Academic architect. Legislative reformer. Institutional builder. A living archival
                  record of the Stewardship Standard in Nigerian governance.
                </p>

                <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
                  <Link href="/timeline" className="btn-primary group">
                    Explore the Journey
                    <FaArrowRight
                      aria-hidden="true"
                      className="text-xs group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                  <Link href="/impact" className="btn-secondary">
                    View Impact Dashboard
                  </Link>
                </div>

                <div className="mt-10 pt-6 border-t border-heritage-gold/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-heritage-ivory-subtle">
                  <span className="uppercase tracking-[0.2em] text-heritage-gold-soft font-medium">
                    The Sulaiman Standard
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline text-heritage-gold/45">
                    •
                  </span>
                  <span>Curated scholarship, speeches, and institutional records</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: "easeOut" }}
                className="lg:col-span-5"
              >
                <figure className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -inset-3 border border-heritage-gold/20 pointer-events-none"
                  />
                  <div className="relative bg-heritage-navy-deep border border-heritage-gold/35 shadow-[0_28px_60px_-28px_rgba(5,12,22,0.9)] overflow-hidden">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1b1d1f]">
                      <Image
                        src="/stand alone.jpg"
                        alt="Studio profile portrait of Professor Abubakar O. Sulaiman"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover object-[50%_75%]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-heritage-navy-deep/75 via-transparent to-heritage-navy-deep/15"
                      />
                    </div>
                    <figcaption className="px-5 py-4 bg-heritage-navy-deep border-t border-heritage-gold/20 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-serif text-sm font-medium text-heritage-ivory leading-snug">
                          Prof. Abubakar O. Sulaiman
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-heritage-ivory-subtle mt-0.5">
                          Archival Portrait
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-8 h-px bg-heritage-gold/60 shrink-0"
                      />
                    </figcaption>
                  </div>
                </figure>
              </motion.div>
            </div>
          </div>
        </section>

        {/* RESEARCH DISCOVERY PANEL */}
        <section className="px-6 pt-16 pb-12 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-heritage-ivory tracking-tight leading-tight mb-4">
              Research Discovery
            </h2>
            <p className="text-sm sm:text-base text-heritage-ivory-muted max-w-2xl mx-auto leading-relaxed">
              Explore the documented academic, institutional, legislative, humanitarian and public-service legacy
              through curated entry points to the archive.
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mb-12">
            <Link
              href="/library"
              className="heritage-card group flex flex-col justify-between p-6 sm:p-8 h-full"
            >
              <div className="w-10 h-10 bg-heritage-gold/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-heritage-gold/20 transition-colors">
                <FaBookOpen className="w-5 h-5 text-heritage-gold" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-heritage-ivory leading-tight group-hover:text-heritage-gold transition-colors">
                Research & Publications
              </h3>
              <p className="text-sm sm:text-base text-heritage-ivory-muted mt-3 leading-relaxed">
                Peer-reviewed research, landmark publications and legislative briefs shaping reform dialogue.
              </p>
            </Link>

            <Link
              href="/news/7-years-milestone"
              className="heritage-card group flex flex-col justify-between p-6 sm:p-8 h-full"
            >
              <div className="w-10 h-10 bg-heritage-gold/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-heritage-gold/20 transition-colors">
                <FaBuilding className="w-5 h-5 text-heritage-gold" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-heritage-ivory leading-tight group-hover:text-heritage-gold transition-colors">
                Institutional Impact
              </h3>
              <p className="text-sm sm:text-base text-heritage-ivory-muted mt-3 leading-relaxed">
                Seven years of transformative leadership, institutional records and development milestones.
              </p>
            </Link>

            <Link
              href="/speeches"
              className="heritage-card group flex flex-col justify-between p-6 sm:p-8 h-full"
            >
              <div className="w-10 h-10 bg-heritage-gold/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-heritage-gold/20 transition-colors">
                <FaMicrophone className="w-5 h-5 text-heritage-gold" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-heritage-ivory leading-tight group-hover:text-heritage-gold transition-colors">
                Speeches & Lectures
              </h3>
              <p className="text-sm sm:text-base text-heritage-ivory-muted mt-3 leading-relaxed">
                Conference addresses, public lectures and keynote remarks across governance and policy.
              </p>
            </Link>

            <Link
              href="/timeline"
              className="heritage-card group flex flex-col justify-between p-6 sm:p-8 h-full"
            >
              <div className="w-10 h-10 bg-heritage-gold/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-heritage-gold/20 transition-colors">
                <FaChartLine className="w-5 h-5 text-heritage-gold" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-heritage-ivory leading-tight group-hover:text-heritage-gold transition-colors">
                Living Timeline
              </h3>
              <p className="text-sm sm:text-base text-heritage-ivory-muted mt-3 leading-relaxed">
                A chronological journey from academic foundation to institutional transformation.
              </p>
            </Link>

            <Link
              href="/library"
              className="heritage-card group flex flex-col justify-between p-6 sm:p-8 h-full"
            >
              <div className="w-10 h-10 bg-heritage-gold/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-heritage-gold/20 transition-colors">
                <FaShieldAlt className="w-5 h-5 text-heritage-gold" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-heritage-ivory leading-tight group-hover:text-heritage-gold transition-colors">
                Knowledge Vault
              </h3>
              <p className="text-sm sm:text-base text-heritage-ivory-muted mt-3 leading-relaxed">
                Curated collections, theses, broadcasts and archival materials for researchers.
              </p>
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/archive"
              className="flex items-center justify-center gap-2 border border-heritage-gold hover:bg-heritage-gold hover:text-heritage-navy transition-colors duration-300 rounded-lg px-8 sm:px-10 py-4 sm:py-5 font-serif text-lg sm:text-xl font-semibold tracking-tight"
            >
              <FaSearch className="w-5 h-5" aria-hidden="true" />
              Search the Archive
            </Link>
          </div>
        </section>

        {/* 2. INSTITUTIONAL MILESTONE RECORD */}
        <section className="px-6 pt-16 pb-8 max-w-7xl mx-auto">
          <Link
            href="/news/7-years-milestone"
            className="heritage-surface group grid grid-cols-1 md:grid-cols-12 overflow-hidden hover:border-heritage-gold/55 transition-colors duration-300"
          >
            <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-[300px] border-b md:border-b-0 md:border-r border-heritage-gold/20 overflow-hidden bg-heritage-navy-deep">
              <Image
                src="/news/7-years-award.jpg"
                alt="Professor Abubakar O. Sulaiman speaking at the 7 Years of Leadership milestone event"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover object-top group-hover:scale-[1.025] transition-transform duration-700"
              />
            </div>

            <div className="md:col-span-7 p-7 sm:p-9 lg:p-12 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-heritage-gold mb-4">
                <FaAward aria-hidden="true" className="text-sm shrink-0" />
                <span>Institutional Legacy</span>
                <span aria-hidden="true" className="text-heritage-gold/45">
                  /
                </span>
                <span className="text-heritage-ivory-subtle">Latest Milestone</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-heritage-ivory tracking-tight leading-tight group-hover:text-heritage-gold-soft transition-colors">
                7 Years of Transformative Leadership
              </h2>

              <p className="text-sm sm:text-base text-heritage-ivory-muted mt-4 max-w-xl leading-relaxed">
                Documenting Prof. Abubakar O. Sulaiman&apos;s tenure at NILDS — a formal record of
                academic architecture, institutional development, and legislative reform.
              </p>

              <div className="mt-7 pt-5 border-t border-heritage-gold/15 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-heritage-gold group-hover:text-heritage-gold-soft transition-colors">
                Access Executive Dossier
                <FaArrowRight
                  aria-hidden="true"
                  className="group-hover:translate-x-1.5 transition-transform"
                />
              </div>
            </div>
          </Link>
        </section>

        {/* 3. ARCHIVE HIGHLIGHTS */}
        <section className="px-6 py-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {achievements.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="heritage-card group flex flex-col p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="w-10 h-10 border border-heritage-gold/30 bg-heritage-navy flex items-center justify-center text-heritage-gold text-base">
                    {item.icon}
                  </span>
                  <FaArrowRight
                    aria-hidden="true"
                    className="text-xs text-heritage-ivory-subtle group-hover:text-heritage-gold group-hover:translate-x-1 transition-all"
                  />
                </div>
                <div className="font-serif text-3xl lg:text-4xl font-semibold tracking-tight text-heritage-ivory tabular-nums">
                  {item.value}
                </div>
                <div className="text-sm font-semibold text-heritage-gold-soft mt-1.5">
                  {item.label}
                </div>
                <p className="text-sm text-heritage-ivory-muted leading-relaxed mt-3">
                  {item.detail}
                </p>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-xs text-heritage-ivory-subtle">
            Summary highlights reflect compiled archive entries; quantitative citations are queued
            for independent source verification in the research index.
          </p>
        </section>

        {/* 4. BROWSE BY PURPOSE */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <SectionHeader
            kicker="Start Here"
            title="Browse the Archive by Purpose"
            desc="Direct pathways into biography, institutional impact, the knowledge library, and the chronological record."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {pathways.map((path) => (
              <Link
                key={path.title}
                href={path.href}
                className="heritage-card group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-heritage-navy-deep border-b border-heritage-gold/20">
                  <Image
                    src={path.image}
                    alt={path.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-heritage-gold mb-3">
                    <span className="text-sm">{path.icon}</span>
                    <span>{path.eyebrow}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-heritage-ivory tracking-tight leading-snug mb-3 group-hover:text-heritage-gold-soft transition-colors">
                    {path.title}
                  </h3>
                  <p className="text-sm text-heritage-ivory-muted leading-relaxed mb-6">
                    {path.desc}
                  </p>
                  <span className="mt-auto pt-4 border-t border-heritage-gold/15 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-heritage-ivory-muted group-hover:text-heritage-gold transition-colors">
                    Open Section
                    <FaArrowRight
                      aria-hidden="true"
                      className="text-[11px] group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. RECENT PROGRAMMES AND SIGNALS */}
        <section className="bg-heritage-navy-deep/75 border-y border-heritage-gold/18 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
              <SectionHeader
                kicker="May 2026 Spotlight"
                title="Recent Programmes and Signals"
                desc="Programme photography and archival flyers presented cleanly with titles and metadata in dedicated reading areas."
                compact
              />
              <Link href="/blog" className="btn-secondary shrink-0 self-start lg:self-auto">
                See Insights
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Featured photograph card */}
              <Link
                href={featuredSpotlight.href}
                className="heritage-card lg:col-span-12 group grid grid-cols-1 md:grid-cols-12 overflow-hidden"
              >
                <div className="md:col-span-7 relative aspect-[3/2] md:aspect-auto md:min-h-[340px] bg-heritage-navy-deep border-b md:border-b-0 md:border-r border-heritage-gold/20 overflow-hidden">
                  <Image
                    src={featuredSpotlight.image}
                    alt={featuredSpotlight.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 58vw"
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
                  />
                </div>
                <div className="md:col-span-5 p-7 sm:p-9 flex flex-col justify-center bg-heritage-navy-light">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-heritage-gold mb-3">
                    <FaNewspaper aria-hidden="true" />
                    <span>{featuredSpotlight.tag}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-heritage-ivory leading-snug group-hover:text-heritage-gold-soft transition-colors">
                    {featuredSpotlight.title}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-heritage-ivory-subtle mt-2">
                    {featuredSpotlight.date}
                  </p>
                  <p className="text-sm text-heritage-ivory-muted leading-relaxed mt-5">
                    {featuredSpotlight.summary}
                  </p>
                  <span className="mt-7 pt-4 border-t border-heritage-gold/15 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-heritage-gold group-hover:text-heritage-gold-soft transition-colors">
                    View Record
                    <FaArrowRight
                      aria-hidden="true"
                      className="text-[11px] group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </Link>

              {/* Flyer cards with clean media mats and dedicated text areas */}
              {secondarySpotlights.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="heritage-card lg:col-span-3 sm:col-span-6 group flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[4/5] bg-heritage-navy-deep border-b border-heritage-gold/20 overflow-hidden p-3">
                    <div className="relative w-full h-full">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1 bg-heritage-navy-light">
                    <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-heritage-gold mb-2">
                      {item.tag}
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-heritage-ivory leading-snug group-hover:text-heritage-gold-soft transition-colors">
                      {item.title}
                    </h3>
                    <div className="mt-auto pt-4 flex items-center justify-between gap-2 text-xs text-heritage-ivory-subtle">
                      <span>{item.date}</span>
                      <FaArrowRight
                        aria-hidden="true"
                        className="text-[11px] text-heritage-gold/80 group-hover:text-heritage-gold group-hover:translate-x-1 transition-all"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 6. EXECUTIVE EDUCATION (CAEEP) */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <SectionHeader
                kicker="Executive Education"
                title="CAEEP as a continental leadership pathway"
                desc="The Centre for Advanced Executive Education Programme documents how the archive extends from remembrance into active institutional capacity building."
                compact
              />
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
                {caeepHighlights.map((item) => (
                  <li
                    key={item}
                    className="border border-heritage-gold/22 bg-heritage-navy-light/90 px-4 py-3.5 text-sm font-medium text-heritage-ivory leading-snug"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3.5 mt-8">
                <Link href="/initiatives/caeep" className="btn-primary group">
                  Explore CAEEP
                  <FaArrowRight
                    aria-hidden="true"
                    className="text-xs group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link href="/news/caeep-2026" className="btn-secondary">
                  View 2026 Update
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="heritage-surface sm:row-span-2 p-3 flex items-center justify-center bg-heritage-navy-deep">
                <div className="relative w-full aspect-[1/2] max-h-[540px]">
                  <Image
                    src="/spotlight/caeep-programme-retouched.png"
                    alt="CAEEP courses and certifications brochure"
                    fill
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="heritage-surface p-3 flex items-center justify-center bg-heritage-navy-deep">
                <div className="relative w-full aspect-[4/5]">
                  <Image
                    src="/spotlight/caeep-virtual-open-day-retouched.png"
                    alt="CAEEP virtual open day announcement"
                    fill
                    sizes="(max-width: 1024px) 100vw, 28vw"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="heritage-surface p-3 flex items-center justify-center bg-heritage-navy-deep">
                <div className="relative w-full aspect-[4/5]">
                  <Image
                    src="/spotlight/caeep-fees-overview.jpeg"
                    alt="CAEEP fees and registration overview"
                    fill
                    sizes="(max-width: 1024px) 100vw, 28vw"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. HUMAN-CENTRED LEADERSHIP */}
        <section className="bg-heritage-navy-deep/75 border-y border-heritage-gold/18 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
              <div className="lg:col-span-7">
                <SectionHeader
                  kicker="Human-Centred Leadership"
                  title="Workers' Day as institutional culture"
                  desc="An institutional archive records not only policy milestones, but the culture behind them: staff morale, cohesion, dignity of labour, and a workplace where people feel seen."
                  compact
                />
              </div>
              <div className="lg:col-span-5">
                <blockquote className="border-l-2 border-heritage-gold bg-heritage-navy-light/70 border-y border-r border-y-heritage-gold/18 border-r-heritage-gold/18 p-6">
                  <p className="text-sm sm:text-base text-heritage-ivory-muted leading-relaxed">
                    The May 2026 Workers&apos; Day activities preserve an essential layer of the
                    record: Prof. Sulaiman as a culture-builder connecting institutional performance
                    with staff wellbeing.
                  </p>
                </blockquote>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cultureMoments.map((item) => (
                <article key={item.title} className="heritage-card group overflow-hidden flex flex-col">
                  <div className="relative aspect-[3/2] overflow-hidden bg-heritage-navy-deep border-b border-heritage-gold/20">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="font-serif text-xl font-semibold text-heritage-ivory tracking-tight mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-heritage-ivory-muted leading-relaxed">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. INSTITUTIONAL INFRASTRUCTURE & MEDIA */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <span aria-hidden="true" className="w-8 h-px bg-heritage-gold" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-heritage-gold">
                  Institutional Milestone
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-heritage-ivory tracking-tight leading-tight mb-6">
                Bridging democracy through media, research, and executive education.
              </h2>
              <p className="text-heritage-ivory-muted text-base sm:text-lg mb-8 leading-relaxed">
                From Democracy Radio 104.9 FM to LeCeSA and CAEEP, the archive highlights enduring
                institutional structures alongside key policy and civic engagements.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <MilestoneLink
                  href="/library/democracy-radio-workshop"
                  icon={<FaMicrophone aria-hidden="true" />}
                  title="Radio Archive"
                />
                <MilestoneLink
                  href="/library/security-analysis-centre"
                  icon={<FaGavel aria-hidden="true" />}
                  title="LeCeSA Hub"
                />
                <MilestoneLink
                  href="/initiatives/caeep"
                  icon={<FaHandshake aria-hidden="true" />}
                  title="CAEEP Initiative"
                />
                <MilestoneLink
                  href="/library/women-in-governance"
                  icon={<FaAward aria-hidden="true" />}
                  title="Women in Governance"
                />
              </div>
            </div>

            <figure className="lg:col-span-6 heritage-surface overflow-hidden">
              <div className="relative aspect-[16/9] bg-heritage-navy-deep border-b border-heritage-gold/20 overflow-hidden">
                <Image
                  src="/1library-radio.jpg"
                  alt="Democracy Radio 104.9 FM broadcast studio and archive"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-6 py-5 bg-heritage-navy-light flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <p className="text-[10px] text-heritage-gold uppercase tracking-[0.22em] font-semibold mb-1">
                    Featured Legacy
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-heritage-ivory">
                    Democracy Radio 104.9 FM
                  </h3>
                </div>
                <Link
                  href="/library/democracy-radio-workshop"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-heritage-gold hover:text-heritage-gold-soft transition-colors shrink-0"
                >
                  Open Archive
                  <FaArrowRight aria-hidden="true" className="text-[11px]" />
                </Link>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 9. EXECUTIVE BRIEFINGS */}
        <section className="py-20 px-6 max-w-7xl mx-auto border-t border-heritage-gold/18">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
            <SectionHeader
              kicker="Current Archive"
              title="Executive Briefings"
              desc="Curated briefings documenting recent programmes, global engagements, and national policy dialogues."
              compact
            />
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter briefings">
              {filters.map((filterOption) => {
                const isActive = activeFilter === filterOption
                return (
                  <button
                    key={filterOption}
                    type="button"
                    onClick={() => setActiveFilter(filterOption)}
                    aria-pressed={isActive}
                    className={`px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors border ${
                      isActive
                        ? "bg-heritage-gold border-heritage-gold text-heritage-navy"
                        : "bg-heritage-navy-light border-heritage-gold/25 text-heritage-ivory-muted hover:border-heritage-gold hover:text-heritage-ivory"
                    }`}
                  >
                    {filterOption}
                  </button>
                )
              })}
            </div>
          </div>

          {leadBriefing && (
            <Link
              href={leadBriefing.href}
              className="heritage-card group grid grid-cols-1 md:grid-cols-12 overflow-hidden mb-6"
            >
              <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:min-h-[250px] bg-heritage-navy-deep border-b md:border-b-0 md:border-r border-heritage-gold/20 overflow-hidden">
                <Image
                  src={leadBriefing.image}
                  alt={leadBriefing.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <div className="md:col-span-7 p-7 sm:p-8 flex flex-col justify-center">
                <div className="flex items-center justify-between gap-4 text-[11px] tracking-[0.2em] uppercase border-b border-heritage-gold/15 pb-3 mb-4">
                  <span className="text-heritage-ivory-subtle">{leadBriefing.location}</span>
                  <span className="text-heritage-gold font-semibold">{leadBriefing.category}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-heritage-ivory mb-3 group-hover:text-heritage-gold-soft transition-colors">
                  {leadBriefing.title}
                </h3>
                <p className="text-sm sm:text-base text-heritage-ivory-muted leading-relaxed max-w-xl">
                  {leadBriefing.desc}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-heritage-gold group-hover:text-heritage-gold-soft transition-colors">
                  Read Briefing
                  <FaArrowRight
                    aria-hidden="true"
                    className="text-[11px] group-hover:translate-x-1 transition-transform"
                  />
                </span>
              </div>
            </Link>
          )}

          <div className={`grid ${briefingGridCols} gap-5`}>
            {gridBriefings.map((item) => (
              <BriefingCard key={item.title} item={item} />
            ))}
          </div>
        </section>
      </div>
    </MotionConfig>
  )
}

function SectionHeader({
  kicker,
  title,
  desc,
  compact = false,
}: {
  kicker: string
  title: string
  desc: string
  compact?: boolean
}) {
  return (
    <div className={compact ? "max-w-2xl" : "max-w-3xl mb-12"}>
      <div className="flex items-center gap-3 mb-3.5">
        <span aria-hidden="true" className="w-7 h-px bg-heritage-gold shrink-0" />
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-heritage-gold">
          {kicker}
        </p>
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight leading-[1.15] text-heritage-ivory mb-4">
        {title}
      </h2>
      <p className="text-heritage-ivory-muted leading-relaxed text-base sm:text-lg">{desc}</p>
    </div>
  )
}

function MilestoneLink({
  href,
  icon,
  title,
}: {
  href: string
  icon: React.ReactNode
  title: string
}) {
  return (
    <Link
      href={href}
      className="heritage-card group flex items-center justify-between gap-4 px-5 py-4"
    >
      <span className="flex items-center gap-3 text-sm font-semibold text-heritage-ivory">
        <span className="text-heritage-gold">{icon}</span>
        {title}
      </span>
      <FaArrowRight
        aria-hidden="true"
        className="text-xs text-heritage-ivory-subtle group-hover:text-heritage-gold group-hover:translate-x-1 transition-all"
      />
    </Link>
  )
}

function BriefingCard({ item }: { item: BriefingItem }) {
  return (
    <Link href={item.href} className="heritage-card group flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10] bg-heritage-navy-deep border-b border-heritage-gold/20 overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="text-[10px] tracking-[0.18em] mb-3.5 flex items-center justify-between gap-2 border-b border-heritage-gold/15 pb-2.5 uppercase">
          <span className="text-heritage-ivory-subtle">{item.location}</span>
          <span className="text-heritage-gold font-semibold">{item.category}</span>
        </div>
        <h3 className="font-serif text-xl font-semibold text-heritage-ivory leading-snug mb-2 group-hover:text-heritage-gold-soft transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-heritage-ivory-muted leading-relaxed mb-5">{item.desc}</p>
        <div className="mt-auto inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-heritage-ivory-subtle group-hover:text-heritage-gold transition-colors">
          Read Briefing
          <FaArrowRight
            aria-hidden="true"
            className="text-[10px] group-hover:translate-x-1 transition-transform"
          />
        </div>
      </div>
    </Link>
  )
}