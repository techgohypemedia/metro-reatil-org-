"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HardHat, Hammer, Wrench, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

const PROCESS_PHASES = [
  {
    phase: "01",
    title: "Site Audit & Mobilization",
    subtitle: "Shell & Core Clearance & Approvals",
    icon: <HardHat className="w-6 h-6" />,
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop",
    desc: "Before laying a single brick, our technical engineering division conducts a multi-point site laser survey and MEP audit. We directly coordinate and obtain all required regulatory clearances—including Municipality, Airport Authority, and Mall Management—while building structural safety dust barriers and mobilizing specialized on-site machinery.",
    highlights: [
      "Laser-guided dimensional surveying",
      "Airport Authority & Municipality permits",
      "AC load & electrical distribution audits",
      "Dust-free safety hoarding & site setup"
    ],
    stats: {
      duration: "5 - 7 Days",
      officers: "3 Engineering Leads",
      compliance: "100% Certified"
    }
  },
  {
    phase: "02",
    title: "Off-Site Prefabrication",
    subtitle: "State-of-the-Art Carpentry Manufacture",
    icon: <Hammer className="w-6 h-6" />,
    img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1600&auto=format&fit=crop",
    desc: "Parallel to site preparations, our private 9,000 sq.ft state-of-the-art carpentry workshop begins manufacturing bespoke elements. Master artisans fabricate custom wooden panels, luxury store counters, specialized showcases, and metal racks using precision German machinery. This offsite prefabrication slashes on-site construction timelines by over 45%.",
    highlights: [
      "9,000 sq.ft private carpentry unit",
      "Premium FSC lumber & custom veneer selection",
      "Heavy metalwork & custom brass detailing",
      "Pre-assembly testing & quality vetting"
    ],
    stats: {
      duration: "14 - 21 Days",
      artisans: "80+ Joiners & CNC Operators",
      precision: "Sub-millimeter scale"
    }
  },
  {
    phase: "03",
    title: "On-Site Civil & MEP Installation",
    subtitle: "Flawless Technical Execution",
    icon: <Wrench className="w-6 h-6" />,
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1600&auto=format&fit=crop",
    desc: "Our multi-disciplinary on-site crews install HVAC ducting, plumbing arrays, high-load electrical grids, fire suppression networks, and structural glass/drywall partition systems. By retaining all civil trades under a single master foreman, we eliminate the scheduling conflicts and quality drops associated with sub-contracting.",
    highlights: [
      "Certified HVAC ducting & grease traps",
      "High-load distribution board installations",
      "Double-glazed acoustic partitions",
      "Large-format porcelain & parquet floor laying"
    ],
    stats: {
      duration: "15 - 25 Days",
      crew: "25+ Specialized Installers",
      inspections: "Third-party audited"
    }
  },
  {
    phase: "04",
    title: "Detailing & Handover",
    subtitle: "Pristine, Brand-Ready Handover",
    icon: <ShieldCheck className="w-6 h-6" />,
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop",
    desc: "The final phase focuses on aesthetic detailing, prism architectural light testing, and strict internal snag clearance. We perform extensive electrical load tests and HVAC balance audits before executing a deep clinical sanitization. Change to your space is handed over fully powered and ready to load inventory immediately.",
    highlights: [
      "Comprehensive internal snag list clearing",
      "Architectural lighting lux testing",
      "HVAC balancing & smart controls setup",
      "Deep clinical sanitation & key handover"
    ],
    stats: {
      duration: "3 - 5 Days",
      snags: "Zero-tolerance standard",
      ready: "Product loading in 2 hours"
    }
  }
];

