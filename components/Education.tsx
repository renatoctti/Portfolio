"use client";
import { useLanguage } from "@/lib/LanguageContext";
import Stop from "./Stop";

export default function Education() {
  const { t } = useLanguage();
  const e = t.education;

  const schools = [
    { name: "PUC Minas", degree: e.puc_degree, period: e.puc_period },
    { name: "Politecnico di Milano", degree: e.polimi_degree, period: e.polimi_period },
    { name: "Fundação Torino", degree: e.torino_degree, period: e.torino_period },
  ];

  return (
    <Stop id="education" sign={t.nav.education} title={e.section_title}>
      {schools.map((s) => (
        <article key={s.name} className="grid gap-2 border-t border-rule py-7 lg:grid-cols-[240px_1fr] lg:gap-10">
          <p className="text-soft">{s.period}</p>
          <div>
            <h3 className="text-2xl font-bold leading-tight">{s.name}</h3>
            <p className="mt-1 text-soft">{s.degree}</p>
          </div>
        </article>
      ))}
      <div className="grid gap-2 border-t border-rule py-7 lg:grid-cols-[240px_1fr] lg:gap-10">
        <h3 className="font-semibold">{e.certifications_title}</h3>
        <ul className="space-y-2 text-soft">
          {[e.cert_redhat, e.cert_admin, e.cert_hs].map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </Stop>
  );
}
