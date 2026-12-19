import {
  Briefcase,
  Server,
  Code2,
  TrendingUp,
  Zap,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Calendar,
  MapPin,
} from "lucide-react";
import SectionHeader from "@/components/ui/section-header";
import { TechBadge } from "@/components/ui/tech-badge";

interface ExperiencePosition {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  badge: string;
  stepLabel: string;
  icon: any;
  metrics: Array<{ value: string; label: string }>;
  bullets: string[];
  technologies: string[];
}

const positions: ExperiencePosition[] = [
  {
    id: "accenture-se",
    role: "Software Engineer",
    organization: "Accenture (SAP Emarsys Account)",
    period: "Mar 2024 – Aug 2025",
    location: "Mumbai, India",
    badge: "Enterprise Scale",
    stepLabel: "Software Engineer • Latest",
    icon: Briefcase,
    metrics: [
      { value: "$12M/mo", label: "Transaction Volume" },
      { value: "18x Faster", label: "Report Gen (3m → 10s)" },
      { value: "-45%", label: "API & DB Latency" },
      { value: "-60%", label: "Deploy Failure Rate" },
    ],
    bullets: [
      "**Event-Driven Architecture**: Migrated billing monolith to Java/Spring Boot microservices on AWS ECS & Docker scaling to $12M/month processing volume.",
      "**18x Query Acceleration**: Slashed reporting from 3 min to 10s via MySQL materialized views & composite indexes for Oracle and Salesforce feeds.",
      "**Primary/Replica Load-Balancing**: Cut DB read latency 45% (400ms → 220ms) and sustained 99.9% consistency under concurrent billing jobs.",
      "**Onboarding Automation**: Automated customer account setup from contracts, eliminating 63% of manual onboarding effort.",
      "**Resilient CI/CD**: Extended Jenkins pipelines with automated rollback, post-deploy checksums & audit logging (cut deploy cycle from 2.5h to 20m).",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "AWS ECS",
      "Docker",
      "MySQL",
      "Jenkins",
      "REST APIs",
      "Salesforce API",
      "Oracle",
    ],
  },
  {
    id: "accenture-ase",
    role: "Associate Software Engineer",
    organization: "Accenture (SAP Account)",
    period: "Nov 2022 – Feb 2024",
    location: "Mumbai, India",
    badge: "Backend & Data Pipelines",
    stepLabel: "Associate SE",
    icon: Server,
    metrics: [
      { value: "+30%", label: "Query Speedup" },
      { value: "11K+", label: "Clients Supported" },
      { value: "$10M/mo", label: "Line Items Invoiced" },
      { value: "-25%", label: "Manual Reporting" },
    ],
    bullets: [
      "**Database Clustering**: Upgraded MySQL engine and refactored stored procedures & SQL scripts for master-slave replica clustering.",
      "**Automated Invoicing Engine**: Automated daily PDF generation, usage metrics & cron email pipelines for ~11K clients and ~$10M monthly line items.",
      "**Executive Dashboards**: Modernized C-suite data pipelines across 13 global business units, cutting manual reporting effort by 25%.",
    ],
    technologies: [
      "MySQL",
      "Python",
      "Shell/Bash",
      "Cron Pipelines",
      "Database Replication",
      "SQL Optimization",
      "Linux",
    ],
  },
  {
    id: "dotminds-intern",
    role: "Software Engineering Intern",
    organization: "DotMinds",
    period: "Apr 2020 – Apr 2022",
    location: "Mumbai, India",
    badge: "Full-Stack & APIs",
    stepLabel: "SWE Intern",
    icon: Code2,
    metrics: [
      { value: "5,000+", label: "Active Members" },
      { value: "200+ hrs", label: "Saved / Month" },
      { value: "850+", label: "Families Supported" },
      { value: "5+", label: "Client Applications" },
    ],
    bullets: [
      "**High-Integrity DB Schemas**: Designed normalized MySQL schemas, relational constraints, and indexing strategies for 5+ client applications.",
      "**Backend REST Services**: Engineered Java/Python backend infrastructure managing 5,000+ members and automated billing.",
      "**Workflow Automation**: Automated room allocation and invoicing workflows, saving 200+ engineering/admin hours/month.",
    ],
    technologies: [
      "Java",
      "Python",
      "MySQL",
      "REST APIs",
      "Relational Modeling",
      "Database Optimization",
    ],
  },
];

