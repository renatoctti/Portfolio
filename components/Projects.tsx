"use client";
import { useLanguage } from "@/lib/LanguageContext";
import Stop from "./Stop";

export default function Projects() {
  const { t } = useLanguage();
  type Status = "private" | "public" | "wip";
  const projects: {
    title: string;
    description: string[];
    stack: string[];
    integrations: string[];
    github: string | null;
    status: Status;
  }[] = [
    {
      title: t.projects.melo_title,
      description: t.projects.melo_desc as string[],
      stack: ["Python", "LangGraph", "SQLite", "pytest", "GitHub Actions"],
      integrations: ["Claude", "OpenRouter", "text-embedding-3-small", "MCP"],
      github: "https://github.com/renatoctti/emporio-da-musica-agent",
      status: "public",
    },
    {
      title: t.projects.rag_title,
      description: t.projects.rag_desc as string[],
      stack: ["TypeScript", "PostgreSQL", "pgvector", "Docker", "GitHub Actions"],
      integrations: ["BEIR SciFact", "bge-small-en-v1.5", "BM25", "RRF"],
      github: "https://github.com/renatoctti/rag-search-eval",
      status: "public",
    },
    {
      title: t.projects.mcp_title,
      description: t.projects.mcp_desc as string[],
      stack: ["TypeScript", "Node.js", "MCP SDK", "GitHub Actions"],
      integrations: ["BrasilAPI", "npm", "MCP registry"],
      github: "https://github.com/renatoctti/brasilapi-mcp",
      status: "public",
    },
    {
      title: t.projects.gym_title,
      description: t.projects.gym_desc as string[],
      stack: ["TypeScript", "Node.js 24", "node:test", "GitHub Actions"],
      integrations: ["Node permission model", "OpenRouter", "Bootstrap CIs"],
      github: "https://github.com/renatoctti/coding-agent-gym",
      status: "wip",
    },
    {
      title: t.projects.flight_title,
      description: t.projects.flight_desc as string[],
      stack: ["TypeScript", "NestJS", "React", "Next.js", "PostgreSQL"],
      integrations: ["Product-owner discovery", "Spec-driven development", "Vitest"],
      github: null,
      status: "private",
    },
    {
      title: t.projects.kyc_title,
      description: t.projects.kyc_desc as string[],
      stack: ["TypeScript", "NestJS", "React", "Next.js", "PostgreSQL", "Drizzle ORM"],
      integrations: ["External data providers", "Microsoft Graph", "JSON Schema", "pg-boss", "AWS"],
      github: null,
      status: "private",
    },
    {
      title: t.projects.billing_title,
      description: t.projects.billing_desc as string[],
      stack: ["TypeScript", "NestJS", "React", "PostgreSQL"],
      integrations: ["NFS-e", "Excel export", "Data lake view"],
      github: null,
      status: "private",
    },
    {
      title: t.projects.oportunidades_title,
      description: t.projects.oportunidades_desc as string[],
      stack: ["Python", "pandas", "React", "TypeScript", "Supabase"],
      integrations: ["OpenRouter", "Deepgram", "MS Graph API", "HubSpot API"],
      github: null,
      status: "private",
    },
  ];


  const badge = {
    private: t.projects.private_badge,
    public: t.projects.public_badge,
    wip: t.projects.wip_badge,
  };

  return (
    <Stop id="projects" sign={t.nav.projects} title={t.projects.section_title}>
      {projects.map((p, i) => (
        <details key={p.stack.join() + i} open={i === 0} className="group border-t border-rule">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 hover:text-green">
            <span>
              <span className="block text-xl font-bold leading-tight lg:text-2xl">{p.title}</span>
              <span className="mt-1 block text-soft">{badge[p.status]}</span>
            </span>
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" className="mt-1 shrink-0" stroke="currentColor" strokeWidth="3">
              <path d="M1 11h20" />
              <path d="M11 1v20" className="group-open:hidden" />
            </svg>
          </summary>
          <div className="grid gap-8 pb-10 lg:grid-cols-[1fr_240px] lg:gap-14">
            <ul className="max-w-[66ch] list-disc space-y-3 pl-5 leading-relaxed text-soft marker:text-green">
              {p.description.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="font-semibold">{t.projects.label_stack}</dt>
                <dd className="mt-1 text-soft">{p.stack.join(", ")}</dd>
              </div>
              <div>
                <dt className="font-semibold">{t.projects.label_integrations}</dt>
                <dd className="mt-1 text-soft">{p.integrations.join(", ")}</dd>
              </div>
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-block bg-ink px-4 py-2.5 font-semibold text-white hover:bg-green">
                  {t.projects.view_code}
                </a>
              )}
            </dl>
          </div>
        </details>
      ))}
    </Stop>
  );
}
