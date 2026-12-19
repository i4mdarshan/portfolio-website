import { useRef } from "react";
import { motion, useInView, cubicBezier } from "framer-motion";
import ProjectDetailsPageContainer from "@/components/layout/ProjectDetailsPageContainer";
import ProjectDetailsHeader from "@/components/sections/ProjectDetailsHeader";
import ProjectDetailsHero from "@/components/sections/ProjectDetailsHero";
import ProjectDetailsDivider from "@/components/sections/ProjectDetailsDivider";
import ProjectDetailsSectionTitle from "@/components/sections/ProjectDetailsSectionTitle";
import PageSection from "@/components/sections/PageSection";
import {
  PureLLMvsAdGuardSvg,
  CutoffTimelineSvg,
  AuditorLoopSvg,
  ZeroGuessworkHoldSvg,
  WebAppWireframesSvg,
} from "@/components/sections/AdGuardDiagrams";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.08,
      ease: cubicBezier(0.22, 1, 0.36, 1),
    },
  }),
};

const navSections = [
  { id: "problem", label: "The Problem", icon: "◈" },
  { id: "architecture", label: "How It Works", icon: "◉" },
  { id: "decisions", label: "Real Decisions", icon: "◊" },
  { id: "results", label: "Results & App", icon: "◎" },
  { id: "summary", label: "Summary", icon: "◌" },
];

const kpiMetrics = [
  { value: "500 / 500", label: "Safety Pass Rate", sub: "100% verified" },
  { value: "$70,136", label: "Budget Managed", sub: "30 client brands" },
  { value: "$62,467", label: "Safely Invested", sub: "89.1% to winners" },
  { value: "$7,669", label: "Risky Spend Blocked", sub: "10.9% held safely" },
  { value: "$0.00", label: "AI API Cost", sub: "local qwen2.5:3b" },
  { value: "1,921", label: "Avg Tokens / Case", sub: "960.5K total" },
];

const techStack = [
  "Python 3",
  "SQLite (7 DBs)",
  "Ollama (qwen2.5:3b)",
  "Chart.js",
  "Python http.server",
  "Constraint Auditor",
];

function SectionLabel({ text }: { text: string }) {
  return (
    <p
      className='text-xs uppercase tracking-[0.22em] font-mono mb-2'
      style={{ opacity: 0.65 }}
    >
      {text}
    </p>
  );
}

function ChapterTag({ number, label }: { number: string; label: string }) {
  return (
    <div className='flex items-center gap-3 mb-6'>
      <span
        className='flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold'
        style={{
          background: "var(--foreground)",
          color: "var(--background)",
          fontFamily: "monospace",
        }}
      >
        {number}
      </span>
      <span
        className='text-xs uppercase tracking-[0.2em] font-mono'
        style={{ opacity: 0.8 }}
      >
        {label}
      </span>
    </div>
  );
}

function DiagramFrame({
  children,
  caption,
}: {
  children: React.ReactNode;
  caption?: string;
}) {
  return (
    <div
      className='rounded-2xl p-3 md:p-4 glass'
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      {children}
      {caption && (
        <p
          className='mt-3 px-2 text-xs font-mono tracking-wide'
          style={{ opacity: 0.55 }}
        >
          {caption}
        </p>
      )}
    </div>
  );
}

