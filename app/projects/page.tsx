import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { FaArrowLeft, FaArrowRight } from "react-icons/fa"

export const metadata: Metadata = {
  title: "Major Projects & Initiatives",
  description:
    "Overview of major legislative, civic education, research, and institutional initiatives documented in the Prof. Abubakar O. Sulaiman Digital Legacy Archive.",
}

const projects = [
  {
    title: "Democracy Radio",
    description:
      "A civic education platform broadcasting legislative insights and democratic values nationwide.",
    href: "/library/democracy-radio-workshop",
  },
  {
    title: "Security Analysis Centre",
    description:
      "A research hub for policy development on national and regional security challenges.",
    href: "/library/security-analysis-centre",
  },
  {
    title: "Youth Parliament Initiative",
    description:
      "Empowering young Nigerians through legislative simulations and civic training.",
    href: "/library/national-quiz-competition",
  },
  {
    title: "Legislative Internship Scheme",
    description:
      "Providing hands-on experience for students in parliamentary processes and governance.",
    href: "/library/academic-programmes",
  },
  {
    title: "Digital Legislative Library",
    description:
      "A centralized repository of bills, motions, and research for lawmakers and scholars.",
    href: "/library-index",
  },
  {
    title: "Regional Parliamentary Exchange",
    description:
      "Strengthening ECOWAS legislative cooperation and democratic capacity building.",
    href: "/themes/global-connector",
  },
  {
    title: "GovTech Engagement Award",
    description:
      "Recognized as Best Federal MDA in Digital Engagement by the Presidency in 2024.",
    href: "/legacy-wall",
  },
]

export default function ProjectsPage() {
  return (
    <div className="bg-heritage-navy text-heritage-ivory min-h-screen py-14 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link
            href="/archive"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-heritage-gold hover:text-heritage-gold-soft transition-colors"
          >
            <FaArrowLeft aria-hidden="true" className="text-[11px]" />
            Back to Archival Gateway
          </Link>
        </div>

        <header className="mb-10 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span aria-hidden="true" className="w-8 h-px bg-heritage-gold" />
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-heritage-gold">
              Institutional Portfolio
            </p>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-heritage-ivory leading-tight">
            Major Projects &amp; Initiatives
          </h1>
          <p className="mt-4 text-base sm:text-lg text-heritage-ivory-muted leading-relaxed">
            Key civic, academic, research, and parliamentary capacity programmes documented across
            the archive.
          </p>
        </header>

        <figure className="heritage-surface overflow-hidden mb-12">
          <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full bg-heritage-navy-deep border-b border-heritage-gold/20 overflow-hidden">
            <Image
              src="/library-site.jpg"
              alt="Ribbon-cutting commissioning ceremony for the permanent institutional site"
              fill
              priority
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="px-6 py-4 bg-heritage-navy-light flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-heritage-ivory-muted">
            <span>
              Archival photograph: Permanent site ribbon-cutting and commissioning ceremony.
            </span>
            <Link
              href="/library/nilds-permanent-site"
              className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.16em] text-heritage-gold hover:text-heritage-gold-soft transition-colors shrink-0"
            >
              View Site Record
              <FaArrowRight aria-hidden="true" className="text-[10px]" />
            </Link>
          </figcaption>
        </figure>

        <section aria-labelledby="projects-list-heading">
          <h2
            id="projects-list-heading"
            className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-heritage-gold mb-6"
          >
            Documented Initiatives ({projects.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((project) => (
              <Link
                key={project.title}
                href={project.href}
                className="heritage-card group flex flex-col p-6"
              >
                <h3 className="font-serif text-xl font-semibold text-heritage-ivory group-hover:text-heritage-gold-soft transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-heritage-ivory-muted leading-relaxed">
                  {project.description}
                </p>
                <span className="mt-auto pt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-heritage-ivory-subtle group-hover:text-heritage-gold transition-colors">
                  Explore Related Record
                  <FaArrowRight
                    aria-hidden="true"
                    className="text-[10px] group-hover:translate-x-1 transition-transform"
                  />
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-8 text-xs text-heritage-ivory-subtle border-t border-heritage-gold/15 pt-5">
            Note: Programme descriptions preserve existing archive entries; award citations and
            formal source references are queued for editorial verification.
          </p>
        </section>
      </div>
    </div>
  )
}
