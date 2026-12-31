"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaUniversity,
  FaGraduationCap,
  FaBookReader,
  FaAward,
  FaChartLine,
  FaArrowLeft,
  FaQuoteLeft,
  FaCheckCircle,
} from "react-icons/fa";

export default function UnibenPartnershipPage() {
  return (
    <div className="min-h-screen bg-[#10243A] text-[#F7F5EF] font-sans pb-24">
      {/* HERO */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/library-uniben.jpg"
            alt="NILDS-UNIBEN Partnership"
            fill
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#10243A]/90 via-[#10243A]/40 to-[#10243A]" />
        </div>

        <div className="relative z-10 text-center max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 bg-[#C5A15A]/10 border border-[#C5A15A]/20 rounded-full mb-6 text-[#C5A15A]">
              <FaAward className="animate-pulse" />
              <span className="font-bold tracking-widest text-xs uppercase">Academic Excellence</span>
            </div>

            <h1 className="text-5xl md:text-8xl font-serif font-bold text-[#F7F5EF] mb-6 leading-tight tracking-tighter">
              The <span className="text-[#C5A15A]">UNIBEN</span> Partnership
            </h1>

            <p className="text-lg md:text-xl text-[#F7F5EF]/90 max-w-3xl mx-auto leading-relaxed border-l-2 border-[#C5A15A] pl-6 text-left md:text-center italic">
              &quot;Our goal is to produce the intellectual workforce that will sustain Nigeria&#39;s democracy for generations.&quot;
              <span className="block mt-2 font-bold text-[#F7F5EF] not-italic">
                — Prof. Abubakar O. Sulaiman
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* PARTNERSHIP OVERVIEW */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-serif font-bold text-[#F7F5EF] tracking-tight">
              Academic & Institutional Partnership
            </h2>
            <p className="text-[#F7F5EF]/80 leading-relaxed">
              The University of Benin partnership, established in 2014, has evolved into a dynamic postgraduate institute delivering accredited degrees in legislative studies and, as of 18 June 2026, two new PhD programmes in Law, Policy & Legislation and Social Science, Politics & Governance.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 p-4 bg-[#10243A]/20 rounded-2xl border border-[#10243A]/30">
                <FaChartLine className="text-[#C5A15A] text-2xl mt-1" />
                <div>
                  <h4 className="text-[#F7F5EF] font-bold">Program Expansion</h4>
                  <p className="text-sm text-[#F7F5EF]/70">
                    Postgraduate programmes continuously expanded through renewed MoU and Senate-approved doctoral curricula.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-[#10243A]/20 rounded-2xl border border-[#10243A]/30">
                <FaUniversity className="text-[#C5A15A] text-2xl mt-1" />
                <div>
                  <h4 className="text-[#F7F5EF] font-bold">PhD Launch</h4>
                  <p className="text-sm text-[#F7F5EF]/70">
                    The 2026 Senate approval added two doctoral streams, expanding the institute’s research capacity.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#C5A15A] rounded-2xl p-6 flex flex-col justify-between h-48 shadow-xl shadow-[#C5A15A]/20">
              <FaGraduationCap className="text-4xl text-[#10243A]" />
              <span className="text-[#10243A] font-black text-3xl">PhD</span>
              <span className="text-[#10243A] text-xs font-bold uppercase tracking-widest">
                New Doctoral Streams
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAM LIST */}
      <section className="bg-[#08101f] py-24 px-6 border-y border-[#10243A]/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-[#C5A15A] font-black text-xs uppercase tracking-[0.4em] mb-4">
              The Academic Blueprint
            </h3>
            <h2 className="text-4xl font-serif font-bold text-[#F7F5EF]">
              Postgraduate Catalog
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h4 className="text-xl font-serif font-bold text-[#F7F5EF] border-b border-[#C5A15A]/30 pb-2">
                Master’s Degrees (24 Months)
              </h4>
              <ul className="grid grid-cols-1 gap-4">
                <ProgramItem title="Legislative Studies (MLS)" />
                <ProgramItem title="Legislative Drafting (MLD)" />
                <ProgramItem title="Parliamentary Administration (MPAD)" />
                <ProgramItem title="Elections & Party Politics (MEPP)" />
                <ProgramItem title="Constitutional Law & Development" />
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-xl font-serif font-bold text-[#F7F5EF] border-b border-[#C5A15A]/30 pb-2">
                Postgraduate Diplomas
              </h4>
              <ul className="grid grid-cols-1 gap-4">
                <ProgramItem title="PGD in Parliamentary Administration" />
                <ProgramItem title="PGD in Legislative Drafting" />
                <ProgramItem title="PGD in Elections & Political Party Mgmt" />
                <ProgramItem title="Professional Governance (ICSAN)" />
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* QUALITY & REGULATION */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-[#10243A] to-[#08101f] p-8 md:p-12 rounded-[3rem] border border-[#10243A]/20">
          <h3 className="text-2xl font-serif font-bold text-[#F7F5EF] mb-8 text-center">
            NUC-Regulated Excellence
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h5 className="text-[#C5A15A] font-bold uppercase text-xs tracking-widest">
                Master’s Criteria
              </h5>
              <p className="text-sm leading-relaxed">
                Minimum 2:2 in a relevant field. Third Class candidates require a PGD for entry.
              </p>
            </div>
            <div className="space-y-4">
              <h5 className="text-[#C5A15A] font-bold uppercase text-xs tracking-widest">
                PGD Criteria
              </h5>
              <p className="text-sm leading-relaxed">
                Minimum 3rd Class or HND (Upper Credit). 5 O&#39;Level credits including English &amp; Maths.
              </p>
            </div>
          </div>
          <div className="mt-10 pt-10 border-t border-[#10243A]/20 text-center">
            <p className="text-[#F7F5EF]/70 text-sm italic">
              All academic activities take place at the NILDS Permanent Site, Abuja, utilizing a blend of UNIBEN faculty and National Assembly practitioners.
            </p>
          </div>
        </div>
      </section>

      {/* BACK LINK */}
      <div className="text-center pt-4">
        <Link
          href="/library"
          className="group inline-flex items-center gap-2 text-[#C5A15A] hover:text-[#F7F5EF] transition-colors uppercase text-[10px] font-black tracking-[0.3em]"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Archive Index
        </Link>
      </div>
    </div>
  );
}

function ProgramItem({ title }: { title: string }) {
  return (
    <li className="flex items-center gap-3 text-[#F7F5EF] bg-[#10243A]/30 p-4 rounded-xl border border-[#10243A]/40 hover:border-[#C5A15A]/50 transition-all">
      <FaCheckCircle className="text-[#C5A15A] flex-shrink-0" />
      <span className="text-sm font-semibold">{title}</span>
    </li>
  );
}
