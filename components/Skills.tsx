"use client";
import { cvContent } from "@/lib/cvContent";
import { useLanguage } from "@/lib/LanguageContext";
import Stop from "./Stop";

export default function Skills() {
  const { t, lang } = useLanguage();
  const cv = cvContent[lang];
  const rows = [
    ...cv.skill_groups.map((g) => ({ title: g.title, text: g.skills.join(", ") })),
    { title: t.skills.lang_title, text: cv.langs.map((l) => `${l.lang} (${l.level})`).join(", ") },
  ];

  return (
    <Stop id="skills" sign={t.nav.skills} title={t.skills.section_title}>
      <dl>
        {rows.map((r) => (
          <div key={r.title} className="grid gap-1 border-t border-rule py-5 lg:grid-cols-[240px_1fr] lg:gap-10">
            <dt className="font-semibold">{r.title}</dt>
            <dd className="text-lg leading-relaxed text-soft">{r.text}</dd>
          </div>
        ))}
      </dl>
    </Stop>
  );
}
