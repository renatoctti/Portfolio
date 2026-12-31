"use client";
import { useLanguage } from "@/lib/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-svh flex-col bg-tram">
      <div className="relative z-30 mx-auto w-full max-w-[1240px] flex-1 px-5 pt-28 lg:px-[60px] lg:pt-32">
        <h1 className="wide text-[clamp(2.9rem,10.200vw,8.500rem)] leading-[0.880]">
          Renato
          <br />
          Cazzoletti
        </h1>
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[1.200fr_1fr] lg:gap-16">
          <p className="max-w-[34ch] text-xl font-medium leading-snug lg:text-2xl">{t.hero.tagline}</p>
          <div>
            <p className="font-semibold">{t.hero.title}</p>
            <p>{t.hero.place}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <a href="#projects" className="bg-ink px-5 py-3 font-semibold text-white hover:bg-green">
                {t.hero.cta_projects}
              </a>
              <a href="/cv" className="py-3 font-semibold underline decoration-2 underline-offset-4 hover:decoration-4">
                {t.hero.cta_cv}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Serra do Curral, the ridge that closes Belo Horizonte's horizon */}
      <div className="relative mt-6 h-[40svh] min-h-[260px]">
        <svg viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
          <path fill="#5f9a3c" d="M0 118 92 92l70 14 96-42 84 20 60-26 72 34 118-10 96 34 104-44 88 18 76-38 92 30 110-22 98 40 92-20 92 24v320H0z" />
          <path fill="#0a5a40" d="M0 196l86-24 64 10 92-50 52 8 40-22 64 40 90 6 120 46 118-14 96 24 94-46 56 6 48-22 70 34 98-8 96 36 156-30v230H0z" />
          <path fill="#073526" d="M0 292q150-54 330-34t330 30 300-26 250-6 230 30v114H0z" />
        </svg>
        <span data-horizon className="absolute left-[70%] top-[40%]" />
      </div>
    </section>
  );
}
