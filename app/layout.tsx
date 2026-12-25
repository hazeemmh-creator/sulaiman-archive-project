import "./globals.css"
import type { Metadata, Viewport } from "next"
import Link from "next/link"
import { Inter, Source_Serif_4 } from "next/font/google"
import NavBar from "./NavBar"

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heritage-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heritage-sans",
  display: "swap",
})

const siteUrl = "https://sulaiman-archive-project.vercel.app"

export const viewport: Viewport = {
  themeColor: "#10243A",
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Prof. Abubakar O. Sulaiman Digital Legacy Archive",
    template: "%s | Prof. Abubakar O. Sulaiman Digital Legacy Archive",
  },
  description:
    "An independent digital archive documenting the scholarship, legislative reform, institutional leadership, and public-service legacy of Professor Abubakar O. Sulaiman — The Sulaiman Standard.",
  openGraph: {
    title: "Prof. Abubakar O. Sulaiman Digital Legacy Archive",
    description:
      "Explore The Sulaiman Standard: curated historical records, scholarship, speeches, and institutional milestones.",
    url: siteUrl,
    siteName: "Prof. Abubakar O. Sulaiman Digital Legacy Archive",
    images: [
      {
        url: "/hero-background.jpg",
        width: 1200,
        height: 630,
        alt: "Prof. Abubakar O. Sulaiman Digital Legacy Archive",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prof. Abubakar O. Sulaiman Digital Legacy Archive",
    description: "Documenting scholarship, governance, and public service — The Sulaiman Standard.",
    images: ["/hero-background.jpg"],
  },
}

const archiveLinks = [
  { href: "/about/biography", label: "Biography" },
  { href: "/timeline", label: "Living Timeline" },
  { href: "/impact", label: "Impact Dashboard" },
  { href: "/library", label: "Knowledge Vault" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
]

const researchLinks = [
  { href: "/library-index", label: "Library Index" },
  { href: "/speeches", label: "Speeches" },
  { href: "/legacy-wall", label: "Legacy Wall" },
  { href: "/initiatives/caeep", label: "CAEEP Initiative" },
  { href: "/testimonials", label: "Voices of Amana" },
  { href: "/quotes", label: "Quotes" },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased bg-heritage-navy text-heritage-ivory font-sans overflow-x-clip">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <NavBar />

        <main id="main-content" className="flex-1 relative z-0">
          {children}
        </main>

        <footer className="relative bg-heritage-navy-deep border-t border-heritage-gold/25 text-heritage-ivory-muted">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-heritage-gold/55 to-transparent"
          />
          <div className="max-w-7xl mx-auto px-6 py-14">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
              <div className="md:col-span-6 lg:col-span-5">
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-10 h-10 border border-heritage-gold/55 bg-heritage-navy flex items-center justify-center shrink-0">
                    <span className="font-serif text-sm font-semibold tracking-wider text-heritage-gold">
                      AS
                    </span>
                  </div>
                  <div>
                    <div className="font-serif text-base sm:text-lg font-semibold text-heritage-ivory leading-snug">
                      Prof. Abubakar O. Sulaiman Digital Legacy Archive
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-heritage-gold font-medium mt-0.5">
                      The Sulaiman Standard
                    </div>
                  </div>
                </div>
                <p className="text-sm text-heritage-ivory-muted leading-relaxed max-w-md">
                  An independent archival initiative preserving historical records, scholarship, speeches, and
                  public-service milestones associated with Professor Abubakar O. Sulaiman.
                </p>
                <p className="text-xs text-heritage-ivory-subtle leading-relaxed max-w-md mt-3">
                  This archive is independently curated and is not an officially operated website of the National
                  Institute for Legislative and Democratic Studies (NILDS).
                </p>
              </div>

              <div className="md:col-span-3 lg:col-span-3 lg:col-start-7">
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-heritage-gold mb-4">
                  Archive
                </h2>
                <ul className="space-y-2.5 text-sm">
                  {archiveLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-heritage-ivory-muted hover:text-heritage-gold transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-3 lg:col-span-3">
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-heritage-gold mb-4">
                  Research
                </h2>
                <ul className="space-y-2.5 text-sm">
                  {researchLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-heritage-ivory-muted hover:text-heritage-gold transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-heritage-gold/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-heritage-ivory-subtle">
              <div>© {new Date().getFullYear()} Prof. Abubakar O. Sulaiman Digital Legacy Archive</div>
              <div className="uppercase tracking-[0.22em] font-semibold text-heritage-gold-soft/80">
                Powered by Hawea Heritage
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}