// High-impact executive value pillars (Sales Pitch for Hiring Managers)
const executivePillars = [
  {
    icon: TrendingUp,
    value: "$12M / mo",
    title: "High-Volume Scale",
    description: "Event-driven microservices processing enterprise billing volume",
  },
  {
    icon: Zap,
    value: "18x Speedup",
    title: "Query & Report Latency",
    description: "MySQL materialized views & indexing (cut 3 min → 10s)",
  },
  {
    icon: Clock,
    value: "-45% Latency",
    title: "API & DB Response",
    description: "Read-load balancing & primary/replica clustering (400ms → 220ms)",
  },
  {
    icon: ShieldCheck,
    value: "99.9% Uptime",
    title: "CI/CD & Resilience",
    description: "Automated rollback & checksums; -60% deploy failure rate",
  },
];

function formatBulletText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-28 relative bg-background">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeader
          icon={Briefcase}
          title="Professional Experience"
          subtitle="Engineering distributed systems, cloud microservices, and database architectures at enterprise scale."
        />

        {/* Executive Value Pillars (Sales Pitch for Hiring Managers) */}
        <div className="max-w-5xl mx-auto mb-10 md:mb-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {executivePillars.map((pillar, idx) => (
              <div
                key={idx}
                className="glass rounded-2xl p-4 sm:p-5 border border-white/10 hover:border-white/20 transition-all duration-300 text-left group"
              >
                <div className="flex items-center gap-2 mb-2 text-zinc-400 group-hover:text-white transition-colors">
                  <pillar.icon className="w-4 h-4 text-zinc-300" />
                  <span className="text-xs uppercase tracking-wider font-semibold text-zinc-400">
                    {pillar.title}
                  </span>
                </div>
                <div className="font-mono text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {pillar.value}
                </div>
                <p className="text-xs text-zinc-400 mt-1 leading-snug">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sequential Experience Cards */}
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
          {positions.map((pos, idx) => {
            const isLatest = idx === 0;
            return (
              <div
                key={pos.id}
                className="glass rounded-3xl p-5 sm:p-7 md:p-8 border border-white/15 shadow-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Header Row */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-4">
                    <div>
                      <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                          {pos.role}
                        </h3>
                        {isLatest && (
                          <span className="text-[11px] sm:text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-medium">
                            Latest Role
                          </span>
                        )}
                        <span className="text-[11px] sm:text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-white border border-white/20 font-medium">
                          {pos.badge}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base font-medium text-zinc-300 mt-1">
                        {pos.organization}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 text-xs sm:text-sm text-zinc-400 font-mono shrink-0 flex-wrap">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                        <span>{pos.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                        <span>{pos.location}</span>
                      </span>
                    </div>
                  </div>

                  {/* 4-Column Metric Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 my-3.5">
                    {pos.metrics.map((metric, mIdx) => (
                      <div
                        key={mIdx}
                        className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 rounded-xl p-2.5 sm:p-3 transition-colors text-left"
                      >
                        <div className="font-mono text-base sm:text-lg md:text-xl font-bold text-white tracking-tight">
                          {metric.value}
                        </div>
                        <div className="text-[10px] sm:text-xs text-zinc-400 font-medium leading-tight mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-2.5 mt-3 text-xs sm:text-sm text-zinc-300">
                    {pos.bullets.map((point, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 leading-snug">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isLatest ? "text-emerald-400" : "text-white/70"
                          }`}
                        />
                        <span>{formatBulletText(point)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4 pt-4 border-t border-white/10">
                  {pos.technologies.map((tech) => (
                    <TechBadge key={tech} name={tech} size="sm" />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
