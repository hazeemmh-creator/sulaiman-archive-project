import type { Metadata } from "next"
import Link from "next/link"
import { FaArrowRight, FaBookOpen, FaEnvelopeOpenText, FaInfoCircle } from "react-icons/fa"

export const metadata: Metadata = {
  title: "Contact & Correspondence",
  description:
    "Correspondence guidance and current inquiry status for the Prof. Abubakar O. Sulaiman Digital Legacy Archive.",
}

const inquiryTypes = [
  {
    title: "Research & Citations",
    desc: "Questions regarding source documentation, record provenance, publication details, or scholarly references.",
  },
  {
    title: "Archival Contributions",
    desc: "Verified historical photographs, lecture recordings, official programmes, or published materials for review.",
  },
  {
    title: "Corrections & Attributions",
    desc: "Factual updates, caption clarifications, date corrections, or credit notices for existing archive entries.",
  },
]

const helpfulLinks = [
  { label: "Archival Gateway", href: "/archive", desc: "Browse all six record categories" },
  { label: "Library Index", href: "/library-index", desc: "Publications and research entries" },
  { label: "Biography", href: "/about/biography", desc: "Life, scholarship, and public service" },
  { label: "About the Archive", href: "/about", desc: "Context and background overview" },
]

export default function ContactPage() {
  return (
    <div className="bg-heritage-navy text-heritage-ivory min-h-screen py-16 sm:py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <header className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span aria-hidden="true" className="w-8 h-px bg-heritage-gold" />
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-heritage-gold">
              Correspondence
            </p>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-heritage-ivory">
            Contact &amp; Archival Inquiries
          </h1>
          <p className="mt-5 text-base sm:text-lg text-heritage-ivory-muted leading-relaxed">
            Guidance on reaching the editorial team behind the Prof. Abubakar O. Sulaiman Digital
            Legacy Archive.
          </p>
        </header>

        {/* Honest Status Notice */}
        <section
          aria-labelledby="correspondence-status-heading"
          className="heritage-surface border-l-2 border-l-heritage-gold p-7 sm:p-9 mb-12"
        >
          <div className="flex items-start gap-4">
            <span className="w-11 h-11 shrink-0 border border-heritage-gold/40 bg-heritage-navy flex items-center justify-center text-heritage-gold text-lg">
              <FaEnvelopeOpenText aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-heritage-gold mb-2">
                Current Channel Status
              </p>
              <h2
                id="correspondence-status-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-heritage-ivory mb-4"
              >
                Online message submission is not yet active
              </h2>
              <p className="text-sm sm:text-base text-heritage-ivory-muted leading-relaxed max-w-2xl">
                To protect visitor privacy and ensure no correspondence is silently lost, the
                previous unconfigured contact form has been retired. Direct online messaging will
                be enabled once a verified institutional email address or approved correspondence
                channel is formally confirmed by the archive stewards.
              </p>
              <p className="mt-4 text-sm text-heritage-ivory-subtle leading-relaxed max-w-2xl">
                No personal information is collected or transmitted on this page.
              </p>
            </div>
          </div>
        </section>

        {/* Scope of Future Correspondence */}
        <section className="mb-14" aria-labelledby="inquiry-scope-heading">
          <div className="flex items-center gap-2.5 mb-6">
            <FaInfoCircle aria-hidden="true" className="text-heritage-gold text-sm" />
            <h2
              id="inquiry-scope-heading"
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-heritage-gold"
            >
              Correspondence Scope
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {inquiryTypes.map((item) => (
              <div key={item.title} className="heritage-surface p-6">
                <h3 className="font-serif text-xl font-semibold text-heritage-ivory mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-heritage-ivory-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Institutional Status + Explore Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 border-t border-heritage-gold/18">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl font-semibold text-heritage-ivory mb-3">
              Independent Stewardship
            </h2>
            <p className="text-sm text-heritage-ivory-muted leading-relaxed">
              The{" "}
              <span className="text-heritage-ivory font-medium">
                Prof. Abubakar O. Sulaiman Digital Legacy Archive
              </span>{" "}
              is an independent digital heritage initiative powered by{" "}
              <span className="text-heritage-gold-soft font-medium">Hawea Heritage</span>. It is
              not an officially operated website of the National Institute for Legislative and
              Democratic Studies (NILDS).
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-4">
              <FaBookOpen aria-hidden="true" className="text-heritage-gold text-xs" />
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-heritage-gold">
                Explore Existing Records
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {helpfulLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="heritage-card group p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-semibold text-sm text-heritage-ivory group-hover:text-heritage-gold-soft transition-colors">
                      {link.label}
                    </div>
                    <div className="text-xs text-heritage-ivory-subtle mt-0.5">{link.desc}</div>
                  </div>
                  <FaArrowRight
                    aria-hidden="true"
                    className="text-xs text-heritage-gold/75 group-hover:text-heritage-gold group-hover:translate-x-1 transition-all shrink-0"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}