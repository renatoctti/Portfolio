"use client";
import { useLanguage } from "@/lib/LanguageContext";
import Stop from "./Stop";

export default function Experience() {
  const { t } = useLanguage();

  const jobs = [
    {
      title: t.experience.one_title,
      company: t.experience.one_company,
      period: t.experience.one_period,
      location: t.experience.one_location,
      description: t.experience.one_desc,
      tags: ["TypeScript", "NestJS", "React", "PostgreSQL", "AWS", "Spec-driven dev"],
    },
    {
      title: t.experience.vennx_title,
      company: t.experience.vennx_company,
      period: t.experience.vennx_period,
      location: t.experience.vennx_location,
      description: t.experience.vennx_desc,
      tags: ["Python", "LLMs", "RAG", "FastAPI", "Supabase", "HubSpot"],
    },
    {
      title: t.experience.aes_title,
      company: t.experience.aes_company,
      period: t.experience.aes_period,
      location: t.experience.aes_location,
      description: t.experience.aes_desc,
      tags: ["Node.js", "Express", "Prisma", "PostgreSQL", "MySQL", "Docker"],
    },
    {
      title: t.experience.camara_title,
      company: t.experience.camara_company,
      period: t.experience.camara_period,
      location: t.experience.camara_location,
      description: t.experience.camara_desc,
      tags: ["Market Research", "Data Analysis", "Client Relations"],
    },
  ];

  return (
    <Stop id="experience" sign={t.nav.experience} title={t.experience.section_title}>
      {jobs.map((job) => (
        <article key={job.company} className="grid gap-4 border-t border-rule py-8 lg:grid-cols-[240px_1fr] lg:gap-10">
          <div className="text-soft">
            <p>{job.period}</p>
            <p>{job.location}</p>
          </div>
          <div className="max-w-[66ch]">
            <h3 className="text-2xl font-bold leading-tight">{job.company}</h3>
            <p className="mt-1 font-semibold text-green">{job.title}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-soft marker:text-green">
              {job.description.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-medium">{job.tags.join(", ")}</p>
          </div>
        </article>
      ))}
    </Stop>
  );
}
