import { motion } from "framer-motion";
import {
  GraduationCap,
  Trophy,
  Award,
  Users,
  CheckCircle2,
  BookOpen,
  Sparkles,
  MapPin,
  Calendar,
} from "lucide-react";
import SectionHeader from "@/components/ui/section-header";
import { TechBadge } from "@/components/ui/tech-badge";

const Education = () => {
  return (
    <section
      id="education"
      className="pt-12 pb-24 md:pt-16 md:pb-32 relative overflow-hidden bg-background"
    >
      {/* Ambient background glows with subtle USC Cardinal & Gold tint */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-1/4 -right-20 w-[550px] h-[550px] bg-red-950/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-20 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeader
          icon={GraduationCap}
          title="Education & Credentials"
          subtitle="Graduate computer science research at USC and foundational engineering rigor"
        />

        <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
          {/* ══════════════════════════════════════════════════════════════
              CARD 1: UNIVERSITY OF SOUTHERN CALIFORNIA (USC) - FEATURED
              ══════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative rounded-3xl glass p-6 sm:p-8 md:p-9 border border-amber-500/25 hover:border-amber-400/40 transition-all duration-300 shadow-2xl overflow-hidden group"
          >
            {/* Top USC Accent Bar: Cardinal & Gold */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#990000] via-[#FFCC00] to-[#990000]" />

            {/* Subtle background crest shimmer */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br from-[#990000]/15 to-[#FFCC00]/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

            {/* Header: Slogan Pill + Institution + Dates */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div>
                {/* USC Trojan Branding Pill */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-red-950/70 via-red-900/40 to-amber-950/70 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-3 tracking-wide shadow-sm">
                  <span className="text-sm">✌️</span>
                  <span>FIGHT ON!</span>
                  <span className="text-zinc-400">•</span>
                  <span className="text-zinc-300">USC Trojans</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Master of Science, Computer Science
                </h3>
                <p className="text-base sm:text-lg font-medium text-amber-200/90 mt-1 flex items-center gap-2">
                  <span>University of Southern California (USC)</span>
                  <span className="text-zinc-500">•</span>
                  <span className="text-zinc-400 text-sm sm:text-base">
                    Viterbi School of Engineering
                  </span>
                </p>
                <p className="text-sm text-zinc-400 mt-0.5">
                  Specialization in Data Science
                </p>
              </div>

              {/* Date & Location */}
              <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-xs sm:text-sm text-zinc-400 font-mono shrink-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>Aug 2025 – May 2027</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Los Angeles, CA</span>
                </span>
              </div>
            </div>

            {/* 4-Column Metric Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-6">
              <div className="bg-red-950/20 border border-amber-500/20 rounded-xl p-3 text-left">
                <div className="font-mono text-xl sm:text-2xl font-bold text-amber-300">
                  3.62 / 4.0
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5">
                  Graduate GPA
                </div>
              </div>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3 text-left">
                <div className="font-mono text-xl sm:text-2xl font-bold text-white">
                  MS CS
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5">
                  Data Science Track
                </div>
              </div>
              <div className="bg-amber-950/20 border border-amber-500/20 rounded-xl p-3 text-left">
                <div className="font-mono text-xl sm:text-2xl font-bold text-amber-300">
                  3rd Place
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5">
                  USC Buildathon (66 Teams)
                </div>
              </div>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3 text-left">
                <div className="font-mono text-lg sm:text-xl font-bold text-white">
                  Context Award
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5">
                  AI Workflow Engineering
                </div>
              </div>
            </div>

            {/* Buildathon Award Spotlight */}
            <div className="bg-gradient-to-r from-red-950/30 via-amber-950/20 to-transparent border border-amber-500/25 rounded-2xl p-4 sm:p-5 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
                <h4 className="font-display text-sm sm:text-base font-semibold text-white">
                  3rd Place & Context Engineering Award — USC ISI Lovable Buildathon (Nov 2025)
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Co-architected <span className="font-semibold text-white">Alfie (AI Learning Companion)</span> across 66 competing teams. Designed graph-based algebra curriculum traversal with FastAPI backend and React frontend, recognized by technical judges for scalable AI workflow engineering.
              </p>
            </div>

            {/* Coursework Tags */}
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-2.5 text-xs uppercase tracking-wider font-semibold text-zinc-400">
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>Graduate Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Distributed Systems",
                  "Data Management",
                  "Software Engineering",
                  "Applied Machine Learning",
                  "Knowledge Graphs",
                ].map((course) => (
                  <span
                    key={course}
                    className="text-xs px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-200"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-4 border-t border-white/10">
              {[
                "Distributed Systems",
                "Applied ML",
                "Knowledge Graphs",
                "Python",
                "FastAPI",
                "React",
                "TypeScript",
                "Neo4j",
              ].map((tech) => (
                <TechBadge key={tech} name={tech} size="sm" />
              ))}
            </div>
          </motion.div>

          {/* ══════════════════════════════════════════════════════════════
              CARD 2: UNIVERSITY OF MUMBAI (UNDERGRADUATE)
              ══════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="rounded-3xl glass p-6 sm:p-8 md:p-9 border border-white/10 hover:border-white/20 transition-all duration-300 shadow-xl"
          >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-white border border-white/20 inline-block mb-2">
                  Undergraduate Degree
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Bachelor of Technology
                </h3>
                <p className="text-base sm:text-lg font-medium text-zinc-200 mt-1">
                  University of Mumbai
                </p>
                <p className="text-sm text-zinc-400 mt-0.5">
                  Electronics & Telecommunications Engineering
                </p>
              </div>

              {/* Date & Location */}
              <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-xs sm:text-sm text-zinc-400 font-mono shrink-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Aug 2018 – Jun 2022</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Mumbai, India</span>
                </span>
              </div>
            </div>

            {/* 4-Column Metric Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-6">
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3 text-left">
                <div className="font-mono text-xl sm:text-2xl font-bold text-white">
                  8.79 / 10
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5">
                  Undergraduate GPA
                </div>
              </div>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3 text-left">
                <div className="font-mono text-xl sm:text-2xl font-bold text-white">
                  B.Tech
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5">
                  4-Year Engineering
                </div>
              </div>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3 text-left">
                <div className="font-mono text-xl sm:text-2xl font-bold text-white">
                  200+
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5">
                  Team Members Led
                </div>
              </div>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3 text-left">
                <div className="font-mono text-xl sm:text-2xl font-bold text-white">
                  5,000+
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-400 font-medium mt-0.5">
                  Tech-Fest Attendees
                </div>
              </div>
            </div>

            {/* Leadership Box */}
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-4 sm:p-5 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-zinc-300 shrink-0" />
                <h4 className="font-display text-sm sm:text-base font-semibold text-white">
                  Marketing Head — IEEE KJSIT (Aug 2021 – Jun 2022)
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Led a 200+ member marketing team executing university tech-fest events with 5,000+ attendees. Managed corporate sponsors, logistics, registration workflows, operations, and cross-channel promotions.
              </p>
            </div>

            {/* Coursework Tags */}
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-2.5 text-xs uppercase tracking-wider font-semibold text-zinc-400">
                <BookOpen className="w-3.5 h-3.5 text-zinc-400" />
                <span>Foundational Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Operating Systems",
                  "Database Management Systems",
                  "Data Structures & Algorithms",
                  "Computer Networks",
                  "Web Development",
                ].map((course) => (
                  <span
                    key={course}
                    className="text-xs px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-4 border-t border-white/10">
              {[
                "Data Structures",
                "Algorithms",
                "Operating Systems",
                "DBMS",
                "C++",
                "Java",
                "Web Development",
              ].map((tech) => (
                <TechBadge key={tech} name={tech} size="sm" />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
