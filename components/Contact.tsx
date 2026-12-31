"use client";
import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

const EMAIL = "renato.cazzoletti7@gmail.com";

const links = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/renato-cazzoletti", text: "renato-cazzoletti" },
  { name: "GitHub", href: "https://github.com/renatoctti", text: "renatoctti" },
  { name: "WhatsApp", href: "https://wa.me/5531995204041", text: "+55 31 99520-4041" },
];

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="contact" data-stop="Capolinea" className="relative bg-deep py-24 text-white lg:py-40">
      <div className="mx-auto max-w-[1240px] pl-[68px] pr-5 lg:px-[150px]">
        <h2 className="wide text-4xl leading-none text-tram lg:text-6xl">{t.contact.section_title}</h2>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed">{t.contact.subtitle}</p>

        <div className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-3">
          <a href={`mailto:${EMAIL}`} className="break-all text-[min(1.250rem,4.700vw)] font-bold underline decoration-tram decoration-4 underline-offset-8 hover:text-tram lg:text-3xl">
            {EMAIL}
          </a>
          <button onClick={copyEmail} aria-live="polite" className="cursor-pointer py-2 font-semibold hover:text-tram">
            {copied ? t.contact.copied : t.contact.copy}
          </button>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.name}>
              <p className="text-white/70">{l.name}</p>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-tram">
                {l.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {/* The track ends at this height */}
      <span data-terminus className="absolute bottom-16 left-0" />
    </section>
  );
}
