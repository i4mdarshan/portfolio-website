import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeader from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { TechBadge } from "@/components/ui/tech-badge";
import { TimelineItem } from "@/components/ui/timeline-item";
import NavIconCard from "@/components/NavIconCard";
import DemoOne from "@/components/demo";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  Layers,
  Palette,
  Type,
  SquareMousePointer,
  Tag,
  Sparkles,
  TrendingUp,
  Briefcase,
  GraduationCap,
  Code2,
  ExternalLink,
  ShieldCheck,
  Cpu,
  Database,
  Cloud,
  Terminal,
  Zap,
  CheckCircle2,
  ArrowRight,
  Info,
  House,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
} from "lucide-react";

const navSections = [
  { id: "tokens", label: "Tokens", icon: Palette },
  { id: "typography", label: "Typography", icon: Type },
  { id: "buttons", label: "Buttons", icon: SquareMousePointer },
  { id: "badges", label: "Badges", icon: Tag },
  { id: "cards", label: "Cards", icon: Layers },
  { id: "metrics", label: "Metrics", icon: TrendingUp },
  { id: "timeline", label: "Timeline", icon: Briefcase },
  { id: "headers", label: "Headers", icon: Sparkles },
  { id: "interactive", label: "Controls", icon: Zap },
  { id: "guidelines", label: "Guidelines", icon: Info },
];

