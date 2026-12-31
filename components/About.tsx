"use client";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import Stop from "./Stop";

export default function About() {
  const { t } = useLanguage();

  return (
    <Stop id="about" sign={t.nav.about} title={t.about.section_title}>
      <div className="grid gap-10 lg:grid-cols-[1fr_260px] lg:gap-16">
        <div className="max-w-[62ch] space-y-6 text-lg leading-relaxed">
          <p className="text-xl font-medium leading-relaxed lg:text-2xl lg:leading-normal">{t.about.p3}</p>
          <p className="text-soft">{t.about.p1}</p>
          <p className="text-soft">{t.about.p2}</p>
        </div>
        <Image
          src="/renato.jpg"
          alt="Renato Cazzoletti"
          width={260}
          height={260}
          className="w-44 border-b-[12px] border-tram lg:w-full"
        />
      </div>
    </Stop>
  );
}