const AdGuardAI = () => {
  const baseUrl = import.meta.env.BASE_URL;

  const problemRef = useRef(null);
  const archRef = useRef(null);
  const decisionsRef = useRef(null);
  const resultsRef = useRef(null);

  const problemInView = useInView(problemRef, { once: true, margin: "-80px" });
  const archInView = useInView(archRef, { once: true, margin: "-80px" });
  const decisionsInView = useInView(decisionsRef, {
    once: true,
    margin: "-80px",
  });
  const resultsInView = useInView(resultsRef, { once: true, margin: "-80px" });

  return (
    <ProjectDetailsPageContainer>
      <ProjectDetailsHeader />

      <ProjectDetailsHero
        subSectionCaption='AI Systems • Media Buying Co-Pilot'
        subSectionTitleFocus='AdGuard'
        subSectionTitleItalics='AI'
        subSectionDescription='An AI budget co-pilot for marketing teams across 30 brands. It pairs strict rule-based math with local AI strategy so ad dollars are never wasted on unverified or risky campaigns.'
        subSectionNavs={navSections}
      />

      <ProjectDetailsDivider />

      {/* ══ 01: THE PROBLEM ═══════════════════════════════════════════════ */}
      <PageSection id='section-problem' ref={problemRef}>
        <motion.div
          variants={fadeUp}
          initial='hidden'
          animate={problemInView ? "visible" : "hidden"}
        >
          <ChapterTag number='01' label='The Problem' />
          <SectionLabel text='Why Standard AI Fails With Real Money' />
          <ProjectDetailsSectionTitle>
            Chatbots Guess. Ad Budgets Cannot.
          </ProjectDetailsSectionTitle>
          <p
            className='max-w-2xl mb-10 leading-relaxed'
            style={{ opacity: 0.65 }}
          >
            Standard AI models often mix up unconfirmed numbers, miscalculate
            spending caps, and invent reasons without proof. AdGuard AI separates
            fact-checking from strategy.
          </p>

          <div className='space-y-6'>
            <DiagramFrame caption='Fig 1.1 — Standard AI chatbots vs. AdGuard AI’s 3-stage safety architecture.'>
              <PureLLMvsAdGuardSvg />
            </DiagramFrame>

            <DiagramFrame caption='Fig 1.2 — Time-cutoff protection blocks unsettled data before any dollar is allocated.'>
              <CutoffTimelineSvg />
            </DiagramFrame>
          </div>
        </motion.div>
      </PageSection>

      <ProjectDetailsDivider />

      {/* ══ 02: HOW IT WORKS ══════════════════════════════════════════════ */}
      <PageSection id='section-architecture' ref={archRef}>
        <motion.div
          variants={fadeUp}
          initial='hidden'
          animate={archInView ? "visible" : "hidden"}
        >
          <ChapterTag number='02' label='How It Works' />
          <SectionLabel text='Three-Stage Multi-Agent Pipeline' />
          <ProjectDetailsSectionTitle>
            Fact-Checker → AI Planner → Safety Gate
          </ProjectDetailsSectionTitle>
          <p
            className='max-w-2xl mb-10 leading-relaxed'
            style={{ opacity: 0.65 }}
          >
            Instead of one AI doing everything, three specialized stages keep
            every campaign plan accurate, explainable, and 100% within budget.
          </p>

          <div className='space-y-6'>
            <DiagramFrame caption='Fig 2.1 — End-to-end 3-stage pipeline from 7 campaign databases to an approved media plan.'>
              <img
                src={`${baseUrl}photos/architecture_pipeline.svg`}
                alt='3-Stage Neuro-Symbolic Multi-Agent Architecture'
                className='w-full h-auto rounded-xl block'
              />
            </DiagramFrame>

            <DiagramFrame caption='Fig 2.2 — Self-correction loop: any rule violation is caught and sent back with exact fix instructions.'>
              <AuditorLoopSvg />
            </DiagramFrame>
          </div>
        </motion.div>
      </PageSection>

      <ProjectDetailsDivider />

      {/* ══ 03: GUARDRAILS IN ACTION ══════════════════════════════════════ */}
      <PageSection id='section-decisions' ref={decisionsRef}>
        <motion.div
          variants={fadeUp}
          initial='hidden'
          animate={decisionsInView ? "visible" : "hidden"}
        >
          <ChapterTag number='03' label='Real Decisions' />
          <SectionLabel text='Unseen Sample Campaigns' />
          <ProjectDetailsSectionTitle>
            Smart Splits &amp; Zero-Guesswork Holds
          </ProjectDetailsSectionTitle>
          <p
            className='max-w-2xl mb-10 leading-relaxed'
            style={{ opacity: 0.65 }}
          >
            Depending on live performance and safety limits, AdGuard AI invests
            full budgets into proven winners, splits risky campaigns, or holds
            100% safely in reserve.
          </p>

          <div className='space-y-6'>
            <DiagramFrame caption='Fig 3.1 — Real budget split decisions across Barnes & Noble, Starbucks, and Target.'>
              <img
                src={`${baseUrl}photos/guardrail_case_study.svg`}
                alt='Guardrails in Action: Real Unseen Sample Decisions'
                className='w-full h-auto rounded-xl block'
              />
            </DiagramFrame>

            <DiagramFrame caption='Fig 3.2 — When zero placements pass safety rules, AdGuard AI refuses to guess and protects 100% of the budget.'>
              <ZeroGuessworkHoldSvg />
            </DiagramFrame>
          </div>
        </motion.div>
      </PageSection>

      <ProjectDetailsDivider />

      {/* ══ 04: RESULTS & WEB APP ═════════════════════════════════════════ */}
      <PageSection id='section-results' ref={resultsRef}>
        <motion.div
          variants={fadeUp}
          initial='hidden'
          animate={resultsInView ? "visible" : "hidden"}
        >
          <ChapterTag number='04' label='Results & App' />
          <SectionLabel text='Verified Across 500 Campaigns' />
          <ProjectDetailsSectionTitle>
            100% Compliance at $0 API Cost
          </ProjectDetailsSectionTitle>

          {/* 6-Column KPI Strip */}
          <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 my-8'>
            {kpiMetrics.map((kpi) => (
              <div
                key={kpi.label}
                className='insight-card rounded-2xl p-4 glass'
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "1.55rem",
                    fontWeight: 700,
                    lineHeight: 1.1,
                  }}
                >
                  {kpi.value}
                </p>
                <p className='text-xs font-mono uppercase tracking-wider mt-2'>
                  {kpi.label}
                </p>
                <p
                  className='text-[11px] font-mono mt-0.5'
                  style={{ opacity: 0.5 }}
                >
                  {kpi.sub}
                </p>
              </div>
            ))}
          </div>

          <div className='space-y-6'>
            <DiagramFrame caption='Fig 4.1 — Portfolio-wide impact and local open-source inference cost efficiency.'>
              <img
                src={`${baseUrl}photos/portfolio_metrics.svg`}
                alt='Portfolio Impact & Cost Efficiency (500 Scored Campaigns)'
                className='w-full h-auto rounded-xl block'
              />
            </DiagramFrame>

            <DiagramFrame caption='Fig 4.2 — Custom 4-screen web dashboard built so teams can audit any AI decision in under 20 seconds.'>
              <WebAppWireframesSvg />
            </DiagramFrame>
          </div>

          {/* Tech Stack Pills */}
          <div className='mt-8 flex flex-wrap gap-2'>
            {techStack.map((item) => (
              <span
                key={item}
                className='px-3.5 py-1.5 rounded-full text-xs font-mono'
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  opacity: 0.8,
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </PageSection>

      <ProjectDetailsDivider />

      {/* ══ 05: SUMMARY ═══════════════════════════════════════════════════ */}
      <PageSection id='section-summary'>
        <div className='py-8 text-center'>
          <p
            className='text-sm uppercase tracking-[0.25em] font-mono mb-6'
            style={{ opacity: 0.65 }}
          >
            Executive Takeaway
          </p>
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(1.1rem, 2.5vw, 1.55rem)",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.65,
              maxWidth: "54ch",
              margin: "0 auto",
              opacity: 0.88,
            }}
          >
            "AdGuard AI turns risky, black-box AI recommendations into an
            auditable media-buying co-pilot—achieving 100% safety compliance
            across 500 campaigns at zero API cost."
          </p>

          <div
            className='mt-12 flex flex-wrap justify-center gap-8 md:gap-16'
            style={{ opacity: 0.85 }}
          >
            {[
              ["3", "Agent Stages"],
              ["30", "Client Brands"],
              ["500", "Verified Cases"],
              ["100%", "Safety Pass Rate"],
              ["$0.00", "Inference Cost"],
            ].map(([v, l]) => (
              <div key={l} className='text-center'>
                <p
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "2rem",
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  {v}
                </p>
                <p className='text-xs font-mono mt-1 uppercase tracking-wider'>
                  {l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </PageSection>
    </ProjectDetailsPageContainer>
  );
};

export default AdGuardAI;