const ProcessDetailContent = ({ phase }: { phase: typeof PROCESS_PHASES[0] }) => {
  return (
    <div className="space-y-8 flex-grow">
      {/* Visual Image Header */}
      <div className="relative aspect-[16/7] overflow-hidden rounded-sm bg-neutral-100 border border-neutral-200/80 shadow-sm">
        <img
          src={phase.img}
          alt={phase.title}
          className="w-full h-full object-cover transition-all duration-[1500ms] hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>

      {/* Details Section */}
      <div className="space-y-4">
        <div className="flex flex-col gap-1">
          <span className="text-[9px] xl:text-[10px] font-semibold text-brand-gold uppercase tracking-[0.4em]">
            Detailed Execution Log
          </span>
          <h4
            className="text-xl xl:text-2xl font-sans text-brand-dark uppercase tracking-wider"
            
          >
            {phase.title}
          </h4>
        </div>
        <p className="text-neutral-600 text-xs xl:text-sm font-light leading-relaxed">
          {phase.desc}
        </p>
      </div>

      {/* Scope Grid Checklist */}
      <div className="pt-2">
        <span className="text-[9px] font-semibold text-neutral-500 uppercase tracking-widest block mb-4">
          Key Architectural & Engineering Scope:
        </span>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
          {phase.highlights.map((h, i) => (
            <li key={i} className="flex items-center gap-3 text-neutral-800 text-[11px] xl:text-xs font-medium">
              <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Stats Row */}
      <div className="hidden sm:grid pt-6 border-t border-neutral-200 grid-cols-3 gap-6 text-left">
        <div>
          <span className="text-[7px] xl:text-[7.5px] font-semibold uppercase tracking-[0.2em] text-neutral-500 block mb-1">
            Timeline
          </span>
          <span className="text-brand-dark font-sans text-xs xl:text-sm uppercase tracking-wide font-medium">
            {phase.stats.duration}
          </span>
        </div>
        <div>
          <span className="text-[7px] xl:text-[7.5px] font-semibold uppercase tracking-[0.2em] text-neutral-500 block mb-1">
            Human Resource
          </span>
          <span className="text-brand-dark font-sans text-xs xl:text-sm uppercase tracking-wide font-medium">
            {phase.stats.crew || phase.stats.artisans || phase.stats.officers}
          </span>
        </div>
        <div>
          <span className="text-[7px] xl:text-[7.5px] font-semibold uppercase tracking-[0.2em] text-neutral-500 block mb-1">
            Standard Vetted
          </span>
          <span className="text-brand-gold font-sans text-xs xl:text-sm uppercase tracking-wide font-medium">
            {phase.stats.precision || phase.stats.compliance || phase.stats.inspections || phase.stats.snags}
          </span>
        </div>
      </div>
    </div>
  );
};

const ExecutionProcess = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-12 md:py-16 bg-[#FAFAFA] text-brand-dark relative overflow-hidden border-t border-b border-neutral-200/60">
      {/* Background Subtle Elements */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-gold/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-neutral-200/40 rounded-full blur-[100px] -z-10" />

      <div className="w-full px-6 md:px-12 relative z-10">
        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-start relative">
          {/* Left Column: Heading + Interactive Step Selector */}
          <div className="lg:col-span-5 flex flex-col gap-8 z-10">
            {/* Section Header */}
            <div className="flex flex-col items-center md:items-start w-full lg:-mt-3">
              <h2
                className="section-title text-brand-dark"
              >
                OUR METICULOUS <br />
                <span className="text-brand-gold italic font-normal block mt-2">Execution Process</span>
              </h2>
              <p className="text-neutral-500 text-sm xl:text-base font-light leading-relaxed max-w-md mt-4 text-center md:text-left">
                Every bespoke interior follows a rigorous four-phase protocol, delivering architectural perfection with zero downtime.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {PROCESS_PHASES.map((p, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div key={p.phase} className="flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`group relative text-left p-4 sm:p-5 xl:p-6 rounded-sm border transition-all duration-300 flex items-center gap-4 sm:gap-6 ${
                        isActive
                          ? 'bg-white border-brand-gold shadow-[0_10px_30px_rgba(0,0,0,0.06)]'
                          : 'bg-white/60 border-neutral-200/80 hover:border-neutral-300 hover:bg-white hover:shadow-sm'
                      }`}
                    >
                      {/* Left Golden Accent Line on Active */}
                      {isActive && (
                        <motion.div
                          layoutId="activeBorder"
                          className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand-gold"
                        />
                      )}

                      {/* Circle Number */}
                      <div
                        className={`w-10 h-10 xl:w-11 xl:h-11 rounded-full border flex items-center justify-center font-semibold text-[11px] xl:text-xs shrink-0 tracking-wider transition-all duration-300 ${
                          isActive
                            ? 'bg-brand-gold border-brand-gold text-white shadow-sm'
                            : 'border-neutral-200 text-neutral-500 bg-neutral-50 group-hover:border-neutral-300 group-hover:text-neutral-800'
                        }`}
                      >
                        {p.phase}
                      </div>

                      {/* Title Info */}
                      <div className="flex-grow min-w-0">
                        <span
                          className={`hidden md:block text-[8.5px] xl:text-[9px] font-semibold uppercase tracking-[0.25em] mb-1 transition-colors duration-300 ${
                            isActive ? 'text-brand-gold' : 'text-neutral-500 group-hover:text-neutral-700'
                          }`}
                        >
                          {p.subtitle}
                        </span>
                        <h3
                          className={`text-sm xl:text-base font-sans uppercase tracking-widest transition-colors duration-300 ${
                            isActive ? 'text-brand-dark font-semibold' : 'text-neutral-700 group-hover:text-brand-dark'
                          }`}
                          
                        >
                          {p.title}
                        </h3>
                      </div>

                      {/* Arrow Indicator */}
                      <div
                        className={`transition-all duration-300 shrink-0 ${
                          isActive
                            ? 'translate-x-0 opacity-100'
                            : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'
                        }`}
                      >
                        <ArrowRight size={18} className="text-brand-gold" />
                      </div>
                    </button>

                    {/* Mobile Detail Accordion */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className="lg:hidden overflow-hidden bg-white border border-neutral-200 p-6 md:p-8 rounded-sm shadow-md"
                        >
                          <ProcessDetailContent phase={p} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Slide Panel Detail view */}
          <div className="hidden lg:flex lg:col-span-7 bg-white border border-neutral-200/90 p-6 lg:p-8 xl:p-12 rounded-sm shadow-[0_15px_40px_rgba(0,0,0,0.05)] min-h-[500px] flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8 flex-grow"
              >
                <ProcessDetailContent phase={PROCESS_PHASES[activeStep]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExecutionProcess;


