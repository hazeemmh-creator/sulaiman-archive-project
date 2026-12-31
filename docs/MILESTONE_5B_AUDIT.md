# Milestone 5B — Content Currency & Visual Archive Audit (READ-ONLY)

**Branch:** `modernisation/heritage-foundation` · **Baseline:** `676405c` · **Audit date:** 2026-12-27 · **Target release:** 2027-01-01
**Scope:** Read-only. No files modified, no dependencies added, no pushes/merges/deployments.

---

## 1. Executive Summary

The archive is functionally rich (searchable catalogue, dossier-style news pages, themed impact pillars, 14-record Knowledge Vault) but has **two systemic issues** that must be resolved before the 2027 release:

1. **Visual system split** — 20 pages still use the legacy dark-slate (`bg-slate-950`, `bg-black`, blue/emerald/teal/cyan accents) design instead of the Heritage Navy/Gold system: the five "Impact Pillar" theme pages (Academic Architect, Inclusive Leader, Visionary Reformer, Institutional Builder, Global Connector — linked from the homepage, navbar, archive and impact pages), plus 13 library subpages, the library hub, speeches, testimonials, and the retrospective. This is the single largest consistency gap.
2. **Unverified quantitative claims** — Impact Dashboard, projects page, quiz, innovation showcase, LeCeSA skill bars, elite consensus progress bars, testimonials and speeches contain figures, percentages, dates and quotes with no source citations. Per project rules, these must be either verified or relabelled as "unverified / pending editorial review".

Content currency is generally strong through May 2026 (Workers' Day, Children's Day, CAEEP Open Day, Menstrual Hygiene Day, Security Financing Lecture spotlights). The most recent verified milestone is the 7 Years in Office dossier (FILE_REF LDR-2026-07). Gaps: blog has only 3 stale 2025 posts with commented-out images; timeline contains a future plan ("National Summit on Elite Consensus Q1 2026") that needs status update; quotes page has no dates or speech attribution.

---

## 2. Priority Content Updates (ranked)

| # | Area | Issue | Files affected | Effort |
|---|------|-------|----------------|--------|
| 1 | Visual consistency | 20 pages use legacy dark-slate: 5 theme pages (academic-architect, inclusive-leader, visionary-reformer, institutional-builder, global-connector — all linked from homepage/navbar/archive/impact) plus library hub, 13 library subpages, speeches, testimonials, retrospective | `app/themes/*/page.tsx` (5 files), `app/library/page.tsx`, `app/library/academic-programmes/page.tsx`, `app/library/democracy-radio-workshop/page.tsx`, `app/library/women-in-governance/page.tsx`, `app/library/nilds-permanent-site/page.tsx`, `app/library/security-analysis-centre/page.tsx`, `app/library/national-quiz-competition/page.tsx`, `app/library/innovation-showcase/page.tsx`, `app/library/institutional-reflection/page.tsx`, `app/library/legislative-conference/page.tsx`, `app/library/national-elite-survey/page.tsx`, `app/library/strategic-planning-meeting/page.tsx`, `app/library/uniben-partnership/page.tsx`, `app/speeches/page.tsx`, `app/testimonials/page.tsx`, `app/retrospective/page.tsx` | High |
| 2 | Verification labelling | Impact metrics (700+ staff, 36 states, 800+ publications, 5000+ mentees), theme pages (300+ undergraduates / 33 postgraduates; 5,000+ students), quiz (5000+ students, 10 editions), innovation (12,000+ books, 700+ staff), LeCeSA bars (95/88/92%), elite consensus bars (75/60/45/85%), permanent site (500+ seats, 12 halls) need source or "unverified" label | `app/impact/page.tsx`, `app/themes/*/page.tsx` (5 files), `app/library/national-quiz-competition/page.tsx`, `app/library/innovation-showcase/page.tsx`, `app/library/security-analysis-centre/page.tsx`, `app/library/national-elite-survey/page.tsx`, `app/library/nilds-permanent-site/page.tsx`, `app/projects/page.tsx` | Medium |
| 3 | Blog currency | Only 3 stale 2025 posts, images commented out | `app/blog/page.tsx`, `app/blog/[slug]/page.tsx` | Medium |
| 4 | Dead links | Speeches page "Listen to Broadcast →" → `href="#"` | `app/speeches/page.tsx` | Low |
| 5 | Quotes page | Uses `gray-` classes instead of slate/heritage; no dates or speech attribution | `app/quotes/page.tsx` | Low |
| 6 | Timeline future plan | "2026 — Upcoming: National Summit on Elite Consensus" needs status update | `app/timeline/page.tsx` | Low |
| 7 | Projects page | "award citations and formal source references are queued for editorial verification" — resolve or relabel | `app/projects/page.tsx` | Low |

---

## 3. Claims Requiring Verification (do not fabricate)