export default function ComponentsPage() {
  const [activeSection, setActiveSection] = useState("tokens");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const navScrollRef = useRef<HTMLDivElement>(null);

  // Smooth scroll to targeted section using native scrollIntoView
  const handleSectionClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setActiveSection(id);

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  // Scroll to top of the page
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    setActiveSection("tokens");
    window.history.replaceState(null, "", window.location.pathname);
  };

  // Scroll pill navigation left or right via chevrons
  const scrollNav = (direction: "left" | "right") => {
    if (navScrollRef.current) {
      const scrollAmount = direction === "left" ? -200 : 200;
      navScrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Bulletproof viewport scroll-spy
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;

      // 1. Toggle floating scroll-to-top button after 300px
      setShowScrollTop(scrollY > 300);

      // 2. Near top of page: first section is active
      if (scrollY < 250) {
        setActiveSection("tokens");
        return;
      }

      // 3. Near bottom of page: last section is active
      const isAtBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 80;
      if (isAtBottom) {
        setActiveSection(navSections[navSections.length - 1].id);
        return;
      }

      // 4. Find the currently active section:
      // Iterate through sections and pick the last one whose top has scrolled past the reading line (y <= 240)
      const threshold = 240;
      let currentId = navSections[0].id;

      for (const sec of navSections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= threshold) {
            currentId = sec.id;
          }
        }
      }

      setActiveSection(currentId);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Center active pill inside the navbar's horizontal scroll strip
  useEffect(() => {
    const nav = navScrollRef.current;
    if (!nav) return;

    const activeBtn = nav.querySelector(
      `[data-nav-id="${activeSection}"]`,
    ) as HTMLElement;
    if (activeBtn) {
      const navRect = nav.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      const targetScrollLeft =
        nav.scrollLeft +
        (btnRect.left - navRect.left) -
        navRect.width / 2 +
        btnRect.width / 2;

      nav.scrollTo({
        left: targetScrollLeft,
        behavior: "smooth",
      });
    }
  }, [activeSection]);

  return (
    <div className='min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-white/20 selection:text-white'>
      {/* ── 1. MAIN GLOBAL NAVBAR (DM | HOME) ── */}
      <Navbar />

      <main className='container mx-auto px-4 sm:px-6 pt-28 sm:pt-32 md:pt-36 pb-32 max-w-7xl'>
        {/* Page Banner / Header */}
        <div className='mb-10 md:mb-12 text-center md:text-left relative'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-white/15 text-xs font-mono text-zinc-300 mb-4'>
            <Terminal className='w-3.5 h-3.5 text-white' />
            <span>URL-ACCESSIBLE ONLY • MONOCHROME DESIGN SYSTEM</span>
          </div>

          <h1 className='text-3xl sm:text-4xl md:text-6xl font-display font-bold tracking-tight mb-4 text-white'>
            UI / UX Component Catalog
          </h1>
          <p className='text-muted-foreground text-sm sm:text-base md:text-xl max-w-3xl leading-relaxed'>
            Live catalog of reusable UI/UX components adhering strictly to the
            portfolio's clean monochrome design language: pitch-black canvas,
            translucent frosted glass layers, crisp white typography, and subtle
            slate/zinc highlights.
          </p>

          <div className='mt-6 flex flex-wrap gap-2 sm:gap-3 items-center text-[11px] sm:text-xs font-mono text-muted-foreground'>
            <span className='flex items-center gap-1.5 glass px-3 py-1.5 rounded-lg border border-white/10'>
              <CheckCircle2 className='w-3.5 h-3.5 text-white' />
              Pitch Black (#000000)
            </span>
            <span className='flex items-center gap-1.5 glass px-3 py-1.5 rounded-lg border border-white/10'>
              <CheckCircle2 className='w-3.5 h-3.5 text-white' />
              Frosted Glass (.glass)
            </span>
            <span className='flex items-center gap-1.5 glass px-3 py-1.5 rounded-lg border border-white/10'>
              <CheckCircle2 className='w-3.5 h-3.5 text-white' />
              Clean Monochrome
            </span>
            <span className='flex items-center gap-1.5 glass px-3 py-1.5 rounded-lg border border-white/10'>
              <CheckCircle2 className='w-3.5 h-3.5 text-white' />
              Direct Anchoring
            </span>
          </div>
        </div>

        {/* ── 2. SEPARATE MINI NAVBAR FOR COMPONENT SECTIONS ── */}
        <div className='sticky top-16 md:top-20 z-40 flex justify-center px-3 sm:px-4 py-2 pointer-events-none mb-6 sm:mb-8'>
          <div className='glass rounded-full border border-white/20 p-1 sm:p-1.5 backdrop-blur-2xl shadow-2xl flex items-center gap-1 sm:gap-2 pointer-events-auto max-w-full'>
            {/* Left Arrow */}
            <button
              onClick={() => scrollNav("left")}
              type='button'
              aria-label='Scroll navigation left'
              className='w-7 h-7 rounded-full glass border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0'
            >
              <ChevronLeft className='w-3.5 h-3.5' />
            </button>

            {/* Scrollable Pill Container - Completely Hidden Scrollbar */}
            <div
              ref={navScrollRef}
              className='flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar scroll-smooth py-0.5 px-0.5 max-w-[calc(100vw-6.5rem)] md:max-w-3xl'
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {navSections.map((sec) => {
                const Icon = sec.icon;
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type='button'
                    data-nav-id={sec.id}
                    onClick={(e) => handleSectionClick(e, sec.id)}
                    className={cn(
                      "flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 shrink-0 select-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-white/40",
                      isActive
                        ? "bg-white text-zinc-950 font-semibold shadow-card"
                        : "text-zinc-400 hover:text-white hover:bg-white/10",
                    )}
                  >
                    <Icon className='w-3.5 h-3.5 shrink-0' />
                    <span>{sec.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Arrow */}
            <button
              onClick={() => scrollNav("right")}
              type='button'
              aria-label='Scroll navigation right'
              className='w-7 h-7 rounded-full glass border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0'
            >
              <ChevronRight className='w-3.5 h-3.5' />
            </button>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 1: DESIGN TOKENS & COLORS
        ══════════════════════════════════════════════════════════════════════ */}
        <section id='tokens' className='mb-20 md:mb-24 scroll-mt-40'>
          <SectionHeader
            icon={Palette}
            title='Design Tokens & Palette'
            subtitle='The dark monochrome foundation of the portfolio'
          />

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 md:mb-10'>
            {/* Canvas Background */}
            <GlassCard variant='bordered' className='space-y-3 p-4 sm:p-6'>
              <div className='h-14 sm:h-16 rounded-xl bg-background border border-border/80 flex items-center justify-center font-mono text-xs text-muted-foreground'>
                #000000 (Pure Black)
              </div>
              <div>
                <p className='font-semibold text-white text-sm sm:text-base'>
                  Canvas Background
                </p>
                <p className='text-xs text-muted-foreground'>
                  Deep black backdrop for contrast
                </p>
              </div>
            </GlassCard>

            {/* Glass Surface Token */}
            <GlassCard variant='bordered' className='space-y-3 p-4 sm:p-6'>
              <div className='h-14 sm:h-16 glass flex items-center justify-center font-mono text-xs text-white'>
                .glass (40px blur + border)
              </div>
              <div>
                <p className='font-semibold text-white text-sm sm:text-base'>
                  Frosted Glass Surface
                </p>
                <p className='text-xs text-muted-foreground'>
                  Translucent layer with inner highlight
                </p>
              </div>
            </GlassCard>

            {/* Elevated Card */}
            <GlassCard variant='bordered' className='space-y-3 p-4 sm:p-6'>
              <div className='h-14 sm:h-16 bg-white/[0.05] border border-white/10 flex items-center justify-center font-mono text-xs text-zinc-300'>
                rgba(255, 255, 255, 0.05)
              </div>
              <div>
                <p className='font-semibold text-white text-sm sm:text-base'>
                  Card Container
                </p>
                <p className='text-xs text-muted-foreground'>
                  Subtle surface elevation
                </p>
              </div>
            </GlassCard>

            {/* Primary Action */}
            <GlassCard variant='bordered' className='space-y-3 p-4 sm:p-6'>
              <div className='h-14 sm:h-16 bg-white text-zinc-900 font-bold flex items-center justify-center text-sm shadow-card'>
                #FFFFFF (Crisp White)
              </div>
              <div>
                <p className='font-semibold text-white text-sm sm:text-base'>
                  Primary High-Contrast
                </p>
                <p className='text-xs text-muted-foreground'>
                  Direct CTA focus color
                </p>
              </div>
            </GlassCard>
          </div>

          {/* Neutral Tone Swatches */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6'>
            <GlassCard className='space-y-4 p-4 sm:p-6'>
              <div className='flex items-center justify-between'>
                <span className='font-semibold text-sm text-white'>
                  Monochrome Scale
                </span>
                <span className='text-xs font-mono text-muted-foreground'>
                  Black to Pure White
                </span>
              </div>
              <div className='grid grid-cols-5 gap-1.5 sm:gap-2 h-12 sm:h-14'>
                <div className='rounded-lg bg-black border border-white/10 flex items-center justify-center text-xs text-muted-foreground font-mono'>
                  0%
                </div>
                <div className='rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-xs text-muted-foreground font-mono'>
                  15%
                </div>
                <div className='rounded-lg bg-zinc-700 border border-white/10 flex items-center justify-center text-xs text-zinc-300 font-mono'>
                  40%
                </div>
                <div className='rounded-lg bg-zinc-400 text-zinc-900 font-semibold flex items-center justify-center text-xs font-mono'>
                  75%
                </div>
                <div className='rounded-lg bg-white text-zinc-900 font-bold flex items-center justify-center text-xs font-mono'>
                  100%
                </div>
              </div>
              <p className='text-xs text-muted-foreground leading-relaxed'>
                High contrast hierarchy: Pure white (#FFF) for headlines,
                zinc-400 (#A1A1AA) for body text, and pitch-black for base.
              </p>
            </GlassCard>

            <GlassCard className='space-y-4 p-4 sm:p-6'>
              <div className='flex items-center justify-between'>
                <span className='font-semibold text-sm text-white'>
                  Subtle Silver Accent
                </span>
                <span className='text-xs font-mono text-muted-foreground'>
                  bg-gradient-silver
                </span>
              </div>
              <div className='h-12 sm:h-14 rounded-xl bg-gradient-silver flex items-center justify-center text-zinc-950 font-bold text-sm shadow-card'>
                Polished Metallic Silver Accent
              </div>
              <p className='text-xs text-muted-foreground leading-relaxed'>
                Used sparingly for premium headlines and metallic text spans
                without introducing vibrant saturation.
              </p>
            </GlassCard>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 2: TYPOGRAPHY
        ══════════════════════════════════════════════════════════════════════ */}
        <section id='typography' className='mb-20 md:mb-24 scroll-mt-40'>
          <SectionHeader
            icon={Type}
            title='Typography & Hierarchy'
            subtitle='Display type in Space Grotesk paired with clean Inter for readability'
          />

          <GlassCard className='divide-y divide-border/40 p-4 sm:p-6 md:p-8'>
            {/* Display H1 */}
            <div className='py-4 sm:py-6 flex flex-col md:flex-row md:items-baseline justify-between gap-2 sm:gap-4'>
              <div className='md:w-1/3'>
                <span className='text-xs font-mono text-muted-foreground'>
                  Hero / Display H1
                </span>
                <p className='text-xs text-muted-foreground mt-0.5 font-mono'>
                  font-display text-4xl to 7xl
                </p>
              </div>
              <div className='md:w-2/3'>
                <h1 className='font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white'>
                  Darshan Mahajan
                </h1>
              </div>
            </div>

            {/* Section H2 */}
            <div className='py-4 sm:py-6 flex flex-col md:flex-row md:items-baseline justify-between gap-2 sm:gap-4'>
              <div className='md:w-1/3'>
                <span className='text-xs font-mono text-muted-foreground'>
                  Section Title H2
                </span>
                <p className='text-xs text-muted-foreground mt-0.5 font-mono'>
                  font-display text-2xl to 4xl
                </p>
              </div>
              <div className='md:w-2/3'>
                <h2 className='font-display text-xl sm:text-2xl md:text-3xl font-bold text-foreground'>
                  Professional Journey & Experience
                </h2>
              </div>
            </div>

            {/* Signature Subtitle */}
            <div className='py-4 sm:py-6 flex flex-col md:flex-row md:items-baseline justify-between gap-2 sm:gap-4'>
              <div className='md:w-1/3'>
                <span className='text-xs font-mono text-muted-foreground'>
                  Portfolio Tagline
                </span>
                <p className='text-xs text-muted-foreground mt-0.5 font-mono'>
                  Hero Subtitle
                </p>
              </div>
              <div className='md:w-2/3'>
                <p className='font-display text-xl sm:text-2xl md:text-3xl font-light text-muted-foreground leading-snug'>
                  Developer by trade, creator at heart
                  <br />
                  <span className='text-white font-medium'>
                    blending logic and art.
                  </span>
                </p>
              </div>
            </div>

            {/* Body Text */}
            <div className='py-4 sm:py-6 flex flex-col md:flex-row md:items-baseline justify-between gap-2 sm:gap-4'>
              <div className='md:w-1/3'>
                <span className='text-xs font-mono text-muted-foreground'>
                  Body Text
                </span>
                <p className='text-xs text-muted-foreground mt-0.5 font-mono'>
                  font-sans text-sm sm:text-base
                </p>
              </div>
              <div className='md:w-2/3'>
                <p className='text-muted-foreground text-sm sm:text-base leading-relaxed'>
                  Software engineer with 3 years of enterprise experience
                  building and optimizing scalable backend services, distributed
                  data pipelines, and REST APIs. Currently pursuing an MS in
                  Applied Data Science at USC.
                </p>
              </div>
            </div>

            {/* Code / Monospace */}
            <div className='py-4 sm:py-6 flex flex-col md:flex-row md:items-baseline justify-between gap-2 sm:gap-4'>
              <div className='md:w-1/3'>
                <span className='text-xs font-mono text-muted-foreground'>
                  Code & Monospace
                </span>
                <p className='text-xs text-muted-foreground mt-0.5 font-mono'>
                  font-mono text-xs
                </p>
              </div>
              <div className='md:w-2/3 overflow-x-auto max-w-full'>
                <code className='px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 font-mono text-xs text-zinc-300 whitespace-nowrap inline-block'>
                  const throughput = "€10M+ monthly transactions | sub-10ms
                  latency";
                </code>
              </div>
            </div>
          </GlassCard>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 3: BUTTONS & CTAS
        ══════════════════════════════════════════════════════════════════════ */}
        <section id='buttons' className='mb-20 md:mb-24 scroll-mt-40'>
          <SectionHeader
            icon={SquareMousePointer}
            title='Buttons & Interactive CTAs'
            subtitle='Tactile buttons styled to match the original portfolio screenshot'
          />

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8'>
            {/* Signature Portfolio Buttons */}
            <GlassCard className='space-y-6 p-4 sm:p-6'>
              <h3 className='font-semibold text-base mb-4 text-white'>
                Signature Homepage Buttons
              </h3>

              <div className='flex flex-wrap items-center gap-3 sm:gap-4'>
                {/* Hero Glass Pill (View Work) */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className='px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium text-white glass hover:bg-white/10 hover:shadow-card transition-all duration-200 border border-white/15 text-sm sm:text-base'
                >
                  View Work
                </motion.button>

                {/* Hero White/Light Pill (Let's Connect) */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className='px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium text-zinc-900 bg-white hover:bg-zinc-200 shadow-card transition-all duration-200 text-sm sm:text-base'
                >
                  Let's Connect
                </motion.button>
              </div>

              <div className='flex flex-wrap items-center gap-3 sm:gap-4 pt-4 border-t border-border/50'>
                {/* Secondary Glass Action with Icon */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className='px-5 sm:px-6 py-2 sm:py-2.5 rounded-full font-medium text-white glass hover:bg-white/10 transition-all duration-200 flex items-center gap-2 border border-white/15 text-xs sm:text-sm'
                >
                  <span>Explore Projects</span>
                  <ArrowRight className='w-4 h-4 text-zinc-400' />
                </motion.button>

                <Button
                  variant='outline'
                  className='rounded-full border-white/15 hover:bg-white/10 hover:text-white text-xs sm:text-sm'
                >
                  <ExternalLink className='w-3.5 h-3.5 sm:w-4 sm:h-4 mr-2' />
                  Live Preview
                </Button>
              </div>
            </GlassCard>

            {/* Standard Button Matrix */}
            <GlassCard className='space-y-6 p-4 sm:p-6'>
              <h3 className='font-semibold text-base mb-4 text-white'>
                Standard Button Matrix
              </h3>

              <div className='space-y-4'>
                <div className='flex flex-wrap items-center gap-2.5 sm:gap-3'>
                  <Button
                    variant='default'
                    size='sm'
                    className='bg-white text-zinc-900 hover:bg-zinc-200'
                  >
                    Default (sm)
                  </Button>
                  <Button
                    variant='default'
                    size='default'
                    className='bg-white text-zinc-900 hover:bg-zinc-200'
                  >
                    Default
                  </Button>
                  <Button
                    variant='default'
                    size='lg'
                    className='bg-white text-zinc-900 hover:bg-zinc-200'
                  >
                    Default (lg)
                  </Button>
                </div>

                <div className='flex flex-wrap items-center gap-2.5 sm:gap-3'>
                  <Button
                    variant='secondary'
                    className='bg-zinc-800 text-white hover:bg-zinc-700'
                  >
                    Secondary
                  </Button>
                  <Button
                    variant='outline'
                    className='border-white/15 hover:bg-white/10'
                  >
                    Outline
                  </Button>
                  <Button
                    variant='ghost'
                    className='hover:bg-white/5 hover:text-white'
                  >
                    Ghost
                  </Button>
                </div>

                <div className='pt-2'>
                  <Button
                    variant='outline'
                    onClick={() =>
                      toast.info(
                        "Clean feedback verified without rainbow styling.",
                      )
                    }
                    className='rounded-full border-white/15 text-xs sm:text-sm'
                  >
                    Click to Test Feedback Toast
                  </Button>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 4: BADGES & TECH PILLS
        ══════════════════════════════════════════════════════════════════════ */}
        <section id='badges' className='mb-20 md:mb-24 scroll-mt-40'>
          <SectionHeader
            icon={Tag}
            title='Badges, Status & Tech Pills'
            subtitle='Clean monochromatic labels for skills, technologies, and status indicators'
          />

          <GlassCard className='space-y-6 sm:space-y-8 p-4 sm:p-6 md:p-8'>
            {/* Tech Badges */}
            <div>
              <p className='text-sm font-semibold text-white mb-3'>
                Frosted Glass Tech Badges (Reusable Component:{" "}
                <code className='text-white text-xs font-mono'>TechBadge</code>)
              </p>
              <div className='flex flex-wrap gap-2 sm:gap-2.5'>
                <TechBadge name='Java' category='backend' />
                <TechBadge name='SpringBoot' category='backend' />
                <TechBadge name='C++' category='backend' />
                <TechBadge name='Python' category='data' />
                <TechBadge name='MySQL' category='data' />
                <TechBadge name='Redis' category='data' />
                <TechBadge name='React' category='frontend' />
                <TechBadge name='TypeScript' category='frontend' />
                <TechBadge name='AWS (EC2, S3, Lambda)' category='cloud' />
                <TechBadge name='Docker' category='cloud' />
                <TechBadge name='Jenkins CI/CD' category='cloud' />
                <TechBadge name='Power BI' category='data' />
                <TechBadge name='Distributed Systems' category='backend' />
              </div>
            </div>

            {/* Status & Credential Badges */}
            <div className='pt-6 border-t border-border/40'>
              <p className='text-sm font-semibold text-white mb-3'>
                Status & Credential Badges
              </p>
              <div className='flex flex-wrap gap-2.5 sm:gap-3'>
                <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium glass border border-white/20 text-white'>
                  <ShieldCheck className='w-3.5 h-3.5 text-white' />
                  AWS Certified Solutions Architect
                </span>
                <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium glass border border-white/20 text-zinc-200'>
                  <GraduationCap className='w-3.5 h-3.5 text-white' />
                  USC Applied Data Science • GPA 3.5
                </span>
                <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium glass border border-white/20 text-zinc-300'>
                  <CheckCircle2 className='w-3.5 h-3.5 text-zinc-400' />
                  Production Proven
                </span>
                <Badge
                  variant='secondary'
                  className='bg-zinc-800 text-zinc-200'
                >
                  3+ Years Experience
                </Badge>
                <Badge
                  variant='outline'
                  className='border-white/20 text-zinc-300'
                >
                  Enterprise Scale
                </Badge>
              </div>
            </div>
          </GlassCard>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 5: GLASS SURFACES & CARDS
        ══════════════════════════════════════════════════════════════════════ */}
        <section id='cards' className='mb-20 md:mb-24 scroll-mt-40'>
          <SectionHeader
            icon={Layers}
            title='Glass Surfaces & Card Containers'
            subtitle='Skeuomorphic translucent surfaces with subtle white borders and highlights'
          />

          <div className='grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6'>
            {/* Default GlassCard */}
            <GlassCard variant='default' className='space-y-3 p-4 sm:p-6'>
              <div className='w-10 h-10 rounded-xl glass flex items-center justify-center text-white border border-white/15'>
                <Layers className='w-5 h-5' />
              </div>
              <h3 className='font-display text-lg font-semibold text-white'>
                Standard Glass Card
              </h3>
              <p className='text-xs text-muted-foreground leading-relaxed'>
                Uses the signature <code className='text-white'>.glass</code>{" "}
                utility with a 40px backdrop blur, inner bevel highlight, and
                subtle white border.
              </p>
            </GlassCard>

            {/* Interactive GlassCard */}
            <GlassCard
              variant='interactive'
              className='space-y-3 p-4 sm:p-6 border border-white/20'
            >
              <div className='w-10 h-10 rounded-xl glass flex items-center justify-center text-white border border-white/25'>
                <Sparkles className='w-5 h-5' />
              </div>
              <h3 className='font-display text-lg font-semibold text-white'>
                Interactive Card (Hover Me)
              </h3>
              <p className='text-xs text-muted-foreground leading-relaxed'>
                Elevates on hover with subtle translate, border brightening, and
                clean frosted glass depth.
              </p>
            </GlassCard>

            {/* Bordered Card */}
            <GlassCard variant='bordered' className='space-y-3 p-4 sm:p-6'>
              <div className='w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-400'>
                <Cpu className='w-5 h-5' />
              </div>
              <h3 className='font-display text-lg font-semibold text-white'>
                High-Contrast Bordered
              </h3>
              <p className='text-xs text-muted-foreground leading-relaxed'>
                Darker backdrop with defined contrast borders, ideal for data
                tables, metrics, and code blocks.
              </p>
            </GlassCard>
          </div>

          {/* NavIconCard Example (Fixed alignment & responsiveness) */}
          <div className='mt-8'>
            <p className='text-sm font-semibold text-muted-foreground mb-3 font-mono'>
              NavIconCard Component (Used in Connect Section):
            </p>
            <div className='max-w-xl w-full'>
              <NavIconCard
                navCardIcon={Briefcase}
                navCardLinkLabel='LinkedIn Profile'
                navCardLinkURL='https://www.linkedin.com/in/darshan-mahajan/'
                navCardDescription="Let's connect professionally"
              />
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 6: STAT & METRIC TILES
        ══════════════════════════════════════════════════════════════════════ */}
        <section id='metrics' className='mb-20 md:mb-24 scroll-mt-40'>
          <SectionHeader
            icon={TrendingUp}
            title='Quantified Metrics & Stat Tiles'
            subtitle='Reusable metric tiles for highlighting your engineering impact with clean typography'
          />

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'>
            <StatCard
              value='€10M+'
              label='Monthly Billing Volume'
              subtext='Processed via optimized SQL data pipelines at Accenture across 13 business units'
              accent='white'
              trend='40% faster'
              trendDirection='up'
              icon={Database}
            />

            <StatCard
              value='40%'
              label='Query Latency Reduction'
              subtext='Through advanced pre-aggregation and database indexing strategies'
              accent='white'
              trend='Report Gen'
              trendDirection='down'
              icon={TrendingUp}
            />

            <StatCard
              value='99.9%'
              label='Data Consistency'
              subtext='Achieved via master-slave database replication in Dockerized environments'
              accent='white'
              trend='HA Clusters'
              trendDirection='up'
              icon={Cloud}
            />

            <StatCard
              value='< 10ms'
              label='Feature-Serving Latency'
              subtext='High-throughput C++ microservice REST backend for real-time inference'
              accent='white'
              trend='Sub-10ms'
              trendDirection='down'
              icon={Cpu}
            />
          </div>

          <div className='mt-4 sm:mt-6'>
            <StatCard
              value='3+ Years Enterprise Experience'
              label='Software Engineering & Distributed Systems'
              subtext='From large-scale financial transaction systems at Accenture to graduate-level machine learning and distributed systems research at USC.'
              accent='silver'
              trend='2022 – Present'
              trendDirection='neutral'
              icon={ShieldCheck}
            />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 7: TIMELINE & JOURNEY
        ══════════════════════════════════════════════════════════════════════ */}
        <section id='timeline' className='mb-20 md:mb-24 scroll-mt-40'>
          <SectionHeader
            icon={Briefcase}
            title='Timeline & Journey Component'
            subtitle='Clean vertical timeline with left-rail connector built for your career and academic credentials'
          />

          <div className='max-w-4xl mx-auto px-1 sm:px-2'>
            <TimelineItem
              role='Software Engineer'
              organization='Accenture'
              period='Nov 2022 – Aug 2025'
              location='Mumbai, India'
              badge='Enterprise Experience'
              icon={Briefcase}
              bullets={[
                "Engineered and optimized large-scale backend REST microservices and SQL data pipelines processing €10M+ in monthly revenue; reduced report generation time by 40% across 13 global business units.",
                "Designed and developed a secure, high-availability API component integrating distributed systems (Salesforce, Oracle) with 100% data integrity for the core billing platform.",
                "Engineered highly-available distributed systems by implementing master-slave database replication within Docker containers, achieving 99.9% consistency.",
                "Streamlined production debugging and deployment by building automated Jenkins CI/CD pipelines with Docker support, cutting failure rates by 60%.",
              ]}
              technologies={[
                "Java",
                "SQL",
                "Docker",
                "Jenkins",
                "REST APIs",
                "Salesforce API",
                "Bash",
              ]}
            />

            <TimelineItem
              role='Master of Science in Applied Data Science'
              organization='University of Southern California (USC)'
              period='Aug 2025 – May 2027'
              location='Los Angeles, CA'
              badge='GPA: 3.5'
              icon={GraduationCap}
              bullets={[
                "Graduate coursework focused on Distributed Systems, Applied Machine Learning, Software Engineering, and Knowledge Graphs.",
                "Researching scalable data architectures, graph query modeling, and real-time inference pipelines.",
              ]}
              technologies={[
                "Distributed Systems",
                "Machine Learning",
                "Python",
                "Knowledge Graphs",
              ]}
            />

            <TimelineItem
              role='Full-Stack Developer Intern'
              organization='DotMinds'
              period='Apr 2020 – Apr 2022'
              location='Mumbai, India'
              badge='Internship'
              icon={Code2}
              isLast={true}
              bullets={[
                "Designed normalized MySQL schemas and performance-optimized database queries for 5+ client applications.",
                "Built backend REST APIs for billing automation systems (PHP, MySQL) managing 5,000+ members and 850+ families.",
              ]}
              technologies={[
                "PHP",
                "Laravel",
                "MySQL",
                "JavaScript",
                "REST APIs",
              ]}
            />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 8: SECTION HEADERS & DIVIDERS
        ══════════════════════════════════════════════════════════════════════ */}
        <section id='headers' className='mb-20 md:mb-24 scroll-mt-40'>
          <SectionHeader
            icon={Sparkles}
            title='Section Headers & Dividers'
            subtitle='Consistent visual hierarchy anchoring every section'
          />

          <GlassCard className='space-y-8 sm:space-y-12 p-4 sm:p-6 md:p-8'>
            <div>
              <p className='text-xs font-mono text-muted-foreground mb-4'>
                Sample 1: Standard SectionHeader
              </p>
              <SectionHeader
                icon={Code2}
                title='Featured Projects'
                subtitle='Production systems, streaming libraries, and high-performance services'
              />
            </div>

            <div className='pt-6 sm:pt-8 border-t border-border/40'>
              <p className='text-xs font-mono text-muted-foreground mb-4'>
                Sample 2: Academic / Education SectionHeader
              </p>
              <SectionHeader
                icon={GraduationCap}
                title='Education & Credentials'
                subtitle='Continuous academic learning and certified industry expertise'
              />
            </div>
          </GlassCard>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 9: INTERACTIVE CONTROLS
        ══════════════════════════════════════════════════════════════════════ */}
        <section id='interactive' className='mb-20 md:mb-24 scroll-mt-40'>
          <SectionHeader
            icon={Zap}
            title='Interactive Controls & Tabs'
            subtitle='Radix-powered tabs, tooltips, and feedback toasts in dark monochrome'
          />

          <GlassCard className='space-y-6 sm:space-y-8 p-4 sm:p-6 md:p-8'>
            {/* Tabs Demonstration */}
            <div>
              <p className='text-sm font-semibold mb-3 sm:mb-4 text-white'>
                Category Filter Tabs (Ideal for Career vs. Philosophy or Project
                Domains):
              </p>
              <Tabs defaultValue='experience' className='w-full'>
                <div className='overflow-x-auto scrollbar-none max-w-full pb-1'>
                  <TabsList className='glass border border-white/15 p-1 rounded-full mb-6 inline-flex max-w-full flex-nowrap'>
                    <TabsTrigger
                      value='experience'
                      className='rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm whitespace-nowrap shrink-0 data-[state=active]:bg-white data-[state=active]:text-zinc-900 data-[state=active]:font-semibold'
                    >
                      Work Experience
                    </TabsTrigger>
                    <TabsTrigger
                      value='education'
                      className='rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm whitespace-nowrap shrink-0 data-[state=active]:bg-white data-[state=active]:text-zinc-900 data-[state=active]:font-semibold'
                    >
                      Education & Degrees
                    </TabsTrigger>
                    <TabsTrigger
                      value='philosophy'
                      className='rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm whitespace-nowrap shrink-0 data-[state=active]:bg-white data-[state=active]:text-zinc-900 data-[state=active]:font-semibold'
                    >
                      Engineering Philosophy
                    </TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent
                  value='experience'
                  className='p-4 rounded-xl bg-white/[0.02] border border-white/10'
                >
                  <p className='text-xs sm:text-sm text-muted-foreground'>
                    Tab Content: Active career timeline showing roles at
                    Accenture and DotMinds.
                  </p>
                </TabsContent>

                <TabsContent
                  value='education'
                  className='p-4 rounded-xl bg-white/[0.02] border border-white/10'
                >
                  <p className='text-xs sm:text-sm text-muted-foreground'>
                    Tab Content: Academic programs at USC (MS Applied Data
                    Science) and Mumbai University.
                  </p>
                </TabsContent>

                <TabsContent
                  value='philosophy'
                  className='p-4 rounded-xl bg-white/[0.02] border border-white/10'
                >
                  <p className='text-xs sm:text-sm text-muted-foreground'>
                    Tab Content: Core principles: Problem Solver, Code Artisan,
                    Scalability, and Logic + Art.
                  </p>
                </TabsContent>
              </Tabs>
            </div>

            {/* Tooltip Demonstration */}
            <div className='pt-6 border-t border-border/40 flex items-center gap-3 sm:gap-4 flex-wrap'>
              <span className='text-xs sm:text-sm font-semibold text-white'>
                Tooltip Verification:
              </span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant='outline'
                    size='sm'
                    className='rounded-full border-white/15 hover:bg-white/10 text-xs sm:text-sm'
                  >
                    Hover For Tooltip
                  </Button>
                </TooltipTrigger>
                <TooltipContent className='glass border border-white/20 text-xs text-white'>
                  <p>AWS Solutions Architect - Associate Verified</p>
                </TooltipContent>
              </Tooltip>

              <Button
                variant='outline'
                size='sm'
                className='rounded-full border-white/15 hover:bg-white/10 text-xs sm:text-sm'
                onClick={() => toast.success("Monochrome toast verified!")}
              >
                Trigger Toast
              </Button>
            </div>

            {/* WebGL Shader Animation Showcase */}
            <div className='pt-8 border-t border-border/40'>
              <div className='flex items-center justify-between mb-4'>
                <div>
                  <h4 className='font-display text-base sm:text-lg font-semibold text-white'>
                    WebGL Shader Animation Canvas
                  </h4>
                  <p className='text-xs text-muted-foreground'>
                    Three.js custom GLSL shader animation component (<code className="text-white font-mono">@/components/ui/shader-animation</code>)
                  </p>
                </div>
              </div>
              <div className='rounded-2xl overflow-hidden border border-white/20 glass shadow-2xl'>
                <DemoOne />
              </div>
            </div>
          </GlassCard>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
            SECTION 10: SUMMARY NOTES & USAGE GUIDELINES
        ══════════════════════════════════════════════════════════════════════ */}
        <section
          id='guidelines'
          className='p-5 sm:p-8 rounded-3xl glass border border-white/15 space-y-4 scroll-mt-40'
        >
          <div className='flex items-center gap-3'>
            <Info className='w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0' />
            <h3 className='font-display text-xl sm:text-2xl font-bold text-white'>
              Design System Guidelines
            </h3>
          </div>
          <ul className='space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed'>
            <li className='flex items-start gap-2'>
              <CheckCircle2 className='w-4 h-4 text-white shrink-0 mt-0.5' />
              <span>
                <strong>Pure Dark & Monochrome:</strong> Strict pitch-black
                background with translucent frosted glass and white/zinc
                typography. No saturated purple or rainbow gradients.
              </span>
            </li>
            <li className='flex items-start gap-2'>
              <CheckCircle2 className='w-4 h-4 text-white shrink-0 mt-0.5' />
              <span>
                <strong>Clean Frosted Highlights:</strong> Card hover states use
                subtle white borders (<code>border-white/20</code>) and gentle
                surface elevation rather than colored glows.
              </span>
            </li>
            <li className='flex items-start gap-2'>
              <CheckCircle2 className='w-4 h-4 text-white shrink-0 mt-0.5' />
              <span>
                <strong>Quantified Scale:</strong> Highlighting real engineering
                data points (<code>€10M+</code>, <code>40%</code>,{" "}
                <code>99.9%</code>) with high-contrast white typography.
              </span>
            </li>
            <li className='flex items-start gap-2'>
              <CheckCircle2 className='w-4 h-4 text-white shrink-0 mt-0.5' />
              <span>
                <strong>Mobile-First Polish:</strong> Every component includes
                responsive padding, wrap handling, touch-friendly tap targets,
                and smooth scrollrails.
              </span>
            </li>
          </ul>
        </section>
      </main>

      {/* ── 3. FLOATING SCROLL TO TOP BUTTON ── */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key='scroll-top-btn'
            type='button'
            onClick={scrollToTop}
            aria-label='Scroll to top'
            initial={{ opacity: 0, scale: 0.6, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 16 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{ position: "fixed" }}
            className='!fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 p-3 sm:p-3.5 rounded-full glass border border-white/20 text-white shadow-2xl hover:bg-white hover:text-zinc-950 hover:border-white/50 hover:scale-105 active:scale-95 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-white/40 cursor-pointer'
          >
            <ArrowUp className='w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:-translate-y-0.5' />
            <span className='sr-only'>Scroll to top</span>
          </motion.button>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
