"use client"

import { useState, useMemo } from "react"
import { FaSearch, FaFilter, FaTimes, FaChevronDown, FaArrowRight } from "react-icons/fa"
import { ArchiveRecord } from "../../lib/archive-records"

interface ArchiveSearchProps {
  records: ArchiveRecord[]
  onRecordClick?: (record: ArchiveRecord) => void
}

export default function ArchiveSearch({ records, onRecordClick }: ArchiveSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
  const [yearFilter, setYearFilter] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  // Extract unique categories and years for filters
  const categories = useMemo(() => {
    const allCats = records.map(r => r.category)
    const unique = Array.from(new Set(allCats))
    return ["All", ...unique.sort()]
  }, [records])

  const years = useMemo(() => {
    const allYears = records.flatMap(r => r.year ? [r.year] : [])
    const unique = Array.from(new Set(allYears))
    return unique.sort((a, b) => {
      const aParts = a.split(/[^\d]/).filter(Boolean).map(Number)
      const bParts = b.split(/[^\d]/).filter(Boolean).map(Number)
      return aParts[0] - bParts[0]
    })
  }, [records])

  const filteredRecords = useMemo(() => {
    return records.filter(record => {
      const matchesSearch = !searchQuery || [
        record.title.toLowerCase(),
        record.description.toLowerCase(),
        ...(record.keywords || []).map(k => k.toLowerCase())
      ].some(text => text.includes(searchQuery.toLowerCase()))

      const matchesCategory = !categoryFilter || categoryFilter === "All" || record.category === categoryFilter

      const matchesYear = !yearFilter || record.year?.includes(yearFilter) || (
        yearFilter.includes("–") && (
          parseInt(record.year?.split("–")?.[0] || "0") >= parseInt(yearFilter.split("–")?.[0] || "0") &&
          parseInt(record.year?.split("–")?.[1] || "9999") <= parseInt(yearFilter.split("–")?.[1] || "9999")
        )
      )

      return matchesSearch && matchesCategory && matchesYear
    })
  }, [records, searchQuery, categoryFilter, yearFilter])

  const handleReset = () => {
    setSearchQuery("")
    setCategoryFilter(null)
    setYearFilter(null)
    setShowFilters(false)
  }

  const handleItemClick = (record: ArchiveRecord) => {
    onRecordClick?.(record)
    if (record.href) {
      window.location.assign(record.href)
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <FaSearch className="h-5 w-5 text-heritage-gold-muted" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by title, keywords, or description..."
          className="w-full pl-12 pr-10 py-4 rounded-xl border border-heritage-gold/20 bg-heritage-navy text-heritage-ivory placeholder-heritage-ivory-muted focus:outline-none focus:border-heritage-gold focus:ring-2 focus:ring-heritage-gold/30 transition-all text-base"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-3 top-3.5 p-2 text-heritage-ivory-muted hover:text-heritage-gold"
          >
            <FaTimes className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Filters Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-heritage-gold/20 bg-heritage-navy text-heritage-ivory hover:border-heritage-gold transition-colors"
        >
          <FaFilter className="h-4 w-4 text-heritage-gold" />
          <span className="text-sm font-medium">Filter Records</span>
          <FaChevronDown className={`h-3 w-3 text-heritage-gold transition-transform ${showFilters ? "rotate-180" : ""}`} />
        </button>

        {filteredRecords.length > 0 && (
          <div className="text-sm text-heritage-ivory-muted">
            Showing <span className="text-heritage-gold font-semibold">{filteredRecords.length}</span> of {records.length} records
          </div>
        )}
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="mb-8 p-6 rounded-2xl bg-heritage-navy-deep border border-heritage-gold/15 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category Filter */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-heritage-gold mb-3">
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat === "All" ? null : cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                      (categoryFilter === cat || (cat === "All" && !categoryFilter))
                        ? "bg-heritage-gold text-heritage-navy font-semibold shadow-md"
                        : "bg-heritage-navy text-heritage-ivory-muted hover:bg-heritage-navy-light border border-heritage-gold/10"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Year Filter */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-heritage-gold mb-3">
                Year / Period
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setYearFilter(null)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    !yearFilter
                      ? "bg-heritage-gold text-heritage-navy font-semibold shadow-md"
                      : "bg-heritage-navy text-heritage-ivory-muted hover:bg-heritage-navy-light border border-heritage-gold/10"
                  }`}
                >
                  All Years
                </button>
                {years.map(year => (
                  <button
                    key={year}
                    onClick={() => setYearFilter(year)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                      yearFilter === year
                        ? "bg-heritage-gold text-heritage-navy font-semibold shadow-md"
                        : "bg-heritage-navy text-heritage-ivory-muted hover:bg-heritage-navy-light border border-heritage-gold/10"
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredRecords.length === 0 && (
        <div className="heritage-surface rounded-2xl p-12 text-center my-8">
          <div className="w-16 h-16 bg-heritage-gold/20 rounded-full flex items-center justify-center mx-auto mb-4 text-heritage-gold">
            <FaSearch className="h-8 w-8" />
          </div>
          <h3 className="font-serif text-xl font-semibold text-heritage-ivory mb-2">
            No matching archival records found
          </h3>
          <p className="text-heritage-ivory-muted mb-6 max-w-md mx-auto">
            Try adjusting your search keywords, clearing specific category filters, or resetting the period.
          </p>
          <button
            onClick={handleReset}
            className="btn-secondary px-6 py-2.5 rounded-xl text-sm font-semibold"
          >
            Reset all filters
          </button>
        </div>
      )}

      {/* Results Grid */}
      {filteredRecords.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecords.map(record => (
            <div
              key={record.id}
              onClick={() => handleItemClick(record)}
              className="heritage-card group relative overflow-hidden rounded-2xl p-6 border border-heritage-gold/20 hover:border-heritage-gold transition-all duration-300 cursor-pointer flex flex-col justify-between bg-heritage-navy-deep/60"
            >
              <div>
                {/* Category tag */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-heritage-navy text-heritage-gold border border-heritage-gold/20">
                    {record.category}
                  </span>
                  {record.year && (
                    <span className="text-xs text-heritage-ivory-subtle font-medium">
                      {record.year}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="font-serif text-lg font-semibold text-heritage-ivory mb-2.5 group-hover:text-heritage-gold-soft transition-colors leading-snug">
                  {record.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-heritage-ivory-muted leading-relaxed mb-6 line-clamp-3">
                  {record.description}
                </p>
              </div>

              {/* Metadata & Link */}
              <div className="flex items-center justify-between pt-4 border-t border-heritage-gold/15">
                <span className="text-[11px] uppercase tracking-widest text-heritage-gold-soft font-medium truncate max-w-[200px]">
                  {record.source || "Archival Record"}
                </span>
                <span className="inline-flex items-center gap-3">
                  {record.sourceUrl && (
                    <a
                      href={record.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-heritage-gold hover:text-heritage-gold-soft underline decoration-dotted focus:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold/60 rounded"
                      aria-label="View original source report"
                    >
                      View Original Source
                    </a>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-heritage-ivory-subtle group-hover:text-heritage-gold transition-colors">
                    Open Record
                    <FaArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reset button at bottom if filtered */}
      {(searchQuery || categoryFilter || yearFilter) && filteredRecords.length > 0 && (
        <div className="mt-8 text-center">
          <button
            onClick={handleReset}
            className="text-sm text-heritage-ivory-muted hover:text-heritage-gold underline decoration-dotted decoration-heritage-gold/50 transition-colors"
          >
            Clear all filters and show all records
          </button>
        </div>
      )}
    </div>
  )
}