- **Impact Dashboard** (`app/impact/page.tsx`): "700+ Legislative Staff Trained", "36 States + FCT National Footprint", "800+ Research Publications", "5000+ Mentees & Students" — no citations.
- **Quiz** (`app/library/national-quiz-competition/page.tsx`): "36 States + FCT", "10 Editions", "5,000+ Students", Hall of Fame entries (2025 School of the Gifted Gwagwalada, 2024 Enitona High School Port Harcourt, 2023 St. Teresa's College Nsukka, 2022 State High School Akwa Ibom, 2016 Pilot FCT Schools), video archives (KAFTAN TV, NTA Network, TVC News) — need source verification.
- **Innovation Showcase** (`app/library/innovation-showcase/page.tsx`): "12,000+ Books (DSpace)", "700+ Staff", "November 2025 first AI-driven legislative module" — need source verification.
- **LeCeSA** (`app/library/security-analysis-centre/page.tsx`): skill percentages 95%/88%/92% — unsourced.
- **Elite Consensus** (`app/library/national-elite-survey/page.tsx`): progress bars 75%/60%/45%/85% — unsourced.
- **Permanent Site** (`app/library/nilds-permanent-site/page.tsx`): "500+ seat auditorium", "12 modern lecture halls", "high-tech library", "executive hostel wings", solar-integrated power — need source verification.
- **Testimonials** (`app/testimonials/page.tsx`): 7 anonymous testimonials with no dates, no attribution, no verification markers.
- **Speeches** (`app/speeches/page.tsx`): 2025 Africa Women Conference speech, Women Representation book, "Special Seats Bill", Democracy Radio, AI & future, "Raise Life" mentorship, 2024 NASS keynote — need dates/citations.
- **Quotes** (`app/quotes/page.tsx`): 11 quotes with no speech/date attribution.
- **UNIBEN** (`app/library/uniben-partnership/page.tsx`): "244 students in 2024", "9th Convocation Ceremony" — need verification.
- **Academic Programmes** (`app/library/academic-programmes/page.tsx`): "8+ Masters Programmes", calendar dates (Aug 12 – Jan 31 admissions, Feb 24 2025 resumption, Mar 19 2025 matriculation, Nov 29 2025 convocation) — need verification.
- **Strategic Planning** (`app/library/strategic-planning-meeting/page.tsx`): "700+ NASS staff digitized training" — duplicate of impact claim.
- **Projects** (`app/projects/page.tsx`): 7 projects (Democracy Radio, LeCeSA, Youth Parliament, Legislative Internship, Digital Legislative Library, Regional Parliamentary Exchange, GovTech Engagement Award) — award citations queued for verification.
- **Theme pages** (`app/themes/*/page.tsx`): "300+ undergraduates / 33 postgraduates" (Academic Architect), "5,000+ students" (Inclusive Leader), "700+ National Assembly staff" (Visionary Reformer), plus unnamed pillar claims in Institutional Builder and Global Connector — need verification.

---

## 4. Image / Media Audit

### 4.1 Inventory
- ~120 image assets in `public/` across root, `news/`, `spotlight/`, `theme-*`, `library-*`, `biography-*`, `speeches-*`, `outreach-*` folders.
- 6 audio files: `public/audio/phase1-6.mp3` (timeline narration).
- `theme-visionary-hero (2).jpg` is used by the Visionary Reformer page (source verified); `theme-visionary-hero.jpg` and `theme-visionary-impact1 (2).jpg` are unused duplicates.
- `/caeep-thumb.jpg` is referenced by the Institutional Builder page and exists.
- Retouched variants: `spotlight/caeep-programme-retouched.png`, `spotlight/caeep-virtual-open-day-retouched.png`, `spotlight/menstrual-hygiene-retouched.png` — canonical choice to be documented (the Inclusive Leader page deliberately uses the retouched menstrual-hygiene variant with `object-contain p-3`).

### 4.2 Issues identified
- **Retouched variants** exist alongside originals: `spotlight/caeep-programme-retouched.png`, `spotlight/caeep-virtual-open-day-retouched.png`, `spotlight/menstrual-hygiene-retouched.png`. Need to confirm which is canonical and whether originals should be archived.
- **Duplicate files**: `IMG_6913-1-scaled (1).jpeg` and `IMG_6913-1-scaled.jpeg` (identical naming, one with parenthetical). Candidate for deduplication.
- **Inconsistent naming**: mixed case, spaces, hyphens (`DG 1.jpg`, `DG 1.webp`, `stand alone.jpg`, `the man himself.jpg`, `transform leadershp in practcs.jpg`, `ntion plan.png`). Hard to manage; recommend slug-style rename only if captions are preserved.
- **Unused/commented-out images**: blog page references `/blog-anniversary.jpg`, `/blog-radio.jpg`, `/blog-security.jpg` are commented out — assets exist but unused.
- **Missing captions**: gallery images in `app/legacy-wall/page.tsx` (legacy-pres1, legacy-uniben, legacy-nass, legacy-award) have captions but no dates or source attribution.
- **Legacy design pages** use different image treatments (opacity-30 overlays, grayscale-to-color hover) vs Heritage pages — visual inconsistency extends to media presentation.
- **Hero image reuse**: `/hero-nilds.jpg` used in both `app/about/page.tsx` and `app/retrospective/page.tsx` — candidate for distinct imagery if available.
- **`/stand alone.jpg`** used as homepage hero portrait — filename suggests it may be a cropped/isolated subject; verify quality at hero scale.

### 4.3 Recommendations (no deletions during audit)
- Keep all original archival media; do not delete or replace during this audit.
- For retouched variants, document which is canonical and keep originals in an `archive/originals/` folder if replaced.
- Add `alt` text review pass for all images (many have generic alt like "Architecture", "Library").
- Add caption + source attribution to gallery images.
- Request user permission before importing additional historical materials from Desktop archive folders.

---

## 5. Additional Historical Materials

User has indicated more photos/videos/historical resources in Desktop archive folders. **Do not access automatically.** Request explicit permission and folder paths before importing. When importing: preserve originals, add to `public/archive/` with slug naming, add captions and source attribution, update relevant pages.

---

## 6. New Year 2027 Treatment

Current: "2027 Heritage Edition" referenced in commit 85e4b77 ("Add 2027 Heritage Edition and homepage research discovery"). Need to verify:
- Whether the homepage or any page explicitly communicates the January 1, 2027 transition.
- Whether a subtle "Heritage Edition 2027" badge/ribbon treatment exists.

**Current state (verified):** The only "2027" reference in the codebase is the homepage hero badge at `app/page.tsx:265` ("2027 Heritage Edition"), alongside a digital-legacy-archive label and "Explore the Journey / View Impact Dashboard" CTAs. The hero already includes the curatorial framing ("The Sulaiman Standard", archival portrait, editorial caption) but does not explain what "Heritage Edition" means or what changes on January 1, 2027.

**Recommendation:** Keep the badge and add one restrained explanatory line to the hero's metadata row (or a short editorial note beneath it) stating the edition's purpose — e.g. "A consolidated 2027 edition of the curated archive, reflecting scholarship, institutional records and public voices through December 2026." No countdown, no 3D, no new decorative effects. If a launch-week announcement is wanted later, that belongs in a news dossier rather than the homepage.

---

## 7. Recommended Implementation Order (pre-2027)

1. **Phase A (consistency):** Migrate the 20 legacy dark-slate pages to Heritage Navy/Gold system, starting with the five theme pages (they are linked from the homepage, navbar, archive and impact pages, so their split is most visible) and then the library subpages, speeches, testimonials and retrospective. Highest visual impact, enables consistent QA.
2. **Phase B (verification labelling):** Add "Verified / Pending verification" labels + source citation fields to all quantitative claims. Do not fabricate; leave unverified items labelled.
3. **Phase C (blog currency):** Refresh blog with 2026 content; uncomment/replace images or remove stale posts.
4. **Phase D (dead links + quotes):** Fix `href="#"` on speeches page; add dates/attribution to quotes page.
5. **Phase E (timeline):** Update "Upcoming: National Summit on Elite Consensus" status.
6. **Phase F (image audit):** Deduplicate `IMG_6913-1-scaled` variants; standardise naming; add alt text + captions; document retouched canonical choices.
7. **Phase G (2027 banner):** Add restrained Heritage Edition 2027 banner if absent.
8. **Phase H (media import):** With user permission, import Desktop archive materials.

---

## 8. Source Requirements Checklist

For every quantitative claim, quote, or dated event, require at least one of:
- Official NILDS document/press release URL or reference number (e.g., FILE_REF format used in news dossiers)
- Published academic citation (author, year, title, publisher)
- Official government/National Assembly record
- Verified media report with date
- Direct institutional source (staff records, convocation programmes)

Claims that cannot be sourced must be labelled "Pending editorial verification" and must not be presented as verified.

---

## 9. Files Requiring No Changes (preserve as-is)

- `lib/archive-records.ts` — canonical 14-record catalogue; well-structured.
- `app/components/ArchiveSearch.tsx` — functional, Heritage-styled.
- Heritage pages: `app/page.tsx`, `app/archive/page.tsx`, `app/timeline/page.tsx`, `app/about/page.tsx`, `app/about/biography/page.tsx`, `app/impact/page.tsx`, `app/initiatives/caeep/page.tsx`, `app/contact/page.tsx`, `app/projects/page.tsx`, `app/news/*`, `app/NavBar.tsx` — preserve.
- All original archival media in `public/`.

---

*Audit complete. Awaiting explicit approval before any implementation.*